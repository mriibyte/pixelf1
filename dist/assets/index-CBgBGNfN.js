(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();const la={res:"640x360",crt:!0,steer:1},yr={penalties:!0,collisions:!0},Si={master:.8,engine:.8,environment:.7,effects:.8,muted:!1},Bs={enabled:!0,deadzone:.14,sensitivity:1},_l={throttle:"KeyW",brake:"KeyS",left:"KeyA",right:"KeyD",handbrake:"ShiftLeft",ers:"Space"},ii={teamName:"Pixel Racing",driverName:"YOU",number:"07",primary:"#e63b2e",secondary:"#101018",accent:"#ffd447",pattern:"stripes"},Un={width:18,kerb:"redwhite",laps:3,theme:"daylight",tyre:"medium",grid:10},vo={rookie:"ROOKIE",pro:"PRO",ace:"ACE"},xo={daylight:"DAYLIGHT GP",sunset:"SUNSET DESERT",night:"NIGHT STREET",wet:"WET RAIN"},Kl={redwhite:"RED / WHITE",bluewhite:"BLUE / WHITE",yellowblack:"YELLOW / BLACK"},Zd={stripes:"CLASSIC STRIPES",swoop:"SIDEPOD SWOOP",twotone:"TWO-TONE SPLIT",block:"RETRO BLOCK"};const Ml="169",jd=0,Zl=1,Jd=2,Bh=1,Qd=2,Xn=3,gi=0,Je=1,Ce=2,mi=0,cs=1,jl=2,Jl=3,Ql=4,tu=5,Ii=100,eu=101,nu=102,iu=103,su=104,au=200,ru=201,ou=202,lu=203,_o=204,Mo=205,cu=206,hu=207,du=208,uu=209,fu=210,pu=211,mu=212,gu=213,vu=214,yo=0,So=1,Eo=2,fs=3,bo=4,To=5,wo=6,Ao=7,yl=0,xu=1,_u=2,Kn=0,Mu=1,yu=2,Su=3,Eu=4,bu=5,Tu=6,wu=7,Gh=300,ps=301,ms=302,Ro=303,Co=304,rr=306,Ks=1e3,$n=1001,Po=1002,Ee=1003,Au=1004,ca=1005,An=1006,Sr=1007,Ni=1008,jn=1009,Hh=1010,Vh=1011,Zs=1012,Sl=1013,ki=1014,kn=1015,Qs=1016,El=1017,bl=1018,gs=1020,Wh=35902,qh=1021,Xh=1022,Cn=1023,$h=1024,Yh=1025,hs=1026,vs=1027,Tl=1028,wl=1029,Kh=1030,Al=1031,Rl=1033,za=33776,Ba=33777,Ga=33778,Ha=33779,Lo=35840,Io=35841,Do=35842,No=35843,Uo=36196,Oo=37492,Fo=37496,ko=37808,zo=37809,Bo=37810,Go=37811,Ho=37812,Vo=37813,Wo=37814,qo=37815,Xo=37816,$o=37817,Yo=37818,Ko=37819,Zo=37820,jo=37821,Va=36492,Jo=36494,Qo=36495,Zh=36283,tl=36284,el=36285,nl=36286,Ru=3200,Cu=3201,jh=0,Pu=1,ui="",mn="srgb",Jn="srgb-linear",Cl="display-p3",or="display-p3-linear",Ka="linear",ye="srgb",Za="rec709",ja="p3",Wi=7680,tc=519,Lu=512,Iu=513,Du=514,Jh=515,Nu=516,Uu=517,Ou=518,Fu=519,ec=35044,nc="300 es",Yn=2e3,Ja=2001;class Ss{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ic=1234567;const Vs=Math.PI/180,js=180/Math.PI;function Es(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[s&255]+We[s>>8&255]+We[s>>16&255]+We[s>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Be(s,t,e){return Math.max(t,Math.min(e,s))}function Pl(s,t){return(s%t+t)%t}function ku(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function zu(s,t,e){return s!==t?(e-s)/(t-s):0}function Ws(s,t,e){return(1-e)*s+e*t}function Bu(s,t,e,n){return Ws(s,t,1-Math.exp(-e*n))}function Gu(s,t=1){return t-Math.abs(Pl(s,t*2)-t)}function Hu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Vu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Wu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function qu(s,t){return s+Math.random()*(t-s)}function Xu(s){return s*(.5-Math.random())}function $u(s){s!==void 0&&(ic=s);let t=ic+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yu(s){return s*Vs}function Ku(s){return s*js}function Zu(s){return(s&s-1)===0&&s!==0}function ju(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ju(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Qu(s,t,e,n,i){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+n)/2),d=r((t+n)/2),h=a((t-n)/2),u=r((t-n)/2),f=a((n-t)/2),g=r((n-t)/2);switch(i){case"XYX":s.set(o*d,l*h,l*u,o*c);break;case"YZY":s.set(l*u,o*d,l*h,o*c);break;case"ZXZ":s.set(l*h,l*u,o*d,o*c);break;case"XZX":s.set(o*d,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*d,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function rs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ke(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const de={DEG2RAD:Vs,RAD2DEG:js,generateUUID:Es,clamp:Be,euclideanModulo:Pl,mapLinear:ku,inverseLerp:zu,lerp:Ws,damp:Bu,pingpong:Gu,smoothstep:Hu,smootherstep:Vu,randInt:Wu,randFloat:qu,randFloatSpread:Xu,seededRandom:$u,degToRad:Yu,radToDeg:Ku,isPowerOfTwo:Zu,ceilPowerOfTwo:ju,floorPowerOfTwo:Ju,setQuaternionFromProperEuler:Qu,normalize:Ke,denormalize:rs};class se{constructor(t=0,e=0){se.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class te{constructor(t,e,n,i,a,r,o,l,c){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c)}set(t,e,n,i,a,r,o,l,c){const d=this.elements;return d[0]=t,d[1]=i,d[2]=o,d[3]=e,d[4]=a,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],v=i[0],p=i[3],m=i[6],M=i[1],_=i[4],y=i[7],A=i[2],w=i[5],b=i[8];return a[0]=r*v+o*M+l*A,a[3]=r*p+o*_+l*w,a[6]=r*m+o*y+l*b,a[1]=c*v+d*M+h*A,a[4]=c*p+d*_+h*w,a[7]=c*m+d*y+h*b,a[2]=u*v+f*M+g*A,a[5]=u*p+f*_+g*w,a[8]=u*m+f*y+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*o*c-n*a*d+n*o*l+i*a*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=d*r-o*c,u=o*l-d*a,f=c*a-r*l,g=e*h+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(i*c-d*n)*v,t[2]=(o*n-i*r)*v,t[3]=u*v,t[4]=(d*e-i*l)*v,t[5]=(i*a-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Er.makeScale(t,e)),this}rotate(t){return this.premultiply(Er.makeRotation(-t)),this}translate(t,e){return this.premultiply(Er.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Er=new te;function Qh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Qa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tf(){const s=Qa("canvas");return s.style.display="block",s}const sc={};function Wa(s){s in sc||(sc[s]=!0,console.warn(s))}function ef(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function nf(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sf(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ac=new te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),rc=new te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ls={[Jn]:{transfer:Ka,primaries:Za,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[mn]:{transfer:ye,primaries:Za,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[or]:{transfer:Ka,primaries:ja,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(rc),fromReference:s=>s.applyMatrix3(ac)},[Cl]:{transfer:ye,primaries:ja,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(rc),fromReference:s=>s.applyMatrix3(ac).convertLinearToSRGB()}},af=new Set([Jn,or]),ue={enabled:!0,_workingColorSpace:Jn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!af.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=Ls[t].toReference,i=Ls[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Ls[s].primaries},getTransfer:function(s){return s===ui?Ka:Ls[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(Ls[t].luminanceCoefficients)}};function ds(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function br(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let qi;class rf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qi===void 0&&(qi=Qa("canvas")),qi.width=t.width,qi.height=t.height;const n=qi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=ds(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ds(e[n]/255)*255):e[n]=ds(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let of=0;class td{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(Tr(i[r].image)):a.push(Tr(i[r]))}else a=Tr(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function Tr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?rf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lf=0;class $e extends Ss{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=$n,i=$n,a=An,r=Ni,o=Cn,l=jn,c=$e.DEFAULT_ANISOTROPY,d=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Es(),this.name="",this.source=new td(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ks:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ks:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Gh;$e.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,i=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,y=(f+1)/2,A=(m+1)/2,w=(d+u)/4,b=(h+v)/4,C=(g+p)/4;return _>y&&_>A?_<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(_),i=w/n,a=b/n):y>A?y<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(y),n=w/i,a=C/i):A<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(A),n=b/a,i=C/a),this.set(n,i,a,e),this}let M=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(h-v)/M,this.z=(u-d)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cf extends Ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new $e(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new td(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends cf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ed extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hf extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ta{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const u=a[r+0],f=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==u||c!==f||d!==g){let p=1-o;const m=l*u+c*f+d*g+h*v,M=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const A=Math.sqrt(_),w=Math.atan2(A,m*M);p=Math.sin(p*w)/A,o=Math.sin(o*w)/A}const y=o*M;if(l=l*p+u*y,c=c*p+f*y,d=d*p+g*y,h=h*p+v*y,p===1-o){const A=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=A,c*=A,d*=A,h*=A}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=a[r],u=a[r+1],f=a[r+2],g=a[r+3];return t[e]=o*g+d*h+l*f-c*u,t[e+1]=l*g+d*u+c*h-o*f,t[e+2]=c*g+d*f+o*u-l*h,t[e+3]=d*g-o*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(i/2),h=o(a/2),u=l(n/2),f=l(i/2),g=l(a/2);switch(r){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(a-c)*f,this._z=(r-i)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(a+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(a-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(r-i)/f,this._x=(a+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+r*o+i*c-a*l,this._y=i*d+r*l+a*o-n*c,this._z=a*d+r*c+n*l-i*o,this._w=r*d-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+i*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=a*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),d=2*(o*e-a*i),h=2*(a*n-r*e);return this.x=e+l*c+r*h-o*d,this.y=n+l*d+o*c-a*h,this.z=i+l*h+a*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wr.copy(this).projectOnVector(t),this.sub(wr)}reflect(t){return this.sub(wr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wr=new U,oc=new ta;class Gi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Sn):Sn.fromBufferAttribute(a,r),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(t.matrixWorld),this.union(ha)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Is),da.subVectors(this.max,Is),Xi.subVectors(t.a,Is),$i.subVectors(t.b,Is),Yi.subVectors(t.c,Is),si.subVectors($i,Xi),ai.subVectors(Yi,$i),Ei.subVectors(Xi,Yi);let e=[0,-si.z,si.y,0,-ai.z,ai.y,0,-Ei.z,Ei.y,si.z,0,-si.x,ai.z,0,-ai.x,Ei.z,0,-Ei.x,-si.y,si.x,0,-ai.y,ai.x,0,-Ei.y,Ei.x,0];return!Ar(e,Xi,$i,Yi,da)||(e=[1,0,0,0,1,0,0,0,1],!Ar(e,Xi,$i,Yi,da))?!1:(ua.crossVectors(si,ai),e=[ua.x,ua.y,ua.z],Ar(e,Xi,$i,Yi,da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Bn=[new U,new U,new U,new U,new U,new U,new U,new U],Sn=new U,ha=new Gi,Xi=new U,$i=new U,Yi=new U,si=new U,ai=new U,Ei=new U,Is=new U,da=new U,ua=new U,bi=new U;function Ar(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){bi.fromArray(s,a);const o=i.x*Math.abs(bi.x)+i.y*Math.abs(bi.y)+i.z*Math.abs(bi.z),l=t.dot(bi),c=e.dot(bi),d=n.dot(bi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const df=new Gi,Ds=new U,Rr=new U;class bs{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):df.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ds.subVectors(t,this.center);const e=Ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ds,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ds.copy(t.center).add(Rr)),this.expandByPoint(Ds.copy(t.center).sub(Rr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gn=new U,Cr=new U,fa=new U,ri=new U,Pr=new U,pa=new U,Lr=new U;class nd{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Cr.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),ri.copy(this.origin).sub(Cr);const a=t.distanceTo(e)*.5,r=-this.direction.dot(fa),o=ri.dot(this.direction),l=-ri.dot(fa),c=ri.lengthSq(),d=Math.abs(1-r*r);let h,u,f,g;if(d>0)if(h=r*l-o,u=r*o-l,g=a*d,h>=0)if(u>=-g)if(u<=g){const v=1/d;h*=v,u*=v,f=h*(h+r*u+2*o)+u*(r*h+u+2*l)+c}else u=a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;else u=-a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-r*a+o)),u=h>0?-a:Math.min(Math.max(-a,-l),a),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(h=Math.max(0,-(r*a+o)),u=h>0?a:Math.min(Math.max(-a,-l),a),f=-h*h+u*(u+2*l)+c);else u=r>0?-a:a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Cr).addScaledVector(fa,u),f}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);const n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),d>=0?(a=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(a=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,i,a){Pr.subVectors(e,t),pa.subVectors(n,t),Lr.crossVectors(Pr,pa);let r=this.direction.dot(Lr),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ri.subVectors(this.origin,t);const l=o*this.direction.dot(pa.crossVectors(ri,pa));if(l<0)return null;const c=o*this.direction.dot(Pr.cross(ri));if(c<0||l+c>r)return null;const d=-o*ri.dot(Lr);return d<0?null:this.at(d/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,n,i,a,r,o,l,c,d,h,u,f,g,v,p){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c,d,h,u,f,g,v,p)}set(t,e,n,i,a,r,o,l,c,d,h,u,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ki.setFromMatrixColumn(t,0).length(),a=1/Ki.setFromMatrixColumn(t,1).length(),r=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const u=r*d,f=r*h,g=o*d,v=o*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*d,f=l*h,g=c*d,v=c*h;e[0]=u+v*o,e[4]=g*o-f,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-o,e[2]=f*o-g,e[6]=v+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*d,f=l*h,g=c*d,v=c*h;e[0]=u-v*o,e[4]=-r*h,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*d,e[9]=v-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*d,f=r*h,g=o*d,v=o*h;e[0]=l*d,e[4]=g*c-f,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,g=o*l,v=o*c;e[0]=l*d,e[4]=v-u*h,e[8]=g*h+f,e[1]=h,e[5]=r*d,e[9]=-o*d,e[2]=-c*d,e[6]=f*h+g,e[10]=u-v*h}else if(t.order==="XZY"){const u=r*l,f=r*c,g=o*l,v=o*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+v,e[5]=r*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=o*d,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uf,t,ff)}lookAt(t,e,n){const i=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),oi.crossVectors(n,rn),oi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),oi.crossVectors(n,rn)),oi.normalize(),ma.crossVectors(rn,oi),i[0]=oi.x,i[4]=ma.x,i[8]=rn.x,i[1]=oi.y,i[5]=ma.y,i[9]=rn.y,i[2]=oi.z,i[6]=ma.z,i[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],M=n[3],_=n[7],y=n[11],A=n[15],w=i[0],b=i[4],C=i[8],L=i[12],x=i[1],E=i[5],H=i[9],O=i[13],W=i[2],Z=i[6],V=i[10],$=i[14],q=i[3],ft=i[7],lt=i[11],pt=i[15];return a[0]=r*w+o*x+l*W+c*q,a[4]=r*b+o*E+l*Z+c*ft,a[8]=r*C+o*H+l*V+c*lt,a[12]=r*L+o*O+l*$+c*pt,a[1]=d*w+h*x+u*W+f*q,a[5]=d*b+h*E+u*Z+f*ft,a[9]=d*C+h*H+u*V+f*lt,a[13]=d*L+h*O+u*$+f*pt,a[2]=g*w+v*x+p*W+m*q,a[6]=g*b+v*E+p*Z+m*ft,a[10]=g*C+v*H+p*V+m*lt,a[14]=g*L+v*O+p*$+m*pt,a[3]=M*w+_*x+y*W+A*q,a[7]=M*b+_*E+y*Z+A*ft,a[11]=M*C+_*H+y*V+A*lt,a[15]=M*L+_*O+y*$+A*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+a*l*h-i*c*h-a*o*u+n*c*u+i*o*f-n*l*f)+v*(+e*l*f-e*c*u+a*r*u-i*r*f+i*c*d-a*l*d)+p*(+e*c*h-e*o*f-a*r*h+n*r*f+a*o*d-n*c*d)+m*(-i*o*d-e*l*h+e*o*u+i*r*h-n*r*u+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],M=h*p*c-v*u*c+v*l*f-o*p*f-h*l*m+o*u*m,_=g*u*c-d*p*c-g*l*f+r*p*f+d*l*m-r*u*m,y=d*v*c-g*h*c+g*o*f-r*v*f-d*o*m+r*h*m,A=g*h*l-d*v*l-g*o*u+r*v*u+d*o*p-r*h*p,w=e*M+n*_+i*y+a*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return t[0]=M*b,t[1]=(v*u*a-h*p*a-v*i*f+n*p*f+h*i*m-n*u*m)*b,t[2]=(o*p*a-v*l*a+v*i*c-n*p*c-o*i*m+n*l*m)*b,t[3]=(h*l*a-o*u*a-h*i*c+n*u*c+o*i*f-n*l*f)*b,t[4]=_*b,t[5]=(d*p*a-g*u*a+g*i*f-e*p*f-d*i*m+e*u*m)*b,t[6]=(g*l*a-r*p*a-g*i*c+e*p*c+r*i*m-e*l*m)*b,t[7]=(r*u*a-d*l*a+d*i*c-e*u*c-r*i*f+e*l*f)*b,t[8]=y*b,t[9]=(g*h*a-d*v*a-g*n*f+e*v*f+d*n*m-e*h*m)*b,t[10]=(r*v*a-g*o*a+g*n*c-e*v*c-r*n*m+e*o*m)*b,t[11]=(d*o*a-r*h*a-d*n*c+e*h*c+r*n*f-e*o*f)*b,t[12]=A*b,t[13]=(d*v*i-g*h*i+g*n*u-e*v*u-d*n*p+e*h*p)*b,t[14]=(g*o*i-r*v*i-g*n*l+e*v*l+r*n*p-e*o*p)*b,t[15]=(r*h*i-d*o*i+d*n*l-e*h*l-r*n*u+e*o*u)*b,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,d=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+n,d*l-i*r,0,c*l-i*o,d*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,d=r+r,h=o+o,u=a*c,f=a*d,g=a*h,v=r*d,p=r*h,m=o*h,M=l*c,_=l*d,y=l*h,A=n.x,w=n.y,b=n.z;return i[0]=(1-(v+m))*A,i[1]=(f+y)*A,i[2]=(g-_)*A,i[3]=0,i[4]=(f-y)*w,i[5]=(1-(u+m))*w,i[6]=(p+M)*w,i[7]=0,i[8]=(g+_)*b,i[9]=(p-M)*b,i[10]=(1-(u+v))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=Ki.set(i[0],i[1],i[2]).length();const r=Ki.set(i[4],i[5],i[6]).length(),o=Ki.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],En.copy(this);const c=1/a,d=1/r,h=1/o;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=d,En.elements[5]*=d,En.elements[6]*=d,En.elements[8]*=h,En.elements[9]*=h,En.elements[10]*=h,e.setFromRotationMatrix(En),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,a,r,o=Yn){const l=this.elements,c=2*a/(e-t),d=2*a/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i);let f,g;if(o===Yn)f=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===Ja)f=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=Yn){const l=this.elements,c=1/(e-t),d=1/(n-i),h=1/(r-a),u=(e+t)*c,f=(n+i)*d;let g,v;if(o===Yn)g=(r+a)*h,v=-2*h;else if(o===Ja)g=a*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ki=new U,En=new me,uf=new U(0,0,0),ff=new U(1,1,1),oi=new U,ma=new U,rn=new U,lc=new me,cc=new ta;class zn{constructor(t=0,e=0,n=0,i=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],d=i[9],h=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Be(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cc.setFromEuler(this),this.setFromQuaternion(cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class id{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pf=0;const hc=new U,Zi=new ta,Hn=new me,ga=new U,Ns=new U,mf=new U,gf=new ta,dc=new U(1,0,0),uc=new U(0,1,0),fc=new U(0,0,1),pc={type:"added"},vf={type:"removed"},ji={type:"childadded",child:null},Ir={type:"childremoved",child:null};class Re extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new U,e=new zn,n=new ta,i=new U(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new me},normalMatrix:{value:new te}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new id,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(dc,t)}rotateY(t){return this.rotateOnAxis(uc,t)}rotateZ(t){return this.rotateOnAxis(fc,t)}translateOnAxis(t,e){return hc.copy(t).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dc,t)}translateY(t){return this.translateOnAxis(uc,t)}translateZ(t){return this.translateOnAxis(fc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ga.copy(t):ga.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Ns,ga,this.up):Hn.lookAt(ga,Ns,this.up),this.quaternion.setFromRotationMatrix(Hn),i&&(Hn.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pc),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vf),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pc),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Re.DEFAULT_UP=new U(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new U,Vn=new U,Dr=new U,Wn=new U,Ji=new U,Qi=new U,mc=new U,Nr=new U,Ur=new U,Or=new U,Fr=new pe,kr=new pe,zr=new pe;class Rn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){bn.subVectors(i,e),Vn.subVectors(n,e),Dr.subVectors(t,e);const r=bn.dot(bn),o=bn.dot(Vn),l=bn.dot(Dr),c=Vn.dot(Vn),d=Vn.dot(Dr),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,f=(c*l-o*d)*u,g=(r*d-o*l)*u;return a.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,i,a,r,o,l){return this.getBarycoord(t,e,n,i,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Wn.x),l.addScaledVector(r,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return Fr.setScalar(0),kr.setScalar(0),zr.setScalar(0),Fr.fromBufferAttribute(t,e),kr.fromBufferAttribute(t,n),zr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Fr,a.x),r.addScaledVector(kr,a.y),r.addScaledVector(zr,a.z),r}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),Vn.subVectors(t,e),bn.cross(Vn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),bn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return Rn.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return Rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;Ji.subVectors(i,n),Qi.subVectors(a,n),Nr.subVectors(t,n);const l=Ji.dot(Nr),c=Qi.dot(Nr);if(l<=0&&c<=0)return e.copy(n);Ur.subVectors(t,i);const d=Ji.dot(Ur),h=Qi.dot(Ur);if(d>=0&&h<=d)return e.copy(i);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(n).addScaledVector(Ji,r);Or.subVectors(t,a);const f=Ji.dot(Or),g=Qi.dot(Or);if(g>=0&&f<=g)return e.copy(a);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Qi,o);const p=d*g-f*h;if(p<=0&&h-d>=0&&f-g>=0)return mc.subVectors(a,i),o=(h-d)/(h-d+(f-g)),e.copy(i).addScaledVector(mc,o);const m=1/(p+v+u);return r=v*m,o=u*m,e.copy(n).addScaledVector(Ji,r).addScaledVector(Qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},va={h:0,s:0,l:0};function Br(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=Pl(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Br(r,a,t+1/3),this.g=Br(r,a,t),this.b=Br(r,a,t-1/3)}return ue.toWorkingColorSpace(this,i),this}setStyle(t,e=mn){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const n=sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return ue.fromWorkingColorSpace(qe.copy(this),t),Math.round(Be(qe.r*255,0,255))*65536+Math.round(Be(qe.g*255,0,255))*256+Math.round(Be(qe.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(qe.copy(this),e);const n=qe.r,i=qe.g,a=qe.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=d<=.5?h/(r+o):h/(2-r-o),r){case n:l=(i-a)/h+(i<a?6:0);break;case i:l=(a-n)/h+2;break;case a:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=mn){ue.fromWorkingColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,i=qe.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(va);const n=Ws(li.h,va.h,e),i=Ws(li.s,va.s,e),a=Ws(li.l,va.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new $t;$t.NAMES=sd;let xf=0;class Ts extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=cs,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=Mo,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_o&&(n.blendSrc=this.blendSrc),this.blendDst!==Mo&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class De extends Ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new U,xa=new se;class _n{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ec,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xa.fromBufferAttribute(this,e),xa.applyMatrix3(t),this.setXY(e,xa.x,xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=rs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),i=Ke(i,this.array),a=Ke(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ec&&(t.usage=this.usage),t}}class ad extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class rd extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class be extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}}let _f=0;const un=new me,Gr=new Re,ts=new U,on=new Gi,Us=new Gi,ze=new U;class Qe extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qh(t)?rd:ad)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new te().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return Gr.lookAt(t),Gr.updateMatrix(),this.applyMatrix4(Gr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const a=t[n];e.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new be(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];on.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(on.min,Us.min),on.expandByPoint(ze),ze.addVectors(on.max,Us.max),on.expandByPoint(ze)):(on.expandByPoint(Us.min),on.expandByPoint(Us.max))}on.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)ze.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(ze));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)ze.fromBufferAttribute(o,c),l&&(ts.fromBufferAttribute(t,c),ze.add(ts)),i=Math.max(i,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new U,l[C]=new U;const c=new U,d=new U,h=new U,u=new se,f=new se,g=new se,v=new U,p=new U;function m(C,L,x){c.fromBufferAttribute(n,C),d.fromBufferAttribute(n,L),h.fromBufferAttribute(n,x),u.fromBufferAttribute(a,C),f.fromBufferAttribute(a,L),g.fromBufferAttribute(a,x),d.sub(c),h.sub(c),f.sub(u),g.sub(u);const E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(E),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(E),o[C].add(v),o[L].add(v),o[x].add(v),l[C].add(p),l[L].add(p),l[x].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,L=M.length;C<L;++C){const x=M[C],E=x.start,H=x.count;for(let O=E,W=E+H;O<W;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const _=new U,y=new U,A=new U,w=new U;function b(C){A.fromBufferAttribute(i,C),w.copy(A);const L=o[C];_.copy(L),_.sub(A.multiplyScalar(A.dot(L))).normalize(),y.crossVectors(w,L);const E=y.dot(l[C])<0?-1:1;r.setXYZW(C,_.x,_.y,_.z,E)}for(let C=0,L=M.length;C<L;++C){const x=M[C],E=x.start,H=x.count;for(let O=E,W=E+H;O<W;O+=3)b(t.getX(O+0)),b(t.getX(O+1)),b(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new U,a=new U,r=new U,o=new U,l=new U,c=new U,d=new U,h=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),d.subVectors(r,a),h.subVectors(i,a),d.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,a),h.subVectors(i,a),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*d;for(let m=0;m<d;m++)u[g++]=c[f++]}return new _n(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Qe,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(i[l]=d,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(e))}const a=t.morphAttributes;for(const c in a){const d=[],h=a[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gc=new me,Ti=new nd,_a=new bs,vc=new U,Ma=new U,ya=new U,Sa=new U,Hr=new U,Ea=new U,xc=new U,ba=new U;class dt extends Re{constructor(t=new Qe,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){Ea.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=o[l],h=a[l];d!==0&&(Hr.fromBufferAttribute(h,t),r?Ea.addScaledVector(Hr,d):Ea.addScaledVector(Hr.sub(e),d))}e.add(Ea)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(a),Ti.copy(t.ray).recast(t.near),!(_a.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(_a,vc)===null||Ti.origin.distanceToSquared(vc)>(t.far-t.near)**2))&&(gc.copy(a).invert(),Ti.copy(t.ray).applyMatrix4(gc),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const p=u[g],m=r[p.materialIndex],M=Math.max(p.start,f.start),_=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=M,A=_;y<A;y+=3){const w=o.getX(y),b=o.getX(y+1),C=o.getX(y+2);i=Ta(this,m,t,n,c,d,h,w,b,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const M=o.getX(p),_=o.getX(p+1),y=o.getX(p+2);i=Ta(this,r,t,n,c,d,h,M,_,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const p=u[g],m=r[p.materialIndex],M=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=M,A=_;y<A;y+=3){const w=y,b=y+1,C=y+2;i=Ta(this,m,t,n,c,d,h,w,b,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const M=p,_=p+1,y=p+2;i=Ta(this,r,t,n,c,d,h,M,_,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Mf(s,t,e,n,i,a,r,o){let l;if(t.side===Je?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,t.side===gi,o),l===null)return null;ba.copy(o),ba.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(ba);return c<e.near||c>e.far?null:{distance:c,point:ba.clone(),object:s}}function Ta(s,t,e,n,i,a,r,o,l,c){s.getVertexPosition(o,Ma),s.getVertexPosition(l,ya),s.getVertexPosition(c,Sa);const d=Mf(s,t,e,n,Ma,ya,Sa,xc);if(d){const h=new U;Rn.getBarycoord(xc,Ma,ya,Sa,h),i&&(d.uv=Rn.getInterpolatedAttribute(i,o,l,c,h,new se)),a&&(d.uv1=Rn.getInterpolatedAttribute(a,o,l,c,h,new se)),r&&(d.normal=Rn.getInterpolatedAttribute(r,o,l,c,h,new U),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new U,materialIndex:0};Rn.getNormal(Ma,ya,Sa,u.normal),d.face=u,d.barycoord=h}return d}class zt extends Qe{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,a,4),g("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(h,2));function g(v,p,m,M,_,y,A,w,b,C,L){const x=y/b,E=A/C,H=y/2,O=A/2,W=w/2,Z=b+1,V=C+1;let $=0,q=0;const ft=new U;for(let lt=0;lt<V;lt++){const pt=lt*E-O;for(let qt=0;qt<Z;qt++){const Yt=qt*x-H;ft[v]=Yt*M,ft[p]=pt*_,ft[m]=W,c.push(ft.x,ft.y,ft.z),ft[v]=0,ft[p]=0,ft[m]=w>0?1:-1,d.push(ft.x,ft.y,ft.z),h.push(qt/b),h.push(1-lt/C),$+=1}}for(let lt=0;lt<C;lt++)for(let pt=0;pt<b;pt++){const qt=u+pt+Z*lt,Yt=u+pt+Z*(lt+1),tt=u+(pt+1)+Z*(lt+1),rt=u+(pt+1)+Z*lt;l.push(qt,Yt,rt),l.push(Yt,tt,rt),q+=6}o.addGroup(f,q,L),f+=q,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function xs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ze(s){const t={};for(let e=0;e<s.length;e++){const n=xs(s[e]);for(const i in n)t[i]=n[i]}return t}function yf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function od(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Sf={clone:xs,merge:Ze};var Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xi extends Ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=yf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ld extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new U,_c=new se,Mc=new se;class nn extends ld{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,_c,Mc),e.subVectors(Mc,_c)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const es=-90,ns=1;class Tf extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new nn(es,ns,t,e);i.layers=this.layers,this.add(i);const a=new nn(es,ns,t,e);a.layers=this.layers,this.add(a);const r=new nn(es,ns,t,e);r.layers=this.layers,this.add(r);const o=new nn(es,ns,t,e);o.layers=this.layers,this.add(o);const l=new nn(es,ns,t,e);l.layers=this.layers,this.add(l);const c=new nn(es,ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class cd extends $e{constructor(t,e,n,i,a,r,o,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:ps,super(t,e,n,i,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wf extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new cd(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new zt(5,5,5),a=new xi({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:mi});a.uniforms.tEquirect.value=e;const r=new dt(i,a),o=e.minFilter;return e.minFilter===Ni&&(e.minFilter=An),new Tf(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}const Vr=new U,Af=new U,Rf=new te;class Pi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Vr.subVectors(n,e).cross(Af.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Vr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rf.getNormalMatrix(t),i=this.coplanarPoint(Vr).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new bs,wa=new U;class Ll{constructor(t=new Pi,e=new Pi,n=new Pi,i=new Pi,a=new Pi,r=new Pi){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){const n=this.planes,i=t.elements,a=i[0],r=i[1],o=i[2],l=i[3],c=i[4],d=i[5],h=i[6],u=i[7],f=i[8],g=i[9],v=i[10],p=i[11],m=i[12],M=i[13],_=i[14],y=i[15];if(n[0].setComponents(l-a,u-c,p-f,y-m).normalize(),n[1].setComponents(l+a,u+c,p+f,y+m).normalize(),n[2].setComponents(l+r,u+d,p+g,y+M).normalize(),n[3].setComponents(l-r,u-d,p-g,y-M).normalize(),n[4].setComponents(l-o,u-h,p-v,y-_).normalize(),e===Yn)n[5].setComponents(l+o,u+h,p+v,y+_).normalize();else if(e===Ja)n[5].setComponents(o,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(wa.x=i.normal.x>0?t.max.x:t.min.x,wa.y=i.normal.y>0?t.max.y:t.min.y,wa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hd(){let s=null,t=!1,e=null,n=null;function i(a,r){e(a,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Cf(s){const t=new WeakMap;function e(o,l){const c=o.array,d=o.usage,h=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];s.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}class Oe extends Qe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,d=l+1,h=t/o,u=e/l,f=[],g=[],v=[],p=[];for(let m=0;m<d;m++){const M=m*u-r;for(let _=0;_<c;_++){const y=_*h-a;g.push(y,-M,0),v.push(0,0,1),p.push(_/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){const _=M+c*m,y=M+c*(m+1),A=M+1+c*(m+1),w=M+1+c*m;f.push(_,y,w),f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.width,t.height,t.widthSegments,t.heightSegments)}}var Pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lf=`#ifdef USE_ALPHAHASH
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
#endif`,If=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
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
#endif`,Ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Wf=`#ifdef USE_BUMPMAP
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qf=`#define PI 3.141592653589793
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
} // validated`,tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ep=`vec3 transformedNormal = objectNormal;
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
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",op=`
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
}`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vp=`#ifdef USE_GRADIENTMAP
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
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ap=`PhysicalMaterial material;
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
#endif`,Rp=`struct PhysicalMaterial {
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
}`,Cp=`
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,Bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jp=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pm=`float getShadowMask() {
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
}`,mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pm=`uniform sampler2D t2D;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,Fm=`#define DISTANCE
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
}`,km=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`uniform float scale;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Wm=`uniform vec3 diffuse;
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
}`,qm=`#define LAMBERT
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
}`,Xm=`#define LAMBERT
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
}`,$m=`#define MATCAP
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
}`,Ym=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,Zm=`#define NORMAL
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
}`,jm=`#define PHONG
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
}`,Jm=`#define PHONG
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
}`,Qm=`#define STANDARD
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
}`,t0=`#define STANDARD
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
}`,e0=`#define TOON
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
}`,n0=`#define TOON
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
}`,i0=`uniform float size;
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
}`,s0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,r0=`uniform vec3 color;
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
}`,o0=`uniform float rotation;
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
}`,l0=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Pf,alphahash_pars_fragment:Lf,alphamap_fragment:If,alphamap_pars_fragment:Df,alphatest_fragment:Nf,alphatest_pars_fragment:Uf,aomap_fragment:Of,aomap_pars_fragment:Ff,batching_pars_vertex:kf,batching_vertex:zf,begin_vertex:Bf,beginnormal_vertex:Gf,bsdfs:Hf,iridescence_fragment:Vf,bumpmap_pars_fragment:Wf,clipping_planes_fragment:qf,clipping_planes_pars_fragment:Xf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:Yf,color_fragment:Kf,color_pars_fragment:Zf,color_pars_vertex:jf,color_vertex:Jf,common:Qf,cube_uv_reflection_fragment:tp,defaultnormal_vertex:ep,displacementmap_pars_vertex:np,displacementmap_vertex:ip,emissivemap_fragment:sp,emissivemap_pars_fragment:ap,colorspace_fragment:rp,colorspace_pars_fragment:op,envmap_fragment:lp,envmap_common_pars_fragment:cp,envmap_pars_fragment:hp,envmap_pars_vertex:dp,envmap_physical_pars_fragment:Sp,envmap_vertex:up,fog_vertex:fp,fog_pars_vertex:pp,fog_fragment:mp,fog_pars_fragment:gp,gradientmap_pars_fragment:vp,lightmap_pars_fragment:xp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:Mp,lights_pars_begin:yp,lights_toon_fragment:Ep,lights_toon_pars_fragment:bp,lights_phong_fragment:Tp,lights_phong_pars_fragment:wp,lights_physical_fragment:Ap,lights_physical_pars_fragment:Rp,lights_fragment_begin:Cp,lights_fragment_maps:Pp,lights_fragment_end:Lp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Dp,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Up,map_fragment:Op,map_pars_fragment:Fp,map_particle_fragment:kp,map_particle_pars_fragment:zp,metalnessmap_fragment:Bp,metalnessmap_pars_fragment:Gp,morphinstance_vertex:Hp,morphcolor_vertex:Vp,morphnormal_vertex:Wp,morphtarget_pars_vertex:qp,morphtarget_vertex:Xp,normal_fragment_begin:$p,normal_fragment_maps:Yp,normal_pars_fragment:Kp,normal_pars_vertex:Zp,normal_vertex:jp,normalmap_pars_fragment:Jp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:tm,clearcoat_pars_fragment:em,iridescence_pars_fragment:nm,opaque_fragment:im,packing:sm,premultiplied_alpha_fragment:am,project_vertex:rm,dithering_fragment:om,dithering_pars_fragment:lm,roughnessmap_fragment:cm,roughnessmap_pars_fragment:hm,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:um,shadowmap_vertex:fm,shadowmask_pars_fragment:pm,skinbase_vertex:mm,skinning_pars_vertex:gm,skinning_vertex:vm,skinnormal_vertex:xm,specularmap_fragment:_m,specularmap_pars_fragment:Mm,tonemapping_fragment:ym,tonemapping_pars_fragment:Sm,transmission_fragment:Em,transmission_pars_fragment:bm,uv_pars_fragment:Tm,uv_pars_vertex:wm,uv_vertex:Am,worldpos_vertex:Rm,background_vert:Cm,background_frag:Pm,backgroundCube_vert:Lm,backgroundCube_frag:Im,cube_vert:Dm,cube_frag:Nm,depth_vert:Um,depth_frag:Om,distanceRGBA_vert:Fm,distanceRGBA_frag:km,equirect_vert:zm,equirect_frag:Bm,linedashed_vert:Gm,linedashed_frag:Hm,meshbasic_vert:Vm,meshbasic_frag:Wm,meshlambert_vert:qm,meshlambert_frag:Xm,meshmatcap_vert:$m,meshmatcap_frag:Ym,meshnormal_vert:Km,meshnormal_frag:Zm,meshphong_vert:jm,meshphong_frag:Jm,meshphysical_vert:Qm,meshphysical_frag:t0,meshtoon_vert:e0,meshtoon_frag:n0,points_vert:i0,points_frag:s0,shadow_vert:a0,shadow_frag:r0,sprite_vert:o0,sprite_frag:l0},mt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},On={basic:{uniforms:Ze([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ze([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ze([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ze([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ze([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ze([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ze([mt.points,mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ze([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ze([mt.common,mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ze([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ze([mt.sprite,mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Ze([mt.common,mt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Ze([mt.lights,mt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};On.physical={uniforms:Ze([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const Aa={r:0,b:0,g:0},Ai=new zn,c0=new me;function h0(s,t,e,n,i,a,r){const o=new $t(0);let l=a===!0?0:1,c,d,h=null,u=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const y=g(M);y===null?m(o,l):y&&y.isColor&&(m(y,1),_=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(M,_){const y=g(_);y&&(y.isCubeTexture||y.mapping===rr)?(d===void 0&&(d=new dt(new zt(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:xs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),Ai.copy(_.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(c0.makeRotationFromEuler(Ai)),d.material.toneMapped=ue.getTransfer(y.colorSpace)!==ye,(h!==y||u!==y.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,h=y,u=y.version,f=s.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new dt(new Oe(2,2),new xi({name:"BackgroundMaterial",uniforms:xs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ue.getTransfer(y.colorSpace)!==ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,_){M.getRGB(Aa,od(s)),n.buffers.color.setClear(Aa.r,Aa.g,Aa.b,_,r)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(o,l)},render:v,addToRenderList:p}}function d0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let a=i,r=!1;function o(x,E,H,O,W){let Z=!1;const V=h(O,H,E);a!==V&&(a=V,c(a.object)),Z=f(x,O,H,W),Z&&g(x,O,H,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,y(x,E,H,O),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function d(x){return s.deleteVertexArray(x)}function h(x,E,H){const O=H.wireframe===!0;let W=n[x.id];W===void 0&&(W={},n[x.id]=W);let Z=W[E.id];Z===void 0&&(Z={},W[E.id]=Z);let V=Z[O];return V===void 0&&(V=u(l()),Z[O]=V),V}function u(x){const E=[],H=[],O=[];for(let W=0;W<e;W++)E[W]=0,H[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:H,attributeDivisors:O,object:x,attributes:{},index:null}}function f(x,E,H,O){const W=a.attributes,Z=E.attributes;let V=0;const $=H.getAttributes();for(const q in $)if($[q].location>=0){const lt=W[q];let pt=Z[q];if(pt===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(pt=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(pt=x.instanceColor)),lt===void 0||lt.attribute!==pt||pt&&lt.data!==pt.data)return!0;V++}return a.attributesNum!==V||a.index!==O}function g(x,E,H,O){const W={},Z=E.attributes;let V=0;const $=H.getAttributes();for(const q in $)if($[q].location>=0){let lt=Z[q];lt===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(lt=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(lt=x.instanceColor));const pt={};pt.attribute=lt,lt&&lt.data&&(pt.data=lt.data),W[q]=pt,V++}a.attributes=W,a.attributesNum=V,a.index=O}function v(){const x=a.newAttributes;for(let E=0,H=x.length;E<H;E++)x[E]=0}function p(x){m(x,0)}function m(x,E){const H=a.newAttributes,O=a.enabledAttributes,W=a.attributeDivisors;H[x]=1,O[x]===0&&(s.enableVertexAttribArray(x),O[x]=1),W[x]!==E&&(s.vertexAttribDivisor(x,E),W[x]=E)}function M(){const x=a.newAttributes,E=a.enabledAttributes;for(let H=0,O=E.length;H<O;H++)E[H]!==x[H]&&(s.disableVertexAttribArray(H),E[H]=0)}function _(x,E,H,O,W,Z,V){V===!0?s.vertexAttribIPointer(x,E,H,W,Z):s.vertexAttribPointer(x,E,H,O,W,Z)}function y(x,E,H,O){v();const W=O.attributes,Z=H.getAttributes(),V=E.defaultAttributeValues;for(const $ in Z){const q=Z[$];if(q.location>=0){let ft=W[$];if(ft===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(ft=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(ft=x.instanceColor)),ft!==void 0){const lt=ft.normalized,pt=ft.itemSize,qt=t.get(ft);if(qt===void 0)continue;const Yt=qt.buffer,tt=qt.type,rt=qt.bytesPerElement,bt=tt===s.INT||tt===s.UNSIGNED_INT||ft.gpuType===Sl;if(ft.isInterleavedBufferAttribute){const yt=ft.data,Gt=yt.stride,xt=ft.offset;if(yt.isInstancedInterleavedBuffer){for(let Xt=0;Xt<q.locationSize;Xt++)m(q.location+Xt,yt.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Xt=0;Xt<q.locationSize;Xt++)p(q.location+Xt);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let Xt=0;Xt<q.locationSize;Xt++)_(q.location+Xt,pt/q.locationSize,tt,lt,Gt*rt,(xt+pt/q.locationSize*Xt)*rt,bt)}else{if(ft.isInstancedBufferAttribute){for(let yt=0;yt<q.locationSize;yt++)m(q.location+yt,ft.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let yt=0;yt<q.locationSize;yt++)p(q.location+yt);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let yt=0;yt<q.locationSize;yt++)_(q.location+yt,pt/q.locationSize,tt,lt,pt*rt,pt/q.locationSize*yt*rt,bt)}}else if(V!==void 0){const lt=V[$];if(lt!==void 0)switch(lt.length){case 2:s.vertexAttrib2fv(q.location,lt);break;case 3:s.vertexAttrib3fv(q.location,lt);break;case 4:s.vertexAttrib4fv(q.location,lt);break;default:s.vertexAttrib1fv(q.location,lt)}}}}M()}function A(){C();for(const x in n){const E=n[x];for(const H in E){const O=E[H];for(const W in O)d(O[W].object),delete O[W];delete E[H]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;const E=n[x.id];for(const H in E){const O=E[H];for(const W in O)d(O[W].object),delete O[W];delete E[H]}delete n[x.id]}function b(x){for(const E in n){const H=n[E];if(H[x.id]===void 0)continue;const O=H[x.id];for(const W in O)d(O[W].object),delete O[W];delete H[x.id]}}function C(){L(),r=!0,a!==i&&(a=i,c(a.object))}function L(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function u0(s,t,e){let n;function i(c){n=c}function a(c,d){s.drawArrays(n,c,d),e.update(d,n,1)}function r(c,d,h){h!==0&&(s.drawArraysInstanced(n,c,d,h),e.update(d,n,h))}function o(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];e.update(f,n,1)}function l(c,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=d[v];for(let v=0;v<u.length;v++)e.update(g,n,u[v])}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function f0(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(b){return!(b!==Cn&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const C=b===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==jn&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==kn&&!C)}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const b=t.get("EXT_clip_control");b.clipControlEXT(b.LOWER_LEFT_EXT,b.ZERO_TO_ONE_EXT)}const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:A,maxSamples:w}}function p0(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new Pi,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||i;return i=u,n=h.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=s.get(h);if(!i||g===null||g.length===0||a&&!p)a?d(null):c();else{const M=a?0:n,_=M*4;let y=m.clippingState||null;l.value=y,y=d(g,u,_,f);for(let A=0;A!==_;++A)y[A]=e[A];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,g){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=f+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,y=f;_!==v;++_,y+=4)r.copy(h[_]).applyMatrix4(M,o),r.normal.toArray(p,y),p[y+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function m0(s){let t=new WeakMap;function e(r,o){return o===Ro?r.mapping=ps:o===Co&&(r.mapping=ms),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Ro||o===Co)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new wf(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class Il extends ld{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const os=4,yc=[.125,.215,.35,.446,.526,.582],Di=20,Wr=new Il,Sc=new $t;let qr=null,Xr=0,$r=0,Yr=!1;const Li=(1+Math.sqrt(5))/2,is=1/Li,Ec=[new U(-Li,is,0),new U(Li,is,0),new U(-is,0,Li),new U(is,0,Li),new U(0,Li,-is),new U(0,Li,is),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class bc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){qr=this._renderer.getRenderTarget(),Xr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qr,Xr,$r),this._renderer.xr.enabled=Yr,t.scissorTest=!1,Ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ps||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qr=this._renderer.getRenderTarget(),Xr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:Qs,format:Cn,colorSpace:Jn,depthBuffer:!1},i=Tc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tc(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=g0(a)),this._blurMaterial=v0(a,t,e)}return i}_compileMaterial(t){const e=new dt(this._lodPlanes[0],t);this._renderer.compile(e,Wr)}_sceneToCubeUV(t,e,n,i){const o=new nn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Sc),d.toneMapping=Kn,d.autoClear=!1;const f=new De({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new dt(new zt,f);let v=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,v=!0):(f.color.copy(Sc),v=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):M===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const _=this._cubeSize;Ra(i,M*_,m>2?_:0,_,_),d.setRenderTarget(i),v&&d.render(g,o),d.render(t,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ps||t.mapping===ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ac()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wc());const a=i?this._cubemapMaterial:this._equirectMaterial,r=new dt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Ra(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Wr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Ec[(i-a-1)%Ec.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",a),this._halfBlur(r,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new dt(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Di-1),v=a/g,p=isFinite(a)?1+Math.floor(d*v):Di;p>Di&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Di}`);const m=[];let M=0;for(let b=0;b<Di;++b){const C=b/v,L=Math.exp(-C*C/2);m.push(L),b===0?M+=L:b<p&&(M+=2*L)}for(let b=0;b<m.length;b++)m[b]=m[b]/M;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;const y=this._sizeLods[i],A=3*y*(i>_-os?i-_+os:0),w=4*(this._cubeSize-y);Ra(e,A,w,3*y,2*y),l.setRenderTarget(e),l.render(h,Wr)}}function g0(s){const t=[],e=[],n=[];let i=s;const a=s-os+1+yc.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);e.push(o);let l=1/o;r>s-os?l=yc[r-s+os-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,v=3,p=2,m=1,M=new Float32Array(v*g*f),_=new Float32Array(p*g*f),y=new Float32Array(m*g*f);for(let w=0;w<f;w++){const b=w%3*2/3-1,C=w>2?0:-1,L=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];M.set(L,v*g*w),_.set(u,p*g*w);const x=[w,w,w,w,w,w];y.set(x,m*g*w)}const A=new Qe;A.setAttribute("position",new _n(M,v)),A.setAttribute("uv",new _n(_,p)),A.setAttribute("faceIndex",new _n(y,m)),t.push(A),i>os&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Tc(s,t,e){const n=new vi(s,t,e);return n.texture.mapping=rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ra(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function v0(s,t,e){const n=new Float32Array(Di),i=new U(0,1,0);return new xi({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function wc(){return new xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Ac(){return new xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Dl(){return`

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
	`}function x0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ro||l===Co,d=l===ps||l===ms;if(c||d){let h=t.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new bc(s)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||d&&f&&i(f)?(e===null&&(e=new bc(s)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function i(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function _0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Wa("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function M0(s,t,e,n){const i={},a=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}u.removeEventListener("dispose",r),delete i[u.id];const f=a.get(u);f&&(t.remove(f),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(h,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const g in u)t.update(u[g],s.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],s.ARRAY_BUFFER)}}function c(h){const u=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let _=0,y=M.length;_<y;_+=3){const A=M[_+0],w=M[_+1],b=M[_+2];u.push(A,w,w,b,b,A)}}else if(g!==void 0){const M=g.array;v=g.version;for(let _=0,y=M.length/3-1;_<y;_+=3){const A=_+0,w=_+1,b=_+2;u.push(A,w,w,b,b,A)}}else return;const p=new(Qh(u)?rd:ad)(u,1);p.version=v;const m=a.get(h);m&&t.remove(m),a.set(h,p)}function d(h){const u=a.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function y0(s,t,e){let n;function i(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,f){s.drawElements(n,f,a,u*r),e.update(f,n,1)}function c(u,f,g){g!==0&&(s.drawElementsInstanced(n,f,a,u*r,g),e.update(f,n,g))}function d(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function h(u,f,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)c(u[m]/r,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,a,u,0,v,0,g);let m=0;for(let M=0;M<g;M++)m+=f[M];for(let M=0;M<v.length;M++)e.update(m,n,v[M])}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function S0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function E0(s,t,e){const n=new WeakMap,i=new pe;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let x=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),p===!0&&(y=3);let A=o.attributes.position.count*y,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const b=new Float32Array(A*w*4*h),C=new ed(b,A,w,h);C.type=kn,C.needsUpdate=!0;const L=y*4;for(let E=0;E<h;E++){const H=m[E],O=M[E],W=_[E],Z=A*w*4*E;for(let V=0;V<H.count;V++){const $=V*L;g===!0&&(i.fromBufferAttribute(H,V),b[Z+$+0]=i.x,b[Z+$+1]=i.y,b[Z+$+2]=i.z,b[Z+$+3]=0),v===!0&&(i.fromBufferAttribute(O,V),b[Z+$+4]=i.x,b[Z+$+5]=i.y,b[Z+$+6]=i.z,b[Z+$+7]=0),p===!0&&(i.fromBufferAttribute(W,V),b[Z+$+8]=i.x,b[Z+$+9]=i.y,b[Z+$+10]=i.z,b[Z+$+11]=W.itemSize===4?i.w:1)}}u={count:h,texture:C,size:new se(A,w)},n.set(o,u),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function b0(s,t,e,n){let i=new WeakMap;function a(l){const c=n.render.frame,d=l.geometry,h=t.get(l,d);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return h}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}class dd extends $e{constructor(t,e,n,i,a,r,o,l,c,d=hs){if(d!==hs&&d!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===hs&&(n=ki),n===void 0&&d===vs&&(n=gs),super(null,i,a,r,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ee,this.minFilter=l!==void 0?l:Ee,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const ud=new $e,Rc=new dd(1,1),fd=new ed,pd=new hf,md=new cd,Cc=[],Pc=[],Lc=new Float32Array(16),Ic=new Float32Array(9),Dc=new Float32Array(4);function ws(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=Cc[i];if(a===void 0&&(a=new Float32Array(i),Cc[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function Fe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ke(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function lr(s,t){let e=Pc[t];e===void 0&&(e=new Int32Array(t),Pc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function T0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function w0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2fv(this.addr,t),ke(e,t)}}function A0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;s.uniform3fv(this.addr,t),ke(e,t)}}function R0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4fv(this.addr,t),ke(e,t)}}function C0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;Dc.set(n),s.uniformMatrix2fv(this.addr,!1,Dc),ke(e,n)}}function P0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;Ic.set(n),s.uniformMatrix3fv(this.addr,!1,Ic),ke(e,n)}}function L0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;Lc.set(n),s.uniformMatrix4fv(this.addr,!1,Lc),ke(e,n)}}function I0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function D0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2iv(this.addr,t),ke(e,t)}}function N0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;s.uniform3iv(this.addr,t),ke(e,t)}}function U0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4iv(this.addr,t),ke(e,t)}}function O0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function F0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2uiv(this.addr,t),ke(e,t)}}function k0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;s.uniform3uiv(this.addr,t),ke(e,t)}}function z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4uiv(this.addr,t),ke(e,t)}}function B0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(Rc.compareFunction=Jh,a=Rc):a=ud,e.setTexture2D(t||a,i)}function G0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||pd,i)}function H0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||md,i)}function V0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||fd,i)}function W0(s){switch(s){case 5126:return T0;case 35664:return w0;case 35665:return A0;case 35666:return R0;case 35674:return C0;case 35675:return P0;case 35676:return L0;case 5124:case 35670:return I0;case 35667:case 35671:return D0;case 35668:case 35672:return N0;case 35669:case 35673:return U0;case 5125:return O0;case 36294:return F0;case 36295:return k0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return V0}}function q0(s,t){s.uniform1fv(this.addr,t)}function X0(s,t){const e=ws(t,this.size,2);s.uniform2fv(this.addr,e)}function $0(s,t){const e=ws(t,this.size,3);s.uniform3fv(this.addr,e)}function Y0(s,t){const e=ws(t,this.size,4);s.uniform4fv(this.addr,e)}function K0(s,t){const e=ws(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Z0(s,t){const e=ws(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function j0(s,t){const e=ws(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function J0(s,t){s.uniform1iv(this.addr,t)}function Q0(s,t){s.uniform2iv(this.addr,t)}function tg(s,t){s.uniform3iv(this.addr,t)}function eg(s,t){s.uniform4iv(this.addr,t)}function ng(s,t){s.uniform1uiv(this.addr,t)}function ig(s,t){s.uniform2uiv(this.addr,t)}function sg(s,t){s.uniform3uiv(this.addr,t)}function ag(s,t){s.uniform4uiv(this.addr,t)}function rg(s,t,e){const n=this.cache,i=t.length,a=lr(e,i);Fe(n,a)||(s.uniform1iv(this.addr,a),ke(n,a));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||ud,a[r])}function og(s,t,e){const n=this.cache,i=t.length,a=lr(e,i);Fe(n,a)||(s.uniform1iv(this.addr,a),ke(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||pd,a[r])}function lg(s,t,e){const n=this.cache,i=t.length,a=lr(e,i);Fe(n,a)||(s.uniform1iv(this.addr,a),ke(n,a));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||md,a[r])}function cg(s,t,e){const n=this.cache,i=t.length,a=lr(e,i);Fe(n,a)||(s.uniform1iv(this.addr,a),ke(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||fd,a[r])}function hg(s){switch(s){case 5126:return q0;case 35664:return X0;case 35665:return $0;case 35666:return Y0;case 35674:return K0;case 35675:return Z0;case 35676:return j0;case 5124:case 35670:return J0;case 35667:case 35671:return Q0;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}class dg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=W0(e.type)}}class ug{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hg(e.type)}}class fg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const Kr=/(\w+)(\])?(\[|\.)?/g;function Nc(s,t){s.seq.push(t),s.map[t.id]=t}function pg(s,t,e){const n=s.name,i=n.length;for(Kr.lastIndex=0;;){const a=Kr.exec(n),r=Kr.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){Nc(e,c===void 0?new dg(o,s,t):new ug(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new fg(o),Nc(e,h)),e=h}}}class qa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),r=t.getUniformLocation(e,a.name);pg(a,r,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Uc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const mg=37297;let gg=0;function vg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}function xg(s){const t=ue.getPrimaries(ue.workingColorSpace),e=ue.getPrimaries(s);let n;switch(t===e?n="":t===ja&&e===Za?n="LinearDisplayP3ToLinearSRGB":t===Za&&e===ja&&(n="LinearSRGBToLinearDisplayP3"),s){case Jn:case or:return[n,"LinearTransferOETF"];case mn:case Cl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Oc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+vg(s.getShaderSource(t),r)}else return i}function _g(s,t){const e=xg(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Mg(s,t){let e;switch(t){case Mu:e="Linear";break;case yu:e="Reinhard";break;case Su:e="Cineon";break;case Eu:e="ACESFilmic";break;case Tu:e="AgX";break;case wu:e="Neutral";break;case bu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ca=new U;function yg(){ue.getLuminanceCoefficients(Ca);const s=Ca.x.toFixed(4),t=Ca.y.toFixed(4),e=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function Eg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function Gs(s){return s!==""}function Fc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(s){return s.replace(Tg,Ag)}const wg=new Map;function Ag(s,t){let e=Qt[t];if(e===void 0){const n=wg.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return il(e)}const Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zc(s){return s.replace(Rg,Cg)}function Cg(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Bc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Pg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Bh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Qd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function Lg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ps:case ms:t="ENVMAP_TYPE_CUBE";break;case rr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ig(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ms&&(t="ENVMAP_MODE_REFRACTION"),t}function Dg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case yl:t="ENVMAP_BLENDING_MULTIPLY";break;case xu:t="ENVMAP_BLENDING_MIX";break;case _u:t="ENVMAP_BLENDING_ADD";break}return t}function Ng(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ug(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Pg(e),c=Lg(e),d=Ig(e),h=Dg(e),u=Ng(e),f=Sg(e),g=Eg(a),v=i.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gs).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gs).join(`
`),m.length>0&&(m+=`
`)):(p=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),m=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?Mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,_g("linearToOutputTexel",e.outputColorSpace),yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),r=il(r),r=Fc(r,e),r=kc(r,e),o=il(o),o=Fc(o,e),o=kc(o,e),r=zc(r),o=zc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=M+p+r,y=M+m+o,A=Uc(i,i.VERTEX_SHADER,_),w=Uc(i,i.FRAGMENT_SHADER,y);i.attachShader(v,A),i.attachShader(v,w),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function b(E){if(s.debug.checkShaderErrors){const H=i.getProgramInfoLog(v).trim(),O=i.getShaderInfoLog(A).trim(),W=i.getShaderInfoLog(w).trim();let Z=!0,V=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,A,w);else{const $=Oc(i,A,"vertex"),q=Oc(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+H+`
`+$+`
`+q)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||W==="")&&(V=!1);V&&(E.diagnostics={runnable:Z,programLog:H,vertexShader:{log:O,prefix:p},fragmentShader:{log:W,prefix:m}})}i.deleteShader(A),i.deleteShader(w),C=new qa(i,v),L=bg(i,v)}let C;this.getUniforms=function(){return C===void 0&&b(this),C};let L;this.getAttributes=function(){return L===void 0&&b(this),L};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(v,mg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=w,this}let Og=0;class Fg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new kg(t),e.set(t,n)),n}}class kg{constructor(t){this.id=Og++,this.code=t,this.usedTimes=0}}function zg(s,t,e,n,i,a,r){const o=new id,l=new Fg,c=new Set,d=[],h=i.logarithmicDepthBuffer,u=i.reverseDepthBuffer,f=i.vertexTextures;let g=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,E,H,O,W){const Z=O.fog,V=W.geometry,$=x.isMeshStandardMaterial?O.environment:null,q=(x.isMeshStandardMaterial?e:t).get(x.envMap||$),ft=q&&q.mapping===rr?q.image.height:null,lt=v[x.type];x.precision!==null&&(g=i.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));const pt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,qt=pt!==void 0?pt.length:0;let Yt=0;V.morphAttributes.position!==void 0&&(Yt=1),V.morphAttributes.normal!==void 0&&(Yt=2),V.morphAttributes.color!==void 0&&(Yt=3);let tt,rt,bt,yt;if(lt){const He=On[lt];tt=He.vertexShader,rt=He.fragmentShader}else tt=x.vertexShader,rt=x.fragmentShader,l.update(x),bt=l.getVertexShaderID(x),yt=l.getFragmentShaderID(x);const Gt=s.getRenderTarget(),xt=W.isInstancedMesh===!0,Xt=W.isBatchedMesh===!0,Ct=!!x.map,Kt=!!x.matcap,D=!!q,ve=!!x.aoMap,Zt=!!x.lightMap,Jt=!!x.bumpMap,Ot=!!x.normalMap,gt=!!x.displacementMap,Nt=!!x.emissiveMap,R=!!x.metalnessMap,S=!!x.roughnessMap,P=x.anisotropy>0,z=x.clearcoat>0,j=x.dispersion>0,B=x.iridescence>0,ot=x.sheen>0,nt=x.transmission>0,ht=P&&!!x.anisotropyMap,Ft=z&&!!x.clearcoatMap,st=z&&!!x.clearcoatNormalMap,_t=z&&!!x.clearcoatRoughnessMap,kt=B&&!!x.iridescenceMap,Bt=B&&!!x.iridescenceThicknessMap,Tt=ot&&!!x.sheenColorMap,ne=ot&&!!x.sheenRoughnessMap,Ht=!!x.specularMap,fe=!!x.specularColorMap,F=!!x.specularIntensityMap,St=nt&&!!x.transmissionMap,J=nt&&!!x.thicknessMap,et=!!x.gradientMap,vt=!!x.alphaMap,Et=x.alphaTest>0,ae=!!x.alphaHash,Te=!!x.extensions;let Ge=Kn;x.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(Ge=s.toneMapping);const oe={shaderID:lt,shaderType:x.type,shaderName:x.name,vertexShader:tt,fragmentShader:rt,defines:x.defines,customVertexShaderID:bt,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:Xt,batchingColor:Xt&&W._colorsTexture!==null,instancing:xt,instancingColor:xt&&W.instanceColor!==null,instancingMorph:xt&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Gt===null?s.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:Jn,alphaToCoverage:!!x.alphaToCoverage,map:Ct,matcap:Kt,envMap:D,envMapMode:D&&q.mapping,envMapCubeUVHeight:ft,aoMap:ve,lightMap:Zt,bumpMap:Jt,normalMap:Ot,displacementMap:f&&gt,emissiveMap:Nt,normalMapObjectSpace:Ot&&x.normalMapType===Pu,normalMapTangentSpace:Ot&&x.normalMapType===jh,metalnessMap:R,roughnessMap:S,anisotropy:P,anisotropyMap:ht,clearcoat:z,clearcoatMap:Ft,clearcoatNormalMap:st,clearcoatRoughnessMap:_t,dispersion:j,iridescence:B,iridescenceMap:kt,iridescenceThicknessMap:Bt,sheen:ot,sheenColorMap:Tt,sheenRoughnessMap:ne,specularMap:Ht,specularColorMap:fe,specularIntensityMap:F,transmission:nt,transmissionMap:St,thicknessMap:J,gradientMap:et,opaque:x.transparent===!1&&x.blending===cs&&x.alphaToCoverage===!1,alphaMap:vt,alphaTest:Et,alphaHash:ae,combine:x.combine,mapUv:Ct&&p(x.map.channel),aoMapUv:ve&&p(x.aoMap.channel),lightMapUv:Zt&&p(x.lightMap.channel),bumpMapUv:Jt&&p(x.bumpMap.channel),normalMapUv:Ot&&p(x.normalMap.channel),displacementMapUv:gt&&p(x.displacementMap.channel),emissiveMapUv:Nt&&p(x.emissiveMap.channel),metalnessMapUv:R&&p(x.metalnessMap.channel),roughnessMapUv:S&&p(x.roughnessMap.channel),anisotropyMapUv:ht&&p(x.anisotropyMap.channel),clearcoatMapUv:Ft&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:st&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ne&&p(x.sheenRoughnessMap.channel),specularMapUv:Ht&&p(x.specularMap.channel),specularColorMapUv:fe&&p(x.specularColorMap.channel),specularIntensityMapUv:F&&p(x.specularIntensityMap.channel),transmissionMapUv:St&&p(x.transmissionMap.channel),thicknessMapUv:J&&p(x.thicknessMap.channel),alphaMapUv:vt&&p(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ot||P),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!V.attributes.uv&&(Ct||vt),fog:!!Z,useFog:x.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:u,skinning:W.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:qt,morphTextureStride:Yt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Ct&&x.map.isVideoTexture===!0&&ue.getTransfer(x.map.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ce,flipSided:x.side===Je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Te&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&x.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return oe.vertexUv1s=c.has(1),oe.vertexUv2s=c.has(2),oe.vertexUv3s=c.has(3),c.clear(),oe}function M(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const H in x.defines)E.push(H),E.push(x.defines[H]);return x.isRawShaderMaterial===!1&&(_(E,x),y(E,x),E.push(s.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function _(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function y(x,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.alphaToCoverage&&o.enable(20),x.push(o.mask)}function A(x){const E=v[x.type];let H;if(E){const O=On[E];H=Sf.clone(O.uniforms)}else H=x.uniforms;return H}function w(x,E){let H;for(let O=0,W=d.length;O<W;O++){const Z=d[O];if(Z.cacheKey===E){H=Z,++H.usedTimes;break}}return H===void 0&&(H=new Ug(s,E,x,a),d.push(H)),H}function b(x){if(--x.usedTimes===0){const E=d.indexOf(x);d[E]=d[d.length-1],d.pop(),x.destroy()}}function C(x){l.remove(x)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:A,acquireProgram:w,releaseProgram:b,releaseShaderCache:C,programs:d,dispose:L}}function Bg(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function Gg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Gc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Hc(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(h,u,f,g,v,p){let m=s[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},s[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=v,m.group=p),t++,m}function o(h,u,f,g,v,p){const m=r(h,u,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(h,u,f,g,v,p){const m=r(h,u,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(h,u){e.length>1&&e.sort(h||Gg),n.length>1&&n.sort(u||Gc),i.length>1&&i.sort(u||Gc)}function d(){for(let h=t,u=s.length;h<u;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:o,unshift:l,finish:d,sort:c}}function Hg(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new Hc,s.set(n,[r])):i>=a.length?(r=new Hc,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Vg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new $t};break;case"SpotLight":e={position:new U,direction:new U,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Wg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let qg=0;function Xg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function $g(s){const t=new Vg,e=Wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,a=new me,r=new me;function o(c){let d=0,h=0,u=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,M=0,_=0,y=0,A=0,w=0,b=0;c.sort(Xg);for(let L=0,x=c.length;L<x;L++){const E=c[L],H=E.color,O=E.intensity,W=E.distance,Z=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=H.r*O,h+=H.g*O,u+=H.b*O;else if(E.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(E.sh.coefficients[V],O);b++}else if(E.isDirectionalLight){const V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const $=E.shadow,q=e.get(E);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=E.shadow.matrix,M++}n.directional[f]=V,f++}else if(E.isSpotLight){const V=t.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(H).multiplyScalar(O),V.distance=W,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,n.spot[v]=V;const $=E.shadow;if(E.map&&(n.spotLightMap[A]=E.map,A++,$.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[v]=$.matrix,E.castShadow){const q=e.get(E);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=Z,y++}v++}else if(E.isRectAreaLight){const V=t.get(E);V.color.copy(H).multiplyScalar(O),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),n.rectArea[p]=V,p++}else if(E.isPointLight){const V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){const $=E.shadow,q=e.get(E);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,q.shadowCameraNear=$.camera.near,q.shadowCameraFar=$.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=E.shadow.matrix,_++}n.point[g]=V,g++}else if(E.isHemisphereLight){const V=t.get(E);V.skyColor.copy(E.color).multiplyScalar(O),V.groundColor.copy(E.groundColor).multiplyScalar(O),n.hemi[m]=V,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==M||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==A||C.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=M,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=A,C.numLightProbes=b,n.version=qg++)}function l(c,d){let h=0,u=0,f=0,g=0,v=0;const p=d.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const _=c[m];if(_.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),h++}else if(_.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),f++}else if(_.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),r.identity(),a.copy(_.matrixWorld),a.premultiply(p),r.extractRotation(a),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(_.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),u++}else if(_.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function Vc(s){const t=new $g(s),e=[],n=[];function i(d){c.camera=d,e.length=0,n.length=0}function a(d){e.push(d)}function r(d){n.push(d)}function o(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function Yg(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new Vc(s),t.set(i,[o])):a>=r.length?(o=new Vc(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Kg extends Ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Zg extends Ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jg=`uniform sampler2D shadow_pass;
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
}`;function Qg(s,t,e){let n=new Ll;const i=new se,a=new se,r=new pe,o=new Kg({depthPacking:Cu}),l=new Zg,c={},d=e.maxTextureSize,h={[gi]:Je,[Je]:gi,[Ce]:Ce},u=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:jg,fragmentShader:Jg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Qe;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new dt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bh;let m=this.type;this.render=function(w,b,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const L=s.getRenderTarget(),x=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),H=s.state;H.setBlending(mi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const O=m!==Xn&&this.type===Xn,W=m===Xn&&this.type!==Xn;for(let Z=0,V=w.length;Z<V;Z++){const $=w[Z],q=$.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const ft=q.getFrameExtents();if(i.multiply(ft),a.copy(q.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/ft.x),i.x=a.x*ft.x,q.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/ft.y),i.y=a.y*ft.y,q.mapSize.y=a.y)),q.map===null||O===!0||W===!0){const pt=this.type!==Xn?{minFilter:Ee,magFilter:Ee}:{};q.map!==null&&q.map.dispose(),q.map=new vi(i.x,i.y,pt),q.map.texture.name=$.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();const lt=q.getViewportCount();for(let pt=0;pt<lt;pt++){const qt=q.getViewport(pt);r.set(a.x*qt.x,a.y*qt.y,a.x*qt.z,a.y*qt.w),H.viewport(r),q.updateMatrices($,pt),n=q.getFrustum(),y(b,C,q.camera,$,this.type)}q.isPointLightShadow!==!0&&this.type===Xn&&M(q,C),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(L,x,E)};function M(w,b){const C=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vi(i.x,i.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(b,null,C,u,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(b,null,C,f,v,null)}function _(w,b,C,L){let x=null;const E=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)x=E;else if(x=C.isPointLight===!0?l:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const H=x.uuid,O=b.uuid;let W=c[H];W===void 0&&(W={},c[H]=W);let Z=W[O];Z===void 0&&(Z=x.clone(),W[O]=Z,b.addEventListener("dispose",A)),x=Z}if(x.visible=b.visible,x.wireframe=b.wireframe,L===Xn?x.side=b.shadowSide!==null?b.shadowSide:b.side:x.side=b.shadowSide!==null?b.shadowSide:h[b.side],x.alphaMap=b.alphaMap,x.alphaTest=b.alphaTest,x.map=b.map,x.clipShadows=b.clipShadows,x.clippingPlanes=b.clippingPlanes,x.clipIntersection=b.clipIntersection,x.displacementMap=b.displacementMap,x.displacementScale=b.displacementScale,x.displacementBias=b.displacementBias,x.wireframeLinewidth=b.wireframeLinewidth,x.linewidth=b.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const H=s.properties.get(x);H.light=C}return x}function y(w,b,C,L,x){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Xn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const O=t.update(w),W=w.material;if(Array.isArray(W)){const Z=O.groups;for(let V=0,$=Z.length;V<$;V++){const q=Z[V],ft=W[q.materialIndex];if(ft&&ft.visible){const lt=_(w,ft,L,x);w.onBeforeShadow(s,w,b,C,O,lt,q),s.renderBufferDirect(C,null,O,lt,w,q),w.onAfterShadow(s,w,b,C,O,lt,q)}}}else if(W.visible){const Z=_(w,W,L,x);w.onBeforeShadow(s,w,b,C,O,Z,null),s.renderBufferDirect(C,null,O,Z,w,null),w.onAfterShadow(s,w,b,C,O,Z,null)}}const H=w.children;for(let O=0,W=H.length;O<W;O++)y(H[O],b,C,L,x)}function A(w){w.target.removeEventListener("dispose",A);for(const C in c){const L=c[C],x=w.target.uuid;x in L&&(L[x].dispose(),delete L[x])}}}const t1={[yo]:So,[Eo]:wo,[bo]:Ao,[fs]:To,[So]:yo,[wo]:Eo,[Ao]:bo,[To]:fs};function e1(s){function t(){let F=!1;const St=new pe;let J=null;const et=new pe(0,0,0,0);return{setMask:function(vt){J!==vt&&!F&&(s.colorMask(vt,vt,vt,vt),J=vt)},setLocked:function(vt){F=vt},setClear:function(vt,Et,ae,Te,Ge){Ge===!0&&(vt*=Te,Et*=Te,ae*=Te),St.set(vt,Et,ae,Te),et.equals(St)===!1&&(s.clearColor(vt,Et,ae,Te),et.copy(St))},reset:function(){F=!1,J=null,et.set(-1,0,0,0)}}}function e(){let F=!1,St=!1,J=null,et=null,vt=null;return{setReversed:function(Et){St=Et},setTest:function(Et){Et?bt(s.DEPTH_TEST):yt(s.DEPTH_TEST)},setMask:function(Et){J!==Et&&!F&&(s.depthMask(Et),J=Et)},setFunc:function(Et){if(St&&(Et=t1[Et]),et!==Et){switch(Et){case yo:s.depthFunc(s.NEVER);break;case So:s.depthFunc(s.ALWAYS);break;case Eo:s.depthFunc(s.LESS);break;case fs:s.depthFunc(s.LEQUAL);break;case bo:s.depthFunc(s.EQUAL);break;case To:s.depthFunc(s.GEQUAL);break;case wo:s.depthFunc(s.GREATER);break;case Ao:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=Et}},setLocked:function(Et){F=Et},setClear:function(Et){vt!==Et&&(s.clearDepth(Et),vt=Et)},reset:function(){F=!1,J=null,et=null,vt=null}}}function n(){let F=!1,St=null,J=null,et=null,vt=null,Et=null,ae=null,Te=null,Ge=null;return{setTest:function(oe){F||(oe?bt(s.STENCIL_TEST):yt(s.STENCIL_TEST))},setMask:function(oe){St!==oe&&!F&&(s.stencilMask(oe),St=oe)},setFunc:function(oe,He,ln){(J!==oe||et!==He||vt!==ln)&&(s.stencilFunc(oe,He,ln),J=oe,et=He,vt=ln)},setOp:function(oe,He,ln){(Et!==oe||ae!==He||Te!==ln)&&(s.stencilOp(oe,He,ln),Et=oe,ae=He,Te=ln)},setLocked:function(oe){F=oe},setClear:function(oe){Ge!==oe&&(s.clearStencil(oe),Ge=oe)},reset:function(){F=!1,St=null,J=null,et=null,vt=null,Et=null,ae=null,Te=null,Ge=null}}}const i=new t,a=new e,r=new n,o=new WeakMap,l=new WeakMap;let c={},d={},h=new WeakMap,u=[],f=null,g=!1,v=null,p=null,m=null,M=null,_=null,y=null,A=null,w=new $t(0,0,0),b=0,C=!1,L=null,x=null,E=null,H=null,O=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,V=0;const $=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec($)[1]),Z=V>=1):$.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Z=V>=2);let q=null,ft={};const lt=s.getParameter(s.SCISSOR_BOX),pt=s.getParameter(s.VIEWPORT),qt=new pe().fromArray(lt),Yt=new pe().fromArray(pt);function tt(F,St,J,et){const vt=new Uint8Array(4),Et=s.createTexture();s.bindTexture(F,Et),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ae=0;ae<J;ae++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(St,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(St+ae,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return Et}const rt={};rt[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),rt[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),rt[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),a.setClear(1),r.setClear(0),bt(s.DEPTH_TEST),a.setFunc(fs),Zt(!1),Jt(Zl),bt(s.CULL_FACE),D(mi);function bt(F){c[F]!==!0&&(s.enable(F),c[F]=!0)}function yt(F){c[F]!==!1&&(s.disable(F),c[F]=!1)}function Gt(F,St){return d[F]!==St?(s.bindFramebuffer(F,St),d[F]=St,F===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=St),F===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=St),!0):!1}function xt(F,St){let J=u,et=!1;if(F){J=h.get(St),J===void 0&&(J=[],h.set(St,J));const vt=F.textures;if(J.length!==vt.length||J[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,ae=vt.length;Et<ae;Et++)J[Et]=s.COLOR_ATTACHMENT0+Et;J.length=vt.length,et=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,et=!0);et&&s.drawBuffers(J)}function Xt(F){return f!==F?(s.useProgram(F),f=F,!0):!1}const Ct={[Ii]:s.FUNC_ADD,[eu]:s.FUNC_SUBTRACT,[nu]:s.FUNC_REVERSE_SUBTRACT};Ct[iu]=s.MIN,Ct[su]=s.MAX;const Kt={[au]:s.ZERO,[ru]:s.ONE,[ou]:s.SRC_COLOR,[_o]:s.SRC_ALPHA,[fu]:s.SRC_ALPHA_SATURATE,[du]:s.DST_COLOR,[cu]:s.DST_ALPHA,[lu]:s.ONE_MINUS_SRC_COLOR,[Mo]:s.ONE_MINUS_SRC_ALPHA,[uu]:s.ONE_MINUS_DST_COLOR,[hu]:s.ONE_MINUS_DST_ALPHA,[pu]:s.CONSTANT_COLOR,[mu]:s.ONE_MINUS_CONSTANT_COLOR,[gu]:s.CONSTANT_ALPHA,[vu]:s.ONE_MINUS_CONSTANT_ALPHA};function D(F,St,J,et,vt,Et,ae,Te,Ge,oe){if(F===mi){g===!0&&(yt(s.BLEND),g=!1);return}if(g===!1&&(bt(s.BLEND),g=!0),F!==tu){if(F!==v||oe!==C){if((p!==Ii||_!==Ii)&&(s.blendEquation(s.FUNC_ADD),p=Ii,_=Ii),oe)switch(F){case cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jl:s.blendFunc(s.ONE,s.ONE);break;case Jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ql:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ql:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}m=null,M=null,y=null,A=null,w.set(0,0,0),b=0,v=F,C=oe}return}vt=vt||St,Et=Et||J,ae=ae||et,(St!==p||vt!==_)&&(s.blendEquationSeparate(Ct[St],Ct[vt]),p=St,_=vt),(J!==m||et!==M||Et!==y||ae!==A)&&(s.blendFuncSeparate(Kt[J],Kt[et],Kt[Et],Kt[ae]),m=J,M=et,y=Et,A=ae),(Te.equals(w)===!1||Ge!==b)&&(s.blendColor(Te.r,Te.g,Te.b,Ge),w.copy(Te),b=Ge),v=F,C=!1}function ve(F,St){F.side===Ce?yt(s.CULL_FACE):bt(s.CULL_FACE);let J=F.side===Je;St&&(J=!J),Zt(J),F.blending===cs&&F.transparent===!1?D(mi):D(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),i.setMask(F.colorWrite);const et=F.stencilWrite;r.setTest(et),et&&(r.setMask(F.stencilWriteMask),r.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),r.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),gt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?bt(s.SAMPLE_ALPHA_TO_COVERAGE):yt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(F){L!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),L=F)}function Jt(F){F!==jd?(bt(s.CULL_FACE),F!==x&&(F===Zl?s.cullFace(s.BACK):F===Jd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):yt(s.CULL_FACE),x=F}function Ot(F){F!==E&&(Z&&s.lineWidth(F),E=F)}function gt(F,St,J){F?(bt(s.POLYGON_OFFSET_FILL),(H!==St||O!==J)&&(s.polygonOffset(St,J),H=St,O=J)):yt(s.POLYGON_OFFSET_FILL)}function Nt(F){F?bt(s.SCISSOR_TEST):yt(s.SCISSOR_TEST)}function R(F){F===void 0&&(F=s.TEXTURE0+W-1),q!==F&&(s.activeTexture(F),q=F)}function S(F,St,J){J===void 0&&(q===null?J=s.TEXTURE0+W-1:J=q);let et=ft[J];et===void 0&&(et={type:void 0,texture:void 0},ft[J]=et),(et.type!==F||et.texture!==St)&&(q!==J&&(s.activeTexture(J),q=J),s.bindTexture(F,St||rt[F]),et.type=F,et.texture=St)}function P(){const F=ft[q];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function B(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Bt(F){qt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),qt.copy(F))}function Tt(F){Yt.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Yt.copy(F))}function ne(F,St){let J=l.get(St);J===void 0&&(J=new WeakMap,l.set(St,J));let et=J.get(F);et===void 0&&(et=s.getUniformBlockIndex(St,F.name),J.set(F,et))}function Ht(F,St){const et=l.get(St).get(F);o.get(St)!==et&&(s.uniformBlockBinding(St,et,F.__bindingPointIndex),o.set(St,et))}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},q=null,ft={},d={},h=new WeakMap,u=[],f=null,g=!1,v=null,p=null,m=null,M=null,_=null,y=null,A=null,w=new $t(0,0,0),b=0,C=!1,L=null,x=null,E=null,H=null,O=null,qt.set(0,0,s.canvas.width,s.canvas.height),Yt.set(0,0,s.canvas.width,s.canvas.height),i.reset(),a.reset(),r.reset()}return{buffers:{color:i,depth:a,stencil:r},enable:bt,disable:yt,bindFramebuffer:Gt,drawBuffers:xt,useProgram:Xt,setBlending:D,setMaterial:ve,setFlipSided:Zt,setCullFace:Jt,setLineWidth:Ot,setPolygonOffset:gt,setScissorTest:Nt,activeTexture:R,bindTexture:S,unbindTexture:P,compressedTexImage2D:z,compressedTexImage3D:j,texImage2D:_t,texImage3D:kt,updateUBOMapping:ne,uniformBlockBinding:Ht,texStorage2D:Ft,texStorage3D:st,texSubImage2D:B,texSubImage3D:ot,compressedTexSubImage2D:nt,compressedTexSubImage3D:ht,scissor:Bt,viewport:Tt,reset:fe}}function Wc(s,t,e,n){const i=n1(n);switch(e){case qh:return s*t;case $h:return s*t;case Yh:return s*t*2;case Tl:return s*t/i.components*i.byteLength;case wl:return s*t/i.components*i.byteLength;case Kh:return s*t*2/i.components*i.byteLength;case Al:return s*t*2/i.components*i.byteLength;case Xh:return s*t*3/i.components*i.byteLength;case Cn:return s*t*4/i.components*i.byteLength;case Rl:return s*t*4/i.components*i.byteLength;case za:case Ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Io:case No:return Math.max(s,16)*Math.max(t,8)/4;case Lo:case Do:return Math.max(s,8)*Math.max(t,8)/2;case Uo:case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case qo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case $o:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case jo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Va:case Jo:case Qo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Zh:case tl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case el:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function n1(s){switch(s){case jn:case Hh:return{byteLength:1,components:1};case Zs:case Vh:case Qs:return{byteLength:2,components:1};case El:case bl:return{byteLength:2,components:4};case ki:case Sl:case kn:return{byteLength:4,components:1};case Wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function i1(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return f?new OffscreenCanvas(R,S):Qa("canvas")}function v(R,S,P){let z=1;const j=Nt(R);if((j.width>P||j.height>P)&&(z=P/Math.max(j.width,j.height)),z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const B=Math.floor(z*j.width),ot=Math.floor(z*j.height);h===void 0&&(h=g(B,ot));const nt=S?g(B,ot):h;return nt.width=B,nt.height=ot,nt.getContext("2d").drawImage(R,0,0,B,ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+B+"x"+ot+")."),nt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function p(R){return R.generateMipmaps&&R.minFilter!==Ee&&R.minFilter!==An}function m(R){s.generateMipmap(R)}function M(R,S,P,z,j=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let B=S;if(S===s.RED&&(P===s.FLOAT&&(B=s.R32F),P===s.HALF_FLOAT&&(B=s.R16F),P===s.UNSIGNED_BYTE&&(B=s.R8)),S===s.RED_INTEGER&&(P===s.UNSIGNED_BYTE&&(B=s.R8UI),P===s.UNSIGNED_SHORT&&(B=s.R16UI),P===s.UNSIGNED_INT&&(B=s.R32UI),P===s.BYTE&&(B=s.R8I),P===s.SHORT&&(B=s.R16I),P===s.INT&&(B=s.R32I)),S===s.RG&&(P===s.FLOAT&&(B=s.RG32F),P===s.HALF_FLOAT&&(B=s.RG16F),P===s.UNSIGNED_BYTE&&(B=s.RG8)),S===s.RG_INTEGER&&(P===s.UNSIGNED_BYTE&&(B=s.RG8UI),P===s.UNSIGNED_SHORT&&(B=s.RG16UI),P===s.UNSIGNED_INT&&(B=s.RG32UI),P===s.BYTE&&(B=s.RG8I),P===s.SHORT&&(B=s.RG16I),P===s.INT&&(B=s.RG32I)),S===s.RGB_INTEGER&&(P===s.UNSIGNED_BYTE&&(B=s.RGB8UI),P===s.UNSIGNED_SHORT&&(B=s.RGB16UI),P===s.UNSIGNED_INT&&(B=s.RGB32UI),P===s.BYTE&&(B=s.RGB8I),P===s.SHORT&&(B=s.RGB16I),P===s.INT&&(B=s.RGB32I)),S===s.RGBA_INTEGER&&(P===s.UNSIGNED_BYTE&&(B=s.RGBA8UI),P===s.UNSIGNED_SHORT&&(B=s.RGBA16UI),P===s.UNSIGNED_INT&&(B=s.RGBA32UI),P===s.BYTE&&(B=s.RGBA8I),P===s.SHORT&&(B=s.RGBA16I),P===s.INT&&(B=s.RGBA32I)),S===s.RGB&&P===s.UNSIGNED_INT_5_9_9_9_REV&&(B=s.RGB9_E5),S===s.RGBA){const ot=j?Ka:ue.getTransfer(z);P===s.FLOAT&&(B=s.RGBA32F),P===s.HALF_FLOAT&&(B=s.RGBA16F),P===s.UNSIGNED_BYTE&&(B=ot===ye?s.SRGB8_ALPHA8:s.RGBA8),P===s.UNSIGNED_SHORT_4_4_4_4&&(B=s.RGBA4),P===s.UNSIGNED_SHORT_5_5_5_1&&(B=s.RGB5_A1)}return(B===s.R16F||B===s.R32F||B===s.RG16F||B===s.RG32F||B===s.RGBA16F||B===s.RGBA32F)&&t.get("EXT_color_buffer_float"),B}function _(R,S){let P;return R?S===null||S===ki||S===gs?P=s.DEPTH24_STENCIL8:S===kn?P=s.DEPTH32F_STENCIL8:S===Zs&&(P=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ki||S===gs?P=s.DEPTH_COMPONENT24:S===kn?P=s.DEPTH_COMPONENT32F:S===Zs&&(P=s.DEPTH_COMPONENT16),P}function y(R,S){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ee&&R.minFilter!==An?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function A(R){const S=R.target;S.removeEventListener("dispose",A),b(S),S.isVideoTexture&&d.delete(S)}function w(R){const S=R.target;S.removeEventListener("dispose",w),L(S)}function b(R){const S=n.get(R);if(S.__webglInit===void 0)return;const P=R.source,z=u.get(P);if(z){const j=z[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&C(R),Object.keys(z).length===0&&u.delete(P)}n.remove(R)}function C(R){const S=n.get(R);s.deleteTexture(S.__webglTexture);const P=R.source,z=u.get(P);delete z[S.__cacheKey],r.memory.textures--}function L(R){const S=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(S.__webglFramebuffer[z]))for(let j=0;j<S.__webglFramebuffer[z].length;j++)s.deleteFramebuffer(S.__webglFramebuffer[z][j]);else s.deleteFramebuffer(S.__webglFramebuffer[z]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[z])}else{if(Array.isArray(S.__webglFramebuffer))for(let z=0;z<S.__webglFramebuffer.length;z++)s.deleteFramebuffer(S.__webglFramebuffer[z]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let z=0;z<S.__webglColorRenderbuffer.length;z++)S.__webglColorRenderbuffer[z]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[z]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const P=R.textures;for(let z=0,j=P.length;z<j;z++){const B=n.get(P[z]);B.__webglTexture&&(s.deleteTexture(B.__webglTexture),r.memory.textures--),n.remove(P[z])}n.remove(R)}let x=0;function E(){x=0}function H(){const R=x;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),x+=1,R}function O(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function W(R,S){const P=n.get(R);if(R.isVideoTexture&&Ot(R),R.isRenderTargetTexture===!1&&R.version>0&&P.__version!==R.version){const z=R.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Yt(P,R,S);return}}e.bindTexture(s.TEXTURE_2D,P.__webglTexture,s.TEXTURE0+S)}function Z(R,S){const P=n.get(R);if(R.version>0&&P.__version!==R.version){Yt(P,R,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,P.__webglTexture,s.TEXTURE0+S)}function V(R,S){const P=n.get(R);if(R.version>0&&P.__version!==R.version){Yt(P,R,S);return}e.bindTexture(s.TEXTURE_3D,P.__webglTexture,s.TEXTURE0+S)}function $(R,S){const P=n.get(R);if(R.version>0&&P.__version!==R.version){tt(P,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+S)}const q={[Ks]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[Po]:s.MIRRORED_REPEAT},ft={[Ee]:s.NEAREST,[Au]:s.NEAREST_MIPMAP_NEAREST,[ca]:s.NEAREST_MIPMAP_LINEAR,[An]:s.LINEAR,[Sr]:s.LINEAR_MIPMAP_NEAREST,[Ni]:s.LINEAR_MIPMAP_LINEAR},lt={[Lu]:s.NEVER,[Fu]:s.ALWAYS,[Iu]:s.LESS,[Jh]:s.LEQUAL,[Du]:s.EQUAL,[Ou]:s.GEQUAL,[Nu]:s.GREATER,[Uu]:s.NOTEQUAL};function pt(R,S){if(S.type===kn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===An||S.magFilter===Sr||S.magFilter===ca||S.magFilter===Ni||S.minFilter===An||S.minFilter===Sr||S.minFilter===ca||S.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,q[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,q[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,q[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ft[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ft[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,lt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ee||S.minFilter!==ca&&S.minFilter!==Ni||S.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const P=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function qt(R,S){let P=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",A));const z=S.source;let j=u.get(z);j===void 0&&(j={},u.set(z,j));const B=O(S);if(B!==R.__cacheKey){j[B]===void 0&&(j[B]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,P=!0),j[B].usedTimes++;const ot=j[R.__cacheKey];ot!==void 0&&(j[R.__cacheKey].usedTimes--,ot.usedTimes===0&&C(S)),R.__cacheKey=B,R.__webglTexture=j[B].texture}return P}function Yt(R,S,P){let z=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(z=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(z=s.TEXTURE_3D);const j=qt(R,S),B=S.source;e.bindTexture(z,R.__webglTexture,s.TEXTURE0+P);const ot=n.get(B);if(B.version!==ot.__version||j===!0){e.activeTexture(s.TEXTURE0+P);const nt=ue.getPrimaries(ue.workingColorSpace),ht=S.colorSpace===ui?null:ue.getPrimaries(S.colorSpace),Ft=S.colorSpace===ui||nt===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let st=v(S.image,!1,i.maxTextureSize);st=gt(S,st);const _t=a.convert(S.format,S.colorSpace),kt=a.convert(S.type);let Bt=M(S.internalFormat,_t,kt,S.colorSpace,S.isVideoTexture);pt(z,S);let Tt;const ne=S.mipmaps,Ht=S.isVideoTexture!==!0,fe=ot.__version===void 0||j===!0,F=B.dataReady,St=y(S,st);if(S.isDepthTexture)Bt=_(S.format===vs,S.type),fe&&(Ht?e.texStorage2D(s.TEXTURE_2D,1,Bt,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Bt,st.width,st.height,0,_t,kt,null));else if(S.isDataTexture)if(ne.length>0){Ht&&fe&&e.texStorage2D(s.TEXTURE_2D,St,Bt,ne[0].width,ne[0].height);for(let J=0,et=ne.length;J<et;J++)Tt=ne[J],Ht?F&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,Tt.width,Tt.height,_t,kt,Tt.data):e.texImage2D(s.TEXTURE_2D,J,Bt,Tt.width,Tt.height,0,_t,kt,Tt.data);S.generateMipmaps=!1}else Ht?(fe&&e.texStorage2D(s.TEXTURE_2D,St,Bt,st.width,st.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,_t,kt,st.data)):e.texImage2D(s.TEXTURE_2D,0,Bt,st.width,st.height,0,_t,kt,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ht&&fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,Bt,ne[0].width,ne[0].height,st.depth);for(let J=0,et=ne.length;J<et;J++)if(Tt=ne[J],S.format!==Cn)if(_t!==null)if(Ht){if(F)if(S.layerUpdates.size>0){const vt=Wc(Tt.width,Tt.height,S.format,S.type);for(const Et of S.layerUpdates){const ae=Tt.data.subarray(Et*vt/Tt.data.BYTES_PER_ELEMENT,(Et+1)*vt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,Et,Tt.width,Tt.height,1,_t,ae,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,Tt.width,Tt.height,st.depth,_t,Tt.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,Bt,Tt.width,Tt.height,st.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,Tt.width,Tt.height,st.depth,_t,kt,Tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,J,Bt,Tt.width,Tt.height,st.depth,0,_t,kt,Tt.data)}else{Ht&&fe&&e.texStorage2D(s.TEXTURE_2D,St,Bt,ne[0].width,ne[0].height);for(let J=0,et=ne.length;J<et;J++)Tt=ne[J],S.format!==Cn?_t!==null?Ht?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,Tt.width,Tt.height,_t,Tt.data):e.compressedTexImage2D(s.TEXTURE_2D,J,Bt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?F&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,Tt.width,Tt.height,_t,kt,Tt.data):e.texImage2D(s.TEXTURE_2D,J,Bt,Tt.width,Tt.height,0,_t,kt,Tt.data)}else if(S.isDataArrayTexture)if(Ht){if(fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,Bt,st.width,st.height,st.depth),F)if(S.layerUpdates.size>0){const J=Wc(st.width,st.height,S.format,S.type);for(const et of S.layerUpdates){const vt=st.data.subarray(et*J/st.data.BYTES_PER_ELEMENT,(et+1)*J/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,st.width,st.height,1,_t,kt,vt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,kt,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Bt,st.width,st.height,st.depth,0,_t,kt,st.data);else if(S.isData3DTexture)Ht?(fe&&e.texStorage3D(s.TEXTURE_3D,St,Bt,st.width,st.height,st.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,kt,st.data)):e.texImage3D(s.TEXTURE_3D,0,Bt,st.width,st.height,st.depth,0,_t,kt,st.data);else if(S.isFramebufferTexture){if(fe)if(Ht)e.texStorage2D(s.TEXTURE_2D,St,Bt,st.width,st.height);else{let J=st.width,et=st.height;for(let vt=0;vt<St;vt++)e.texImage2D(s.TEXTURE_2D,vt,Bt,J,et,0,_t,kt,null),J>>=1,et>>=1}}else if(ne.length>0){if(Ht&&fe){const J=Nt(ne[0]);e.texStorage2D(s.TEXTURE_2D,St,Bt,J.width,J.height)}for(let J=0,et=ne.length;J<et;J++)Tt=ne[J],Ht?F&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,_t,kt,Tt):e.texImage2D(s.TEXTURE_2D,J,Bt,_t,kt,Tt);S.generateMipmaps=!1}else if(Ht){if(fe){const J=Nt(st);e.texStorage2D(s.TEXTURE_2D,St,Bt,J.width,J.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,kt,st)}else e.texImage2D(s.TEXTURE_2D,0,Bt,_t,kt,st);p(S)&&m(z),ot.__version=B.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function tt(R,S,P){if(S.image.length!==6)return;const z=qt(R,S),j=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+P);const B=n.get(j);if(j.version!==B.__version||z===!0){e.activeTexture(s.TEXTURE0+P);const ot=ue.getPrimaries(ue.workingColorSpace),nt=S.colorSpace===ui?null:ue.getPrimaries(S.colorSpace),ht=S.colorSpace===ui||ot===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const Ft=S.isCompressedTexture||S.image[0].isCompressedTexture,st=S.image[0]&&S.image[0].isDataTexture,_t=[];for(let et=0;et<6;et++)!Ft&&!st?_t[et]=v(S.image[et],!0,i.maxCubemapSize):_t[et]=st?S.image[et].image:S.image[et],_t[et]=gt(S,_t[et]);const kt=_t[0],Bt=a.convert(S.format,S.colorSpace),Tt=a.convert(S.type),ne=M(S.internalFormat,Bt,Tt,S.colorSpace),Ht=S.isVideoTexture!==!0,fe=B.__version===void 0||z===!0,F=j.dataReady;let St=y(S,kt);pt(s.TEXTURE_CUBE_MAP,S);let J;if(Ft){Ht&&fe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,St,ne,kt.width,kt.height);for(let et=0;et<6;et++){J=_t[et].mipmaps;for(let vt=0;vt<J.length;vt++){const Et=J[vt];S.format!==Cn?Bt!==null?Ht?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,0,0,Et.width,Et.height,Bt,Et.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,ne,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,0,0,Et.width,Et.height,Bt,Tt,Et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,ne,Et.width,Et.height,0,Bt,Tt,Et.data)}}}else{if(J=S.mipmaps,Ht&&fe){J.length>0&&St++;const et=Nt(_t[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,St,ne,et.width,et.height)}for(let et=0;et<6;et++)if(st){Ht?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,_t[et].width,_t[et].height,Bt,Tt,_t[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ne,_t[et].width,_t[et].height,0,Bt,Tt,_t[et].data);for(let vt=0;vt<J.length;vt++){const ae=J[vt].image[et].image;Ht?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,0,0,ae.width,ae.height,Bt,Tt,ae.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,ne,ae.width,ae.height,0,Bt,Tt,ae.data)}}else{Ht?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Bt,Tt,_t[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ne,Bt,Tt,_t[et]);for(let vt=0;vt<J.length;vt++){const Et=J[vt];Ht?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,0,0,Bt,Tt,Et.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,ne,Bt,Tt,Et.image[et])}}}p(S)&&m(s.TEXTURE_CUBE_MAP),B.__version=j.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function rt(R,S,P,z,j,B){const ot=a.convert(P.format,P.colorSpace),nt=a.convert(P.type),ht=M(P.internalFormat,ot,nt,P.colorSpace);if(!n.get(S).__hasExternalTextures){const st=Math.max(1,S.width>>B),_t=Math.max(1,S.height>>B);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,B,ht,st,_t,S.depth,0,ot,nt,null):e.texImage2D(j,B,ht,st,_t,0,ot,nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),Jt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,z,j,n.get(P).__webglTexture,0,Zt(S)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,z,j,n.get(P).__webglTexture,B),e.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(R,S,P){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){const z=S.depthTexture,j=z&&z.isDepthTexture?z.type:null,B=_(S.stencilBuffer,j),ot=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=Zt(S);Jt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt,B,S.width,S.height):P?s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,B,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,B,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,R)}else{const z=S.textures;for(let j=0;j<z.length;j++){const B=z[j],ot=a.convert(B.format,B.colorSpace),nt=a.convert(B.type),ht=M(B.internalFormat,ot,nt,B.colorSpace),Ft=Zt(S);P&&Jt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft,ht,S.width,S.height):Jt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft,ht,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ht,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function yt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);const z=n.get(S.depthTexture).__webglTexture,j=Zt(S);if(S.depthTexture.format===hs)Jt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,z,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,z,0);else if(S.depthTexture.format===vs)Jt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,z,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function Gt(R){const S=n.get(R),P=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const z=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),z){const j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,z.removeEventListener("dispose",j)};z.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=z}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");yt(S.__webglFramebuffer,R)}else if(P){S.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[z]),S.__webglDepthbuffer[z]===void 0)S.__webglDepthbuffer[z]=s.createRenderbuffer(),bt(S.__webglDepthbuffer[z],R,!1);else{const j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,B=S.__webglDepthbuffer[z];s.bindRenderbuffer(s.RENDERBUFFER,B),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,B)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),bt(S.__webglDepthbuffer,R,!1);else{const z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,z,s.RENDERBUFFER,j)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function xt(R,S,P){const z=n.get(R);S!==void 0&&rt(z.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),P!==void 0&&Gt(R)}function Xt(R){const S=R.texture,P=n.get(R),z=n.get(S);R.addEventListener("dispose",w);const j=R.textures,B=R.isWebGLCubeRenderTarget===!0,ot=j.length>1;if(ot||(z.__webglTexture===void 0&&(z.__webglTexture=s.createTexture()),z.__version=S.version,r.memory.textures++),B){P.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(S.mipmaps&&S.mipmaps.length>0){P.__webglFramebuffer[nt]=[];for(let ht=0;ht<S.mipmaps.length;ht++)P.__webglFramebuffer[nt][ht]=s.createFramebuffer()}else P.__webglFramebuffer[nt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){P.__webglFramebuffer=[];for(let nt=0;nt<S.mipmaps.length;nt++)P.__webglFramebuffer[nt]=s.createFramebuffer()}else P.__webglFramebuffer=s.createFramebuffer();if(ot)for(let nt=0,ht=j.length;nt<ht;nt++){const Ft=n.get(j[nt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=s.createTexture(),r.memory.textures++)}if(R.samples>0&&Jt(R)===!1){P.__webglMultisampledFramebuffer=s.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let nt=0;nt<j.length;nt++){const ht=j[nt];P.__webglColorRenderbuffer[nt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,P.__webglColorRenderbuffer[nt]);const Ft=a.convert(ht.format,ht.colorSpace),st=a.convert(ht.type),_t=M(ht.internalFormat,Ft,st,ht.colorSpace,R.isXRRenderTarget===!0),kt=Zt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,_t,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,P.__webglColorRenderbuffer[nt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(P.__webglDepthRenderbuffer=s.createRenderbuffer(),bt(P.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(B){e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture),pt(s.TEXTURE_CUBE_MAP,S);for(let nt=0;nt<6;nt++)if(S.mipmaps&&S.mipmaps.length>0)for(let ht=0;ht<S.mipmaps.length;ht++)rt(P.__webglFramebuffer[nt][ht],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht);else rt(P.__webglFramebuffer[nt],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);p(S)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ot){for(let nt=0,ht=j.length;nt<ht;nt++){const Ft=j[nt],st=n.get(Ft);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),pt(s.TEXTURE_2D,Ft),rt(P.__webglFramebuffer,R,Ft,s.COLOR_ATTACHMENT0+nt,s.TEXTURE_2D,0),p(Ft)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let nt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(nt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,z.__webglTexture),pt(nt,S),S.mipmaps&&S.mipmaps.length>0)for(let ht=0;ht<S.mipmaps.length;ht++)rt(P.__webglFramebuffer[ht],R,S,s.COLOR_ATTACHMENT0,nt,ht);else rt(P.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,nt,0);p(S)&&m(nt),e.unbindTexture()}R.depthBuffer&&Gt(R)}function Ct(R){const S=R.textures;for(let P=0,z=S.length;P<z;P++){const j=S[P];if(p(j)){const B=R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ot=n.get(j).__webglTexture;e.bindTexture(B,ot),m(B),e.unbindTexture()}}}const Kt=[],D=[];function ve(R){if(R.samples>0){if(Jt(R)===!1){const S=R.textures,P=R.width,z=R.height;let j=s.COLOR_BUFFER_BIT;const B=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=n.get(R),nt=S.length>1;if(nt)for(let ht=0;ht<S.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let ht=0;ht<S.length;ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),nt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ot.__webglColorRenderbuffer[ht]);const Ft=n.get(S[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ft,0)}s.blitFramebuffer(0,0,P,z,0,0,P,z,j,s.NEAREST),l===!0&&(Kt.length=0,D.length=0,Kt.push(s.COLOR_ATTACHMENT0+ht),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Kt.push(B),D.push(B),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),nt)for(let ht=0;ht<S.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,ot.__webglColorRenderbuffer[ht]);const Ft=n.get(S[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,Ft,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Zt(R){return Math.min(i.maxSamples,R.samples)}function Jt(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ot(R){const S=r.render.frame;d.get(R)!==S&&(d.set(R,S),R.update())}function gt(R,S){const P=R.colorSpace,z=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||P!==Jn&&P!==ui&&(ue.getTransfer(P)===ye?(z!==Cn||j!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),S}function Nt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=E,this.setTexture2D=W,this.setTexture2DArray=Z,this.setTexture3D=V,this.setTextureCube=$,this.rebindTextures=xt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Jt}function s1(s,t){function e(n,i=ui){let a;const r=ue.getTransfer(i);if(n===jn)return s.UNSIGNED_BYTE;if(n===El)return s.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return s.BYTE;if(n===Vh)return s.SHORT;if(n===Zs)return s.UNSIGNED_SHORT;if(n===Sl)return s.INT;if(n===ki)return s.UNSIGNED_INT;if(n===kn)return s.FLOAT;if(n===Qs)return s.HALF_FLOAT;if(n===qh)return s.ALPHA;if(n===Xh)return s.RGB;if(n===Cn)return s.RGBA;if(n===$h)return s.LUMINANCE;if(n===Yh)return s.LUMINANCE_ALPHA;if(n===hs)return s.DEPTH_COMPONENT;if(n===vs)return s.DEPTH_STENCIL;if(n===Tl)return s.RED;if(n===wl)return s.RED_INTEGER;if(n===Kh)return s.RG;if(n===Al)return s.RG_INTEGER;if(n===Rl)return s.RGBA_INTEGER;if(n===za||n===Ba||n===Ga||n===Ha)if(r===ye)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===za)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===za)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ha)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lo||n===Io||n===Do||n===No)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Lo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Do)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===No)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uo||n===Oo||n===Fo)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Uo||n===Oo)return r===ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Fo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ko||n===zo||n===Bo||n===Go||n===Ho||n===Vo||n===Wo||n===qo||n===Xo||n===$o||n===Yo||n===Ko||n===Zo||n===jo)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===ko)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ho)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$o)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ko)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Va||n===Jo||n===Qo)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Va)return r===ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zh||n===tl||n===el||n===nl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Va)return a.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===el)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class a1 extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Se extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const r1={type:"move"};class Zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(r1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const o1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l1=`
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

}`;class c1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new $e,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new xi({vertexShader:o1,fragmentShader:l1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dt(new Oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class h1 extends Ss{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null;const v=new c1,p=e.getContextAttributes();let m=null,M=null;const _=[],y=[],A=new se;let w=null;const b=new nn;b.layers.enable(1),b.viewport=new pe;const C=new nn;C.layers.enable(2),C.viewport=new pe;const L=[b,C],x=new a1;x.layers.enable(1),x.layers.enable(2);let E=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let rt=_[tt];return rt===void 0&&(rt=new Zr,_[tt]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(tt){let rt=_[tt];return rt===void 0&&(rt=new Zr,_[tt]=rt),rt.getGripSpace()},this.getHand=function(tt){let rt=_[tt];return rt===void 0&&(rt=new Zr,_[tt]=rt),rt.getHandSpace()};function O(tt){const rt=y.indexOf(tt.inputSource);if(rt===-1)return;const bt=_[rt];bt!==void 0&&(bt.update(tt.inputSource,tt.frame,c||r),bt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function W(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",Z);for(let tt=0;tt<_.length;tt++){const rt=y[tt];rt!==null&&(y[tt]=null,_[tt].disconnect(rt))}E=null,H=null,v.reset(),t.setRenderTarget(m),f=null,u=null,h=null,i=null,M=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(tt){if(i=tt,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",W),i.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),i.renderState.layers===void 0){const rt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new vi(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let rt=null,bt=null,yt=null;p.depth&&(yt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=p.stencil?vs:hs,bt=p.stencil?gs:ki);const Gt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:a};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(Gt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new vi(u.textureWidth,u.textureHeight,{format:Cn,type:jn,depthTexture:new dd(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Yt.setContext(i),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(tt){for(let rt=0;rt<tt.removed.length;rt++){const bt=tt.removed[rt],yt=y.indexOf(bt);yt>=0&&(y[yt]=null,_[yt].disconnect(bt))}for(let rt=0;rt<tt.added.length;rt++){const bt=tt.added[rt];let yt=y.indexOf(bt);if(yt===-1){for(let xt=0;xt<_.length;xt++)if(xt>=y.length){y.push(bt),yt=xt;break}else if(y[xt]===null){y[xt]=bt,yt=xt;break}if(yt===-1)break}const Gt=_[yt];Gt&&Gt.connect(bt)}}const V=new U,$=new U;function q(tt,rt,bt){V.setFromMatrixPosition(rt.matrixWorld),$.setFromMatrixPosition(bt.matrixWorld);const yt=V.distanceTo($),Gt=rt.projectionMatrix.elements,xt=bt.projectionMatrix.elements,Xt=Gt[14]/(Gt[10]-1),Ct=Gt[14]/(Gt[10]+1),Kt=(Gt[9]+1)/Gt[5],D=(Gt[9]-1)/Gt[5],ve=(Gt[8]-1)/Gt[0],Zt=(xt[8]+1)/xt[0],Jt=Xt*ve,Ot=Xt*Zt,gt=yt/(-ve+Zt),Nt=gt*-ve;if(rt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Nt),tt.translateZ(gt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Gt[10]===-1)tt.projectionMatrix.copy(rt.projectionMatrix),tt.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const R=Xt+gt,S=Ct+gt,P=Jt-Nt,z=Ot+(yt-Nt),j=Kt*Ct/S*R,B=D*Ct/S*R;tt.projectionMatrix.makePerspective(P,z,j,B,R,S),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function ft(tt,rt){rt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(rt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(i===null)return;let rt=tt.near,bt=tt.far;v.texture!==null&&(v.depthNear>0&&(rt=v.depthNear),v.depthFar>0&&(bt=v.depthFar)),x.near=C.near=b.near=rt,x.far=C.far=b.far=bt,(E!==x.near||H!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,H=x.far);const yt=tt.parent,Gt=x.cameras;ft(x,yt);for(let xt=0;xt<Gt.length;xt++)ft(Gt[xt],yt);Gt.length===2?q(x,b,C):x.projectionMatrix.copy(b.projectionMatrix),lt(tt,x,yt)};function lt(tt,rt,bt){bt===null?tt.matrix.copy(rt.matrixWorld):(tt.matrix.copy(bt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(rt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(rt.projectionMatrix),tt.projectionMatrixInverse.copy(rt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=js*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(tt){l=tt,u!==null&&(u.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let pt=null;function qt(tt,rt){if(d=rt.getViewerPose(c||r),g=rt,d!==null){const bt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let yt=!1;bt.length!==x.cameras.length&&(x.cameras.length=0,yt=!0);for(let xt=0;xt<bt.length;xt++){const Xt=bt[xt];let Ct=null;if(f!==null)Ct=f.getViewport(Xt);else{const D=h.getViewSubImage(u,Xt);Ct=D.viewport,xt===0&&(t.setRenderTargetTextures(M,D.colorTexture,u.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(M))}let Kt=L[xt];Kt===void 0&&(Kt=new nn,Kt.layers.enable(xt),Kt.viewport=new pe,L[xt]=Kt),Kt.matrix.fromArray(Xt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(Xt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),xt===0&&(x.matrix.copy(Kt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),yt===!0&&x.cameras.push(Kt)}const Gt=i.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")){const xt=h.getDepthInformation(bt[0]);xt&&xt.isValid&&xt.texture&&v.init(t,xt,i.renderState)}}for(let bt=0;bt<_.length;bt++){const yt=y[bt],Gt=_[bt];yt!==null&&Gt!==void 0&&Gt.update(yt,rt,c||r)}pt&&pt(tt,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}const Yt=new hd;Yt.setAnimationLoop(qt),this.setAnimationLoop=function(tt){pt=tt},this.dispose=function(){}}}const Ri=new zn,d1=new me;function u1(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,od(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,M,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(p,m):m.isMeshToonMaterial?(a(p,m),h(p,m)):m.isMeshPhongMaterial?(a(p,m),d(p,m)):m.isMeshStandardMaterial?(a(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(a(p,m),g(p,m)):m.isMeshDepthMaterial?a(p,m):m.isMeshDistanceMaterial?(a(p,m),v(p,m)):m.isMeshNormalMaterial?a(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Je&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Je&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),_=M.envMap,y=M.envMapRotation;_&&(p.envMap.value=_,Ri.copy(y),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),p.envMapRotation.value.setFromMatrix4(d1.makeRotationFromEuler(Ri)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function f1(s,t,e,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const y=_.program;n.uniformBlockBinding(M,y)}function c(M,_){let y=i[M.id];y===void 0&&(g(M),y=d(M),i[M.id]=y,M.addEventListener("dispose",p));const A=_.program;n.updateUBOMapping(M,A);const w=t.render.frame;a[M.id]!==w&&(u(M),a[M.id]=w)}function d(M){const _=h();M.__bindingPointIndex=_;const y=s.createBuffer(),A=M.__size,w=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,A,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function h(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const _=i[M.id],y=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let w=0,b=y.length;w<b;w++){const C=Array.isArray(y[w])?y[w]:[y[w]];for(let L=0,x=C.length;L<x;L++){const E=C[L];if(f(E,w,L,A)===!0){const H=E.__offset,O=Array.isArray(E.value)?E.value:[E.value];let W=0;for(let Z=0;Z<O.length;Z++){const V=O[Z],$=v(V);typeof V=="number"||typeof V=="boolean"?(E.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,H+W,E.__data)):V.isMatrix3?(E.__data[0]=V.elements[0],E.__data[1]=V.elements[1],E.__data[2]=V.elements[2],E.__data[3]=0,E.__data[4]=V.elements[3],E.__data[5]=V.elements[4],E.__data[6]=V.elements[5],E.__data[7]=0,E.__data[8]=V.elements[6],E.__data[9]=V.elements[7],E.__data[10]=V.elements[8],E.__data[11]=0):(V.toArray(E.__data,W),W+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,_,y,A){const w=M.value,b=_+"_"+y;if(A[b]===void 0)return typeof w=="number"||typeof w=="boolean"?A[b]=w:A[b]=w.clone(),!0;{const C=A[b];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return A[b]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(M){const _=M.uniforms;let y=0;const A=16;for(let b=0,C=_.length;b<C;b++){const L=Array.isArray(_[b])?_[b]:[_[b]];for(let x=0,E=L.length;x<E;x++){const H=L[x],O=Array.isArray(H.value)?H.value:[H.value];for(let W=0,Z=O.length;W<Z;W++){const V=O[W],$=v(V),q=y%A,ft=q%$.boundary,lt=q+ft;y+=ft,lt!==0&&A-lt<$.storage&&(y+=A-lt),H.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=$.storage}}}const w=y%A;return w>0&&(y+=A-w),M.__size=y,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function p(M){const _=M.target;_.removeEventListener("dispose",p);const y=r.indexOf(_.__bindingPointIndex);r.splice(y,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete a[_.id]}function m(){for(const M in i)s.deleteBuffer(i[M]);r=[],i={},a={}}return{bind:l,update:c,dispose:m}}class p1{constructor(t={}){const{canvas:e=tf(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const f=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const m=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mn,this.toneMapping=Kn,this.toneMappingExposure=1;const _=this;let y=!1,A=0,w=0,b=null,C=-1,L=null;const x=new pe,E=new pe;let H=null;const O=new $t(0);let W=0,Z=e.width,V=e.height,$=1,q=null,ft=null;const lt=new pe(0,0,Z,V),pt=new pe(0,0,Z,V);let qt=!1;const Yt=new Ll;let tt=!1,rt=!1;const bt=new me,yt=new me,Gt=new U,xt=new pe,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function Kt(){return b===null?$:1}let D=n;function ve(T,k){return e.getContext(T,k)}try{const T={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ml}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),D===null){const k="webgl2";if(D=ve(k,T),D===null)throw ve(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Zt,Jt,Ot,gt,Nt,R,S,P,z,j,B,ot,nt,ht,Ft,st,_t,kt,Bt,Tt,ne,Ht,fe,F;function St(){Zt=new _0(D),Zt.init(),Ht=new s1(D,Zt),Jt=new f0(D,Zt,t,Ht),Ot=new e1(D),Jt.reverseDepthBuffer&&Ot.buffers.depth.setReversed(!0),gt=new S0(D),Nt=new Bg,R=new i1(D,Zt,Ot,Nt,Jt,Ht,gt),S=new m0(_),P=new x0(_),z=new Cf(D),fe=new d0(D,z),j=new M0(D,z,gt,fe),B=new b0(D,j,z,gt),Bt=new E0(D,Jt,R),st=new p0(Nt),ot=new zg(_,S,P,Zt,Jt,fe,st),nt=new u1(_,Nt),ht=new Hg,Ft=new Yg(Zt),kt=new h0(_,S,P,Ot,B,u,l),_t=new Qg(_,B,Jt),F=new f1(D,gt,Jt,Ot),Tt=new u0(D,Zt,gt),ne=new y0(D,Zt,gt),gt.programs=ot.programs,_.capabilities=Jt,_.extensions=Zt,_.properties=Nt,_.renderLists=ht,_.shadowMap=_t,_.state=Ot,_.info=gt}St();const J=new h1(_,D);this.xr=J,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=Zt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Zt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(T){T!==void 0&&($=T,this.setSize(Z,V,!1))},this.getSize=function(T){return T.set(Z,V)},this.setSize=function(T,k,Y=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=T,V=k,e.width=Math.floor(T*$),e.height=Math.floor(k*$),Y===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(Z*$,V*$).floor()},this.setDrawingBufferSize=function(T,k,Y){Z=T,V=k,$=Y,e.width=Math.floor(T*Y),e.height=Math.floor(k*Y),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(x)},this.getViewport=function(T){return T.copy(lt)},this.setViewport=function(T,k,Y,X){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,k,Y,X),Ot.viewport(x.copy(lt).multiplyScalar($).round())},this.getScissor=function(T){return T.copy(pt)},this.setScissor=function(T,k,Y,X){T.isVector4?pt.set(T.x,T.y,T.z,T.w):pt.set(T,k,Y,X),Ot.scissor(E.copy(pt).multiplyScalar($).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(T){Ot.setScissorTest(qt=T)},this.setOpaqueSort=function(T){q=T},this.setTransparentSort=function(T){ft=T},this.getClearColor=function(T){return T.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(T=!0,k=!0,Y=!0){let X=0;if(T){let G=!1;if(b!==null){const ct=b.texture.format;G=ct===Rl||ct===Al||ct===wl}if(G){const ct=b.texture.type,Mt=ct===jn||ct===ki||ct===Zs||ct===gs||ct===El||ct===bl,At=kt.getClearColor(),Pt=kt.getClearAlpha(),Vt=At.r,Wt=At.g,Lt=At.b;Mt?(f[0]=Vt,f[1]=Wt,f[2]=Lt,f[3]=Pt,D.clearBufferuiv(D.COLOR,0,f)):(g[0]=Vt,g[1]=Wt,g[2]=Lt,g[3]=Pt,D.clearBufferiv(D.COLOR,0,g))}else X|=D.COLOR_BUFFER_BIT}k&&(X|=D.DEPTH_BUFFER_BIT,D.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Y&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),ht.dispose(),Ft.dispose(),Nt.dispose(),S.dispose(),P.dispose(),B.dispose(),fe.dispose(),F.dispose(),ot.dispose(),J.dispose(),J.removeEventListener("sessionstart",cn),J.removeEventListener("sessionend",ea),Qn.stop()};function et(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const T=gt.autoReset,k=_t.enabled,Y=_t.autoUpdate,X=_t.needsUpdate,G=_t.type;St(),gt.autoReset=T,_t.enabled=k,_t.autoUpdate=Y,_t.needsUpdate=X,_t.type=G}function Et(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ae(T){const k=T.target;k.removeEventListener("dispose",ae),Te(k)}function Te(T){Ge(T),Nt.remove(T)}function Ge(T){const k=Nt.get(T).programs;k!==void 0&&(k.forEach(function(Y){ot.releaseProgram(Y)}),T.isShaderMaterial&&ot.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,Y,X,G,ct){k===null&&(k=Xt);const Mt=G.isMesh&&G.matrixWorld.determinant()<0,At=Vi(T,k,Y,X,G);Ot.setMaterial(X,Mt);let Pt=Y.index,Vt=1;if(X.wireframe===!0){if(Pt=j.getWireframeAttribute(Y),Pt===void 0)return;Vt=2}const Wt=Y.drawRange,Lt=Y.attributes.position;let re=Wt.start*Vt,ge=(Wt.start+Wt.count)*Vt;ct!==null&&(re=Math.max(re,ct.start*Vt),ge=Math.min(ge,(ct.start+ct.count)*Vt)),Pt!==null?(re=Math.max(re,0),ge=Math.min(ge,Pt.count)):Lt!=null&&(re=Math.max(re,0),ge=Math.min(ge,Lt.count));const xe=ge-re;if(xe<0||xe===1/0)return;fe.setup(G,X,At,Y,Pt);let Ve,le=Tt;if(Pt!==null&&(Ve=z.get(Pt),le=ne,le.setIndex(Ve)),G.isMesh)X.wireframe===!0?(Ot.setLineWidth(X.wireframeLinewidth*Kt()),le.setMode(D.LINES)):le.setMode(D.TRIANGLES);else if(G.isLine){let It=X.linewidth;It===void 0&&(It=1),Ot.setLineWidth(It*Kt()),G.isLineSegments?le.setMode(D.LINES):G.isLineLoop?le.setMode(D.LINE_LOOP):le.setMode(D.LINE_STRIP)}else G.isPoints?le.setMode(D.POINTS):G.isSprite&&le.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)le.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))le.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const It=G._multiDrawStarts,Pe=G._multiDrawCounts,ce=G._multiDrawCount,an=Pt?z.get(Pt).bytesPerElement:1,ei=Nt.get(X).currentProgram.getUniforms();for(let Ye=0;Ye<ce;Ye++)ei.setValue(D,"_gl_DrawID",Ye),le.render(It[Ye]/an,Pe[Ye])}else if(G.isInstancedMesh)le.renderInstances(re,xe,G.count);else if(Y.isInstancedBufferGeometry){const It=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pe=Math.min(Y.instanceCount,It);le.renderInstances(re,xe,Pe)}else le.render(re,xe)};function oe(T,k,Y){T.transparent===!0&&T.side===Ce&&T.forceSinglePass===!1?(T.side=Je,T.needsUpdate=!0,Hi(T,k,Y),T.side=gi,T.needsUpdate=!0,Hi(T,k,Y),T.side=Ce):Hi(T,k,Y)}this.compile=function(T,k,Y=null){Y===null&&(Y=T),p=Ft.get(Y),p.init(k),M.push(p),Y.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),T!==Y&&T.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const X=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ct=G.material;if(ct)if(Array.isArray(ct))for(let Mt=0;Mt<ct.length;Mt++){const At=ct[Mt];oe(At,Y,G),X.add(At)}else oe(ct,Y,G),X.add(ct)}),M.pop(),p=null,X},this.compileAsync=function(T,k,Y=null){const X=this.compile(T,k,Y);return new Promise(G=>{function ct(){if(X.forEach(function(Mt){Nt.get(Mt).currentProgram.isReady()&&X.delete(Mt)}),X.size===0){G(T);return}setTimeout(ct,10)}Zt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let He=null;function ln(T){He&&He(T)}function cn(){Qn.stop()}function ea(){Qn.start()}const Qn=new hd;Qn.setAnimationLoop(ln),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(T){He=T,J.setAnimationLoop(T),T===null?Qn.stop():Qn.start()},J.addEventListener("sessionstart",cn),J.addEventListener("sessionend",ea),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(k),k=J.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,k,b),p=Ft.get(T,M.length),p.init(k),M.push(p),yt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Yt.setFromProjectionMatrix(yt),rt=this.localClippingEnabled,tt=st.init(this.clippingPlanes,rt),v=ht.get(T,m.length),v.init(),m.push(v),J.enabled===!0&&J.isPresenting===!0){const ct=_.xr.getDepthSensingMesh();ct!==null&&Ne(ct,k,-1/0,_.sortObjects)}Ne(T,k,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(q,ft),Ct=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Ct&&kt.addToRenderList(v,T),this.info.render.frame++,tt===!0&&st.beginShadows();const Y=p.state.shadowsArray;_t.render(Y,T,k),tt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=v.opaque,G=v.transmissive;if(p.setupLights(),k.isArrayCamera){const ct=k.cameras;if(G.length>0)for(let Mt=0,At=ct.length;Mt<At;Mt++){const Pt=ct[Mt];ia(X,G,T,Pt)}Ct&&kt.render(T);for(let Mt=0,At=ct.length;Mt<At;Mt++){const Pt=ct[Mt];na(v,T,Pt,Pt.viewport)}}else G.length>0&&ia(X,G,T,k),Ct&&kt.render(T),na(v,T,k);b!==null&&(R.updateMultisampleRenderTarget(b),R.updateRenderTargetMipmap(b)),T.isScene===!0&&T.onAfterRender(_,T,k),fe.resetDefaultState(),C=-1,L=null,M.pop(),M.length>0?(p=M[M.length-1],tt===!0&&st.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Ne(T,k,Y,X){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Yt.intersectsSprite(T)){X&&xt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(yt);const Mt=B.update(T),At=T.material;At.visible&&v.push(T,Mt,At,Y,xt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Yt.intersectsObject(T))){const Mt=B.update(T),At=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),xt.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),xt.copy(Mt.boundingSphere.center)),xt.applyMatrix4(T.matrixWorld).applyMatrix4(yt)),Array.isArray(At)){const Pt=Mt.groups;for(let Vt=0,Wt=Pt.length;Vt<Wt;Vt++){const Lt=Pt[Vt],re=At[Lt.materialIndex];re&&re.visible&&v.push(T,Mt,re,Y,xt.z,Lt)}}else At.visible&&v.push(T,Mt,At,Y,xt.z,null)}}const ct=T.children;for(let Mt=0,At=ct.length;Mt<At;Mt++)Ne(ct[Mt],k,Y,X)}function na(T,k,Y,X){const G=T.opaque,ct=T.transmissive,Mt=T.transparent;p.setupLightsView(Y),tt===!0&&st.setGlobalState(_.clippingPlanes,Y),X&&Ot.viewport(x.copy(X)),G.length>0&&_i(G,k,Y),ct.length>0&&_i(ct,k,Y),Mt.length>0&&_i(Mt,k,Y),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function ia(T,k,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new vi(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?Qs:jn,minFilter:Ni,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const ct=p.state.transmissionRenderTarget[X.id],Mt=X.viewport||x;ct.setSize(Mt.z,Mt.w);const At=_.getRenderTarget();_.setRenderTarget(ct),_.getClearColor(O),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),Ct&&kt.render(Y);const Pt=_.toneMapping;_.toneMapping=Kn;const Vt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),tt===!0&&st.setGlobalState(_.clippingPlanes,X),_i(T,Y,X),R.updateMultisampleRenderTarget(ct),R.updateRenderTargetMipmap(ct),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Lt=0,re=k.length;Lt<re;Lt++){const ge=k[Lt],xe=ge.object,Ve=ge.geometry,le=ge.material,It=ge.group;if(le.side===Ce&&xe.layers.test(X.layers)){const Pe=le.side;le.side=Je,le.needsUpdate=!0,sa(xe,Y,X,Ve,le,It),le.side=Pe,le.needsUpdate=!0,Wt=!0}}Wt===!0&&(R.updateMultisampleRenderTarget(ct),R.updateRenderTargetMipmap(ct))}_.setRenderTarget(At),_.setClearColor(O,W),Vt!==void 0&&(X.viewport=Vt),_.toneMapping=Pt}function _i(T,k,Y){const X=k.isScene===!0?k.overrideMaterial:null;for(let G=0,ct=T.length;G<ct;G++){const Mt=T[G],At=Mt.object,Pt=Mt.geometry,Vt=X===null?Mt.material:X,Wt=Mt.group;At.layers.test(Y.layers)&&sa(At,k,Y,Pt,Vt,Wt)}}function sa(T,k,Y,X,G,ct){T.onBeforeRender(_,k,Y,X,G,ct),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(_,k,Y,X,T,ct),G.transparent===!0&&G.side===Ce&&G.forceSinglePass===!1?(G.side=Je,G.needsUpdate=!0,_.renderBufferDirect(Y,k,X,G,T,ct),G.side=gi,G.needsUpdate=!0,_.renderBufferDirect(Y,k,X,G,T,ct),G.side=Ce):_.renderBufferDirect(Y,k,X,G,T,ct),T.onAfterRender(_,k,Y,X,G,ct)}function Hi(T,k,Y){k.isScene!==!0&&(k=Xt);const X=Nt.get(T),G=p.state.lights,ct=p.state.shadowsArray,Mt=G.state.version,At=ot.getParameters(T,G.state,ct,k,Y),Pt=ot.getProgramCacheKey(At);let Vt=X.programs;X.environment=T.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(T.isMeshStandardMaterial?P:S).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Vt===void 0&&(T.addEventListener("dispose",ae),Vt=new Map,X.programs=Vt);let Wt=Vt.get(Pt);if(Wt!==void 0){if(X.currentProgram===Wt&&X.lightsStateVersion===Mt)return ti(T,At),Wt}else At.uniforms=ot.getUniforms(T),T.onBeforeCompile(At,_),Wt=ot.acquireProgram(At,Pt),Vt.set(Pt,Wt),X.uniforms=At.uniforms;const Lt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Lt.clippingPlanes=st.uniform),ti(T,At),X.needsLights=hn(T),X.lightsStateVersion=Mt,X.needsLights&&(Lt.ambientLightColor.value=G.state.ambient,Lt.lightProbe.value=G.state.probe,Lt.directionalLights.value=G.state.directional,Lt.directionalLightShadows.value=G.state.directionalShadow,Lt.spotLights.value=G.state.spot,Lt.spotLightShadows.value=G.state.spotShadow,Lt.rectAreaLights.value=G.state.rectArea,Lt.ltc_1.value=G.state.rectAreaLTC1,Lt.ltc_2.value=G.state.rectAreaLTC2,Lt.pointLights.value=G.state.point,Lt.pointLightShadows.value=G.state.pointShadow,Lt.hemisphereLights.value=G.state.hemi,Lt.directionalShadowMap.value=G.state.directionalShadowMap,Lt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Lt.spotShadowMap.value=G.state.spotShadowMap,Lt.spotLightMatrix.value=G.state.spotLightMatrix,Lt.spotLightMap.value=G.state.spotLightMap,Lt.pointShadowMap.value=G.state.pointShadowMap,Lt.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=Wt,X.uniformsList=null,Wt}function Rs(T){if(T.uniformsList===null){const k=T.currentProgram.getUniforms();T.uniformsList=qa.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function ti(T,k){const Y=Nt.get(T);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function Vi(T,k,Y,X,G){k.isScene!==!0&&(k=Xt),R.resetTextureUnits();const ct=k.fog,Mt=X.isMeshStandardMaterial?k.environment:null,At=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Jn,Pt=(X.isMeshStandardMaterial?P:S).get(X.envMap||Mt),Vt=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Wt=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Lt=!!Y.morphAttributes.position,re=!!Y.morphAttributes.normal,ge=!!Y.morphAttributes.color;let xe=Kn;X.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(xe=_.toneMapping);const Ve=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,le=Ve!==void 0?Ve.length:0,It=Nt.get(X),Pe=p.state.lights;if(tt===!0&&(rt===!0||T!==L)){const he=T===L&&X.id===C;st.setState(X,T,he)}let ce=!1;X.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Pe.state.version||It.outputColorSpace!==At||G.isBatchedMesh&&It.batching===!1||!G.isBatchedMesh&&It.batching===!0||G.isBatchedMesh&&It.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&It.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&It.instancing===!1||!G.isInstancedMesh&&It.instancing===!0||G.isSkinnedMesh&&It.skinning===!1||!G.isSkinnedMesh&&It.skinning===!0||G.isInstancedMesh&&It.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&It.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&It.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&It.instancingMorph===!1&&G.morphTexture!==null||It.envMap!==Pt||X.fog===!0&&It.fog!==ct||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==st.numPlanes||It.numIntersection!==st.numIntersection)||It.vertexAlphas!==Vt||It.vertexTangents!==Wt||It.morphTargets!==Lt||It.morphNormals!==re||It.morphColors!==ge||It.toneMapping!==xe||It.morphTargetsCount!==le)&&(ce=!0):(ce=!0,It.__version=X.version);let an=It.currentProgram;ce===!0&&(an=Hi(X,k,G));let ei=!1,Ye=!1,ni=!1;const _e=an.getUniforms(),dn=It.uniforms;if(Ot.useProgram(an.program)&&(ei=!0,Ye=!0,ni=!0),X.id!==C&&(C=X.id,Ye=!0),ei||L!==T){Jt.reverseDepthBuffer?(bt.copy(T.projectionMatrix),nf(bt),sf(bt),_e.setValue(D,"projectionMatrix",bt)):_e.setValue(D,"projectionMatrix",T.projectionMatrix),_e.setValue(D,"viewMatrix",T.matrixWorldInverse);const he=_e.map.cameraPosition;he!==void 0&&he.setValue(D,Gt.setFromMatrixPosition(T.matrixWorld)),Jt.logarithmicDepthBuffer&&_e.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&_e.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),L!==T&&(L=T,Ye=!0,ni=!0)}if(G.isSkinnedMesh){_e.setOptional(D,G,"bindMatrix"),_e.setOptional(D,G,"bindMatrixInverse");const he=G.skeleton;he&&(he.boneTexture===null&&he.computeBoneTexture(),_e.setValue(D,"boneTexture",he.boneTexture,R))}G.isBatchedMesh&&(_e.setOptional(D,G,"batchingTexture"),_e.setValue(D,"batchingTexture",G._matricesTexture,R),_e.setOptional(D,G,"batchingIdTexture"),_e.setValue(D,"batchingIdTexture",G._indirectTexture,R),_e.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&_e.setValue(D,"batchingColorTexture",G._colorsTexture,R));const Mi=Y.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&Bt.update(G,Y,an),(Ye||It.receiveShadow!==G.receiveShadow)&&(It.receiveShadow=G.receiveShadow,_e.setValue(D,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(dn.envMap.value=Pt,dn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(dn.envMapIntensity.value=k.environmentIntensity),Ye&&(_e.setValue(D,"toneMappingExposure",_.toneMappingExposure),It.needsLights&&Cs(dn,ni),ct&&X.fog===!0&&nt.refreshFogUniforms(dn,ct),nt.refreshMaterialUniforms(dn,X,$,V,p.state.transmissionRenderTarget[T.id]),qa.upload(D,Rs(It),dn,R)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(qa.upload(D,Rs(It),dn,R),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&_e.setValue(D,"center",G.center),_e.setValue(D,"modelViewMatrix",G.modelViewMatrix),_e.setValue(D,"normalMatrix",G.normalMatrix),_e.setValue(D,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const he=X.uniformsGroups;for(let In=0,yi=he.length;In<yi;In++){const aa=he[In];F.update(aa,an),F.bind(aa,an)}}return an}function Cs(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function hn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(T,k,Y){Nt.get(T.texture).__webglTexture=k,Nt.get(T.depthTexture).__webglTexture=Y;const X=Nt.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=Y===void 0,X.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,k){const Y=Nt.get(T);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,Y=0){b=T,A=k,w=Y;let X=!0,G=null,ct=!1,Mt=!1;if(T){const Pt=Nt.get(T);if(Pt.__useDefaultFramebuffer!==void 0)Ot.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Pt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Pt.__hasExternalTextures)R.rebindTextures(T,Nt.get(T.texture).__webglTexture,Nt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Lt=T.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&Nt.has(Lt)&&(T.width!==Lt.image.width||T.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const Vt=T.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Mt=!0);const Wt=Nt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[k])?G=Wt[k][Y]:G=Wt[k],ct=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?G=Nt.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?G=Wt[Y]:G=Wt,x.copy(T.viewport),E.copy(T.scissor),H=T.scissorTest}else x.copy(lt).multiplyScalar($).floor(),E.copy(pt).multiplyScalar($).floor(),H=qt;if(Ot.bindFramebuffer(D.FRAMEBUFFER,G)&&X&&Ot.drawBuffers(T,G),Ot.viewport(x),Ot.scissor(E),Ot.setScissorTest(H),ct){const Pt=Nt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,Pt.__webglTexture,Y)}else if(Mt){const Pt=Nt.get(T.texture),Vt=k||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pt.__webglTexture,Y||0,Vt)}C=-1},this.readRenderTargetPixels=function(T,k,Y,X,G,ct,Mt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(At=At[Mt]),At){Ot.bindFramebuffer(D.FRAMEBUFFER,At);try{const Pt=T.texture,Vt=Pt.format,Wt=Pt.type;if(!Jt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-X&&Y>=0&&Y<=T.height-G&&D.readPixels(k,Y,X,G,Ht.convert(Vt),Ht.convert(Wt),ct)}finally{const Pt=b!==null?Nt.get(b).__webglFramebuffer:null;Ot.bindFramebuffer(D.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(T,k,Y,X,G,ct,Mt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(At=At[Mt]),At){const Pt=T.texture,Vt=Pt.format,Wt=Pt.type;if(!Jt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=T.width-X&&Y>=0&&Y<=T.height-G){Ot.bindFramebuffer(D.FRAMEBUFFER,At);const Lt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Lt),D.bufferData(D.PIXEL_PACK_BUFFER,ct.byteLength,D.STREAM_READ),D.readPixels(k,Y,X,G,Ht.convert(Vt),Ht.convert(Wt),0);const re=b!==null?Nt.get(b).__webglFramebuffer:null;Ot.bindFramebuffer(D.FRAMEBUFFER,re);const ge=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ef(D,ge,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Lt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ct),D.deleteBuffer(Lt),D.deleteSync(ge),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,k=null,Y=0){T.isTexture!==!0&&(Wa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,T=arguments[1]);const X=Math.pow(2,-Y),G=Math.floor(T.image.width*X),ct=Math.floor(T.image.height*X),Mt=k!==null?k.x:0,At=k!==null?k.y:0;R.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Mt,At,G,ct),Ot.unbindTexture()},this.copyTextureToTexture=function(T,k,Y=null,X=null,G=0){T.isTexture!==!0&&(Wa("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],k=arguments[2],G=arguments[3]||0,Y=null);let ct,Mt,At,Pt,Vt,Wt;Y!==null?(ct=Y.max.x-Y.min.x,Mt=Y.max.y-Y.min.y,At=Y.min.x,Pt=Y.min.y):(ct=T.image.width,Mt=T.image.height,At=0,Pt=0),X!==null?(Vt=X.x,Wt=X.y):(Vt=0,Wt=0);const Lt=Ht.convert(k.format),re=Ht.convert(k.type);R.setTexture2D(k,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);const ge=D.getParameter(D.UNPACK_ROW_LENGTH),xe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ve=D.getParameter(D.UNPACK_SKIP_PIXELS),le=D.getParameter(D.UNPACK_SKIP_ROWS),It=D.getParameter(D.UNPACK_SKIP_IMAGES),Pe=T.isCompressedTexture?T.mipmaps[G]:T.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,Pe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,At),D.pixelStorei(D.UNPACK_SKIP_ROWS,Pt),T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,G,Vt,Wt,ct,Mt,Lt,re,Pe.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,G,Vt,Wt,Pe.width,Pe.height,Lt,Pe.data):D.texSubImage2D(D.TEXTURE_2D,G,Vt,Wt,ct,Mt,Lt,re,Pe),D.pixelStorei(D.UNPACK_ROW_LENGTH,ge),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ve),D.pixelStorei(D.UNPACK_SKIP_ROWS,le),D.pixelStorei(D.UNPACK_SKIP_IMAGES,It),G===0&&k.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),Ot.unbindTexture()},this.copyTextureToTexture3D=function(T,k,Y=null,X=null,G=0){T.isTexture!==!0&&(Wa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,X=arguments[1]||null,T=arguments[2],k=arguments[3],G=arguments[4]||0);let ct,Mt,At,Pt,Vt,Wt,Lt,re,ge;const xe=T.isCompressedTexture?T.mipmaps[G]:T.image;Y!==null?(ct=Y.max.x-Y.min.x,Mt=Y.max.y-Y.min.y,At=Y.max.z-Y.min.z,Pt=Y.min.x,Vt=Y.min.y,Wt=Y.min.z):(ct=xe.width,Mt=xe.height,At=xe.depth,Pt=0,Vt=0,Wt=0),X!==null?(Lt=X.x,re=X.y,ge=X.z):(Lt=0,re=0,ge=0);const Ve=Ht.convert(k.format),le=Ht.convert(k.type);let It;if(k.isData3DTexture)R.setTexture3D(k,0),It=D.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)R.setTexture2DArray(k,0),It=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);const Pe=D.getParameter(D.UNPACK_ROW_LENGTH),ce=D.getParameter(D.UNPACK_IMAGE_HEIGHT),an=D.getParameter(D.UNPACK_SKIP_PIXELS),ei=D.getParameter(D.UNPACK_SKIP_ROWS),Ye=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Pt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Vt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Wt),T.isDataTexture||T.isData3DTexture?D.texSubImage3D(It,G,Lt,re,ge,ct,Mt,At,Ve,le,xe.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(It,G,Lt,re,ge,ct,Mt,At,Ve,xe.data):D.texSubImage3D(It,G,Lt,re,ge,ct,Mt,At,Ve,le,xe),D.pixelStorei(D.UNPACK_ROW_LENGTH,Pe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ce),D.pixelStorei(D.UNPACK_SKIP_PIXELS,an),D.pixelStorei(D.UNPACK_SKIP_ROWS,ei),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ye),G===0&&k.generateMipmaps&&D.generateMipmap(It),Ot.unbindTexture()},this.initRenderTarget=function(T){Nt.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),Ot.unbindTexture()},this.resetState=function(){A=0,w=0,b=null,Ot.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Cl?"display-p3":"srgb",e.unpackColorSpace=ue.workingColorSpace===or?"display-p3":"srgb"}}class Nl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new Nl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ul extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class m1 extends $e{constructor(t=null,e=1,n=1,i,a,r,o,l,c=Ee,d=Ee,h,u){super(null,r,o,l,c,d,i,a,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qc extends _n{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ss=new me,Xc=new me,Pa=[],$c=new Gi,g1=new me,Os=new dt,Fs=new bs;class Nn extends dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,g1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),$c.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union($c)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Fs.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(n),t.ray.intersectsSphere(Fs)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,ss),Xc.multiplyMatrices(n,ss),Os.matrixWorld=Xc,Os.raycast(t,Pa);for(let r=0,o=Pa.length;r<o;r++){const l=Pa[r];l.instanceId=a,l.object=this,e.push(l)}Pa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new m1(new Float32Array(i*this.count),i,this.count,Tl,kn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class gd extends Ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yc=new me,sl=new nd,La=new bs,Ia=new U;class v1 extends Re{constructor(t=new Qe,e=new gd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(i),La.radius+=a,t.ray.intersectsSphere(La)===!1)return;Yc.copy(i).invert(),sl.copy(t.ray).applyMatrix4(Yc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=u,v=f;g<v;g++){const p=c.getX(g);Ia.fromBufferAttribute(h,p),Kc(Ia,p,l,i,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=u,v=f;g<v;g++)Ia.fromBufferAttribute(h,g),Kc(Ia,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Kc(s,t,e,n,i,a,r){const o=sl.distanceSqToPoint(s);if(o<e){const l=new U;sl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class cr extends $e{constructor(t,e,n,i,a,r,o,l,c){super(t,e,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class x1{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(i),e.push(a),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(a-1);const d=n[i],u=n[i+1]-d,f=(r-d)/u;return(i+f)/(a-1)}getTangent(t,e){let i=t-1e-4,a=t+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),l=e||(r.isVector2?new se:new U);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,i=[],a=[],r=[],o=new U,l=new me;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new U)}a[0]=new U,r[0]=new U;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Be(i[f-1].dot(i[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(i[f],a[f])}if(e===!0){let f=Math.acos(Be(a[0].dot(a[t]),-1,1));f/=t,i[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let g=1;g<=t;g++)a[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],a[g])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Ol(){let s=0,t=0,e=0,n=0;function i(a,r,o,l){s=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){i(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,d,h){let u=(r-a)/c-(o-a)/(c+d)+(o-r)/d,f=(o-r)/d-(l-r)/(d+h)+(l-o)/h;u*=d,f*=d,i(r,o,u,f)},calc:function(a){const r=a*a,o=r*a;return s+t*a+e*r+n*o}}}const Da=new U,jr=new Ol,Jr=new Ol,Qr=new Ol;class _1 extends x1{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){const n=e,i=this.points,a=i.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,d;this.closed||o>0?c=i[(o-1)%a]:(Da.subVectors(i[0],i[1]).add(i[0]),c=Da);const h=i[o%a],u=i[(o+1)%a];if(this.closed||o+2<a?d=i[(o+2)%a]:(Da.subVectors(i[a-1],i[a-2]).add(i[a-1]),d=Da),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),jr.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,g,v,p),Jr.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,g,v,p),Qr.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,g,v,p)}else this.curveType==="catmullrom"&&(jr.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),Jr.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),Qr.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(jr.calc(l),Jr.calc(l),Qr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Pn extends Qe{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const d=[],h=[],u=[],f=[];let g=0;const v=[],p=n/2;let m=0;M(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(f,2));function M(){const y=new U,A=new U;let w=0;const b=(e-t)/n;for(let C=0;C<=a;C++){const L=[],x=C/a,E=x*(e-t)+t;for(let H=0;H<=i;H++){const O=H/i,W=O*l+o,Z=Math.sin(W),V=Math.cos(W);A.x=E*Z,A.y=-x*n+p,A.z=E*V,h.push(A.x,A.y,A.z),y.set(Z,b,V).normalize(),u.push(y.x,y.y,y.z),f.push(O,1-x),L.push(g++)}v.push(L)}for(let C=0;C<i;C++)for(let L=0;L<a;L++){const x=v[L][C],E=v[L+1][C],H=v[L+1][C+1],O=v[L][C+1];t>0&&(d.push(x,E,O),w+=3),e>0&&(d.push(E,H,O),w+=3)}c.addGroup(m,w,0),m+=w}function _(y){const A=g,w=new se,b=new U;let C=0;const L=y===!0?t:e,x=y===!0?1:-1;for(let H=1;H<=i;H++)h.push(0,p*x,0),u.push(0,x,0),f.push(.5,.5),g++;const E=g;for(let H=0;H<=i;H++){const W=H/i*l+o,Z=Math.cos(W),V=Math.sin(W);b.x=L*V,b.y=p*x,b.z=L*Z,h.push(b.x,b.y,b.z),u.push(0,x,0),w.x=Z*.5+.5,w.y=V*.5*x+.5,f.push(w.x,w.y),g++}for(let H=0;H<i;H++){const O=A+H,W=E+H;y===!0?d.push(W,W+1,O):d.push(W+1,W,O),C+=3}c.addGroup(m,C,y===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fi extends Pn{constructor(t=1,e=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new fi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hr extends Qe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],r=[];o(i),c(n),d(),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(a.slice(),3)),this.setAttribute("uv",new be(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const _=new U,y=new U,A=new U;for(let w=0;w<e.length;w+=3)f(e[w+0],_),f(e[w+1],y),f(e[w+2],A),l(_,y,A,M)}function l(M,_,y,A){const w=A+1,b=[];for(let C=0;C<=w;C++){b[C]=[];const L=M.clone().lerp(y,C/w),x=_.clone().lerp(y,C/w),E=w-C;for(let H=0;H<=E;H++)H===0&&C===w?b[C][H]=L:b[C][H]=L.clone().lerp(x,H/E)}for(let C=0;C<w;C++)for(let L=0;L<2*(w-C)-1;L++){const x=Math.floor(L/2);L%2===0?(u(b[C][x+1]),u(b[C+1][x]),u(b[C][x])):(u(b[C][x+1]),u(b[C+1][x+1]),u(b[C+1][x]))}}function c(M){const _=new U;for(let y=0;y<a.length;y+=3)_.x=a[y+0],_.y=a[y+1],_.z=a[y+2],_.normalize().multiplyScalar(M),a[y+0]=_.x,a[y+1]=_.y,a[y+2]=_.z}function d(){const M=new U;for(let _=0;_<a.length;_+=3){M.x=a[_+0],M.y=a[_+1],M.z=a[_+2];const y=p(M)/2/Math.PI+.5,A=m(M)/Math.PI+.5;r.push(y,1-A)}g(),h()}function h(){for(let M=0;M<r.length;M+=6){const _=r[M+0],y=r[M+2],A=r[M+4],w=Math.max(_,y,A),b=Math.min(_,y,A);w>.9&&b<.1&&(_<.2&&(r[M+0]+=1),y<.2&&(r[M+2]+=1),A<.2&&(r[M+4]+=1))}}function u(M){a.push(M.x,M.y,M.z)}function f(M,_){const y=M*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){const M=new U,_=new U,y=new U,A=new U,w=new se,b=new se,C=new se;for(let L=0,x=0;L<a.length;L+=9,x+=6){M.set(a[L+0],a[L+1],a[L+2]),_.set(a[L+3],a[L+4],a[L+5]),y.set(a[L+6],a[L+7],a[L+8]),w.set(r[x+0],r[x+1]),b.set(r[x+2],r[x+3]),C.set(r[x+4],r[x+5]),A.copy(M).add(_).add(y).divideScalar(3);const E=p(A);v(w,x+0,M,E),v(b,x+2,_,E),v(C,x+4,y,E)}}function v(M,_,y,A){A<0&&M.x===1&&(r[_]=M.x-1),y.x===0&&y.z===0&&(r[_]=A/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.vertices,t.indices,t.radius,t.details)}}class Fl extends hr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fl(t.radius,t.detail)}}class tr extends hr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new tr(t.radius,t.detail)}}class Oi extends Qe{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const d=[],h=new U,u=new U,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const M=[],_=m/n;let y=0;m===0&&r===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){const w=A/e;h.x=-t*Math.cos(i+w*a)*Math.sin(r+_*o),h.y=t*Math.cos(r+_*o),h.z=t*Math.sin(i+w*a)*Math.sin(r+_*o),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),p.push(w+y,1-_),M.push(c++)}d.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const _=d[m][M+1],y=d[m][M],A=d[m+1][M],w=d[m+1][M+1];(m!==0||r>0)&&f.push(_,y,w),(m!==n-1||l<Math.PI)&&f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _s extends Qe{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],l=[],c=[],d=new U,h=new U,u=new U;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*a,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(v),h.y=(t+e*Math.cos(p))*Math.sin(v),h.z=e*Math.sin(p),o.push(h.x,h.y,h.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,M=(i+1)*f+g;r.push(v,p,M),r.push(p,m,M)}this.setIndex(r),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Dt extends Ts{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $t(16777215),this.specular=new $t(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dr extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class vd extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const to=new me,Zc=new U,jc=new U;class xd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ll,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Zc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zc),jc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jc),e.updateMatrixWorld(),to.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(to),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(to)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Jc=new me,ks=new U,eo=new U;class M1 extends xd{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),ks.setFromMatrixPosition(t.matrixWorld),n.position.copy(ks),eo.copy(n.position),eo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(eo),n.updateMatrixWorld(),i.makeTranslation(-ks.x,-ks.y,-ks.z),Jc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc)}}class y1 extends dr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new M1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class S1 extends xd{constructor(){super(new Il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xa extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new S1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class _d extends dr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ml);const Qc={"640x360":[640,360],"800x450":[800,450],"960x540":[960,540],"1280x720":[1280,720]},qs=["640x360","800x450","960x540","1280x720"];class E1{renderer;canvas;target;quadScene;quadCamera;quadMat;quad;width;height;resName="640x360";constructor(t,e="640x360"){this.canvas=t,this.renderer=new p1({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=mn,this.renderer.toneMapping=Kn,this.renderer.shadowMap.enabled=!1,this.renderer.autoClear=!1;const[n,i]=Qc[e];this.width=n,this.height=i,this.resName=e,this.target=this.makeTarget(n,i),this.quadScene=new Ul,this.quadCamera=new Il(-1,1,1,-1,0,1),this.quadMat=new De({map:this.target.texture,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.quad=new dt(new Oe(2,2),this.quadMat),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.renderer.setSize(n,i,!1),this.canvas.width=n,this.canvas.height=i,this.resize()}makeTarget(t,e){const n=new vi(t,e,{minFilter:Ee,magFilter:Ee,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,samples:0});return n.texture.colorSpace=Jn,n}setResolution(t){if(t===this.resName)return;const[e,n]=Qc[t];this.resName=t,this.width=e,this.height=n,this.target.dispose(),this.target=this.makeTarget(e,n),this.quadMat.map=this.target.texture,this.quadMat.needsUpdate=!0,this.renderer.setSize(e,n,!1),this.canvas.width=e,this.canvas.height=n,this.resize()}get resolutionName(){return this.resName}cycleResolution(){const t=qs.indexOf(this.resName),e=qs[(t+1)%qs.length];return this.setResolution(e),e}resize(){const t=window.innerWidth,e=window.innerHeight,n=this.width/this.height;let i=t,a=e;t/e>n?i=e*n:a=t/n,this.canvas.style.width=`${Math.round(i)}px`,this.canvas.style.height=`${Math.round(a)}px`}render(t,e){this.renderer.setRenderTarget(this.target),this.renderer.clear(),this.renderer.render(t,e),this.renderer.setRenderTarget(null),this.renderer.clear(),this.renderer.render(this.quadScene,this.quadCamera)}}const us=["throttle","brake","left","right","handbrake","ers"],al={throttle:"THROTTLE",brake:"BRAKE / REVERSE",left:"STEER LEFT",right:"STEER RIGHT",handbrake:"HANDBRAKE",ers:"ERS BOOST"},th={Space:"SPACE",ShiftLeft:"L-SHIFT",ShiftRight:"R-SHIFT",ControlLeft:"L-CTRL",ControlRight:"R-CTRL",AltLeft:"L-ALT",AltRight:"R-ALT",ArrowUp:"UP",ArrowDown:"DOWN",ArrowLeft:"LEFT",ArrowRight:"RIGHT",Enter:"ENTER",Tab:"TAB",Backspace:"BKSP",CapsLock:"CAPS",Comma:"COMMA",Period:"PERIOD",Slash:"SLASH",Semicolon:"SEMI",Quote:"QUOTE",BracketLeft:"[",BracketRight:"]",Backquote:"`",Minus:"-",Equal:"=",Backslash:"\\"};function Fn(s){return s?th[s]?th[s]:s.startsWith("Key")?s.slice(3):s.startsWith("Digit")?s.slice(5):s.startsWith("Numpad")?`NUM ${s.slice(6)}`:s.toUpperCase():"—"}const Xs={ArrowUp:"DEFAULT THROTTLE",ArrowDown:"DEFAULT BRAKE / REVERSE",ArrowLeft:"DEFAULT STEER LEFT",ArrowRight:"DEFAULT STEER RIGHT",Escape:"PAUSE / BACK",KeyP:"CYCLE RENDER RESOLUTION",KeyM:"MUTE SOUND",KeyC:"CHANGE CAMERA",KeyR:"RESET CAR TO TRACK",KeyT:"TOGGLE TIMING TOWER",Enter:"CONFIRM / START RACE",Digit1:"PIT TYRE 1",Digit2:"PIT TYRE 2",Digit3:"PIT TYRE 3",Digit4:"PIT TYRE 4",Digit5:"PIT TYRE 5"};function b1(s,t,e){if(!t)return{ok:!1,reason:"NO KEY DETECTED"};if(Xs[t])return{ok:!1,reason:`${Fn(t)} IS RESERVED FOR ${Xs[t]}`};for(const n of us)if(n!==s&&e[n]===t)return{ok:!1,reason:`${Fn(t)} IS ALREADY USED BY ${al[n]}`,duplicateOf:n};return{ok:!0}}function Md(s){const t={},e=new Set;if(s&&typeof s=="object")for(const i of us){const a=typeof s[i]=="string"?s[i]:"";a&&!e.has(a)&&!Xs[a]&&(t[i]=a,e.add(a))}for(const i of us){if(t[i])continue;const a=_l[i];!e.has(a)&&!Xs[a]&&(t[i]=a,e.add(a))}const n="ABCDEFGHIJKLMNOPQRSTUVWXYZ";for(const i of us)if(!t[i])for(const a of n){const r=`Key${a}`;if(!e.has(r)&&!Xs[r]){t[i]=r,e.add(r);break}}return t}const T1={length:5793,points:[[263.8,-802],[283.9,-803.2],[304.1,-804.4],[324.3,-805.6],[344.4,-806.8],[364.6,-808.5],[384.3,-812.7],[401.5,-823.1],[414.8,-838.2],[430.4,-850.8],[449.1,-858.2],[468.7,-863.2],[488.2,-868.2],[507.6,-874],[526.8,-880.2],[546,-886.6],[565.1,-893],[584.3,-899.5],[603.4,-905.9],[622.6,-912.3],[641.7,-918.8],[660.9,-925.2],[680.1,-931.5],[699.5,-937.1],[719.3,-940.8],[739.3,-940.5],[758.7,-935.2],[775.9,-924.9],[789.7,-910.5],[799.4,-892.9],[805,-873.6],[808,-853.6],[810,-833.5],[811.9,-813.4],[813.8,-793.3],[815.7,-773.2],[817.7,-753.1],[819.7,-733],[821.8,-712.9],[823.8,-692.8],[825.7,-672.7],[826.7,-652.5],[824.7,-632.5],[816.6,-614.4],[802.6,-600.1],[785.8,-589],[768.2,-579.1],[750.4,-569.5],[732.7,-559.9],[714.9,-550.3],[697.1,-540.6],[679.4,-530.9],[661.8,-521.1],[644.2,-511.2],[626.5,-501.3],[608.9,-491.5],[591.3,-481.6],[573.6,-471.8],[555.9,-462],[538.3,-452.2],[520.7,-442.2],[503.4,-431.8],[486.5,-420.8],[470,-409.1],[453.8,-397],[438.1,-384.4],[422.6,-371.4],[407.3,-358.2],[392,-345.1],[376.6,-331.9],[361.3,-318.7],[346,-305.6],[330.7,-292.4],[315.5,-279.1],[300.4,-265.6],[285.4,-252.1],[270.4,-238.5],[255.5,-225],[240.4,-211.5],[225.3,-198.1],[210.2,-184.7],[195,-171.4],[179.8,-158],[164.6,-144.7],[149.5,-131.4],[134.3,-118],[119.1,-104.7],[103.9,-91.4],[88.8,-78],[73.6,-64.7],[58.4,-51.4],[43.3,-38],[28.1,-24.7],[12.9,-11.3],[-2,2.3],[-15.9,16.9],[-26.7,33.8],[-31.6,53.2],[-32.1,73.3],[-32,93.5],[-34.2,113.6],[-39.9,132.9],[-49.2,150.7],[-61.4,166.8],[-75.2,181.5],[-88.4,196.8],[-98.2,214.4],[-103.9,233.7],[-107.2,253.6],[-109.8,273.7],[-112.2,293.7],[-114.7,313.8],[-117.1,333.8],[-119.5,353.9],[-121.9,373.9],[-124.1,394],[-126.3,414.1],[-128.4,434.2],[-130.5,454.3],[-132.6,474.4],[-134.6,494.5],[-136.7,514.6],[-138.8,534.7],[-140.9,554.7],[-143,574.8],[-145,594.9],[-147.1,615],[-149.2,635.1],[-151.3,655.2],[-153.3,675.3],[-155.4,695.4],[-157.5,715.5],[-159.6,735.6],[-161.6,755.7],[-163.7,775.8],[-165.8,795.9],[-167.9,816],[-170,836.1],[-172,856.2],[-174.1,876.3],[-176.2,896.3],[-178.3,916.4],[-180.3,936.5],[-182.4,956.6],[-184.5,976.7],[-186.6,996.8],[-188.7,1016.9],[-190.7,1037],[-192.8,1057.1],[-194.9,1077.2],[-197,1097.3],[-199,1117.4],[-201.1,1137.5],[-203.5,1157.5],[-206.9,1177.5],[-212.8,1196.7],[-222.8,1214.2],[-236.8,1228.7],[-254,1239.2],[-273.2,1245.2],[-293.4,1246.5],[-313.3,1243.3],[-332.3,1236.5],[-350.2,1227],[-366.5,1215.2],[-381.2,1201.3],[-394,1185.7],[-404.8,1168.6],[-413.9,1150.6],[-421.4,1131.8],[-427.5,1112.6],[-432.2,1092.9],[-435.4,1073],[-437.5,1052.9],[-438.6,1032.7],[-439.3,1012.6],[-439.7,992.4],[-440.1,972.2],[-440.6,952],[-441.1,931.8],[-441.5,911.6],[-441.7,891.4],[-441.7,871.2],[-441.3,851],[-440.5,830.8],[-439.2,810.6],[-437.5,790.5],[-435.6,770.4],[-433.7,750.3],[-431.7,730.2],[-429.6,710.1],[-427.5,690],[-425.4,669.9],[-423.3,649.8],[-421.3,629.7],[-419.2,609.6],[-417.1,589.5],[-415,569.4],[-412.8,549.3],[-410.5,529.3],[-408.1,509.2],[-405.6,489.2],[-403.2,469.1],[-400.9,449],[-399,428.9],[-397.2,408.8],[-395.5,388.7],[-393.8,368.6],[-392.1,348.4],[-390.4,328.3],[-388.7,308.2],[-387,288],[-385.2,267.9],[-383.5,247.8],[-381.8,227.7],[-380.1,207.5],[-378.4,187.4],[-376.7,167.3],[-375,147.1],[-373.3,127],[-371.6,106.9],[-369.8,86.8],[-368.1,66.6],[-366.4,46.5],[-364.7,26.4],[-362.9,6.2],[-361.1,-13.9],[-359.2,-34],[-357.4,-54.1],[-355.5,-74.2],[-353.7,-94.3],[-351.8,-114.5],[-349.8,-134.6],[-346.2,-154.4],[-335.3,-171.1],[-319.1,-183.1],[-308.4,-199.3],[-308.5,-219.2],[-312.9,-238.9],[-318,-258.5],[-322.9,-278.1],[-327.1,-297.8],[-330.1,-317.8],[-331.6,-337.9],[-331.7,-358.1],[-330.8,-378.3],[-329.4,-398.5],[-327.9,-418.6],[-326.3,-438.8],[-324.8,-458.9],[-323.2,-479],[-321.1,-499.1],[-318,-519.1],[-313.6,-538.8],[-307.8,-558.1],[-300.8,-577.1],[-292.6,-595.5],[-283.2,-613.4],[-272.5,-630.6],[-260.6,-646.9],[-247.6,-662.3],[-233.6,-676.9],[-218.8,-690.6],[-203.1,-703.3],[-186.7,-715.1],[-169.6,-725.9],[-152.1,-735.9],[-134,-744.9],[-115.5,-752.9],[-96.5,-759.9],[-77.2,-766],[-57.7,-771.2],[-38,-775.4],[-18,-778.7],[2,-781.2],[22.1,-783.2],[42.2,-785],[62.4,-786.7],[82.5,-788.4],[102.6,-790.2],[122.7,-791.9],[142.9,-793.6],[163,-795.3],[183.1,-796.9],[203.3,-798.3],[223.4,-799.6],[243.6,-800.8]]},w1={length:5891,points:[[2.8,849.3],[-8.2,866.5],[-19.3,883.7],[-30.6,900.7],[-42.3,917.4],[-55.2,933.3],[-70.1,947.3],[-87.3,958.1],[-106.5,964.9],[-126.8,966.8],[-147,964.1],[-166.2,957.2],[-183.2,945.9],[-197.2,931],[-208.3,913.9],[-217.8,895.8],[-226.8,877.5],[-236.3,859.4],[-246.5,841.7],[-257.5,824.5],[-269.4,807.9],[-282,791.8],[-295.1,776.2],[-308.7,760.9],[-322.7,746],[-336.7,731.2],[-350.5,716.1],[-363.9,700.7],[-377,685.1],[-390.2,669.4],[-403.6,654],[-418.6,640.4],[-437.4,634.2],[-456.6,639.7],[-474.5,649.5],[-493.8,655.3],[-513.3,650.9],[-529.6,638.6],[-543.1,623.4],[-554.8,606.6],[-564.4,588.6],[-572.2,569.7],[-578,550.1],[-580.7,529.9],[-577.9,509.7],[-569.9,491],[-558.9,473.8],[-547,457.2],[-534.6,440.9],[-522.2,424.7],[-509.7,408.5],[-497.3,392.3],[-484.9,376.1],[-472.5,359.9],[-460,343.7],[-447.6,327.5],[-435.2,311.3],[-422.7,295.1],[-410.3,278.8],[-397.9,262.6],[-385.5,246.4],[-373,230.2],[-360.6,214],[-348.2,197.8],[-335.7,181.6],[-323.2,165.5],[-310.7,149.3],[-298.1,133.3],[-284.9,117.7],[-270.2,103.5],[-253,92.7],[-233.7,86.3],[-213.5,84.1],[-193.1,84.8],[-172.8,86.9],[-152.5,89.7],[-132.3,92.7],[-112.1,95.2],[-91.7,96.9],[-71.3,96.9],[-51,94.9],[-31.1,90.5],[-12.1,83.3],[5.7,73.3],[22.4,61.5],[38.5,49],[54.6,36.3],[70.5,23.6],[86.5,10.9],[102.5,-1.8],[118.5,-14.5],[134.8,-26.9],[151.8,-38],[170.8,-44.7],[190.1,-41],[203.7,-26.4],[211.7,-7.7],[217.7,11.8],[223.7,31.3],[231.9,50],[246.4,63.8],[265.8,63],[280.6,49.8],[290.3,31.9],[297.7,12.9],[303.8,-6.6],[308.8,-26.4],[312.5,-46.5],[314.3,-66.8],[313.3,-87.1],[308,-106.7],[297.6,-124.1],[283.9,-139.2],[269,-153.3],[254,-167],[238.9,-180.8],[223.8,-194.6],[208.7,-208.4],[193.6,-222.1],[178.6,-235.9],[163.5,-249.7],[148.4,-263.4],[133.3,-277.2],[118.2,-291],[103.1,-304.8],[88,-318.5],[73,-332.3],[57.9,-346.1],[42.8,-359.8],[27.7,-373.6],[12.6,-387.4],[-2.5,-401.2],[-17.6,-414.9],[-32.6,-428.7],[-47.7,-442.5],[-62.8,-456.2],[-77.9,-470],[-93,-483.8],[-108.1,-497.6],[-123.1,-511.3],[-138.2,-525.1],[-153.4,-538.8],[-169.1,-551.8],[-186,-563.3],[-204.6,-571.6],[-224.7,-575.2],[-244.9,-573.2],[-263.5,-564.9],[-277.5,-550.2],[-285.5,-531.5],[-289.6,-511.5],[-292.5,-491.2],[-296.3,-471.2],[-303.5,-452.2],[-316.3,-436.7],[-334.3,-427.8],[-354.3,-426.8],[-373.2,-433.7],[-388.1,-447.2],[-396.6,-465.5],[-397.6,-485.7],[-392.8,-505.5],[-385,-524.3],[-376.2,-542.7],[-367,-561],[-357.8,-579.2],[-348.6,-597.5],[-339.2,-615.6],[-329,-633.3],[-317.3,-650],[-304.1,-665.6],[-289.8,-680.1],[-274.6,-693.8],[-258.6,-706.5],[-241.5,-717.7],[-223.3,-726.9],[-204.2,-734.2],[-184.5,-739.7],[-164.4,-743.4],[-144.2,-746],[-123.9,-748.2],[-103.5,-750.2],[-83.2,-752.1],[-62.9,-753.9],[-42.5,-755.8],[-22.2,-757.7],[-1.8,-759.5],[18.5,-761.4],[38.8,-763.2],[59.2,-765],[79.5,-766.8],[99.9,-768.6],[120.2,-770.4],[140.6,-772.1],[160.9,-773.9],[181.3,-775.7],[201.6,-777.3],[222,-778.4],[242.5,-778.2],[262.7,-775.5],[282.1,-769.2],[299.7,-758.9],[314.7,-745.1],[326.8,-728.7],[336.1,-710.5],[343.4,-691.4],[349.4,-671.9],[354.7,-652.2],[359.8,-632.4],[364.9,-612.6],[370,-592.8],[374.9,-573],[379,-553],[382.4,-532.9],[385.2,-512.6],[387.6,-492.3],[389.6,-472],[391.2,-451.6],[392.4,-431.3],[393.5,-410.9],[394.5,-390.5],[395.5,-370.1],[396.2,-349.6],[396.8,-329.2],[397.5,-308.8],[398.6,-288.4],[400.7,-268.1],[405.1,-248.2],[412,-229],[420.6,-210.5],[429.7,-192.2],[437.5,-173.4],[442,-153.5],[441.6,-133.2],[437.3,-113.3],[430.9,-93.9],[423.9,-74.7],[417.2,-55.4],[412,-35.7],[409.3,-15.5],[410.4,4.8],[415.5,24.5],[424.1,42.9],[434.7,60.4],[445.5,77.7],[454.4,96],[459.3,115.7],[458.8,135.9],[452.6,155.2],[441.5,172.1],[426.8,186.3],[410.3,198.3],[393.1,209.2],[375.6,219.8],[358.8,231.4],[343.6,244.9],[330.5,260.6],[319.3,277.6],[309.1,295.3],[299.3,313.2],[289.7,331.2],[280,349.2],[270.4,367.2],[260.7,385.2],[250.9,403.2],[241.2,421.1],[231.4,439.1],[221.7,457],[211.9,475],[202.2,492.9],[192.4,510.9],[182.7,528.8],[172.9,546.8],[163.2,564.7],[153.4,582.6],[143.7,600.6],[133.9,618.5],[124.2,636.5],[114.4,654.4],[104.7,672.4],[94.9,690.3],[85.1,708.3],[75.4,726.2],[65.6,744.2],[55.9,762.1],[45.9,779.9],[35.6,797.6],[24.8,814.9],[13.9,832.2]]},A1={length:7004,points:[[572.9,341.5],[578.4,361.1],[584,380.7],[589.4,400.4],[594.6,420.1],[598.1,440.2],[597.3,460.4],[589.6,479.1],[576.5,494.7],[562.3,509.3],[551.1,526.1],[545.9,545.5],[546.3,565.8],[549.6,585.9],[553.9,605.9],[558,625.9],[560.7,646],[559.9,666.3],[553.6,685.4],[541.8,701.9],[526.8,715.6],[510.5,727.8],[493.8,739.5],[477,751.1],[460.2,762.7],[443.4,774.3],[426.6,785.9],[409.9,797.5],[393.1,809.1],[376.3,820.7],[359.5,832.3],[342.7,843.9],[325.9,855.5],[308.9,866.6],[290.9,876.2],[271.3,881.4],[251.3,879.3],[234,868.7],[223.6,851.4],[221.6,831.2],[227.8,812],[240.3,796],[256.1,783.2],[273.1,771.9],[290.4,761.1],[307.7,750.4],[324.9,739.4],[341.3,727.3],[355.1,712.5],[363.5,694.3],[365.1,674.2],[361.7,654.2],[355.9,634.6],[349.4,615.3],[342.8,596],[336.3,576.6],[329.9,557.3],[323.9,537.8],[318.4,518.1],[313.4,498.4],[308.9,478.5],[304.8,458.5],[301,438.5],[297.1,418.4],[293.3,398.4],[289.5,378.4],[285.6,358.3],[281.9,338.3],[278.3,318.2],[274.8,298.1],[271.5,278],[268.1,257.9],[264.1,237.9],[258.5,218.3],[250,199.8],[238.1,183.4],[223.1,169.7],[205.7,159.2],[186.6,152.1],[166.7,148.1],[146.4,145.9],[126.1,144.8],[105.7,145],[85.4,147.3],[65.7,152.2],[46.8,159.7],[29.1,169.9],[13.1,182.4],[-1.1,197],[-13.2,213.4],[-23.5,231],[-32.3,249.4],[-40.4,268.1],[-48.1,287],[-55.7,305.9],[-63.2,324.9],[-70.8,343.8],[-78.4,362.8],[-86,381.7],[-93.6,400.6],[-101.2,419.6],[-108.8,438.5],[-116.4,457.4],[-124,476.3],[-131.6,495.2],[-139.7,514],[-149,532.1],[-160.8,548.7],[-175.9,562.3],[-194,571.6],[-213.9,575.6],[-234.2,574.2],[-253.6,568],[-272,559.2],[-290.6,550.9],[-310.4,546],[-330.7,546.2],[-350.3,551.7],[-367.6,562.4],[-382,576.7],[-394.4,592.9],[-405.7,609.9],[-416.8,627.1],[-427.7,644.3],[-438.7,661.5],[-449.6,678.7],[-460.6,695.9],[-471.6,713],[-483.3,729.8],[-497,744.7],[-514.2,755.3],[-533.9,758.6],[-553.6,754.4],[-571.7,745.2],[-588.6,733.8],[-605.2,721.8],[-621.7,709.8],[-638,697.6],[-653.8,684.7],[-668,670.2],[-679.6,653.5],[-687.8,634.9],[-692.2,615.1],[-692.7,594.8],[-689.6,574.7],[-684.1,555.1],[-677.4,535.8],[-670,516.8],[-662,498.1],[-652.8,479.9],[-642.7,462.2],[-631.7,445],[-619.8,428.5],[-607,412.5],[-593.7,397.1],[-579.9,382],[-565.8,367.4],[-551.3,353],[-536.7,338.8],[-521.8,324.8],[-506.5,311.3],[-490.6,298.6],[-474,286.7],[-456.8,275.8],[-439.1,265.6],[-421.2,255.9],[-403.1,246.4],[-385.1,236.9],[-367,227.5],[-348.9,218.1],[-330.8,208.6],[-312.7,199.2],[-294.7,189.6],[-277,179.6],[-259.7,168.7],[-243.2,156.8],[-227.5,143.7],[-212.9,129.5],[-199.2,114.4],[-186.7,98.3],[-175.2,81.5],[-164.8,63.9],[-155.2,45.9],[-146.3,27.6],[-137.7,9.1],[-129.3,-9.5],[-120.9,-28.1],[-112.6,-46.7],[-104.3,-65.4],[-96.5,-84.2],[-89.9,-103.5],[-85.4,-123.4],[-83.8,-143.6],[-85.3,-163.9],[-89.5,-183.8],[-95.7,-203.3],[-102.8,-222.4],[-110.2,-241.4],[-117.5,-260.4],[-124.8,-279.5],[-132.1,-298.5],[-139.4,-317.6],[-146.5,-336.7],[-153.7,-355.8],[-160.6,-375],[-167.2,-394.3],[-172.9,-413.9],[-177.7,-433.7],[-181.9,-453.7],[-185.3,-473.8],[-188.2,-494],[-190.6,-514.2],[-192.5,-534.5],[-194.1,-554.9],[-195.6,-575.2],[-197,-595.6],[-198.3,-615.9],[-199.5,-636.3],[-199.2,-656.6],[-193,-675.8],[-175.5,-686],[-156.7,-693.5],[-146.7,-709.6],[-151.4,-729.1],[-161.1,-747],[-171.7,-764.4],[-182.3,-781.8],[-192.8,-799.3],[-203.1,-816.9],[-213.3,-834.6],[-223.4,-852.4],[-233.5,-870.1],[-243.6,-887.8],[-253.7,-905.5],[-263.8,-923.3],[-273.9,-941],[-283.9,-958.7],[-294,-976.4],[-304.2,-994.1],[-314.3,-1011.9],[-324.4,-1029.6],[-334.5,-1047.3],[-344.7,-1065],[-354.8,-1082.7],[-364.9,-1100.4],[-375.1,-1118.1],[-385.2,-1135.8],[-395.3,-1153.5],[-405.1,-1171.4],[-412,-1190.4],[-404.9,-1207.3],[-385.4,-1207.8],[-366.4,-1200.3],[-348.1,-1191.4],[-329.7,-1182.5],[-311.3,-1173.7],[-293,-1164.8],[-274.7,-1155.7],[-256.8,-1146],[-239.2,-1135.7],[-222,-1124.7],[-205.2,-1113.1],[-188.8,-1101],[-172.6,-1088.6],[-156.7,-1075.8],[-141.3,-1062.4],[-126.4,-1048.4],[-112.2,-1033.8],[-98.6,-1018.7],[-85.2,-1003.2],[-72.1,-987.6],[-59,-972],[-45.9,-956.4],[-32.8,-940.8],[-19.6,-925.1],[-6.5,-909.5],[6.6,-893.9],[19.7,-878.2],[32.8,-862.6],[45.9,-847],[59.1,-831.4],[72.6,-816.1],[87.2,-801.9],[103.2,-789.2],[120,-777.7],[136.8,-766.2],[152.8,-753.5],[166.8,-738.7],[178.2,-721.7],[186.9,-703.3],[193.2,-683.9],[197.5,-664],[200.9,-643.9],[205.2,-623.9],[211.7,-604.6],[220.6,-586.2],[230.8,-568.6],[241.5,-551.2],[252.3,-533.9],[263.2,-516.6],[274,-499.3],[284.8,-482],[295.6,-464.7],[306.4,-447.4],[317.2,-430.2],[328.1,-412.9],[338.9,-395.6],[349.6,-378.2],[359.8,-360.6],[369.2,-342.5],[377.6,-323.9],[385.1,-304.9],[391.7,-285.6],[397.6,-266.1],[403.3,-246.5],[409,-226.9],[414.6,-207.3],[420.2,-187.7],[425.8,-168.1],[431.5,-148.5],[437.1,-128.9],[442.7,-109.3],[448.3,-89.7],[453.9,-70],[459.6,-50.4],[465.2,-30.8],[470.8,-11.2],[476.5,8.4],[482.2,28],[487.8,47.6],[493.5,67.2],[499.2,86.7],[504.8,106.3],[510.5,125.9],[516.2,145.5],[521.8,165.1],[527.5,184.7],[533.2,204.3],[538.9,223.9],[544.5,243.5],[550.2,263.1],[555.9,282.7],[561.5,302.3],[567.2,321.9]]},R1={length:5807,points:[[-573.5,-81.7],[-554.5,-74.4],[-535.5,-67.2],[-516.4,-60.2],[-497.2,-53.4],[-478,-46.7],[-458.8,-40],[-439.5,-33.5],[-420.2,-27.2],[-400.8,-21],[-381.4,-14.9],[-362,-8.7],[-342.7,-2.3],[-323.4,4.2],[-304.2,10.9],[-285,17.8],[-266,24.9],[-247,32.1],[-227.9,39.2],[-208.6,45.7],[-188.8,50.2],[-168.5,51.3],[-148.3,48.9],[-128.6,43.8],[-109.4,37.1],[-90.7,29.2],[-72.4,20.3],[-54.6,10.4],[-37.4,-.5],[-20.9,-12.5],[-5.2,-25.3],[10.1,-38.8],[25,-52.6],[39.8,-66.5],[54.7,-80.4],[69.6,-94.3],[84.5,-108.2],[99.4,-122],[114.6,-135.5],[130.3,-148.5],[146.9,-160.2],[165.4,-168.1],[185.3,-167],[204.3,-159.8],[224.1,-156.7],[242.9,-163.3],[260,-174.3],[277.4,-184.8],[296.3,-192.2],[316.3,-195.7],[336.7,-195.7],[356.8,-193.1],[376.6,-188.2],[395.7,-181.3],[414,-172.5],[431.5,-162.1],[448,-150.2],[463.4,-136.9],[477.8,-122.5],[491.6,-107.5],[504.9,-92.1],[517.9,-76.5],[530.8,-60.8],[543.7,-45],[556.6,-29.3],[569.4,-13.5],[582.3,2.2],[595.2,18],[608.1,33.7],[621,49.5],[633.9,65.2],[646.8,80.9],[659.7,96.7],[672.6,112.4],[685.5,128.1],[698.5,143.7],[711.5,159.4],[724.5,175],[737.5,190.7],[750.5,206.3],[763.5,222],[776.5,237.6],[789.5,253.3],[802.4,269],[815.3,284.8],[828.2,300.5],[841.1,316.3],[853.9,332],[866.8,347.8],[879.7,363.6],[892.5,379.3],[905.4,395.1],[918.2,410.9],[930.9,426.8],[942.7,443.3],[952.7,461.1],[959.2,480.3],[961.7,500.5],[960.1,520.7],[955.6,540.6],[949,559.8],[939.8,577.9],[926.4,593],[908.7,602.5],[888.8,604.7],[869.4,599.6],[852.6,588.5],[838.8,573.7],[826.9,557.2],[815.6,540.2],[804.5,523.2],[793.4,506.1],[782.3,489.1],[771.2,472.1],[759.7,455.3],[746.9,439.5],[731.4,426.5],[713,418.1],[693.2,414],[673,411.9],[652.8,409.1],[633.5,403],[616.7,391.8],[604.1,376],[595.6,357.6],[589.4,338.2],[584,318.6],[578,299.2],[570,280.5],[558.7,263.6],[543.8,249.8],[526,240],[506.4,234.3],[486.3,231.7],[466,230.4],[445.7,228.2],[426.1,223.1],[408.1,213.7],[393,200.2],[381.9,183.2],[375.1,164.2],[372.9,144],[375.1,123.8],[380.3,104.2],[386.8,84.9],[393.3,65.6],[398.2,45.9],[399.7,25.7],[396.4,5.8],[387.9,-12.5],[374.7,-27.8],[358.4,-39.9],[340.8,-50.1],[322.6,-59.2],[303.9,-67.2],[284.7,-73.8],[264.9,-78.4],[244.8,-81.1],[224.5,-81.9],[204.2,-80.5],[184.3,-76.7],[164.9,-70.4],[146.3,-62.4],[128.3,-52.8],[111.2,-41.8],[95.2,-29.3],[80.3,-15.5],[66.2,-.8],[52.8,14.5],[39.8,30.1],[26.8,45.8],[13.9,61.5],[.9,77.2],[-12.2,92.7],[-26.6,107.1],[-43.6,118],[-62.8,124.1],[-83,127],[-103.2,128.9],[-123.5,130.8],[-143.7,132.6],[-164,133.7],[-184.2,131.6],[-201.3,121.2],[-210.5,103.1],[-216.1,83.5],[-220.9,63.7],[-225.6,43.9],[-230,24.1],[-233.9,4.1],[-237.5,-15.9],[-241,-36],[-244.4,-56],[-247.9,-76.1],[-251.4,-96.1],[-254.8,-116.2],[-258.2,-136.2],[-261.2,-156.4],[-262.7,-176.6],[-261.6,-196.9],[-257.5,-216.8],[-250.9,-236],[-243.2,-254.9],[-235.6,-273.7],[-230.7,-293.3],[-235.7,-311.9],[-253.8,-315.7],[-269.3,-302.8],[-281,-286.1],[-291.4,-268.7],[-301.8,-251.2],[-312.5,-233.9],[-323.4,-216.7],[-334.8,-199.9],[-347.2,-183.7],[-360.9,-168.7],[-376.1,-155.3],[-392.8,-143.6],[-410.7,-134.1],[-429.7,-127],[-449.5,-122.3],[-469.6,-119.3],[-489.9,-117.6],[-510.2,-117.1],[-530.5,-118.1],[-550.7,-120.7],[-570.6,-124.7],[-590.4,-129.7],[-609.9,-135.5],[-629.1,-142],[-648.1,-149.2],[-666.8,-157.3],[-684.9,-166.6],[-702.3,-177],[-719,-188.7],[-734.7,-201.6],[-749.6,-215.5],[-763.4,-230.4],[-776.1,-246.3],[-787.5,-263.1],[-797.5,-280.8],[-806.1,-299.2],[-813.8,-318.1],[-821.1,-337.1],[-828.3,-356.1],[-835.9,-375],[-844,-393.6],[-853.3,-411.7],[-864.8,-428.4],[-879.7,-442],[-897.9,-450.6],[-917.7,-454.4],[-938,-454.4],[-958.2,-451.8],[-977.8,-446.7],[-996.4,-438.5],[-1012.4,-426.2],[-1023.7,-409.6],[-1028.6,-390],[-1027.1,-369.9],[-1020.1,-350.8],[-1008.9,-333.9],[-995.1,-318.9],[-980.1,-305.2],[-964.7,-291.9],[-949.3,-278.7],[-933.7,-265.6],[-917.8,-252.8],[-901.6,-240.5],[-885.1,-228.6],[-868.4,-217],[-851.5,-205.7],[-834.3,-194.8],[-816.8,-184.4],[-798.9,-174.7],[-780.7,-165.6],[-762.5,-156.6],[-744.3,-147.6],[-725.9,-138.9],[-707.2,-130.8],[-688.2,-123.5],[-669.1,-116.5],[-649.9,-109.8],[-630.7,-103.1],[-611.5,-96.2],[-592.5,-89]]},C1={length:3337,points:[[-341.04,140.53],[-340.04,130.44],[-339.03,120.35],[-337.36,110.36],[-335.59,100.38],[-333.47,90.47],[-331.24,80.58],[-329,70.69],[-326.75,60.8],[-324.29,50.97],[-321.6,41.2],[-317.63,32.05],[-311.57,23.92],[-304.45,17.15],[-295.12,13.18],[-285.64,9.73],[-275.65,8.01],[-265.65,6.33],[-255.6,4.99],[-245.55,3.66],[-235.53,2.18],[-225.5,.7],[-215.53,-1.14],[-205.57,-3.05],[-195.68,-5.26],[-185.82,-7.6],[-176,-10.13],[-166.22,-12.81],[-156.46,-15.55],[-146.73,-18.36],[-136.98,-21.16],[-127.23,-23.92],[-117.46,-26.63],[-107.64,-29.17],[-97.82,-31.67],[-87.91,-33.81],[-78,-35.96],[-68.02,-37.73],[-58.04,-39.5],[-48.07,-41.31],[-38.09,-43.12],[-28.24,-45.48],[-18.43,-48.05],[-8.81,-51.19],[.7,-54.72],[10.09,-58.52],[19.36,-62.63],[28.62,-66.74],[37.89,-70.85],[47.19,-74.88],[56.61,-78.63],[66.05,-82.33],[75.73,-85.33],[85.41,-88.34],[95.28,-90.65],[105.15,-92.94],[115.11,-94.84],[125.08,-96.65],[135.04,-98.57],[144.98,-100.53],[154.83,-102.93],[164.59,-105.65],[174.11,-109.06],[183.32,-113.28],[192.15,-118.16],[200.25,-124.25],[207.97,-130.74],[214.41,-138.57],[220.53,-146.59],[224.42,-155.95],[228.28,-165.32],[229.05,-175.43],[229.82,-185.54],[228.03,-195.48],[225.97,-205.41],[222.05,-214.7],[217.63,-223.83],[212.03,-232.22],[205.85,-240.26],[199.54,-248.19],[193.12,-256.04],[187.52,-264.41],[183.03,-273.49],[180,-282.9],[180.34,-293.03],[181.39,-303],[185.41,-312.31],[189.56,-321.54],[195.13,-330.02],[200.7,-338.49],[206.69,-346.67],[212.7,-354.83],[218.76,-362.95],[224.83,-371.08],[230.86,-379.23],[236.87,-387.39],[242.88,-395.55],[248.9,-403.71],[254.9,-411.88],[260.89,-420.06],[266.91,-428.22],[272.97,-436.34],[279.12,-444.39],[285.62,-452.18],[292.24,-459.82],[300.59,-465.58],[308.93,-471.33],[318.9,-469.63],[328.75,-467.66],[334.45,-459.28],[340.15,-450.9],[343.89,-441.49],[347.52,-432.02],[351.85,-422.86],[356.33,-413.77],[363.28,-407.02],[372.11,-410.62],[372.07,-420.21],[367.69,-429.35],[367.39,-439.24],[368.28,-449.33],[374.43,-456.49],[382.57,-462.52],[391.58,-466.92],[401.15,-470.27],[410.99,-472.27],[421.11,-472.86],[430.37,-470.68],[438.35,-464.43],[443.84,-456.63],[445.93,-446.71],[447.29,-436.72],[447.19,-426.58],[446.98,-416.45],[446.31,-406.33],[445.61,-396.22],[444.51,-386.14],[443.41,-376.07],[442.04,-366.02],[440.66,-355.98],[439.04,-345.97],[437.36,-335.97],[435.52,-326],[433.62,-316.05],[431.46,-306.14],[429.13,-296.28],[426.56,-286.48],[423.7,-276.75],[420.6,-267.1],[417.03,-257.62],[413.31,-248.19],[409.01,-239.01],[404.65,-229.86],[399.65,-221.04],[394.64,-212.23],[389.05,-203.77],[383.43,-195.34],[377.37,-187.21],[371.22,-179.15],[364.8,-171.32],[358.25,-163.58],[351.47,-156.04],[344.52,-148.66],[337.31,-141.55],[329.77,-134.77],[322.04,-128.24],[313.88,-122.22],[305.62,-116.35],[296.98,-111.05],[288.33,-105.77],[279.49,-100.8],[270.65,-95.83],[261.63,-91.2],[252.61,-86.59],[243.51,-82.12],[234.39,-77.68],[225.23,-73.35],[216.04,-69.07],[206.8,-64.9],[197.51,-60.83],[188.16,-56.92],[178.73,-53.2],[169.25,-49.62],[159.66,-46.33],[150.05,-43.13],[140.29,-40.37],[130.53,-37.63],[120.69,-35.19],[110.85,-32.76],[100.95,-30.59],[91.04,-28.45],[81.1,-26.45],[71.16,-24.49],[61.3,-22.12],[51.5,-19.55],[42.15,-15.79],[33.2,-11.04],[24.29,-6.19],[15.47,-1.21],[6.28,2.78],[-3.69,4.61],[-13.7,6.09],[-23.83,6.23],[-33.97,6.42],[-44.09,6.99],[-54.21,7.56],[-64.28,8.73],[-74.35,9.93],[-84.4,11.24],[-94.45,12.57],[-104.5,13.9],[-114.55,15.24],[-124.59,16.6],[-134.63,17.99],[-144.67,19.39],[-154.71,20.82],[-164.74,22.27],[-174.77,23.75],[-184.8,25.25],[-194.81,26.82],[-204.82,28.42],[-214.77,30.37],[-224.72,32.33],[-234.22,35.85],[-243.69,39.45],[-251.7,45.55],[-259.42,52.11],[-265.34,60.22],[-270.63,68.87],[-274.93,78.01],[-278.64,87.44],[-281.84,97.05],[-284.51,106.83],[-286.79,116.69],[-288.42,126.7],[-289.77,136.73],[-290.35,146.85],[-290.74,156.97],[-289.98,167.08],[-289.2,177.19],[-286,186.8],[-282.79,196.42],[-277.6,205.09],[-272.16,213.65],[-266.96,222.35],[-261.85,231.1],[-257.97,240.41],[-254.77,250.03],[-252.22,259.82],[-250.27,269.77],[-248.4,279.73],[-246.68,289.72],[-244.96,299.71],[-243.24,309.71],[-241.61,319.71],[-240.56,329.79],[-239.55,339.87],[-240.89,349.92],[-242.23,359.97],[-244.94,369.73],[-247.8,379.45],[-248.86,389.49],[-249.4,399.61],[-247.91,409.54],[-245.46,419.38],[-242.16,428.93],[-238.19,438.26],[-233.8,447.38],[-228.89,456.25],[-223.67,464.92],[-217.8,473.19],[-211.7,481.26],[-204.68,488.57],[-197.59,495.81],[-189.65,502.12],[-181.72,508.43],[-173.85,514.82],[-165.98,521.21],[-161.51,530.1],[-157.77,539.52],[-163.46,546.81],[-170.9,553.69],[-180.23,557.18],[-190,559.87],[-200.03,560.4],[-210.16,560.01],[-219.52,556.89],[-228.39,551.97],[-235.59,545.24],[-241.27,536.84],[-246.69,528.29],[-251.71,519.48],[-256.84,510.74],[-262.23,502.15],[-267.6,493.55],[-272.84,484.87],[-278.07,476.19],[-282.54,467.09],[-287.02,458],[-290.78,448.59],[-294.45,439.14],[-297.69,429.54],[-300.8,419.89],[-303.74,410.19],[-306.6,400.46],[-309.41,390.72],[-312.17,380.97],[-314.88,371.2],[-317.51,361.41],[-320.07,351.6],[-322.46,341.75],[-324.8,331.88],[-326.8,321.94],[-328.79,312.01],[-330.46,302.01],[-332.14,292.01],[-333.59,281.98],[-335.02,271.94],[-336.3,261.88],[-337.54,251.82],[-338.6,241.74],[-339.56,231.65],[-340.39,221.55],[-341.11,211.44],[-341.68,201.32],[-342.01,191.18],[-342.25,181.05],[-342.2,170.91],[-342.09,160.78],[-341.56,150.65]]},P1={length:5412,points:[[-147.4,598.7],[-165.3,608.7],[-183.2,618.7],[-201,628.7],[-218.9,638.7],[-236.9,648.4],[-255.8,656.2],[-275.7,657.4],[-292.4,646.9],[-303.5,629.8],[-311.6,611],[-317.4,591.3],[-320.2,571.1],[-320.9,550.6],[-320.6,530.1],[-320.1,509.7],[-319.5,489.2],[-318.8,468.7],[-318.2,448.3],[-317.5,427.8],[-316.8,407.3],[-316.2,386.8],[-315.5,366.4],[-314.9,345.9],[-314.2,325.4],[-313.5,305],[-312.6,284.5],[-311.4,264.1],[-310,243.6],[-308.6,223.2],[-307.3,202.8],[-305.9,182.3],[-304.5,161.9],[-303.1,141.5],[-301.7,121],[-300.3,100.6],[-298.9,80.2],[-297.5,59.7],[-296.2,39.3],[-295.1,18.8],[-294.2,-1.6],[-293.6,-22.1],[-293,-42.6],[-292.5,-63],[-291.9,-83.5],[-291.3,-104],[-290.8,-124.5],[-290.2,-144.9],[-289.6,-165.4],[-289,-185.9],[-288.5,-206.4],[-287.9,-226.8],[-287.3,-247.3],[-286.8,-267.8],[-286.2,-288.2],[-285.6,-308.7],[-284.9,-329.2],[-284.2,-349.7],[-283.4,-370.1],[-282.5,-390.6],[-281.7,-411],[-280.9,-431.5],[-280.1,-452],[-279.2,-472.4],[-278.4,-492.9],[-277.5,-513.4],[-275.2,-533.7],[-265.5,-550.6],[-246.6,-550.5],[-230.1,-538.6],[-215,-524.8],[-198.3,-513.1],[-178.5,-508.1],[-158.2,-510.2],[-138.4,-515.5],[-118.8,-521.5],[-99,-526.7],[-78.8,-529.8],[-58.4,-530.1],[-38,-527.9],[-17.8,-524.4],[2.3,-520.5],[22.4,-516.7],[42.5,-512.8],[62.6,-508.9],[82.7,-505],[102.8,-501.1],[122.9,-497.2],[143,-493.3],[163.1,-489.4],[183.3,-485.5],[203.4,-481.6],[223.5,-477.7],[243.6,-473.8],[263.7,-469.9],[283.8,-466],[303.9,-462.1],[324,-458.3],[344.1,-454.4],[364.2,-450.5],[384.3,-446.6],[404.4,-442.7],[424.5,-438.8],[444.6,-434.8],[464.6,-430.1],[483.4,-422.6],[497.3,-408.5],[499.8,-388.9],[492,-370.3],[479,-354.7],[463.6,-341.1],[447.5,-328.5],[431.1,-316.2],[414.8,-303.9],[398.8,-291],[383.6,-277.4],[369,-263],[354.8,-248.2],[340.9,-233.2],[328.2,-217.1],[317.3,-199.8],[308.1,-181.5],[298.8,-163.3],[287,-146.6],[270.8,-134.1],[251.3,-127.9],[230.9,-127.1],[210.5,-129],[190.1,-130.8],[169.7,-129.9],[150.2,-124.1],[133,-113.3],[118.2,-99.2],[104.8,-83.6],[92.1,-67.6],[79.4,-51.5],[66.7,-35.4],[54,-19.4],[41.3,-3.3],[28.6,12.7],[15.2,28.2],[-.4,41.2],[-19.6,44.2],[-31.8,29.2],[-33.7,8.9],[-32,-11.5],[-29,-31.7],[-25.6,-51.9],[-22.3,-72.1],[-18.9,-92.3],[-15.5,-112.5],[-12.1,-132.7],[-8.8,-152.9],[-5.5,-173.2],[-2.3,-193.4],[.8,-213.6],[3.9,-233.9],[6.8,-254.2],[9,-274.5],[8.7,-294.9],[4.3,-314.8],[-4.7,-333],[-17.6,-348.9],[-32.8,-362.5],[-50.7,-371.9],[-67.6,-364.7],[-73.8,-345.2],[-77,-325],[-79.7,-304.7],[-82.4,-284.4],[-85,-264.1],[-87.2,-243.7],[-88.9,-223.3],[-90.2,-202.8],[-91.3,-182.4],[-92.4,-162],[-93.5,-141.5],[-94.7,-121.1],[-95.8,-100.6],[-96.9,-80.1],[-98,-59.7],[-99.1,-39.2],[-100.1,-18.8],[-101.1,1.7],[-102,22.1],[-102.8,42.6],[-103.5,63.1],[-104.3,83.5],[-105,104],[-105.8,124.5],[-106.5,144.9],[-107.3,165.4],[-108.1,185.9],[-109,206.3],[-109.8,226.8],[-110.6,247.2],[-111.5,267.7],[-112.1,288.2],[-111.7,308.6],[-108.4,328.7],[-98.8,346.4],[-82.5,357.9],[-62.7,362.6],[-42.4,362.3],[-22.3,358.4],[-3.1,351.4],[14.8,341.7],[31.5,329.8],[46.4,315.9],[59.4,300],[70.1,282.6],[78.9,264.1],[86.7,245.2],[94.5,226.3],[103,207.7],[113.3,189.9],[125.9,173.9],[141,160.1],[158.1,149],[176.9,141],[196.9,136.3],[217.3,135.1],[237.6,137.2],[257.4,142.5],[276.4,150.1],[294.9,158.9],[313.3,167.9],[331.6,177],[349.8,186.4],[367.5,196.7],[383.9,209],[397.8,224],[407.3,242.1],[408.9,262.2],[400.8,280.6],[386.7,295.4],[370.2,307.5],[352.8,318.3],[335,328.4],[317.2,338.5],[299.3,348.5],[281.4,358.5],[263.6,368.5],[245.7,378.5],[227.8,388.5],[209.9,398.5],[192.1,408.5],[174.2,418.5],[156.3,428.5],[138.5,438.5],[120.6,448.6],[102.7,458.6],[84.9,468.6],[67,478.6],[49.1,488.6],[31.3,498.6],[13.4,508.6],[-4.5,518.6],[-22.3,528.6],[-40.2,538.6],[-58.1,548.6],[-76,558.6],[-93.8,568.6],[-111.7,578.7],[-129.6,588.7]]},L1={length:4309,points:[[-241.5,185.8],[-236.8,205.8],[-231.9,225.8],[-227.1,245.8],[-222.1,265.8],[-217.1,285.7],[-212,305.7],[-206.9,325.6],[-201.8,345.5],[-196.6,365.4],[-191.5,385.4],[-186.3,405.3],[-181.2,425.2],[-176,445.1],[-170.9,465.1],[-165.7,485],[-160.5,504.9],[-155,524.7],[-148.2,544.2],[-138.6,562.3],[-124.5,577],[-105.5,583.6],[-85.8,579.3],[-68.6,568.2],[-52.5,555.4],[-34.7,545.6],[-14.6,543.7],[4.9,549.6],[23.6,558.1],[42.6,565.9],[62.4,571.4],[82.8,573.9],[103.4,573.5],[123.7,570.2],[143.3,564],[161.7,554.9],[178.7,543.3],[193.9,529.5],[207.1,513.7],[218.2,496.4],[227.2,477.9],[234.5,458.7],[240.8,439.1],[246.8,419.4],[252.7,399.7],[258.5,379.9],[263.9,360.1],[269.1,340.2],[274.2,320.2],[279.3,300.3],[284.4,280.4],[289.5,260.4],[294.5,240.5],[299.5,220.5],[304.4,200.5],[309.3,180.5],[314.2,160.6],[319.3,140.6],[324.5,120.7],[329.7,100.8],[334.9,80.9],[340.2,61],[345.4,41.1],[350.6,21.2],[355.9,1.3],[361.1,-18.6],[366.4,-38.5],[371.6,-58.4],[376.8,-78.3],[382.1,-98.2],[387.2,-118.2],[391.6,-138.3],[392.6,-158.7],[386.3,-178.1],[372.2,-192.6],[353.8,-201.5],[334,-207],[313.8,-211.2],[293.5,-214.7],[273.1,-217.1],[252.6,-217.1],[232.3,-214.1],[212.8,-207.6],[194.7,-198.1],[178.1,-185.9],[163.3,-171.7],[149.8,-156.2],[137.1,-140],[124.7,-123.5],[112.5,-107],[100.2,-90.5],[88.1,-73.9],[76,-57.2],[64.1,-40.4],[52.2,-23.6],[40.3,-6.8],[28.4,10],[16.3,26.6],[4,43.2],[-8.3,59.6],[-20.6,76.1],[-33.2,92.4],[-47.1,107.5],[-63.8,119.3],[-83,126.3],[-103.3,128.4],[-123.7,126.6],[-143.6,121.4],[-162.2,112.8],[-178.6,100.5],[-191.3,84.5],[-200,65.9],[-205.9,46.2],[-210.5,26.1],[-214.3,5.9],[-217.4,-14.4],[-219,-34.9],[-217.2,-55.4],[-207,-72.7],[-187.9,-78.1],[-168.3,-72.7],[-149.8,-63.7],[-130.4,-57.4],[-110.3,-58.5],[-93,-68.9],[-82.7,-86.4],[-81.6,-106.8],[-89.2,-125.8],[-101.3,-142.5],[-115.2,-157.6],[-129.4,-172.5],[-142.9,-188],[-154.7,-204.9],[-163.9,-223.2],[-170.6,-242.6],[-175.2,-262.7],[-177.1,-283.1],[-173.1,-302.9],[-158.2,-315],[-139,-310.2],[-123.5,-296.7],[-109.6,-281.5],[-95.9,-266.1],[-81.9,-251.1],[-66.7,-237.2],[-49.6,-225.9],[-30.4,-218.4],[-10.2,-215],[10.4,-215.5],[30.4,-219.9],[49.1,-228.4],[65.7,-240.4],[80,-255.2],[92.5,-271.5],[103.9,-288.6],[114.9,-306],[125.6,-323.6],[136.3,-341.2],[146.9,-358.8],[157.6,-376.4],[167.4,-394.5],[173.4,-413.9],[170,-433.4],[156.4,-448.2],[138.5,-458.1],[119.4,-465.9],[100.1,-473],[80.5,-479.3],[60.4,-483.3],[39.9,-483.9],[19.4,-481.9],[-.9,-478.5],[-21,-474.2],[-40.9,-469],[-60.5,-462.7],[-79.7,-455.2],[-98.5,-446.9],[-116.9,-437.8],[-134.9,-427.8],[-152.2,-416.6],[-168.3,-403.8],[-183,-389.5],[-195.8,-373.4],[-206.3,-355.7],[-214.6,-336.9],[-221.3,-317.4],[-227,-297.7],[-232.1,-277.7],[-236.8,-257.7],[-241.1,-237.6],[-245,-217.4],[-248.8,-197.2],[-253.1,-177],[-257.9,-157],[-262.8,-137],[-267.7,-117],[-272.5,-97],[-277,-76.9],[-280.4,-56.7],[-282.2,-36.1],[-282.3,-15.6],[-281.1,5],[-278.6,25.4],[-274.9,45.6],[-270.5,65.7],[-265.6,85.7],[-260.7,105.7],[-255.8,125.7],[-251.1,145.7],[-246.3,165.7]]},I1={length:4927,points:[[-469,334.2],[-473,354.4],[-476.9,374.6],[-480.9,394.8],[-484.8,415],[-489.2,435.2],[-495.8,454.6],[-508.9,469.9],[-528.5,469.8],[-544.6,457.5],[-557.3,441.3],[-569.9,425],[-584,410.2],[-599.5,396.6],[-615.2,383.3],[-630.6,369.6],[-645.1,355],[-657.5,338.7],[-665.9,320],[-669.4,299.8],[-670.6,279.3],[-678.5,260.7],[-695,248.6],[-712.8,238.3],[-729.9,226.7],[-745.1,213],[-756.4,196],[-761.2,176.3],[-759,156.1],[-751.6,137],[-742,118.8],[-732,100.8],[-721.9,82.8],[-711.9,64.9],[-701.9,46.9],[-691.8,28.9],[-681.8,10.9],[-671.8,-7.1],[-661.7,-25],[-651.7,-43],[-641.7,-61],[-631.7,-79],[-621.7,-97],[-611.7,-115],[-601.7,-133],[-591.6,-150.9],[-580.9,-168.6],[-568.5,-184.9],[-552.6,-197.7],[-532.9,-202.2],[-513.3,-196.2],[-496.3,-184.7],[-480.8,-171.1],[-466.1,-156.7],[-451.9,-141.8],[-437.6,-126.9],[-423.4,-112.1],[-408.4,-98],[-390.2,-90],[-373,-98.7],[-361.6,-115.7],[-352,-133.9],[-342.5,-152.1],[-332.7,-170.2],[-322.5,-188.1],[-312.1,-205.9],[-301.5,-223.6],[-290.2,-240.8],[-275.3,-254.8],[-255.1,-256.1],[-235.9,-248.8],[-217.9,-239],[-200,-228.7],[-182.2,-218.4],[-164.4,-208],[-146.6,-197.7],[-128.7,-187.4],[-110.9,-177.1],[-93.1,-166.8],[-75.3,-156.5],[-57.4,-146.2],[-39.6,-135.9],[-21.8,-125.6],[-3.9,-115.4],[14.3,-105.7],[32.9,-97],[52.1,-89.6],[71.9,-83.9],[92.1,-80],[112.5,-77.7],[133.1,-76.1],[153.6,-74.8],[174.2,-73.6],[194.7,-72.4],[215.3,-71.2],[235.8,-70],[256.4,-68.8],[276.9,-67.6],[297.5,-66.3],[318,-65.1],[338.6,-63.9],[359.1,-62.7],[379.7,-61.5],[400.2,-60.3],[420.8,-59.1],[441.4,-58.3],[461.9,-58.9],[482,-62.8],[500.5,-71.4],[515.3,-85.4],[524.3,-103.6],[527.5,-123.8],[527,-144.3],[524.6,-164.8],[521,-185],[516.5,-205.1],[510.8,-224.9],[504.2,-244.4],[497.3,-263.8],[490.1,-283.1],[482.8,-302.3],[475.8,-321.7],[470.4,-341.6],[467.6,-361.9],[467.2,-382.5],[468.6,-403],[471.7,-423.3],[478,-442.9],[490.2,-459.3],[509.7,-462.3],[527.4,-452.3],[543.5,-439.4],[560.7,-428.3],[579.7,-420.8],[599.8,-416.1],[619.1,-409.3],[633.1,-394.8],[639.3,-375.3],[641.9,-354.9],[643.6,-334.4],[645.3,-313.9],[647,-293.3],[649,-272.9],[651.3,-252.4],[653.9,-232],[656.7,-211.6],[659.6,-191.2],[662.4,-170.8],[665.2,-150.4],[668,-130],[670.8,-109.6],[673.5,-89.2],[676.2,-68.8],[678.9,-48.3],[681.5,-27.9],[684.2,-7.5],[686.9,12.9],[689.5,33.3],[692.2,53.7],[694.9,74.1],[697.5,94.6],[699.7,115],[700,135.6],[696.2,155.8],[687.9,174.6],[677.2,192.2],[665.4,209.1],[651.3,224],[633.3,233.3],[613,236.1],[592.4,235.8],[571.9,234.7],[551.3,233.5],[530.8,232.1],[510.2,230.5],[489.7,228.5],[469.3,226.3],[448.8,224.1],[428.3,221.9],[407.9,219.5],[387.6,216],[368.2,209.5],[351.7,197.7],[340.7,180.7],[333,161.6],[321.1,145],[301.7,138.9],[281.1,137.1],[260.6,136.1],[240,134.9],[219.5,133.8],[198.9,132.6],[178.3,131.5],[157.8,130.4],[137.2,129.3],[116.7,128.2],[96.1,127.1],[75.5,126],[55,124.9],[34.4,123.8],[13.9,122.7],[-6.7,121.6],[-27.3,120.5],[-47.8,119.4],[-68.4,118.3],[-88.9,117],[-109.4,115.4],[-129.9,112.8],[-150,108.6],[-169.5,102],[-187.8,92.7],[-204.7,81],[-220.7,68],[-236.2,54.5],[-251.7,40.9],[-267.1,27.3],[-282.6,13.7],[-298.2,.2],[-313.8,-13.1],[-330.1,-25.8],[-348.1,-35.3],[-368,-36],[-384.6,-25],[-395.1,-7.5],[-402.3,11.7],[-408.1,31.5],[-413.2,51.4],[-417.7,71.5],[-421.9,91.7],[-425.8,111.9],[-429.7,132.1],[-433.6,152.3],[-437.4,172.6],[-441.3,192.8],[-445.3,213],[-449.2,233.2],[-453.2,253.4],[-457.1,273.6],[-461.1,293.8],[-465,314]]},D1={monza:T1,silverstone:w1,spafrancorchamps:A1,suzuka:R1,monaco:C1,bahrain:P1,interlagos:L1,singapore:I1};function no(s,t,e=96){const n=[];for(let i=0;i<e;i++){const a=i/e*Math.PI*2;let r=1;for(const[o,l,c]of t)r+=o*Math.sin(l*a+c);n.push({x:Math.cos(a)*r*s,z:Math.sin(a)*r*s})}return n}function yd(s,t=128){const e=[...s].sort((i,a)=>i.f-a.f),n=i=>{const a=(i%1+1)%1;for(let u=0;u<e.length-1;u++){const f=e[u],g=e[u+1];if(a>=f.f&&a<=g.f){const v=(a-f.f)/Math.max(1e-9,g.f-f.f),p=v*v*(3-2*v);return f.y+(g.y-f.y)*p}}const r=e[e.length-1],o=e[0],l=o.f+1-r.f,c=a>=r.f?a-r.f:a+1-r.f,d=Math.min(1,Math.max(0,c/Math.max(1e-9,l))),h=d*d*(3-2*d);return r.y+(o.y-r.y)*h};return Array.from({length:t},(i,a)=>n(a/t))}function Ci(s,t=128){return yd(s.map((e,n)=>({f:n/s.length,y:e})),t)}function hi(s,t){const e=D1[s];return{id:t.id,name:t.name,builtin:!0,width:t.width,elevation:t.elevation,elevationProfile:t.elevationProfile,points:e.points.map(([n,i])=>({x:n,z:i}))}}const Ui=[{id:"builtin-harbor",name:"Harbor Point",builtin:!0,elevation:.7,points:no(182,[[.16,2,.4],[.07,3,1.1],[.03,5,.2]])},{id:"builtin-dune",name:"Dune Ridge",builtin:!0,elevation:1.4,points:no(196,[[.24,3,.5],[.08,5,2],[.025,8,.7]])},{id:"builtin-neon",name:"Neon Street",builtin:!0,elevation:.35,points:no(176,[[.13,2,1],[.12,4,.3],[.045,7,1.7]])},hi("monza",{id:"builtin-monza",name:"Monza",width:13,elevation:1.5,elevationProfile:Ci([2,1.2,.4,.1,.4,1,2.2,3,2.4,1.4,.6,1,2,2.6,2.2,1.4])}),hi("silverstone",{id:"builtin-silverstone",name:"Silverstone",width:15,elevation:2.5,elevationProfile:Ci([1,2.5,4,5.5,4.5,3,2,1.5,2.5,4,5,4,2.5,1.5,1,1])}),hi("spafrancorchamps",{id:"builtin-spa",name:"Spa-Francorchamps",width:14,elevation:18,elevationProfile:yd([{f:0,y:17},{f:.1,y:22},{f:.132,y:6},{f:.168,y:19},{f:.21,y:38},{f:.29,y:37},{f:.39,y:30},{f:.47,y:23},{f:.57,y:29},{f:.67,y:17},{f:.81,y:27},{f:.92,y:15},{f:1,y:17}])}),hi("suzuka",{id:"builtin-suzuka",name:"Suzuka",width:13,elevation:16,elevationProfile:Ci([2,6,12,20,30,38,40,36,28,20,14,10,6,4,2,1])}),hi("monaco",{id:"builtin-monaco",name:"Monaco",width:10,elevation:4,elevationProfile:Ci([1,2,4,7,9,10,8,6,4,3,2,1.5,1,.5,.5,1])}),hi("bahrain",{id:"builtin-bahrain",name:"Bahrain",width:14,elevation:7,elevationProfile:Ci([2,4,7,10,12,13,11,8,5,3,1,.5,1,2,2.5,2])}),hi("interlagos",{id:"builtin-interlagos",name:"Interlagos",width:13,elevation:14,elevationProfile:Ci([12,8,4,0,-4,-8,-12,-16,-19,-20,-18,-15,-12,-9,-6,-2])}),hi("singapore",{id:"builtin-singapore",name:"Singapore",width:12,elevation:2,elevationProfile:Ci([1,2,3,4,5,4,3,2,1,1.5,2,2.5,2,1.5,1,1])})],we={tracks:"apexf1.tracks.v1",livery:"apexf1.livery.v1",bests:"apexf1.bests.v1",ghosts:"apexf1.ghosts.v1",champ:"apexf1.champ.v1",settings:"apexf1.settings.v1",difficulty:"apexf1.difficulty.v1",keys:"apexf1.keys.v1",graphics:"apexf1.graphics.v1",rules:"apexf1.rules.v1",audio:"apexf1.audio.v1",controller:"apexf1.controller.v1"},Sd=["redwhite","bluewhite","yellowblack"],Ed=["daylight","sunset","night","wet"],N1=["rookie","pro","ace"],U1=qs,O1=["stripes","swoop","twotone","block"],F1=["soft","medium","hard","inter","wet"];let bd=null,eh=0;function k1(s){bd=s}function z1(){const s=Date.now();s-eh<1500||(eh=s,bd?.("SAVE FAILED · STORAGE UNAVAILABLE OR FULL"))}function Mn(s,t){try{const e=localStorage.getItem(s);return e?JSON.parse(e):t}catch{return t}}function yn(s,t){try{return localStorage.setItem(s,JSON.stringify(t)),!0}catch{return z1(),!1}}function Ln(s){return!!s&&typeof s=="object"&&!Array.isArray(s)}function vn(s,t,e,n){const i=typeof s=="number"&&Number.isFinite(s)?s:t;return Math.min(n,Math.max(e,i))}function Fi(s,t,e){return typeof s=="string"&&t.includes(s)?s:e}function io(s,t){return typeof s=="string"&&/^#[0-9a-fA-F]{3,8}$/.test(s)?s:t}function rl(s,t,e){return typeof s!="string"?t:s.trim().slice(0,e)||t}function B1(s,t=3){if(!Array.isArray(s))return null;const e=[];for(const n of s){if(!Ln(n))continue;const i=n.x,a=n.z;typeof i!="number"||typeof a!="number"||!Number.isFinite(i)||!Number.isFinite(a)||e.push({x:i,z:a})}return e.length>=t?e:null}function Td(s){if(!Ln(s))return null;const t=B1(s.points,3);if(!t)return null;const n={id:typeof s.id=="string"&&s.id.trim()?s.id.trim().slice(0,80):`custom-${Date.now().toString(36)}`,name:rl(s.name,"Custom Circuit",28),points:t,width:vn(s.width,Un.width,10,30),kerb:Fi(s.kerb,Sd,Un.kerb),updated:vn(s.updated,Date.now(),0,Number.MAX_SAFE_INTEGER)};if(Array.isArray(s.banking)){const i=s.banking.filter(a=>typeof a=="number"&&Number.isFinite(a)).slice(0,64).map(a=>Math.min(12,Math.max(0,a)));i.length&&(n.banking=i)}return typeof s.elevation=="number"&&Number.isFinite(s.elevation)&&(n.elevation=Math.min(4,Math.max(0,s.elevation))),Ed.includes(s.theme)&&(n.theme=s.theme),n}function G1(){const s=Mn(we.tracks,[]);if(!Array.isArray(s))return[];const t=new Set,e=[];for(const n of s){const i=Td(n);!i||t.has(i.id)||(t.add(i.id),e.push(i))}return e}function Na(s){return yn(we.tracks,s)}function H1(){const s=Mn(we.livery,{});if(!Ln(s))return{...ii};const e=(typeof s.number=="string"?s.number:String(s.number??"")).replace(/[^0-9]/g,"").slice(0,2);return{teamName:rl(s.teamName,ii.teamName,22),driverName:rl(s.driverName,ii.driverName,16).toUpperCase(),number:e||ii.number,primary:io(s.primary,ii.primary),secondary:io(s.secondary,ii.secondary),accent:io(s.accent,ii.accent),pattern:Fi(s.pattern,O1,ii.pattern)}}function V1(s){return yn(we.livery,s)}function W1(){const s=Mn(we.settings,{});return Ln(s)?{width:vn(s.width,Un.width,10,30),kerb:Fi(s.kerb,Sd,Un.kerb),laps:Math.round(vn(s.laps,Un.laps,1,10)),theme:Fi(s.theme,Ed,Un.theme),tyre:Fi(s.tyre,F1,Un.tyre),grid:Math.round(vn(s.grid,Un.grid,1,10))}:{...Un}}function nh(s){return yn(we.settings,s)}function q1(){return Fi(Mn(we.difficulty,"pro"),N1,"pro")}function X1(s){return yn(we.difficulty,s)}function $1(){return Md(Mn(we.keys,null))}function Y1(s){return yn(we.keys,Md(s))}function K1(){const s=Mn(we.graphics,{});return Ln(s)?{res:Fi(s.res,U1,la.res),crt:typeof s.crt=="boolean"?s.crt:la.crt,steer:vn(s.steer,la.steer,.3,2)}:{...la}}function Ua(s){return yn(we.graphics,s)}function Z1(){const s=Mn(we.rules,{});return Ln(s)?{penalties:typeof s.penalties=="boolean"?s.penalties:yr.penalties,collisions:typeof s.collisions=="boolean"?s.collisions:yr.collisions}:{...yr}}function so(s){return yn(we.rules,s)}function wd(){const s=Mn(we.audio,null);if(Ln(s))return{master:vn(s.master,Si.master,0,1),engine:vn(s.engine,Si.engine,0,1),environment:vn(s.environment,Si.environment,0,1),effects:vn(s.effects,Si.effects,0,1),muted:typeof s.muted=="boolean"?s.muted:Si.muted};let t=Si.muted;try{t=localStorage.getItem("apexf1.sound")==="off"}catch{}return{...Si,muted:t}}function j1(s){return yn(we.audio,s)}function J1(){const s=Mn(we.controller,{});return Ln(s)?{enabled:typeof s.enabled=="boolean"?s.enabled:Bs.enabled,deadzone:vn(s.deadzone,Bs.deadzone,0,.5),sensitivity:vn(s.sensitivity,Bs.sensitivity,.3,2)}:{...Bs}}function Q1(s){return yn(we.controller,s)}function kl(s){return typeof s=="number"&&Number.isFinite(s)&&s>.5&&s<3600*1e3}function zl(){const s=Mn(we.bests,{});if(!Ln(s))return{};const t={};for(const[e,n]of Object.entries(s))kl(n)&&(t[e]=n);return t}function Ad(s){return yn(we.bests,s)}function ih(s){const e=zl()[s];return kl(e)?e:null}function tv(s,t){if(!s||!kl(t))return!1;const e=zl(),n=e[s];return n&&n<=t?!1:(e[s]=t,Ad(e))}function ev(s){if(!Array.isArray(s))return null;const t=[];for(const e of s){if(!Ln(e))continue;const{t:n,x:i,y:a,z:r,yaw:o}=e;if(!(typeof n!="number"||typeof i!="number"||typeof a!="number"||typeof r!="number"||typeof o!="number"||!Number.isFinite(n)||!Number.isFinite(i)||!Number.isFinite(a)||!Number.isFinite(r)||!Number.isFinite(o))&&(t.push({t:n,x:i,y:a,z:r,yaw:o}),t.length>=1e4))break}return t.length?t:null}function Bl(){const s=Mn(we.ghosts,{});if(!Ln(s))return{};const t={};for(const[e,n]of Object.entries(s)){const i=ev(n);i&&(t[e]=i)}return t}function Rd(s){return yn(we.ghosts,s)}function nv(s,t){if(!s)return!1;const e=Bl();return e[s]=t,Rd(e)}function iv(s){const e=Bl()[s];return Array.isArray(e)&&e.length?e:null}function sv(s){const t=new Map;for(const h of Ui)t.set(h.name.toLowerCase(),h.id),t.set(ao(h.name),h.id);const e=new Map;for(const h of s)for(const u of new Set([h.name.toLowerCase(),ao(h.name)])){if(t.has(u))continue;const f=e.get(u)??new Set;f.add(h.id),e.set(u,f)}const n=new Map(t);for(const[h,u]of e)u.size===1&&n.set(h,u.values().next().value);const i=h=>Ui.some(u=>u.id===h)||s.some(u=>u.id===h)?null:n.get(h.toLowerCase())??n.get(ao(h))??null;let a=0;const r=zl();let o=!1;for(const[h,u]of Object.entries(r)){const f=i(h);f&&((!(f in r)||u<r[f])&&(r[f]=u),delete r[h],o=!0,a++)}o&&Ad(r);let l=0;const c=Bl();let d=!1;for(const[h,u]of Object.entries(c)){const f=i(h);f&&(f in c||(c[f]=u),delete c[h],d=!0,l++)}return d&&Rd(c),{bestsMigrated:a,ghostsMigrated:l}}function ao(s){return s.trim().toLowerCase().replace(/\s+/g,"-")}const ol=we;function av(s,t){return yn(s,t)}function rv(s,t){return Mn(s,t)}const ov=8;class lv{ctx=null;master=null;effectsBus=null;oscA=null;oscB=null;oscSub=null;engineFilter=null;engineGain=null;windGain=null;tyreGain=null;rumbleGain=null;boostOsc=null;boostGain=null;noiseBuffer=null;settings=wd();paused=!1;active=!1;constructor(){if(typeof window>"u")return;const t=()=>{this.ensure(),this.ctx?.resume()};window.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("keydown",t)}get isMuted(){return this.settings.muted}get volumeSettings(){return{...this.settings}}masterLevel(){return this.settings.muted||this.paused||!this.active?0:.6*this.settings.master}applyVolumes(){if(!this.master)return;const t=this.now();this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(this.masterLevel(),t,.03),this.effectsBus&&this.effectsBus.gain.setTargetAtTime(this.settings.effects,t,.03)}ensure(){if(this.ctx||typeof window>"u")return;const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=4,n.connect(e.destination);const i=e.createGain();i.gain.value=this.masterLevel(),i.connect(n),this.master=i;const a=e.createGain();a.gain.value=this.settings.effects,a.connect(i),this.effectsBus=a;const r=Math.floor(e.sampleRate),o=e.createBuffer(1,r,e.sampleRate),l=o.getChannelData(0);for(let g=0;g<r;g++)l[g]=Math.random()*2-1;this.noiseBuffer=o;const c=()=>{const g=e.createBufferSource();return g.buffer=o,g.loop=!0,g.start(),g},d=e.createGain();d.gain.value=0,d.connect(i);const h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=600,h.Q.value=1.2,h.connect(d);const u=e.createGain();u.gain.value=.34,u.connect(h),this.engineFilter=h,this.engineGain=d,this.oscA=e.createOscillator(),this.oscA.type="sawtooth",this.oscB=e.createOscillator(),this.oscB.type="sawtooth",this.oscB.detune.value=14,this.oscSub=e.createOscillator(),this.oscSub.type="square";for(const g of[this.oscA,this.oscB,this.oscSub])g.frequency.value=60,g.connect(u),g.start();const f=(g,v,p)=>{const m=c(),M=e.createBiquadFilter();M.type=g,M.frequency.value=v,M.Q.value=p;const _=e.createGain();return _.gain.value=0,m.connect(M),M.connect(_),_.connect(i),_};this.windGain=f("lowpass",700,.7),this.tyreGain=f("bandpass",1400,5.5),this.rumbleGain=f("lowpass",260,.9),this.boostGain=e.createGain(),this.boostGain.gain.value=0,this.boostGain.connect(i),this.boostOsc=e.createOscillator(),this.boostOsc.type="triangle",this.boostOsc.frequency.value=520,this.boostOsc.connect(this.boostGain),this.boostOsc.start()}now(){return this.ctx?this.ctx.currentTime:0}glide(t,e,n=.04){t&&t.setTargetAtTime(e,this.now(),n)}setActive(t){this.active=t,t?this.applyVolumes():(this.glide(this.engineGain?.gain??null,0,.12),this.glide(this.windGain?.gain??null,0,.12),this.glide(this.tyreGain?.gain??null,0,.1),this.glide(this.rumbleGain?.gain??null,0,.1),this.glide(this.boostGain?.gain??null,0,.1),this.glide(this.master?.gain??null,0,.12))}setPaused(t){this.paused=t,this.applyVolumes()}setVolumes(t){const e={...this.settings};typeof t.master=="number"&&(e.master=Math.min(1,Math.max(0,t.master))),typeof t.engine=="number"&&(e.engine=Math.min(1,Math.max(0,t.engine))),typeof t.environment=="number"&&(e.environment=Math.min(1,Math.max(0,t.environment))),typeof t.effects=="number"&&(e.effects=Math.min(1,Math.max(0,t.effects))),typeof t.muted=="boolean"&&(e.muted=t.muted),this.settings=e,j1(e),this.applyVolumes()}toggleMute(){return this.setVolumes({muted:!this.settings.muted}),this.settings.muted}update(t){if(!this.ctx||!this.active||this.paused)return;const e=t.maxSpeed/ov,n=Math.min(1,Math.max(0,(t.speed-(t.gear-1)*e)/e)),i=44+t.gear*6+n*58;this.glide(this.oscA?.frequency??null,i,.03),this.glide(this.oscB?.frequency??null,i*1.004,.03),this.glide(this.oscSub?.frequency??null,i*.5,.03),this.glide(this.engineFilter?.frequency??null,380+n*900+t.throttle*620,.05);const a=(.045+t.throttle*.15+n*.045)*this.settings.engine;this.glide(this.engineGain?.gain??null,a,.05);const r=Math.min(1,t.speed/Math.max(1,t.maxSpeed)),o=this.settings.environment,l=this.settings.effects;this.glide(this.windGain?.gain??null,(.012+r*r*.075)*o,.08),this.glide(this.tyreGain?.gain??null,Math.min(.12,t.slip*.11)*l,.05),this.glide(this.rumbleGain?.gain??null,t.offTrack?(.09+r*.05)*o:0,.06),this.glide(this.boostGain?.gain??null,t.boost?.035*this.settings.engine:0,.06),t.boost&&this.glide(this.boostOsc?.frequency??null,620+r*500,.2)}shift(t){this.noiseBurst(t?2100:1500,6,.09,.1);const e=this.engineGain?.gain??null;if(e){const n=this.now();e.cancelScheduledValues(n),e.setValueAtTime(Math.max(.01,e.value*.4),n),e.setTargetAtTime(.16*this.settings.engine,n+.02,.06)}}impact(t){const e=Math.min(1,Math.max(.15,t));this.noiseBurst(220,.8,.22+.18*e,.12+.4*e),this.tone(70,55,.22,"sine",.12+.35*e)}countdown(t){this.tone(t?880:520,t?660:520,t?.4:.1,"square",.12)}limiter(t){this.tone(t?700:480,t?700:480,.09,"square",.06)}pitStop(){this.noiseBurst(1800,3,.12,.14),this.tone(320,220,.18,"square",.07)}pitDone(){this.tone(660,990,.16,"square",.09)}tone(t,e,n,i,a){const r=this.ctx;if(!r||!this.master||!this.effectsBus||this.settings.muted||!this.active)return;const o=this.now(),l=r.createOscillator();l.type=i,l.frequency.setValueAtTime(t,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n);const c=r.createGain();c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(a,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c),c.connect(this.effectsBus),l.start(o),l.stop(o+n+.02)}noiseBurst(t,e,n,i){const a=this.ctx;if(!a||!this.master||!this.effectsBus||!this.noiseBuffer||this.settings.muted||!this.active)return;const r=this.now(),o=a.createBufferSource();o.buffer=this.noiseBuffer;const l=a.createBiquadFilter();l.type="bandpass",l.frequency.value=t,l.Q.value=e;const c=a.createGain();c.gain.setValueAtTime(i,r),c.gain.exponentialRampToValueAtTime(1e-4,r+n),o.connect(l),l.connect(c),c.connect(this.effectsBus),o.start(r),o.stop(r+n+.02)}}let ro=null;function Xe(){return ro||(ro=new lv),ro}const cv=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"]),oo={left:!1,right:!1,throttle:!1,brake:!1,handbrake:!1,ers:!1};class hv{down=new Set;pressed=new Set;binds={..._l};controller={...Bs};touch={...oo};padThrottle=0;padBrake=0;padSteer=0;padHandbrake=!1;padErs=!1;lastPoll=0;isTextTarget(t){const e=t.target;return e?e.isContentEditable?!0:e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT":!1}isGameKey(t){return cv.has(t)?!0:Object.values(this.binds).includes(t)}onKeyDown=t=>{this.isTextTarget(t)||(this.isGameKey(t.code)&&t.preventDefault(),this.down.has(t.code)||this.pressed.add(t.code),this.down.add(t.code))};onKeyUp=t=>{this.isTextTarget(t)||this.down.delete(t.code)};onBlur=()=>{this.down.clear(),this.clearGamepad(),this.touch={...oo}};clearGamepad(){this.padThrottle=0,this.padBrake=0,this.padSteer=0,this.padHandbrake=!1,this.padErs=!1}pollGamepad(t=!1){if(!this.controller.enabled){this.clearGamepad();return}if(typeof navigator>"u"||typeof navigator.getGamepads!="function"){this.clearGamepad();return}const e=typeof performance<"u"?performance.now():Date.now();if(!t&&e-this.lastPoll<16)return;this.lastPoll=e;let n=[];try{n=navigator.getGamepads?Array.from(navigator.getGamepads()):[]}catch{n=[]}const i=n.find(f=>!!f&&f.connected);if(!i){this.clearGamepad();return}const a=i.axes??[],r=i.buttons??[],o=f=>{const g=r[f];return g?typeof g=="number"?g:g.value:0},l=Math.abs(a[0]??0)>this.controller.deadzone?a[0]:0,c=Math.sign(l),d=l===0?0:c*Math.min(1,(Math.abs(l)-this.controller.deadzone)/(1-this.controller.deadzone));this.padSteer=Math.max(-1,Math.min(1,d*this.controller.sensitivity));const h=Math.max(o(7),a[5]!=null?(a[5]+1)/2:0),u=Math.max(o(6),a[4]!=null?(a[4]+1)/2:0);this.padThrottle=Math.max(0,Math.min(1,h)),this.padBrake=Math.max(0,Math.min(1,u)),this.padHandbrake=o(0)>.5||o(2)>.5,this.padErs=o(1)>.5||o(3)>.5}setKeybinds(t){this.binds={...t}}setControllerSettings(t){this.controller={...t},this.pollGamepad(!0)}setTouch(t){this.touch={...this.touch,...t}}attach(){window.addEventListener("keydown",this.onKeyDown,!0),window.addEventListener("keyup",this.onKeyUp,!0),window.addEventListener("blur",this.onBlur),document.addEventListener("visibilitychange",this.onBlur),window.addEventListener("gamepaddisconnected",()=>this.clearGamepad()),window.addEventListener("gamepadconnected",()=>this.pollGamepad(!0))}isDown(...t){return t.some(e=>this.down.has(e))}consume(t){return this.pollGamepad(),this.pressed.has(t)?(this.pressed.delete(t),!0):!1}endFrame(){this.pressed.clear()}clear(){this.down.clear(),this.pressed.clear(),this.clearGamepad(),this.touch={...oo}}held(t,...e){if(this.isDown(this.binds[t]))return!0;for(const n of e)if(!us.some(a=>this.binds[a]===n)&&this.isDown(n))return!0;return!1}get throttle(){this.pollGamepad();const t=this.held("throttle","ArrowUp")||this.touch.throttle?1:0;return Math.max(t,this.padThrottle)}get brake(){this.pollGamepad();const t=this.held("brake","ArrowDown")||this.touch.brake?1:0;return Math.max(t,this.padBrake)}get steer(){this.pollGamepad();let t=0;return(this.held("left","ArrowLeft")||this.touch.left)&&(t+=1),(this.held("right","ArrowRight")||this.touch.right)&&(t-=1),t!==0?t:-this.padSteer}get handbrake(){return this.pollGamepad(),this.held("handbrake")||this.touch.handbrake||this.padHandbrake}get ers(){return this.pollGamepad(),this.held("ers")||this.touch.ers||this.padErs}get gamepadActive(){return this.pollGamepad(),this.padThrottle>.05||this.padBrake>.05||Math.abs(this.padSteer)>.05||this.padHandbrake||this.padErs}}function er(s){const t={id:s.id,name:s.name,points:s.points.map(e=>({x:e.x,z:e.z})),elevation:typeof s.elevation=="number"?s.elevation:.55,builtin:!1};return Array.isArray(s.banking)&&(t.banking=s.banking.slice()),Array.isArray(s.elevationProfile)&&(t.elevationProfile=s.elevationProfile.slice()),typeof s.width=="number"&&(t.width=s.width),s.kerb&&(t.kerb=s.kerb),t}function dv(s,t,e){const n={id:s.id,name:s.name.trim().slice(0,28)||"My Circuit",points:s.points.map(i=>({x:i.x,z:i.z})),width:s.width??e?.width??t.width,kerb:s.kerb??e?.kerb??t.kerb,updated:Date.now(),elevation:typeof s.elevation=="number"?s.elevation:e?.elevation??.55};return Array.isArray(s.banking)&&(n.banking=s.banking.slice()),Array.isArray(s.elevationProfile)&&(n.elevationProfile=s.elevationProfile.slice()),e?.theme&&(n.theme=e.theme),n}function sh(s,t){return{...t,width:s.width??t.width,kerb:s.kerb??t.kerb}}const ll=6.4;function Gl(s,t,e,n,i,a,r,o,l=1e-9){const c=e-s,d=n-t,h=r-i,u=o-a,f=c*u-d*h,g=Math.max(1e-12,Math.hypot(c,d)*Math.hypot(h,u));if(Math.abs(f)<=l*g)return null;const v=i-s,p=a-t,m=(v*u-p*h)/f,M=(v*d-p*c)/f,_=1e-7;return m<-_||m>1+_||M<-_||M>1+_?null:{t:Math.max(0,Math.min(1,m)),u:Math.max(0,Math.min(1,M)),x:s+c*m,z:t+d*m}}function Cd(s,t,e={}){const n=s.length;if(n<4)return[];const i=Math.max(2,Math.ceil((e.minGapMetres??24)/Math.max(.5,t))),a=e.mergeRadius??4,r=a*a,o=e.maxCrossings??64,l=[];for(let h=0;h<n;h++){const u=s[h],f=s[(h+1)%n],g=Math.min(u.x,f.x),v=Math.max(u.x,f.x),p=Math.min(u.z,f.z),m=Math.max(u.z,f.z);for(let M=h+i;M<n;M++){if(n-(M-h)<i)continue;const _=s[M],y=s[(M+1)%n];if(Math.max(_.x,y.x)<g||Math.min(_.x,y.x)>v||Math.max(_.z,y.z)<p||Math.min(_.z,y.z)>m)continue;const A=Gl(u.x,u.z,f.x,f.z,_.x,_.z,y.x,y.z);A&&l.push({i:h,j:M,t:A.t,u:A.u,x:A.x,z:A.z})}}l.sort((h,u)=>h.i-u.i||h.j-u.j);const c=[],d=(h,u)=>{const f=Math.abs(u-h);return Math.min(f,n-f)};for(const h of l){let u=!1;for(const f of c){const g=Math.min(Math.abs(f.j-h.j),n-Math.abs(f.j-h.j))<=3&&Math.min(Math.abs(f.i-h.i),n-Math.abs(f.i-h.i))<=3,v=f.x-h.x,p=f.z-h.z;if(g||v*v+p*p<=r){const m=d(h.i,h.j);m>f.separation&&(f.i=h.i,f.j=h.j,f.x=h.x,f.z=h.z,f.separation=m),u=!0;break}}if(!u&&(c.push({i:h.i,j:h.j,x:h.x,z:h.z,separation:d(h.i,h.j)}),c.length>=o))break}return c.map(h=>({index:h.j,lower:h.i,x:h.x,z:h.z}))}function uv(s,t,e,n,i,a,r,o){if(Gl(s,t,e,n,i,a,r,o))return 0;const c=(h,u,f,g,v,p)=>{const m=v-f,M=p-g,_=m*m+M*M,y=_>1e-12?Math.max(0,Math.min(1,((h-f)*m+(u-g)*M)/_)):0,A=f+m*y-h,w=g+M*y-u;return A*A+w*w},d=Math.min(c(s,t,i,a,r,o),c(e,n,i,a,r,o),c(i,a,s,t,e,n),c(r,o,s,t,e,n));return Math.sqrt(d)}function fv(s,t,e=[],n=26,i=80,a={}){const r=s.length;if(r<8)return null;const o=Math.max(10,Math.ceil(n/Math.max(.1,t))),l=Math.max(10,Math.min(70,Math.round(i/Math.max(.1,t)))),c=a.minBridgeClearance??4.2,d=a.elevations,h=(p,m)=>{const M=Math.abs(p-m)%r;return Math.min(M,r-M)},u=(p,m)=>{if(!e.length)return!1;const M=(p%r+r)%r,_=(m%r+r)%r;for(const y of e){const A=h(M,y.index)<=l,w=h(M,y.lower)<=l,b=h(_,y.index)<=l,C=h(_,y.lower)<=l;if(!(A&&C||b&&w))continue;let x;if(d&&d.length===r)x=Math.abs(d[M]-d[_]);else{const H=h(A&&C?M:_,y.index),O=Math.min(1,H/Math.max(1,l));x=ll*(.5+.5*Math.cos(Math.PI*O))}if(x>=c)return!0}return!1};let f=1/0,g=-1,v=-1;for(let p=0;p<r;p++){const m=s[p],M=s[(p+1)%r],_=Math.min(m.x,M.x),y=Math.max(m.x,M.x),A=Math.min(m.z,M.z),w=Math.max(m.z,M.z);for(let b=p+o;b<r;b++){if(r-(b-p)<o||u(p,b)&&u((p+1)%r,b)&&u(p,(b+1)%r)&&u((p+1)%r,(b+1)%r))continue;const C=s[b],L=s[(b+1)%r],x=Math.min(C.x,L.x),E=Math.max(C.x,L.x),H=Math.min(C.z,L.z),O=Math.max(C.z,L.z),W=Math.max(0,Math.max(_-E,x-y)),Z=Math.max(0,Math.max(A-O,H-w));if(W*W+Z*Z>=f)continue;const V=uv(m.x,m.z,M.x,M.z,C.x,C.z,L.x,L.z),$=V*V;$<f&&(f=$,g=p,v=b)}}return g>=0?{distance:Math.sqrt(f),a:g,b:v}:null}function pv(s,t){const e=s.length;if(e<12)return 1/0;let n=1/0;for(let i=0;i<e;i++){const a=s[(i-3+e)%e],r=s[i],o=s[(i+3)%e],l=r.x-a.x,c=r.z-a.z,d=o.x-r.x,h=o.z-r.z,u=Math.hypot(l,c),f=Math.hypot(d,h);if(u<1e-6||f<1e-6)continue;const g=(l*h-c*d)/(u*f),v=Math.max(-1,Math.min(1,(l*d+c*h)/(u*f))),p=Math.atan2(g,v),m=Math.abs(p)/(t*6);m>1e-6&&(n=Math.min(n,1/m))}return n}function mv(s,t,e=2,n={}){if(s.length<8)return{ok:!1,reason:"Draw a longer loop before building.",crossings:[]};for(let a=0;a<s.length;a++){const r=s[a];if(!Number.isFinite(r.x)||!Number.isFinite(r.z))return{ok:!1,reason:"The sketch contains an invalid point. Draw it again.",crossings:[]};const o=s[(a+1)%s.length];if(Math.hypot(o.x-r.x,o.z-r.z)<.05)return{ok:!1,reason:"The sketch has overlapping points. Smooth or redraw it.",crossings:[]}}const i=Cd(s,t);if(i.length>e)return{ok:!1,reason:`This drawing creates ${i.length} overlaps. Keep a maximum of ${e} bridge crossings.`,crossings:i};if(n.halfWidth!==void 0){const a=n.minCornerRadius??n.halfWidth+1.5;if(pv(s,t)<a)return{ok:!1,reason:"A corner is too tight for this track width. Widen the turn or reduce the width.",crossings:i};const r=n.minEdgeGap??2,o=fv(s,t,i,26,80,{elevations:n.elevations,minBridgeClearance:n.minBridgeClearance});if(o&&o.distance<n.halfWidth*2+r)return{ok:!1,reason:"Two sections of the circuit are too close together. Leave more space between the roads, or make the track narrower.",crossings:i}}return{ok:!0,crossings:i}}const gv=2,cl=1e3,hl=8e3,xn=(s,t,e)=>Math.max(t,Math.min(e,s)),Ms=(s,t)=>Math.hypot(t.x-s.x,t.z-s.z);function Pd(s,t=1.25){const e=[];for(const n of s){if(!Number.isFinite(n.x)||!Number.isFinite(n.z))continue;const i=e[e.length-1];(!i||Ms(i,n)>=t)&&e.push({x:n.x,z:n.z})}return e.length>1&&Ms(e[0],e[e.length-1])<t&&e.pop(),e}function vv(s,t,e){const n=e.x-t.x,i=e.z-t.z,a=n*n+i*i;if(a<1e-12){const c=s.x-t.x,d=s.z-t.z;return c*c+d*d}const r=xn(((s.x-t.x)*n+(s.z-t.z)*i)/a,0,1),o=t.x+n*r-s.x,l=t.z+i*r-s.z;return o*o+l*l}function ah(s,t){if(s.length<=2)return s.slice();const e=new Uint8Array(s.length);e[0]=1,e[s.length-1]=1;const n=[[0,s.length-1]],i=t*t;for(;n.length;){const[a,r]=n.pop();let o=-1,l=i;for(let c=a+1;c<r;c++){const d=vv(s[c],s[a],s[r]);d>l&&(l=d,o=c)}o>=0&&(e[o]=1,n.push([a,o],[o,r]))}return s.filter((a,r)=>e[r]===1)}function xv(s,t=2){if(s.length<8)return s.slice();let e=1,n=-1;for(let o=1;o<s.length;o++){const l=Ms(s[0],s[o]);l>n&&(n=l,e=o)}const i=[...s,s[0]],a=ah(i.slice(0,e+1),t),r=ah(i.slice(e),t);return Pd([...a,...r.slice(1,-1)],.01)}function rh(s,t=4,e=.58){const n=xn(e,0,1);if(s.length<5||n<=0||t<=0)return s.slice();let i=s.slice();const a=i.length;for(let r=0;r<t;r++){const o=new Array(a);for(let l=0;l<a;l++){const c=i[(l-1+a)%a],d=i[l],h=i[(l+1)%a],u=d.x-c.x,f=d.z-c.z,g=h.x-d.x,v=h.z-d.z,p=Math.hypot(u,f),m=Math.hypot(g,v);if(p<1e-6||m<1e-6){o[l]=d;continue}const M=xn((u*g+f*v)/(p*m),-1,1),_=Math.acos(M),y=xn((_-.38)/.95,0,1),A=n*.28*(.72+.28*y),w=(c.x+h.x)*.5,b=(c.z+h.z)*.5;o[l]={x:d.x+(w-d.x)*A,z:d.z+(b-d.z)*A}}i=o}return i}function _v(s,t){if(s.length<3)return{points:s.slice(),gap:0};const e=s[0],n=s[s.length-1],i=Ms(e,n);if(i<1e-4)return{points:s.slice(0,-1),gap:i};const a=ys(s,!1)/Math.max(1,s.length-1),r=xn(a,2,8),o=Math.max(1,Math.min(240,Math.ceil(i/Math.max(1,r)))),l=s.slice();for(let c=1;c<o;c++){const d=c/o;l.push({x:n.x+(e.x-n.x)*d,z:n.z+(e.z-n.z)*d})}return{points:l,gap:i}}function ys(s,t=!0){if(s.length<2)return 0;let e=0;const n=t?s.length:s.length-1;for(let i=0;i<n;i++)e+=Ms(s[i],s[(i+1)%s.length]);return e}function Mv(s,t=gv){if(!s.length)return[];let e=1/0,n=-1/0,i=1/0,a=-1/0;for(const c of s)e=Math.min(e,c.x),n=Math.max(n,c.x),i=Math.min(i,c.z),a=Math.max(a,c.z);const r=(e+n)*.5,o=(i+a)*.5,l=xn(t,.1,10);return s.map(c=>({x:(c.x-r)*l,z:(c.z-o)*l}))}function oh(s,t){const e=s.length;if(e<3)return s.slice();const n=ys(s,!0);if(n<1e-6)return s.slice();const i=xn(Math.round(n/Math.max(.5,t)),64,900),a=n/i,r=new Float64Array(e+1);for(let c=0;c<e;c++)r[c+1]=r[c]+Ms(s[c],s[(c+1)%e]);const o=[];let l=0;for(let c=0;c<i;c++){const d=c*a;for(;l<e-1&&r[l+1]<d;)l++;const h=s[l],u=s[(l+1)%e],f=Math.max(1e-9,r[l+1]-r[l]),g=xn((d-r[l])/f,0,1);o.push({x:h.x+(u.x-h.x)*g,z:h.z+(u.z-h.z)*g})}return o}const Ld=2;function yv(s){return!Number.isFinite(s)||s<0?{ok:!1,reason:"Could not validate the circuit overlaps. Draw it again."}:s>Ld?{ok:!1,reason:"This drawing creates more than 2 overlaps. Keep a maximum of 2 bridge crossings."}:{ok:!0}}function Sv(s){const t=s.length;if(t<3)return 0;const e=[];for(let f=0;f<t;f++){const g=s[f],v=s[(f+1)%t];e.push([{t:0,x:g.x,z:g.z},{t:1,x:v.x,z:v.z}])}for(let f=0;f<t;f++){const g=s[f],v=s[(f+1)%t];for(let p=f+2;p<t;p++){if(f===0&&p===t-1)continue;const m=s[p],M=s[(p+1)%t],_=Gl(g.x,g.z,v.x,v.z,m.x,m.z,M.x,M.z);if(!_)continue;const y=A=>A>1e-6&&A<1-1e-6;y(_.t)&&e[f].push({t:_.t,x:_.x,z:_.z}),y(_.u)&&e[p].push({t:_.u,x:_.x,z:_.z})}}const n=(f,g)=>`${Math.round(f*100)/100}:${Math.round(g*100)/100}`,i=new Map,a=[],r=(f,g)=>{const v=n(f,g);let p=i.get(v);return p===void 0&&(p=a.length,i.set(v,p),a.push({x:f,z:g})),p},o=new Set,l=(f,g)=>{if(f===g)return;const v=Math.min(f,g),p=Math.max(f,g);o.add(`${v}:${p}`)};for(let f=0;f<t;f++){const g=e[f].sort((p,m)=>p.t-m.t);let v=-1;for(const p of g){const m=r(p.x,p.z);v>=0&&l(v,m),v=m}}const c=a.map(()=>[]);for(const f of o){const[g,v]=f.split(":").map(Number);c[g].push(v),c[v].push(g)}const d=a.map((f,g)=>c[g].slice().sort((v,p)=>Math.atan2(a[v].z-f.z,a[v].x-f.x)-Math.atan2(a[p].z-f.z,a[p].x-f.x))),h=new Set;let u=0;for(let f=0;f<a.length;f++)for(const g of c[f]){if(h.has(`${f}:${g}`))continue;const v=[];let p=f,m=g,M=0;for(;M++<o.size*2+4;){const A=`${p}:${m}`;if(h.has(A))break;h.add(A),v.push(p);const w=d[m],b=w.indexOf(p);if(b<0)break;const C=w[(b-1+w.length)%w.length];if(p=m,m=C,p===f&&m===g)break}if(v.length<3)continue;let _=0;for(let A=0;A<v.length;A++){const w=a[v[A]],b=a[v[(A+1)%v.length]];_+=w.x*b.z-b.x*w.z}const y=_*.5;y>1e-6&&(u+=y)}return u}function Ev(s){if(s.length<12)return{ok:!1,reason:"Draw a longer loop before building."};for(const e of s)if(!Number.isFinite(e.x)||!Number.isFinite(e.z))return{ok:!1,reason:"The sketch contains an invalid point. Draw it again."};if(Sv(s)<2500)return{ok:!1,reason:"The loop is too thin. Draw a wider circuit."};const t=ys(s,!0);return t<cl||t>hl+1?{ok:!1,reason:"That circuit is outside the supported 1–8 km length."}:{ok:!0}}function lo(s,t,e=0,n,i={}){const a=Pd(s,1.25);if(a.length<8)return{error:"Draw a longer loop before building."};const r=xn(i.smoothness??.58,0,1),o=xn(i.width??14,8,24),l=_v(a);let c=xv(l.points,2.1);if(c.length<8)return{error:"Draw a wider loop with more shape."};c=rh(c,r>0?2+Math.round(r*4):0,r),c=Mv(c),c=oh(c,4.25),c=rh(c,1,r*.22),c=oh(c,3.75);const d=ys(c,!0);if(d<1e-6)return{error:"Could not measure that circuit. Draw it again."};const u=(e>0?xn(e,cl,hl):xn(d,cl,hl))/d;Math.abs(u-1)>1e-4&&(c=c.map(v=>({x:v.x*u,z:v.z*u})));const f=Ev(c);if(!f.ok)return{error:f.reason};const g=mv(c,c.length>1?ys(c,!0)/c.length:1,Ld,{halfWidth:o/2,minEdgeGap:2,minCornerRadius:o/2+1.5});return g.ok?{def:{id:n||"custom-"+Date.now().toString(36),name:t.trim().slice(0,28)||"My Circuit",points:c,elevation:.55,width:o,builtin:!1}}:{error:g.reason}}function dl(s){return s<45?0:s<90?3:s<160?4.5:s<260?6:7.5}const bv=new U(0,1,0),Tv=-.45,di=-.92,wv=.35;class ul{curve;samples=[];count;length;halfWidth;spacing;bridges=[];corners;drsZones;bankSlopes;baseHeights;bridgeRaised;terrainRadius;terrainSamples=[];terrainBins=new Map;terrainCell=64;constructor(t,e,n=0,i=2,a=[],r=[]){t.length;const o=r.length>=2?r:null;this.curve=new _1(t.map(y=>new U(y.x,0,y.z)),!0,"catmullrom",.5);const l=this.curve.getLength();this.length=l,this.halfWidth=e;const c=Math.max(240,Math.min(1600,Math.round(l/2.6)));this.count=c,this.spacing=l/c;const h=this.curve.getSpacedPoints(c).slice(0,c),u=new Float32Array(c),f=new Float32Array(c),g=new Uint8Array(c);for(let y=0;y<c;y++){const A=y/c;u[y]=o?Av(o,A):n*Math.sin(A*Math.PI*2*i),f[y]=u[y]}const v=Math.max(10,Math.min(70,Math.round(80/this.spacing))),p=Cd(h,this.spacing,{minGapMetres:24,maxCrossings:8});for(const y of p){const A={index:this.wrap(y.index),lower:this.wrap(y.lower),ramp:v,height:ll};this.bridges.push(A);for(let w=-v;w<=v;w++){const b=Math.min(1,Math.abs(w)/v),C=.5+.5*Math.cos(Math.PI*b),L=this.wrap(A.index+w);u[L]+=ll*C,C>.08&&(g[L]=1)}}let m=1/0;for(let y=0;y<c;y++)m=Math.min(m,u[y]);const M=Math.max(0,Tv-m);if(M>0)for(let y=0;y<c;y++)u[y]+=M,f[y]+=M;this.baseHeights=f,this.bridgeRaised=g;let _=-1/0;for(let y=0;y<c;y++)_=Math.max(_,f[y]);this.terrainRadius=Math.max(125,100+(_-di)*4);for(let y=0;y<c;y++){const A={x:h[y].x,z:h[y].z,y:f[y]},w=this.terrainSamples.length;this.terrainSamples.push(A);const b=this.terrainBinKey(Math.floor(A.x/this.terrainCell),Math.floor(A.z/this.terrainCell));let C=this.terrainBins.get(b);C||(C={indices:[]},this.terrainBins.set(b,C)),C.indices.push(w)}for(let y=0;y<c;y++){const A=h[y].clone();A.y=u[y];const w=(y-1+c)%c,b=(y+1)%c,C=h[w],L=h[b],x=new U(L.x-C.x,u[b]-u[w],L.z-C.z).normalize(),E=new U().crossVectors(x,bv).normalize();this.samples.push({pos:A,tangent:x,right:E,curvature:0,dist:y*this.spacing})}for(let y=0;y<c;y++){const A=this.samples[(y-3+c)%c].tangent,w=this.samples[(y+3)%c].tangent,b=A.x*w.z-A.z*w.x,C=Math.max(-1,Math.min(1,A.dot(w))),L=Math.atan2(b,C);this.samples[y].curvature=L/(this.spacing*6)}this.corners=Pv(this.samples,this.spacing),this.bankSlopes=new Float32Array(c);for(let y=0;y<this.corners.length;y++){const A=this.corners[y],w=Math.max(0,Math.min(12,a[y]??dl(A.radius)));if(w<.25)continue;const b=A.dir>0?-1:1,C=Math.tan(w*Math.PI/180)*b,L=(A.end-A.start+c)%c,x=Math.max(2,Math.min(Math.round(30/this.spacing),Math.floor(Math.max(6,L)/2)));for(let E=-x;E<=L+x;E++){const H=Math.max(0,Math.min(1,(E+x)/x,(L+x-E)/x)),O=H*H*(3-2*H),W=this.wrap(A.start+E),Z=C*O;Math.abs(Z)>Math.abs(this.bankSlopes[W])&&(this.bankSlopes[W]=Z)}}this.drsZones=Lv(this.samples,this.corners,this.spacing)}wrap(t){return(t%this.count+this.count)%this.count}isBridgeRaised(t){return this.bridgeRaised[this.wrap(t)]===1}terrainBinKey(t,e){return(t+4096)*8192+(e+4096)}terrainY(t,e){const n=this.terrainCell,i=Math.floor(t/n),a=Math.floor(e/n),r=this.terrainRadius,o=Math.min(12,Math.ceil(r/n)+1);let l=1/0,c=null;for(let v=-o;v<=o;v++)for(let p=-o;p<=o;p++){const m=this.terrainBins.get(this.terrainBinKey(i+v,a+p));if(m)for(const M of m.indices){const _=this.terrainSamples[M],y=_.x-t,A=_.z-e,w=y*y+A*A;w<l&&(l=w,c=_)}}if(!c)return di;const d=Math.sqrt(l);if(d>=r)return di;const h=this.halfWidth+3,u=Math.max(di,c.y-wv);if(d<=h)return u;const f=Math.min(1,Math.max(0,(d-h)/Math.max(1,r-h))),g=1-f*f*(3-2*f);return di+(u-di)*g}slopeAt(t){const e=this.sample(t).tangent,n=Math.hypot(e.x,e.z);return n>1e-6?e.y/n:0}roadPitch(t,e){const i=this.sample(t).tangent,a=Math.hypot(i.x,i.z);if(a<1e-5)return 0;const r=i.y/a,o=Math.cos(e-Math.atan2(i.x,i.z));return Math.atan(r*o)}bankHeight(t,e){return this.bankSlopes[this.wrap(t)]*de.clamp(e,-this.halfWidth,this.halfWidth)}bankAngleAt(t){return Math.atan(this.bankSlopes[this.wrap(t)])}sample(t){return this.samples[this.wrap(t)]}offsetPoint(t,e,n=0){const i=this.sample(t);return new U(i.pos.x+i.right.x*e,i.pos.y+n,i.pos.z+i.right.z*e)}yawAt(t){const e=this.sample(t).tangent;return Math.atan2(e.x,e.z)}nearest(t,e=-1){let n=-1,i=1/0,a=1/0;const r=c=>{const d=this.wrap(c),h=this.samples[d].pos,u=t.x-h.x,f=t.y-h.y,g=t.z-h.z,v=u*u+f*f+g*g;v<i&&(i=v,a=Math.abs(f),n=d)};if(e>=0){for(let c=-30;c<=30;c++)r(e+c);(i>3600||this.bridges.length>0&&a>2.5)&&(n=-1,i=1/0,a=1/0)}if(n<0)for(let c=0;c<this.count;c++)r(c);const o=this.samples[n],l=(t.x-o.pos.x)*o.right.x+(t.z-o.pos.z)*o.right.z;return{index:n,lateral:l,distSq:i}}distTo(t,e){let n=e-t;return n>this.count/2&&(n-=this.count),n<-this.count/2&&(n+=this.count),n*this.spacing}pointAtDist(t){const n=(t%this.length+this.length)%this.length/this.spacing,i=Math.floor(n)%this.count,a=(i+1)%this.count,r=n-Math.floor(n);return new U().lerpVectors(this.samples[i].pos,this.samples[a].pos,r)}bounds(){let t=1/0,e=-1/0,n=1/0,i=-1/0;for(const a of this.samples)t=Math.min(t,a.pos.x),e=Math.max(e,a.pos.x),n=Math.min(n,a.pos.z),i=Math.max(i,a.pos.z);return{minX:t,maxX:e,minZ:n,maxZ:i}}}function Av(s,t){const e=s.length;if(e===0)return 0;if(e===1)return s[0];const i=(t%1+1)%1*e,a=Math.floor(i)%e,r=(a+1)%e,o=i-Math.floor(i),l=e>32?o:o*o*(3-2*o);return s[a]+(s[r]-s[a])*l}const lh=new WeakMap,zi=.5;function je(s,t,e,n,i=.3){const a=s.wrap(e);let r=Number.isFinite(t)?t*.5-i*.5:1/0;const o=s.samples[a].curvature;return o*n>1e-6&&(r=Math.min(r,1/Math.abs(o)-.75)),r}function Tn(s,t,e,n=.3,i=1/0){const a=Math.min(Number.isFinite(s)?s*.5-n*.5:1/0,i);return Math.max(t,Math.min(e,a))}function ur(s,t,e=t+9.2,n=1/0){const i=Math.min(Number.isFinite(s)?s*.5-zi*.5:1/0,n);return Math.max(t+.2,Math.min(e,i))}function Id(s,t,e,n=1/0){const i=ur(s,t),a=Math.min(Number.isFinite(s)?s-t-.6:1/0,Number.isFinite(s)?s-i-zi:1/0,n);return Math.max(t+.2,Math.min(e+2.4,a))}function Dd(s,t){if(!Number.isFinite(s))return t+22;const e=ur(s,t),n=s-e-zi-.8;return Math.max(t+5.5,Math.min(t+22,n))}function Js(s,t=26){const e=lh.get(s),n=e?.get(t);if(n)return n;const i=s.count,a=Math.max(10,Math.round(t/s.spacing)),r=new Float32Array(i);for(let l=0;l<i;l++){const c=s.samples[l].pos;let d=1/0;for(let h=0;h<i;h++){const u=Math.abs(l-h);if(Math.min(u,i-u)<a)continue;const f=s.samples[h].pos,g=Math.hypot(c.x-f.x,c.z-f.z);g<d&&(d=g)}r[l]=d}const o=e??new Map;return o.set(t,r),e||lh.set(s,o),r}function Rv(s,t){const e=s.length,n=new Float32Array(e),i=Math.max(3,Math.min(22,Math.round(20/Math.max(.5,t)))),a=(i+1)*(i+1);for(let r=0;r<e;r++){let o=0;for(let l=-i;l<=i;l++){const c=i+1-Math.abs(l);o+=s[(r+l+e)%e].curvature*c}n[r]=o/a}return n}function Cv(s,t){const e=t.length;let n=s[0],i=-1;for(let a=s[0];a<=s[1];a++){const r=Math.abs(t[(a%e+e)%e]);r>i&&(i=r,n=a)}return(n%e+e)%e}function Pv(s,t){const e=s.length,n=Rv(s,t),i=.0042,a=.002,r=Math.max(8,Math.round(48/t)),o=Math.max(8,Math.round(38/t)),l=.22,c=[];let d=-1,h=0;for(let g=0;g<e;g++){const v=n[g],p=Math.abs(v),m=Math.sign(v);if(d<0){p>=i&&(d=g,h=m);continue}(p<a||m!==h&&p>=i)&&(c.push([d,g-1]),p>=i?(d=g,h=m):(d=-1,h=0))}if(d>=0&&c.push([d,e-1]),c.length>1&&c[0][0]===0&&c[c.length-1][1]===e-1){const g=c.shift(),v=c[c.length-1];c[c.length-1]=[v[0],g[1]+e]}const u=[];for(const g of c){const v=u[u.length-1];if(v&&g[0]-v[1]<=r){v[1]=g[1];continue}u.push([...g])}const f=[];for(const[g,v]of u){if(v-g+1<o)continue;const m=Cv([g,v],n),M=Math.abs(n[m]);if(M<i)continue;let _=0;for(let b=g;b<=v;b++)_+=Math.abs(n[(b%e+e)%e])*t;if(_<l)continue;const y=Math.sign(n[m])||1;let A=g,w=v;for(let b=0;b<e;b++){const C=n[((A-1)%e+e)%e];if(Math.sign(C)!==y||Math.abs(C)<M*.28)break;A--}for(let b=0;b<e;b++){const C=n[(w+1)%e];if(Math.sign(C)!==y||Math.abs(C)<M*.28)break;w++}if(f.push({apex:m,start:(A%e+e)%e,end:(w%e+e)%e,dir:y,radius:1/M}),f.length>=18)break}return f}function Lv(s,t,e){const n=s.length;if(!t.length)return[];const i=[];for(let r=0;r<t.length;r++){const o=t[r].end,l=t[(r+1)%t.length],c=(l.start-o+n)%n;if(c*e<170)continue;let h=0;for(let f=0;f<c;f++)h+=Math.abs(s[(o+f)%n].curvature);if(h/c>.0026)continue;const u=Math.round(14/e);c<=u*2+4||i.push({start:(o+u)%n,end:(l.start-u+n)%n,from:r+1,to:(r+1)%t.length+1})}const a=r=>(r.end-r.start+n)%n;return i.sort((r,o)=>a(o)-a(r)).slice(0,3).sort((r,o)=>r.start-o.start)}function fl(s){for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s}function pl(s,t=10){const e=[],n=new Set;for(let i=0;i<t;i++){const a=Math.floor(i/2),r=i%2,o=11+a*11+r*3,l=r===0?-3.2:3.2,c=((s.length-o)%s.length+s.length)%s.length;let d=s.wrap(Math.round(c/s.spacing));for(;n.has(d);)d=s.wrap(d-1);n.add(d);const h=s.sample(d);e.push({pos:new U(h.pos.x+h.right.x*l,h.pos.y,h.pos.z+h.right.z*l),yaw:Math.atan2(h.tangent.x,h.tangent.z),index:d})}return e}const pi=80/3.6,ch=2.1,nr=34,ir=14,Iv=nr+4,co=1.15,hh=.55,Dv=5,dh=10,uh=4;function gn(s,t,e){return(t-s.entry+e)%e<s.span}function Nd(s,t,e){const n=(t-s.entry+e)%e;return n>=nr&&n<=s.span-ir}function ml(s,t,e){return(s.boxIndex+Dv*t)%e}function Hs(s,t,e){const n=(s-e+t)%t;return n>t/2?n-t:n}function Nv(s,t,e){const n=e.x-t.x,i=e.z-t.z,a=n*n+i*i;if(a<=1e-9){const h=s.x-t.x,u=s.z-t.z;return h*h+u*u}const r=Math.max(0,Math.min(1,((s.x-t.x)*n+(s.z-t.z)*i)/a)),o=t.x+n*r,l=t.z+i*r,c=s.x-o,d=s.z-l;return c*c+d*d}function Uv(s,t,e,n=0){if(t.length<2)return!1;const i=Math.max(0,e+n),a=i*i;for(let r=0;r<t.length-1;r++)if(Nv(s,t[r],t[r+1])<=a)return!0;return!1}function tn(s,t=s){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function sn(s){const t=s.getContext("2d");if(!t)throw new Error("2D canvas unavailable");return t.imageSmoothingEnabled=!1,t}function As(s){let t=s>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function en(s,t=!0){const e=new cr(s);return e.magFilter=Ee,e.minFilter=Ee,e.generateMipmaps=!1,e.colorSpace=mn,t&&(e.wrapS=Ks,e.wrapT=Ks),e.needsUpdate=!0,e}function Ov(s){const t=tn(64),e=sn(t),n=As(s?991:17);e.fillStyle=s?"#23262f":"#3d3d47",e.fillRect(0,0,64,64);for(let i=0;i<2200;i++){const a=Math.floor(n()*64),r=Math.floor(n()*64);n()<.5?e.fillStyle=s?"rgba(10,12,18,0.55)":"rgba(20,20,26,0.5)":e.fillStyle=s?"rgba(90,110,140,0.22)":"rgba(150,150,164,0.28)",e.fillRect(a,r,1,1)}for(let i=0;i<14;i++){const a=Math.floor(n()*64),r=Math.floor(n()*64),o=2+Math.floor(n()*4),l=2+Math.floor(n()*4);e.fillStyle=s?"rgba(70,86,112,0.20)":"rgba(120,120,132,0.18)",e.fillRect(a,r,o,l)}if(s)for(let i=0;i<10;i++){const a=Math.floor(n()*64);e.fillStyle="rgba(140,180,220,0.18)",e.fillRect(0,a,64,1)}return e.fillStyle=s?"rgba(6,8,12,0.6)":"rgba(22,22,28,0.5)",e.fillRect(0,31,64,1),e.fillRect(31,0,1,64),en(t)}function fh(s){const t=tn(32),e=sn(t),n=As(s?733:29);e.fillStyle=s?"#b08a50":"#35682f",e.fillRect(0,0,32,32);for(let i=0;i<620;i++){const a=Math.floor(n()*32),r=Math.floor(n()*32);if(s){const o=n();e.fillStyle=o<.4?"#c09a5c":o<.75?"#9c7843":"#cba869"}else{const o=n();e.fillStyle=o<.35?"#3f7b37":o<.7?"#2b5727":"#4b8d40"}e.fillRect(a,r,1,1)}for(let i=0;i<6;i++)e.fillStyle=s?"rgba(215,190,140,0.35)":"rgba(120,170,90,0.25)",e.fillRect(Math.floor(n()*30),Math.floor(n()*30),2,1);return en(t)}const Fv={redwhite:["#e02020","#f4f4f4","#3c1010"],bluewhite:["#1b52e0","#f4f4f4","#101d3c"],yellowblack:["#e8c11a","#1a1a1a","#3c3210"]};function kv(s){const t=tn(32,32),e=sn(t),[n,i,a]=Fv[s];e.fillStyle=n,e.fillRect(0,0,32,16),e.fillStyle=i,e.fillRect(0,16,32,16),e.fillStyle=a,e.fillRect(0,15,32,1),e.fillRect(0,31,32,1);const r=As(51);for(let o=0;o<120;o++)e.fillStyle=r()<.5?"rgba(0,0,0,0.14)":"rgba(255,255,255,0.14)",e.fillRect(Math.floor(r()*32),Math.floor(r()*32),1,1);return en(t)}function zv(){const s=tn(32,32),t=sn(s);for(let e=0;e<8;e++)for(let n=0;n<8;n++)t.fillStyle=(e+n)%2===0?"#f2f2f2":"#15151b",t.fillRect(e*4,n*4,4,4);return en(s)}function Bv(){const s=tn(64,24),t=sn(s),e=As(404);t.fillStyle="#1a1f2a",t.fillRect(0,0,64,24),t.fillStyle="#2a3242";for(let i=0;i<64;i+=8)t.fillRect(i,0,1,24);const n=["#ff5f6d","#ffd166","#5ee0c0","#6ea8ff","#ffffff","#ff9f43","#c084fc"];for(let i=0;i<260;i++)t.fillStyle=n[Math.floor(e()*n.length)],t.globalAlpha=.65+e()*.35,t.fillRect(Math.floor(e()*64),Math.floor(e()*22),1+Math.floor(e()*2),2);return t.globalAlpha=1,en(s)}const ph=["PIXEL","TURBO","APEX","NITRO","OCTANE","GRID","VOLT","DRIFT"];function mh(s=1){const t=tn(64,32),e=sn(t),n=As(s*977+13),i=["#ff3355","#1e6bff","#ffd23f","#22d3a5","#f97316","#f5f5fa"],a=i[Math.floor(n()*i.length)];e.fillStyle=a,e.fillRect(0,0,64,32),e.fillStyle="rgba(0,0,0,0.25)",e.fillRect(0,28,64,4);const r=a==="#ffd23f"||a==="#f5f5fa"?"#101018":"#ffffff";return e.fillStyle=r,e.font="bold 14px monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(ph[Math.floor(n()*ph.length)],32,15),e.fillStyle="rgba(255,255,255,0.55)",e.fillRect(3,3,6,2),en(t)}function Gv(){const s=tn(64,28),t=sn(s);return t.fillStyle="#0b1220",t.fillRect(0,0,64,28),t.fillStyle="#22d47a",t.fillRect(0,0,64,4),t.fillRect(0,24,64,4),t.font="bold 16px monospace",t.textAlign="center",t.textBaseline="middle",t.fillText("DRS",32,14),en(s)}function Hv(){const s=tn(32,32),t=sn(s);t.fillStyle="#e6ecf5",t.fillRect(0,0,32,32),t.fillStyle="#2159c9";for(let e=-32;e<64;e+=16)t.beginPath(),t.moveTo(e,32),t.lineTo(e+8,32),t.lineTo(e+24,0),t.lineTo(e+16,0),t.closePath(),t.fill();return t.fillStyle="#c33",t.fillRect(0,0,32,3),t.fillRect(0,29,32,3),en(s)}function gh(){const s=tn(32),t=sn(s),e=As(88);t.fillStyle="#9a9aa6",t.fillRect(0,0,32,32);for(let n=0;n<500;n++)t.fillStyle=e()<.5?"rgba(70,70,80,0.25)":"rgba(210,210,220,0.25)",t.fillRect(Math.floor(e()*32),Math.floor(e()*32),1,1);return t.fillStyle="rgba(60,60,70,0.5)",t.fillRect(0,15,32,1),t.fillRect(15,0,1,32),en(s)}function Vv(){const s=tn(64,64),t=sn(s);t.clearRect(0,0,64,64),t.fillStyle="rgba(255,255,255,0.10)",t.fillRect(0,0,64,64),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=4,t.strokeRect(5,5,54,54),t.fillStyle="rgba(255,255,255,0.9)",t.fillRect(28,8,8,8);const e=en(s,!1);return e.wrapS=e.wrapT=$n,e}function vh(s){const t=tn(64),e=sn(t);e.fillStyle=s.primary,e.fillRect(0,0,64,64);const n=s.secondary,i=s.accent;if(s.pattern==="stripes")e.fillStyle=n,e.fillRect(0,0,14,64),e.fillRect(50,0,14,64),e.fillStyle=i,e.fillRect(16,0,4,64),e.fillRect(44,0,4,64),e.fillStyle="rgba(255,255,255,0.55)",e.fillRect(30,0,2,64);else if(s.pattern==="swoop")e.fillStyle=n,e.beginPath(),e.moveTo(0,36),e.quadraticCurveTo(26,6,64,22),e.lineTo(64,64),e.lineTo(0,64),e.closePath(),e.fill(),e.strokeStyle=i,e.lineWidth=3,e.beginPath(),e.moveTo(0,32),e.quadraticCurveTo(26,3,64,18),e.stroke(),e.fillStyle=i,e.fillRect(0,46,64,3);else if(s.pattern==="twotone")e.fillStyle=n,e.beginPath(),e.moveTo(0,0),e.lineTo(64,0),e.lineTo(64,30),e.lineTo(0,52),e.closePath(),e.fill(),e.fillStyle=i,e.beginPath(),e.moveTo(0,52),e.lineTo(64,30),e.lineTo(64,36),e.lineTo(0,58),e.closePath(),e.fill();else{e.fillStyle=n;for(let r=8;r<64;r+=16)for(let o=4;o<64;o+=16)e.fillRect(o,r,10,8);e.fillStyle=i,e.fillRect(4,0,56,4),e.fillRect(30,4,4,58)}e.fillStyle="rgba(0,0,0,0.35)";for(let r=12;r<60;r+=10)e.fillRect(4,r,2,4);return e.fillStyle="rgba(255,255,255,0.18)",e.fillRect(0,3,64,1),e.fillRect(0,60,64,1),en(t)}function xh(s,t="#ffffff"){const e=tn(32),n=sn(e);return n.clearRect(0,0,32,32),n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(2,6,28,20),n.fillStyle=t,n.font="bold 19px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(s.slice(0,2),16,17),en(e,!1)}function Wv(s,t){const e=tn(32,64),n=sn(e);n.clearRect(0,0,32,64),n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(0,0,32,64),n.strokeStyle="rgba(245,245,250,0.95)",n.lineWidth=3,n.strokeRect(3,3,26,58),n.fillStyle=s,n.fillRect(6,6,20,12),n.fillStyle="#0a0d14",n.font="bold 11px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(t,16,12.5),n.fillStyle="rgba(10,12,18,0.22)",n.fillRect(9,40,4,18),n.fillRect(19,40,4,18);const i=en(e,!1);return i.wrapS=i.wrapT=$n,i}function qv(){const s=tn(4,16),t=sn(s);return t.clearRect(0,0,4,16),t.fillStyle="rgba(200,225,255,0.85)",t.fillRect(1,0,2,16),en(s,!1)}const ho=di;function wn(s,t){const e=[],n=[],i=[];let a=0;for(let l=0;l<s.length;l++){const c=s[l];l>0&&(a+=c.pos.distanceTo(s[l-1].pos));const d=t.sampleIndexAt?t.sampleIndexAt(l):l,h=typeof t.aOff=="function"?t.aOff(d):t.aOff,u=typeof t.bOff=="function"?t.bOff(d):t.bOff,f=c.pos.x+c.right.x*h,g=c.pos.z+c.right.z*h,v=c.pos.x+c.right.x*u,p=c.pos.z+c.right.z*u,m=t.lift?t.lift(d,h):0,M=t.lift?t.lift(d,u):0;e.push(f,t.aY(c.pos,l)+m,g),e.push(v,t.bY(c.pos,l)+M,p),t.along==="v"?(n.push(t.acrossMin,a*t.alongScale),n.push(t.acrossMax,a*t.alongScale)):(n.push(a*t.alongScale,t.acrossMin),n.push(a*t.alongScale,t.acrossMax))}const r=t.closed?s.length:s.length-1;for(let l=0;l<r;l++){const c=(l+1)%s.length,d=l*2,h=l*2+1,u=c*2,f=c*2+1;i.push(d,h,u,h,f,u)}const o=new Qe;return o.setAttribute("position",new be(e,3)),o.setAttribute("uv",new be(n,2)),o.setIndex(i),o.computeVertexNormals(),o}function uo(s,t,e){const n=[];for(let i=t;i<e;i++)n.push(s.sample(i));return n}function _h(s){const t=s.count,e=s.samples.map(a=>Math.abs(a.curvature)>.0072),n=[];let i=-1;for(let a=0;a<t;a++)e[a]&&i<0&&(i=a),!e[a]&&i>=0&&(n.push([i,a-1]),i=-1);if(i>=0&&n.push([i,t-1]),e[0]&&e[t-1]&&n.length>1){const a=n.shift(),r=n[n.length-1];r[1]=a[1]+t}return n.map(([a,r])=>[a-5,r+5]).filter(([a,r])=>r-a>6)}function Xv(s,t,e){const n=new Se,i=e.step,a=e.roof,r=e.crowd;for(let d=0;d<t;d++){const h=new dt(new zt(s,.95,1.7),i);h.position.set(0,.48+d*.95,-d*1.7),n.add(h);const u=new dt(new Oe(s*.96,.85),r);u.position.set(0,.5+d*.95,-d*1.7+.86),n.add(u)}const o=t*.95,l=new dt(new zt(s+1,.18,t*1.7+1.5),a);l.position.set(0,o+2.4,-(t*1.7)/2+.4),n.add(l);const c=new zt(.22,2.5,.22);for(const d of[-s/2+.6,s/2-.6]){const h=new dt(c,a);h.position.set(d,o+1.2,.4),n.add(h)}return n}function $v(s,t){const e=new Se,n=["#e63b2e","#1e6bff","#22d3a5","#ffd23f","#c084fc","#f97316"],i=new Dt({color:14212582,flatShading:!0}),a=new Dt({color:2831170,flatShading:!0}),r=new Dt({color:1711914,flatShading:!0}),o=new dt(new zt(s,4,t),i);o.position.y=2,e.add(o);const l=new dt(new Oe(s*.36,3.2),r);l.position.set(0,1.7,t/2+.02),e.add(l);const c=new dt(new zt(s,.5,.2),new Dt({color:n[Math.floor(Math.random()*n.length)],flatShading:!0}));c.position.set(0,4.1,t/2),e.add(c);const d=new dt(new zt(s+.8,.3,t+.8),a);return d.position.y=4.3,e.add(d),e}function Mh(s,t,e,n,i,a){const r=s.count,o=Math.max(1,Math.floor(r/180)),l=n*n;for(let c=0;c<r;c+=o){if(Math.min(Math.abs(c-i),r-Math.abs(c-i))<a)continue;const h=s.samples[c].pos,u=h.x-t,f=h.z-e;if(u*u+f*f<l)return!1}return!0}function as(s,t,e,n,i,a,r,o,l,c,d,h){const u=s.count,f=c*c,g=Math.max(2,Math.ceil(o/2)),v=Math.max(2,Math.ceil(l/2));for(let p=0;p<=g;p++){const m=(p/g-.5)*2*o;for(let M=0;M<=v;M++){const _=(M/v-.5)*2*l,y=t+n*m+a*_,A=e+i*m+r*_;for(let w=0;w<u;w++){if(Math.min(Math.abs(w-d),u-Math.abs(w-d))<h)continue;const C=s.samples[w].pos,L=C.x-y,x=C.z-A;if(L*L+x*x<f)return!1}}}return!0}function zs(s,t,e){let n=1/0;for(let i=0;i<s.count;i+=4){const a=s.samples[i].pos,r=a.x-t,o=a.z-e,l=r*r+o*o;l<n&&(n=l)}return Math.sqrt(n)}function Yv(s){const t=new Se,e=new dt(new zt(2.4,2.1,2.4),new Dt({color:14278376,flatShading:!0}));e.position.y=1.05,t.add(e);const n=new dt(new zt(3.1,.3,3.1),new Dt({color:2831170,flatShading:!0}));n.position.y=2.24,t.add(n);const i=new dt(new Pn(.07,.09,5.2,4),new Dt({color:12174032,flatShading:!0}));i.position.set(1.6,2.6,.5),t.add(i);const a=new dt(new Oe(2.1,1.1),new De({color:s,side:Ce}));return a.position.set(2.7,4.6,.5),a.rotation.y=Math.PI/2,t.add(a),t}function Kv(s,t,e){const n=new Se,i=new ul(s.points,t.width/2,s.elevation,2,s.banking,s.elevationProfile),a=i.halfWidth,r=i.count,o=Js(i),l=Js(i,90),c=i.bounds(),d=Math.max(300,Math.abs(c.minX),Math.abs(c.maxX),Math.abs(c.minZ),Math.abs(c.maxZ)),h=Math.max(1250,d*2.6),u=(N,K)=>i.bankHeight(N,K),f=[],g=N=>(f.push(N),N),v=g(fh(e.ground==="sand"));v.repeat.set(90,90);const p=g(new Dt({map:v,color:e.id==="night"?5922928:16777215,flatShading:!1,shininess:e.wet?20:2})),m=new dt(new Oe(Math.max(2400,h*1.8),Math.max(2400,h*1.8)),p);m.rotation.x=-Math.PI/2,m.position.y=di-.06,n.add(m);const M=i.terrainRadius+24,_=c.minX-M,y=c.maxX+M,A=c.minZ-M,w=c.maxZ+M,b=Math.max(1,y-_),C=Math.max(1,w-A),L=Math.max(7,Math.min(16,Math.max(b,C)/150)),x=Math.max(2,Math.ceil(b/L)),E=Math.max(2,Math.ceil(C/L)),H=[],O=[],W=[];for(let N=0;N<=E;N++){const K=A+N/E*C;for(let I=0;I<=x;I++){const Q=_+I/x*b;H.push(Q,i.terrainY(Q,K),K),O.push((Q-_)/b,(K-A)/C)}}for(let N=0;N<E;N++)for(let K=0;K<x;K++){const I=N*(x+1)+K,Q=I+1,it=I+(x+1),ut=it+1;W.push(I,it,Q,Q,it,ut)}const Z=g(new Qe);Z.setAttribute("position",new be(H,3)),Z.setAttribute("uv",new be(O,2)),Z.setIndex(W),Z.computeVertexNormals();const V=new dt(Z,p);V.name="terrain",V.receiveShadow=!1,n.add(V);const $=(N,K)=>i.terrainY(N,K),q=g(Ov(e.wet)),ft=g(new Dt({map:q,flatShading:!0,side:Ce,shininess:e.wet?110:14,specular:e.wet?10470632:2763312})),lt=new dt(wn(i.samples,{aOff:-a,bOff:a,aY:N=>N.y,bY:N=>N.y,along:"v",alongScale:1/6,acrossMin:0,acrossMax:t.width/6,closed:!0,lift:u}),ft);n.add(lt);const pt=g(new Dt({color:15921906,flatShading:!0})),qt=[];for(const N of[-1,1]){const K=wn(i.samples,{aOff:N*(a-.55),bOff:N*(a-.2),aY:I=>I.y+.02,bY:I=>I.y+.02,along:"v",alongScale:.25,acrossMin:0,acrossMax:1,closed:!0,lift:u});qt.push(K),n.add(new dt(K,pt))}f.push(...qt);const Yt=g(fh(e.ground==="sand")),tt=g(new Dt({map:Yt,color:e.ground==="sand"?16777215:14279887,flatShading:!0,side:Ce}));for(const N of[-1,1]){const K=Q=>N*Tn(o[Q],a,a+13,.25,je(i,o[Q],Q,N,.25)),I=wn(i.samples,{aOff:N*a,bOff:K,aY:Q=>Q.y-.02,bY:(Q,it)=>{const ut=i.sample(it),at=K(it);return i.isBridgeRaised(it)?Q.y-.45:$(Q.x+ut.right.x*at,Q.z+ut.right.z*at)-.03-u(it,at)},along:"v",alongScale:.125,acrossMin:0,acrossMax:2,closed:!0,lift:u});f.push(I),n.add(new dt(I,tt))}const rt=g(kv(t.kerb)),bt=g(new Dt({map:rt,flatShading:!0,side:Ce,emissive:new $t(0).setScalar(e.kerbGlow),shininess:e.wet?90:30})),yt=g(gh()),Gt=g(new Dt({map:yt,color:13154197,flatShading:!0,side:Ce}));for(const[N,K]of _h(i)){const I=[];for(let Q=N;Q<=K;Q++)I.push(i.sample(Q));if(!(I.length<3))for(const Q of[-1,1]){const it=new dt(wn(I,{aOff:Q*(a-.05),bOff:at=>Q*Tn(o[i.wrap(at)],a,a+1.65,.3,je(i,o[i.wrap(at)],at,Q,.3)),aY:at=>at.y+.05,bY:at=>at.y+.03,along:"v",alongScale:.5,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:at=>i.wrap(N+at),lift:u}),bt);n.add(it);const ut=new dt(wn(I,{aOff:at=>Q*Tn(o[i.wrap(at)],a,a+1.65,.25,je(i,o[i.wrap(at)],at,Q,.25)),bOff:at=>Q*Tn(o[i.wrap(at)],a,a+8.5,.25,je(i,o[i.wrap(at)],at,Q,.25)),aY:at=>at.y+.01,bY:at=>at.y+.005,along:"v",alongScale:1/7,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:at=>i.wrap(N+at),lift:u}),Gt);n.add(ut)}}const xt=r-78,Ct=r-xt+24;let Kt=1/0;for(let N=xt;N<=xt+Ct;N++)Kt=Math.min(Kt,l[i.wrap(N)]);const D=Dd(Kt,a),ve=a+2.2,Zt=D-ve,Jt=ve+Math.min(3.6,Zt*.24),Ot=Math.min(D-.8,Math.max(Jt+3.6,D-3)),gt={entry:xt,span:Ct,boxIndex:(xt+Iv)%r,inner:ve,outer:D,fastLane:Jt,serviceLane:Ot},Nt=uo(i,xt,xt+gt.span+1),R=Nt.map(N=>({x:N.pos.x,z:N.pos.z})),S=(N,K,I)=>Uv({x:N,z:K},R,gt.outer,I),P=g(Hv()),z=g(new Dt({map:P,flatShading:!0,side:Ce})),j=(N,K)=>{const I=i.wrap(K);if(N>0&&gn(gt,I,r)){const it=je(i,l[I],I,N,zi);return Id(l[I],a,gt.outer,it)}const Q=je(i,o[I],I,N,zi);return ur(o[I],a,a+9.2,Q)},B=(N,K)=>({aOff:I=>N*j(N,I),bOff:I=>N*j(N,I),aY:I=>Math.max(ho+.05,I.y-1.45),bY:I=>I.y+1.15,along:"u",alongScale:1/9,acrossMin:0,acrossMax:1,closed:!0,sampleIndexAt:K,lift:u});n.add(new dt(wn(i.samples,B(-1)),z)),n.add(new dt(wn(i.samples,B(1)),z));const ot=new zt(8,2.2,.25);for(let N=0;N<20;N++){const K=Math.floor(N/20*r)+20,I=i.sample(K),Q=N%2===0?1:-1,it=Tn(o[i.wrap(K)],a,a+10.6,.5,je(i,o[i.wrap(K)],K,Q,.5));if(it<a+10.6-.01)continue;const ut=g(new Dt({map:mh(N+3),flatShading:!0})),at=new dt(ot,ut);at.position.set(I.pos.x+I.right.x*Q*it,I.pos.y+1.6,I.pos.z+I.right.z*Q*it),at.rotation.y=Math.atan2(-I.right.x*Q,-I.right.z*Q),n.add(at)}const nt=g(new De({color:2872442})),ht=g(new Dt({map:g(Gv()),flatShading:!0}));for(const N of i.drsZones){const K=(N.end-N.start+r)%r;if(K<6)continue;const I=[];for(let Ut=0;Ut<=K;Ut++)I.push(i.sample(N.start+Ut));for(const Ut of[-1,1])n.add(new dt(wn(I,{aOff:Ut*(a-.72),bOff:Ut*(a-.28),aY:wt=>wt.y+.035,bY:wt=>wt.y+.035,along:"u",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:wt=>i.wrap(N.start+wt),lift:u}),nt));const Q=i.wrap(N.start+Math.min(K,Math.round(8/i.spacing))),it=i.sample(Q),ut=i.sample(N.start).curvature>0?-1:1,at=Tn(o[Q],a,a+11.5,.5,je(i,o[Q],Q,ut,.5));if(at<a+11.5-.01)continue;const Rt=new dt(new zt(4.2,1.5,.22),ht);Rt.position.set(it.pos.x+it.right.x*ut*at,it.pos.y+2.4,it.pos.z+it.right.z*ut*at),Rt.rotation.y=Math.atan2(-it.right.x*ut,-it.right.z*ut),n.add(Rt)}const Ft=i.sample(0),st=new Se;st.position.set(Ft.pos.x,Ft.pos.y+.035,Ft.pos.z);const _t=Math.atan2(Ft.tangent.x,Ft.tangent.z);st.rotation.order="YXZ",st.rotation.set(-i.roadPitch(0,_t),_t,0);const kt=g(zv());kt.repeat.set(t.width/4,1);const Bt=new dt(new Oe(t.width,3.2),g(new Dt({map:kt,flatShading:!0})));Bt.rotation.x=-Math.PI/2,st.add(Bt),n.add(st);const Tt=g(Vv()),ne=g(new De({map:Tt,transparent:!0,depthWrite:!1}));for(const N of pl(i,10)){const K=new Se;K.position.set(N.pos.x,N.pos.y+.04,N.pos.z),K.rotation.order="YXZ",K.rotation.set(-i.roadPitch(N.index,N.yaw),N.yaw,0);const I=new dt(new Oe(3.2,6),ne);I.rotation.x=-Math.PI/2,K.add(I),n.add(K)}const Ht=new Se;Ht.position.set(Ft.pos.x,Ft.pos.y,Ft.pos.z),Ht.rotation.y=Math.atan2(Ft.tangent.x,Ft.tangent.z);const fe=g(new Dt({color:2896964,flatShading:!0})),F=t.width+6;for(const N of[-F/2,F/2]){const K=new dt(new zt(.55,7.6,.55),fe);K.position.set(N,3.8,0),Ht.add(K)}const St=new dt(new zt(F+.6,.75,.75),fe);St.position.set(0,7.6,0),Ht.add(St);const J=new Oi(.3,6,4),et=[];for(let N=0;N<5;N++){const K=g(new De({color:3804434})),I=new dt(J,K);I.position.set((N-2)*.95,6.95,.45),Ht.add(I),et.push({mat:K})}n.add(Ht);const vt=g(gh()),Et=g(new Dt({map:vt,flatShading:!0,side:Ce})),ae=new dt(wn(Nt,{aOff:gt.inner+.2,bOff:gt.outer+.4,aY:N=>N.y+.015,bY:N=>N.y+.015,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1.3,closed:!1}),Et);vt.repeat.set(2,1),n.add(ae);for(const[N,K]of[[xt,xt+nr],[xt+gt.span-ir,xt+gt.span]])n.add(new dt(wn(uo(i,N,K+1),{aOff:a-.4,bOff:gt.inner+.3,aY:I=>I.y+.012,bY:I=>I.y+.012,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:I=>i.wrap(N+I)}),Et));const Te=g(new De({color:16054010}));for(const N of[gt.inner+.55,gt.fastLane+(gt.serviceLane-gt.fastLane)*.5,gt.outer-1.15])n.add(new dt(wn(Nt,{aOff:N,bOff:N+.3,aY:K=>K.y+.03,bY:K=>K.y+.03,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1}),Te));for(let N=4;N<Nt.length-4;N+=6){const K=Nt[N],I=new dt(new Oe(.28,3.2),Te);I.position.set(K.pos.x+K.right.x*(gt.inner+gt.outer)*.5,K.pos.y+.03,K.pos.z+K.right.z*(gt.inner+gt.outer)*.5),I.rotation.x=-Math.PI/2,I.rotation.z=-Math.atan2(K.tangent.x,K.tangent.z),n.add(I)}const Ge=g(new Dt({color:14169131,flatShading:!0})),oe=(N,K,I)=>{const Q=new Se,it=Math.max(1,N.length-1),ut=new Nn(g(new zt(hh,co,1)),I,it),at=new Nn(g(new zt(hh+.16,.14,1)),Ge,it),Rt=new Re;for(let Ut=0;Ut<it;Ut++){const wt=N[Ut],jt=N[Ut+1],ee=wt.pos.x+wt.right.x*K,Me=wt.pos.z+wt.right.z*K,Ue=jt.pos.x+jt.right.x*K,Le=jt.pos.z+jt.right.z*K,Dn=(wt.pos.y+jt.pos.y)*.5;Rt.position.set((ee+Ue)/2,Dn+co/2,(Me+Le)/2),Rt.rotation.set(0,Math.atan2(Ue-ee,Le-Me),0),Rt.scale.set(1,1,Math.hypot(Ue-ee,Le-Me)+.08),Rt.updateMatrix(),ut.setMatrixAt(Ut,Rt.matrix),Rt.position.y=Dn+co+.07,Rt.updateMatrix(),at.setMatrixAt(Ut,Rt.matrix)}return Q.add(ut,at),Q},He=g(new Dt({color:15002098,flatShading:!0}));n.add(oe(uo(i,xt+nr,xt+gt.span-ir+1),gt.inner,He));const ln=gt.outer+8.5;for(let N=0;N<dh;N++){const K=ml(gt,N,r),I=i.sample(K),Q=I.pos.x+I.right.x*ln,it=I.pos.z+I.right.z*ln;if(!as(i,Q,it,I.tangent.x,I.tangent.z,I.right.x,I.right.z,6,4.2,a+2.5,K,12))continue;const ut=$v(11.5,8);ut.position.set(Q,$(Q,it),it),ut.rotation.y=Math.atan2(-I.right.x,-I.right.z),n.add(ut)}const cn=new Se;{const N=i.sample(gt.boxIndex),K=g(new Dt({color:16763176,emissive:9063680,emissiveIntensity:.8,shininess:90})),I=g(new De({color:16726832,side:Ce})),Q=new Se,it=new dt(new Pn(.12,.55,2.1,8,1,!0),g(new De({color:16763176,transparent:!0,opacity:.3,side:Ce,depthWrite:!1})));it.position.y=1.25,Q.add(it);const ut=new dt(new _s(2.25,.24,8,24),K);ut.rotation.x=Math.PI/2,ut.position.y=.28,Q.add(ut);const at=new dt(new _s(1.55,.1,6,24),I);at.rotation.x=Math.PI/2,at.position.y=.32,Q.add(at);const Rt=new dt(new fi(.9,1.9,6),K);Rt.rotation.x=Math.PI,Rt.position.y=3.25,Q.add(Rt),cn.add(Q);const Ut=document.createElement("canvas");Ut.width=256,Ut.height=64;const wt=Ut.getContext("2d");wt.fillStyle="#17100a",wt.fillRect(0,0,256,64),wt.strokeStyle="#ffc928",wt.lineWidth=5,wt.strokeRect(3,3,250,58),wt.fillStyle="#fff4c2",wt.font="bold 30px monospace",wt.textAlign="center",wt.textBaseline="middle",wt.fillText("YOUR BOX",128,33);const jt=g(new cr(Ut));jt.magFilter=Ee,jt.minFilter=Ee,jt.generateMipmaps=!1;const ee=new dt(new Oe(6.4,1.6),g(new De({map:jt,side:Ce,transparent:!0,depthWrite:!1})));ee.position.y=4.65,cn.add(ee),cn.position.set(N.pos.x+N.right.x*gt.serviceLane,N.pos.y+.15,N.pos.z+N.right.z*gt.serviceLane),cn.userData.baseY=N.pos.y+.15,cn.userData.spinner=Q,cn.rotation.y=Math.atan2(-N.right.x,-N.right.z),cn.visible=!1,n.add(cn)}const ea={step:g(new Dt({color:10134450,flatShading:!0})),roof:g(new Dt({color:3818324,flatShading:!0})),crowd:g(new Dt({map:g(Bv()),flatShading:!0,side:Ce}))};[.02,.07,.12,.17,.225,.28,.335,.39,.445,.5,.555,.61,.665,.72,.775,.83,.885,.94,.975].forEach((N,K)=>{const I=Math.floor(N*r),Q=i.sample(I),it=K===0,ut=it?76:40+K%3*7,at=it?6:4,Rt=a+(it?23:27),Ut=K%2===0?[-1,1]:[1,-1];for(const wt of Ut){const jt=Q.pos.x+Q.right.x*wt*Rt,ee=Q.pos.z+Q.right.z*wt*Rt;let Me=!0;const Ue=Math.max(7,Math.ceil(ut/5)),Le=at*1.7+1.5,Dn=Math.max(3,Math.ceil(Le/3));for(let _r=0;_r<=Ue&&Me;_r++){const $l=(_r/Ue-.5)*ut;for(let Mr=0;Mr<=Dn;Mr++){const Yl=-1.2+Mr/Dn*(Le+1.2),Yd=jt+Q.tangent.x*$l-Q.right.x*wt*Yl,Kd=ee+Q.tangent.z*$l-Q.right.z*wt*Yl;if(zs(i,Yd,Kd)<a+9){Me=!1;break}}}if(!Me||!Mh(i,jt,ee,21,I,30))continue;const Ps=Xv(ut,at,ea);Ps.position.set(jt,$(jt,ee),ee),Ps.rotation.y=Math.atan2(-Q.right.x*wt,-Q.right.z*wt),n.add(Ps);break}});const Ne=g(new zt(1,1,1)),na=g(new Dt({color:11055293,flatShading:!0})),ia=g(new Dt({color:9081503,flatShading:!0}));for(const N of i.bridges){const K=Math.max(5,Math.round(17/i.spacing)),I=Math.round(N.ramp*.62);for(let Q=-I;Q<=I;Q+=K){const it=i.wrap(N.index+Q),ut=i.sample(it),at=ut.pos;if(o[it]-a<5)continue;for(const Ut of[-1,1]){const wt=Tn(o[it],a,a+9.5,1.4,je(i,o[it],it,Ut,1.4)),jt=at.x+ut.right.x*Ut*wt,ee=at.z+ut.right.z*Ut*wt,Me=$(jt,ee),Ue=at.y-Me;if(Ue<2.6)continue;const Le=new dt(Ne,na);Le.scale.set(1.6,Ue,1.6),Le.position.set(jt,Me+Ue/2,ee),Le.rotation.y=Math.atan2(ut.tangent.x,ut.tangent.z),n.add(Le)}const Rt=new dt(Ne,ia);Rt.scale.set(a*2+21,.75,1.5),Rt.position.set(at.x,at.y-.62,at.z),Rt.rotation.y=Math.atan2(ut.tangent.x,ut.tangent.z),n.add(Rt)}}const _i=[16766023,16727425,3532799,11992893];for(let N=0;N<12;N++){const K=Math.floor((N+.5)/12*r),I=i.sample(K),Q=a+12.4;for(const it of N%2===0?[1,-1]:[-1,1]){const ut=I.pos.x+I.right.x*it*Q,at=I.pos.z+I.right.z*it*Q;if(!as(i,ut,at,I.tangent.x,I.tangent.z,I.right.x,I.right.z,3.4,2.8,a+2.5,K,16))continue;const Rt=Yv(_i[N%_i.length]);Rt.position.set(ut,$(ut,at),at),Rt.rotation.y=Math.atan2(-I.right.x*it,-I.right.z*it),n.add(Rt);break}}const sa=g(new zt(.14,1.1,.14)),Hi=g(new zt(.09,.13,1)),Rs=g(new Dt({color:10003636,flatShading:!0})),ti=Math.max(3,Math.round(7/i.spacing)),Vi=[],Cs=[],hn=new Re;for(let N=0;N<r;N+=ti){if(gn(gt,N,r)||o[N]-a<22)continue;const K=i.sample(N),I=i.sample(N+ti),Q=a+13.5;for(const it of[-1,1]){const ut=Tn(o[N],a,Q,.5,je(i,o[N],N,it,.5)),at=Tn(o[i.wrap(N+ti)],a,Q,.5,je(i,o[i.wrap(N+ti)],N+ti,it,.5));if(ut<Q-.01||at<Q-.01)continue;const Rt=ut*it,Ut=at*it,wt=K.pos.x+K.right.x*Rt,jt=K.pos.z+K.right.z*Rt,ee=I.pos.x+I.right.x*Ut,Me=I.pos.z+I.right.z*Ut,Ue=Math.hypot(ee-wt,Me-jt);if(Ue<2)continue;const Le=$(wt,jt),Dn=$(ee,Me);hn.position.set(wt,Le+.55,jt),hn.rotation.set(0,Math.atan2(K.tangent.x,K.tangent.z),0),hn.scale.setScalar(1),hn.updateMatrix(),Vi.push(hn.matrix.clone());for(const Ps of[.42,.84])hn.position.set((wt+ee)/2,(Le+Dn)/2+Ps,(jt+Me)/2),hn.rotation.set(0,Math.atan2(ee-wt,Me-jt),0),hn.scale.set(1,1,Ue+.12),hn.updateMatrix(),Cs.push(hn.matrix.clone())}}if(Vi.length){const N=new Nn(sa,Rs,Vi.length);Vi.forEach((I,Q)=>N.setMatrixAt(Q,I)),n.add(N);const K=new Nn(Hi,Rs,Cs.length);Cs.forEach((I,Q)=>K.setMatrixAt(Q,I)),n.add(K)}const T=g(new Pn(.62,.62,.42,8)),k=g(new Dt({color:1776418,flatShading:!0})),Y=[],X=new Re,G=[..._h(i)].sort((N,K)=>K[1]-K[0]-(N[1]-N[0])).slice(0,12);for(const[N,K]of G){const I=Math.round((N+K)/2),Q=i.sample(I).curvature>0?-1:1;for(let it=0;it<6;it++){const ut=i.wrap(N+Math.round((it+.5)/5*(K-N))),at=i.sample(ut),Rt=a+10.4,Ut=Tn(o[ut],a,Rt,.5,je(i,o[ut],ut,Q,.5));if(!(Ut<Rt-.01))for(let wt=0;wt<3;wt++){const jt=at.pos.x+at.right.x*Q*Ut,ee=at.pos.z+at.right.z*Q*Ut;X.position.set(jt,$(jt,ee)+.21+wt*.42,ee),X.rotation.set(0,0,0),X.scale.setScalar(1),X.updateMatrix(),Y.push(X.matrix.clone())}}}const ct=["#e63b2e","#1e6bff","#22d3a5","#ffd23f","#c084fc","#f97316","#35e7ff"],Mt=g(new Oe(4.6,7)),At=g(new zt(.46,.95,.34)),Pt=g(new Oi(.22,6,4)),Vt=g(new zt(.9,.55,.55)),Wt=g(new Dt({color:14262379,flatShading:!0}));for(let N=0;N<dh;N++){const K=ml(gt,N,r),I=i.sample(K),Q=ct[N%ct.length],it=Math.atan2(I.tangent.x,I.tangent.z),ut=g(Wv(Q,`P${N+1}`)),at=new Se;at.position.set(I.pos.x+I.right.x*gt.serviceLane,I.pos.y+.04,I.pos.z+I.right.z*gt.serviceLane),at.rotation.y=it;const Rt=new dt(Mt,g(new De({map:ut,transparent:!0,depthWrite:!1})));Rt.rotation.x=-Math.PI/2,at.add(Rt),n.add(at);const Ut=g(new Dt({color:Q,flatShading:!0})),wt=g(new Dt({color:2765378,flatShading:!0}));for(let ee=0;ee<3;ee++){const Me=(ee-1)*1.9,Ue=gt.outer-2.6,Le=new dt(At,Ut);Le.position.set(I.pos.x+I.right.x*Ue+I.tangent.x*Me,I.pos.y+.48,I.pos.z+I.right.z*Ue+I.tangent.z*Me),Le.rotation.y=it;const Dn=new dt(Pt,Wt);Dn.position.set(Le.position.x,I.pos.y+1.16,Le.position.z),n.add(Le,Dn)}const jt=new dt(Vt,wt);jt.position.set(I.pos.x+I.right.x*(gt.outer-3.2)-I.tangent.x*3.2,I.pos.y+.28,I.pos.z+I.right.z*(gt.outer-3.2)-I.tangent.z*3.2),jt.rotation.y=it,n.add(jt);for(let ee=0;ee<3;ee++)X.position.set(I.pos.x+I.right.x*(gt.outer-3.2)+I.tangent.x*3.2,I.pos.y+.2+ee*.42,I.pos.z+I.right.z*(gt.outer-3.2)+I.tangent.z*3.2),X.rotation.set(0,0,0),X.updateMatrix(),Y.push(X.matrix.clone())}if(Y.length){const N=new Nn(T,k,Y.length);Y.forEach((K,I)=>N.setMatrixAt(I,K)),n.add(N)}const Lt=g(new Dt({color:5989751,flatShading:!0})),re=g(new Dt({color:2831170,flatShading:!0})),ge=g(new De({color:1778736}));for(let N=0;N<7;N++){const K=Math.floor((N+.5)/7*r),I=i.sample(K),Q=N%2===0?1:-1,it=a+15.5,ut=I.pos.x+I.right.x*Q*it,at=I.pos.z+I.right.z*Q*it;if(!as(i,ut,at,I.tangent.x,I.tangent.z,I.right.x,I.right.z,2.1,2.1,a+2.5,K,10))continue;const Rt=new Se;for(const jt of[-1,1])for(const ee of[-1,1]){const Me=new dt(Ne,Lt);Me.scale.set(.34,9,.34),Me.position.set(jt*1.05,4.5,ee*1.05),Rt.add(Me)}const Ut=new dt(Ne,re);Ut.scale.set(3.4,2.1,3.4),Ut.position.y=10,Rt.add(Ut);const wt=new dt(Ne,ge);wt.scale.set(.8,.8,.8),wt.position.set(0,10,2.05),Rt.add(wt),Rt.position.set(ut,$(ut,at),at),Rt.rotation.y=Math.atan2(-I.right.x*Q,-I.right.z*Q),n.add(Rt)}for(let N=0;N<5;N++){const K=i.wrap(Math.floor((.18+N*.15)*r));if(o[K]-a<3.5)continue;const I=i.sample(K);let Q=!0;for(const Ut of[-1,1]){const wt=I.pos.x+I.right.x*Ut*(a+1.4),jt=I.pos.z+I.right.z*Ut*(a+1.4);Mh(i,wt,jt,a+1.4,K,8)||(Q=!1)}if(!Q)continue;const it=new Se;it.position.set(I.pos.x,I.pos.y,I.pos.z),it.rotation.y=Math.atan2(I.tangent.x,I.tangent.z);for(const Ut of[-(a+1.4),a+1.4]){const wt=new dt(Ne,re);wt.scale.set(.5,7.2,.5),wt.position.set(Ut,3.6,0),it.add(wt)}const ut=new dt(Ne,re);ut.scale.set(a*2+3.2,.62,.62),ut.position.y=7.2,it.add(ut);const at=g(new Dt({map:mh(N+1),flatShading:!0})),Rt=new dt(new Oe(a*2+1.6,1.9),at);Rt.position.set(0,6.15,.42),it.add(Rt),n.add(it)}const xe=g(new Dt({color:15001839,flatShading:!0})),Ve=g(new Dt({color:4882344,flatShading:!0,shininess:80}));for(let N=0;N<4;N++){const K=xt+8+N*10,I=i.sample(K),Q=I.pos.x+I.right.x*(gt.outer+22),it=I.pos.z+I.right.z*(gt.outer+22);if(!as(i,Q,it,I.tangent.x,I.tangent.z,I.right.x,I.right.z,8.5,4.2,a+2.5,K,20))continue;const ut=new Se,at=new dt(Ne,xe);at.scale.set(16,4.6,7),at.position.y=2.3;const Rt=new dt(Ne,Ve);Rt.scale.set(16.2,1.5,7.2),Rt.position.y=3.3;const Ut=new dt(Ne,re);Ut.scale.set(17,.5,8),Ut.position.y=5.05;const wt=new dt(Ne,Lt);wt.scale.set(17,.35,.3),wt.position.set(0,5.6,4),ut.add(at,Rt,Ut,wt),ut.position.set(Q,$(Q,it),it),ut.rotation.y=Math.atan2(-I.right.x,-I.right.z),n.add(ut)}for(let N=0;N<6;N++){const K=xt+6+N*11,I=i.sample(K),Q=I.pos.x+I.right.x*(gt.outer+16),it=I.pos.z+I.right.z*(gt.outer+16);if(!as(i,Q,it,I.tangent.x,I.tangent.z,I.right.x,I.right.z,5.6,1.6,a+2.5,K,15))continue;const ut=new Se,at=new dt(Ne,xe);at.scale.set(7.5,2.6,2.6),at.position.y=1.7;const Rt=new dt(Ne,Ve);Rt.scale.set(2.2,2.1,2.5),Rt.position.set(4.4,1.3,0),ut.add(at,Rt),ut.position.set(Q,$(Q,it),it),ut.rotation.y=Math.atan2(-I.right.x,-I.right.z),n.add(ut)}const le=[15088430,1993727,2282405,16765503].map(N=>g(new Dt({color:N,flatShading:!0,side:Ce})));let It=0,Pe=0;for(;It<10&&Pe<500;){Pe++;const N=Math.floor(Math.random()*r),K=i.sample(N),I=Math.random()<.5?1:-1,Q=a+24+Math.random()*24,it=K.pos.x+K.right.x*I*Q,ut=K.pos.z+K.right.z*I*Q;if(!as(i,it,ut,K.tangent.x,K.tangent.z,K.right.x,K.right.z,4.5,4.5,a+2.5,N,16)||zs(i,it,ut)<a+15)continue;const at=new Se,Rt=new dt(new fi(4.4,2.6,4),le[It%le.length]);Rt.position.y=2.9,Rt.rotation.y=Math.PI/4,at.add(Rt);for(const wt of[-1,1])for(const jt of[-1,1]){const ee=new dt(Ne,Lt);ee.scale.set(.16,2.4,.16),ee.position.set(wt*2.6,1.2,jt*2.6),at.add(ee)}const Ut=new dt(Ne,re);Ut.scale.set(3.4,.9,1.6),Ut.position.set(0,.45,0),at.add(Ut),at.position.set(it,$(it,ut),ut),at.rotation.y=Math.random()*Math.PI,n.add(at),It++}const ce=g(new Pn(.34,.48,3,5)),an=g(new fi(2.3,5.4,6)),ei=g(new Dt({color:5256479,flatShading:!0})),Ye=g(new Dt({color:e.id==="night"?1849898:e.ground==="sand"?5077562:3107636,flatShading:!0})),ni=Math.max(1,Math.min(2.4,(h/1250)**2)),_e=Math.round(340*ni),dn=new Nn(ce,ei,_e),Mi=new Nn(an,Ye,_e),he=new Re;let In=0,yi=0;for(;In<_e&&yi<7e3;){yi++;const N=(Math.random()-.5)*h,K=(Math.random()-.5)*h;if(zs(i,N,K)<26||S(N,K,8))continue;const I=.7+Math.random()*1.3,Q=$(N,K);he.position.set(N,Q+1.5*I,K),he.scale.setScalar(I),he.rotation.y=Math.random()*Math.PI,he.updateMatrix(),dn.setMatrixAt(In,he.matrix),he.position.y=Q+5.2*I,he.updateMatrix(),Mi.setMatrixAt(In,he.matrix),In++}dn.count=In,Mi.count=In,n.add(dn,Mi);const aa=g(new tr(2.6,0)),Gd=g(new Dt({color:e.id==="night"?2048048:e.ground==="sand"?6589502:3963452,flatShading:!0})),ql=Math.round(170*ni),fr=new Nn(aa,Gd,ql);let pr=0,Xl=0;for(;pr<ql&&Xl<8e3;){Xl++;const N=(Math.random()-.5)*h,K=(Math.random()-.5)*h;if(zs(i,N,K)<22||S(N,K,8))continue;const I=.7+Math.random()*1.2;he.position.set(N,$(N,K)+3.1*I,K),he.scale.set(I*1.12,I*.92,I*1.12),he.rotation.y=Math.random()*Math.PI,he.updateMatrix(),fr.setMatrixAt(pr++,he.matrix)}fr.count=pr,n.add(fr);const Hd=g(new tr(1,0)),Vd=g(new Dt({color:e.id==="night"?1585695:e.ground==="sand"?6060602:2908721,flatShading:!0})),mr=Math.round(250*ni),gr=new Nn(Hd,Vd,mr),Wd=g(new Fl(1,0)),qd=g(new Dt({color:e.id==="night"?2765378:e.ground==="sand"?10123861:7304056,flatShading:!0})),vr=Math.round(110*ni),xr=new Nn(Wd,qd,vr);let ra=0,oa=0;for(yi=0;(ra<mr||oa<vr)&&yi<16e3;){yi++;const N=(Math.random()-.5)*h*.75,K=(Math.random()-.5)*h*.75;if(zs(i,N,K)<20||S(N,K,6))continue;const I=.6+Math.random()*1.5,Q=oa<vr&&Math.random()<.25;he.position.set(N,$(N,K)+(Q?.4:.5)*I,K),he.scale.setScalar(Q?I*1.5:I),he.rotation.set(0,Math.random()*Math.PI,0),he.updateMatrix(),Q?xr.setMatrixAt(oa++,he.matrix):ra<mr&&gr.setMatrixAt(ra++,he.matrix)}gr.count=ra,xr.count=oa,n.add(gr,xr);const Xd=g(new Dt({color:e.ground==="sand"?10254924:e.id==="night"?1320477:4158272,flatShading:!0}));for(let N=0;N<9;N++){const K=N/9*Math.PI*2+.4,I=Math.max(520,d+220)+N%3*80,Q=32+N*17%42,it=new dt(new fi(110+N*23%60,Q,6),Xd);it.position.set(Math.cos(K)*I,ho+Q/2-6,Math.sin(K)*I),it.rotation.y=K,n.add(it)}const $d=g(new Dt({color:e.ground==="sand"?9068348:e.id==="night"?1055276:4874059,flatShading:!0,fog:!0}));for(let N=0;N<12;N++){const K=N/12*Math.PI*2+Math.random()*.3,I=Math.max(720,d+420)+Math.random()*260,Q=110+Math.random()*180,it=new dt(new fi(90+Math.random()*80,Q,5),$d);it.position.set(Math.cos(K)*I,ho+Q/2-20,Math.sin(K)*I),it.rotation.y=Math.random()*Math.PI,n.add(it)}if(e.lights){const N=g(new Dt({color:2765378,flatShading:!0})),K=g(new De({color:16770728})),I=g(new Pn(.16,.22,8.5,5)),Q=g(new Oi(.42,6,4));for(let it=0;it<32;it++){const ut=Math.floor(it/32*r);if(gn(gt,ut,r)||o[i.wrap(ut)]-a<12.5)continue;const at=i.sample(ut),Rt=it%2===0?1:-1,Ut=Tn(o[i.wrap(ut)],a,a+11.5,.5,je(i,o[i.wrap(ut)],ut,Rt,.5));if(Ut<a+11.5-.01)continue;const wt=at.pos.x+at.right.x*Rt*Ut,jt=at.pos.z+at.right.z*Rt*Ut,ee=$(wt,jt),Me=new dt(I,N);Me.position.set(wt,ee+4.25,jt),n.add(Me);const Ue=new dt(Q,K);Ue.position.set(wt,ee+8.5,jt),n.add(Ue)}for(let it=0;it<5;it++){const ut=i.sample(Math.floor(it/5*r)),at=new y1(16768168,55,90,2);at.position.set(ut.pos.x,ut.pos.y+7,ut.pos.z),n.add(at)}}return{group:n,path:i,startLights:et,pitLane:gt,pitMarker:cn,dispose(){n.traverse(N=>{const K=N;K.geometry&&K.geometry.dispose();const I=K.material;Array.isArray(I)?I.forEach(Q=>Q.dispose()):I?.dispose()});for(const N of f)N.dispose()}}}function Zv(s){const t=Js(s,90),e=s.count,n=e-78,i=e-n+24;let a=1/0;for(let o=0;o<=i;o++)a=Math.min(a,t[s.wrap(n+o)]);if(a<s.halfWidth*2+24)return{ok:!1,reason:"Another section of the circuit is too close to the start/finish straight for a pit lane. Redraw the loop with more room there."};const r=Dd(a,s.halfWidth);for(let o=0;o<=i;o++){const l=s.sample(n+o);if(l.curvature>1e-4&&1/l.curvature<r+1.5)return{ok:!1,reason:"The start/finish section bends too tightly for a pit lane. Draw a straighter main straight."}}return{ok:!0}}const Ae={soft:{id:"soft",label:"SOFT",short:"S",color:"#ff3b3b",grip:1.12,wearRate:2.7,wetMul:.84,note:"QUICKEST · WEARS FASTEST"},medium:{id:"medium",label:"MEDIUM",short:"M",color:"#ffd447",grip:1,wearRate:1.2,wetMul:.86,note:"BALANCED PACE AND LIFE"},hard:{id:"hard",label:"HARD",short:"H",color:"#e8e8ee",grip:.935,wearRate:.6,wetMul:.86,note:"SLOWER · LASTS LONGEST"},inter:{id:"inter",label:"INTERMEDIATE",short:"I",color:"#39d353",grip:.93,wearRate:1.5,wetMul:1.02,note:"DAMP · THE RAIN COMPOUND"},wet:{id:"wet",label:"FULL WET",short:"W",color:"#3b7bff",grip:.86,wearRate:1.8,wetMul:1.14,note:"HEAVY RAIN · SLOW WHEN DRY"}},$a=["soft","medium","hard","inter","wet"];function jv(s,t){return t?s.wetMul:1}function Jv(s,t){const e=Math.min(1,Math.max(0,t));return s.grip*(1-.3*e*e)}function Qv(s,t){const e=Math.min(1,Math.max(0,t));return 1-.04*s.wearRate*e}const t2=85e-5;function e2(s){const t=Math.min(1.4,Math.max(0,s.lateralLoad)),e=Math.min(1,Math.max(0,s.wheelspin)),n=Math.min(1,Math.max(0,s.locking)),i=Math.min(1,Math.max(0,s.speedRatio)),a=.58+.24*t+.18*e+.08*n+.04*i-(s.wet?.09:0);return Math.min(1.2,Math.max(.3,a))}function n2(s,t){const e=Math.min(1.4,Math.max(0,t.lateralLoad)),n=Math.min(1,Math.max(0,t.wheelspin)),i=Math.min(1,Math.max(0,t.locking)),a=Math.min(1.2,Math.max(.3,t.temperature)),r=Math.min(1,Math.max(0,t.damage)),o=Math.min(1.5,Math.max(.5,t.style)),l=.78+1*e,c=1+1.35*n,d=1+.55*i,h=1+.65*Math.max(0,a-.86)+.12*Math.max(0,.54-a),u=t.offTrack?1.35:t.kerb?1.08:1,f=t.wet?.9:1,g=1+.35*r;return t2*s.wearRate*o*l*c*d*h*u*f*g}function i2(s,t,e,n){const i=Math.min(1,Math.max(0,s));if(i>=1)return 1;if(n<=0)return i;const a=Math.min(2,Math.max(0,n2(t,e)));return Math.min(1,1-(1-i)*Math.exp(-a*n))}function s2(s,t,e,n=5){if(e<=0)return s;const i=1-Math.exp(-e/Math.max(.5,n));return s+(t-s)*i}function pn(s){if(s==null||!isFinite(s)||s<=0)return"--:--.---";const t=Math.floor(s*1e3),e=t%1e3,n=Math.floor(t/1e3)%60;return`${Math.floor(t/6e4)}:${String(n).padStart(2,"0")}.${String(e).padStart(3,"0")}`}function qn(s,t,e,n,i,a,r){return{teamName:s,driverName:t,number:e,primary:n,secondary:i,accent:a,pattern:r}}const $s=[{name:"V. ROSSI",personality:"aggressive",number:"16",team:"Scuderia Rosso",livery:qn("Scuderia Rosso","V. ROSSI","16","#e0362c","#1a1012","#ffd447","stripes")},{name:"K. TANAKA",personality:"smooth",number:"23",team:"Scuderia Rosso",livery:qn("Scuderia Rosso","K. TANAKA","23","#f0f0f5","#c22a22","#1a1a22","twotone")},{name:"L. MOREAU",personality:"balanced",number:"4",team:"Azure GP",livery:qn("Azure GP","L. MOREAU","4","#2158e0","#0a1226","#7be0ff","swoop")},{name:"M. SILVA",personality:"defensive",number:"31",team:"Azure GP",livery:qn("Azure GP","M. SILVA","31","#0f1a3c","#2f7dff","#ffffff","block")},{name:"J. OKAFOR",personality:"aggressive",number:"11",team:"Verdant Racing",livery:qn("Verdant Racing","J. OKAFOR","11","#1fa564","#0a2418","#d9ff7a","swoop")},{name:"A. PETROV",personality:"smooth",number:"77",team:"Verdant Racing",livery:qn("Verdant Racing","A. PETROV","77","#b7e86b","#175c3a","#12200f","twotone")},{name:"S. NIELSEN",personality:"defensive",number:"3",team:"Solaris Motorsport",livery:qn("Solaris Motorsport","S. NIELSEN","3","#ffc02e","#26200f","#ff5c33","stripes")},{name:"D. HADDAD",personality:"opportunistic",number:"44",team:"Solaris Motorsport",livery:qn("Solaris Motorsport","D. HADDAD","44","#f2762c","#20222c","#ffe9b0","block")},{name:"T. BRANDT",personality:"balanced",number:"5",team:"Nightfall Racing",livery:qn("Nightfall Racing","T. BRANDT","5","#7a4ddb","#14101f","#ff5ce1","twotone")}],Hl=[25,18,15,12,10,8,6,4,2,1],Zn="player";function Bi(s,t){return`ai:${s}|${t}`}function a2(s){return Hl[s-1]??0}function Ud(s){const t=new Set,e=[];for(const n of s)!n||!n.id||t.has(n.id)||(t.add(n.id),e.push(n));return e}function gl(s){const t=Ud([...Ui,...s]),e=t.filter(i=>i.builtin),n=t.filter(i=>!i.builtin).slice(0,4);return[...e,...n]}function r2(s,t,e){const n=e?Ud(e):gl(s),i=n.length?n:gl([]),a=new Set,r=[];for(const l of $s){const c=Bi(l.name,l.team);a.has(c)||(a.add(c),r.push({key:c,name:l.name,team:l.team,number:l.number,points:0,isPlayer:!1,wins:0}))}r.push({key:Zn,name:t.driverName,team:t.teamName,number:t.number,points:0,isPlayer:!0,wins:0});const o={};for(const l of r)o[l.team]=0;return{season:i,round:0,drivers:r,constructors:o,complete:!1}}function Vl(s){const t={};for(const e of s)t[e.team]=(t[e.team]??0)+e.points;return t}function o2(s){return s.retired||s.disqualified||s.finished===!1?!1:s.position>=1&&s.position<=Hl.length}function l2(s,t){const e={...s,drivers:s.drivers.map(n=>({...n,wins:n.wins??0})),constructors:{...s.constructors}};for(const n of t){const i=n.isPlayer?e.drivers.find(r=>r.isPlayer):e.drivers.find(r=>r.key===Bi(n.name,n.team));if(!i||!o2(n))continue;const a=a2(n.position);i.points+=a,n.position===1&&(i.wins=(i.wins??0)+1)}return e.constructors=Vl(e.drivers),e.round=Math.min(e.season.length,e.round+1),e.complete=e.round>=e.season.length,e}function Oa(s,t){const e=s.drivers.map(a=>({...a,wins:a.wins??0})),n=e.find(a=>a.isPlayer||a.key===Zn);return!n||n.name!==t.driverName||n.team!==t.teamName||n.number!==t.number?(n?(n.key=Zn,n.name=t.driverName,n.team=t.teamName,n.number=t.number):e.push({key:Zn,name:t.driverName,team:t.teamName,number:t.number,points:0,isPlayer:!0,wins:0}),{...s,drivers:e,constructors:Vl(e)}):s}function yh(s){return[...s.drivers].sort((t,e)=>e.points-t.points||(e.wins??0)-(t.wins??0)||t.name.localeCompare(e.name))}function c2(s){return Object.entries(s.constructors).map(([t,e])=>({team:t,points:e})).sort((t,e)=>e.points-t.points||t.team.localeCompare(e.team))}function h2(s){if(!Array.isArray(s))return null;const t=[];for(const e of s){if(!e||typeof e!="object")continue;const n=e.x,i=e.z;typeof n=="number"&&typeof i=="number"&&Number.isFinite(n)&&Number.isFinite(i)&&t.push({x:n,z:i})}return t.length>=3?t:null}function d2(s,t){if(!s||typeof s!="object")return null;const e=s,n=h2(e.points);if(!n)return null;const i={id:typeof e.id=="string"&&e.id?e.id:`season-round-${t+1}`,name:typeof e.name=="string"&&e.name?e.name.slice(0,28):`Round ${t+1}`,points:n,elevation:typeof e.elevation=="number"&&Number.isFinite(e.elevation)?e.elevation:.55,builtin:e.builtin===!0};return Array.isArray(e.banking)&&(i.banking=e.banking.filter(a=>typeof a=="number"&&Number.isFinite(a)).slice(0,64)),typeof e.width=="number"&&Number.isFinite(e.width)&&(i.width=e.width),(e.kerb==="redwhite"||e.kerb==="bluewhite"||e.kerb==="yellowblack")&&(i.kerb=e.kerb),i}function u2(s){if(!s||typeof s!="object")return null;const t=s;if(!Array.isArray(t.season)||!Array.isArray(t.drivers))return null;const e=[];if(t.season.forEach((l,c)=>{const d=d2(l,c);d&&e.push(d)}),!e.length)return null;const n=[],i=new Set;let a=!1;for(const l of t.drivers){if(!l||typeof l!="object")continue;const c=l,d=typeof c.name=="string"?c.name.slice(0,28):"",h=typeof c.team=="string"?c.team.slice(0,28):"";if(!d||!h)continue;const u=c.isPlayer===!0,f=u?Zn:typeof c.key=="string"&&c.key.startsWith("ai:")?c.key:Bi(d,h);i.has(f)||u&&a||(i.add(f),u&&(a=!0),n.push({key:f,name:d,team:h,number:typeof c.number=="string"?c.number.slice(0,2):"",points:typeof c.points=="number"&&Number.isFinite(c.points)&&c.points>=0?c.points:0,isPlayer:u,wins:typeof c.wins=="number"&&Number.isFinite(c.wins)&&c.wins>=0?Math.floor(c.wins):0}))}if(!n.length)return null;const r=typeof t.round=="number"&&Number.isFinite(t.round)?Math.floor(t.round):0,o=Math.max(0,Math.min(e.length,r));return{season:e,round:o,drivers:n,constructors:Vl(n),complete:o>=e.length}}function f2(){const s=rv(ol.champ,null);return u2(s)}function Fa(s){try{return s?av(ol.champ,s):(localStorage.removeItem(ol.champ),!0)}catch{return!1}}const Ys={arcade:{label:"ARCADE",rules:{penalties:!1,collisions:!1}},clean:{label:"CLEAN",rules:{penalties:!0,collisions:!1}},full:{label:"FULL",rules:{penalties:!0,collisions:!0}}};function p2(s){for(const t of Object.keys(Ys)){const e=Ys[t].rules;if(e.penalties===s.penalties&&e.collisions===s.collisions)return t}return null}function m2(s,t){const e=[],n=new Set;for(const r of s)n.has(r)||(n.add(r),e.push(r));const i=[],a=new Set;for(const r of t??[])!n.has(r)||a.has(r)||(a.add(r),i.push(r));for(const r of e)a.has(r)||(a.add(r),i.push(r));return i}function g2(s,t,e){const n=e,i=(0-s+n)%n,a=(t-s+n)%n,r=a>n/2?a-n:a,o=a>0&&a<n/2&&i>0&&i<=a,l=[!1,!1];for(let c=0;c<2;c++){const h=(Math.floor((c+1)*n/3)-s+n)%n,u=(t-s+n)%n;l[c]=u>0&&u<n/2&&h>0&&h<=u}return{signed:r,crossedLine:o,crossedSectors:l}}function v2(s,t){return s>t}function x2(s,t){if(t)return{playerSlot:0,playerGrid:1,aiSlots:[]};const e=Math.max(0,Math.min(9,Math.round(s)-1)),n=[];for(let i=0;i<10;i++)i!==e&&n.push({slot:i,grid:i+1});return{playerSlot:e,playerGrid:e+1,aiSlots:n}}function _2(s,t){const n=.82/(.0035*t*1.4*Math.max(10,s));return Math.max(1,Math.floor(n))}function M2(s,t,e,n,i){const a=Math.max(10,t/48),r=_2(a,i),o=Math.max(1,s),l=r>=o?0:Math.ceil(o/r)-1;if(l===0)return{stintLaps:r,stops:0,pitLap:null,text:n&&(e==="soft"||e==="medium"||e==="hard")?"WRONG TYRES FOR THE WET · PIT FOR WETS EARLY":`NO STOP NEEDED · TYRES LAST ~${r} LAPS`};const c=Math.min(o-1,r);return{stintLaps:r,stops:l,pitLap:c,text:l===1?`1 STOP · PIT AFTER LAP ${c} · 1-5 PICKS NEW SET`:`${l} STOPS · PIT AFTER LAP ${c} · 1-5 PICKS NEW SET`}}function y2(s,t,e,n,i,a,r,o){if(!t||!e)return s.offTimer=0,s.offProgress=null,s.wasOffTrack=!1,s.limitsCooldown=0,!1;if(s.limitsCooldown=Math.max(0,s.limitsCooldown-o),n)return s.wasOffTrack=!0,i>6&&(s.offTimer+=o,s.offProgress||(s.offProgress={progress:a,place:r})),!1;let l=!1;if(s.wasOffTrack&&s.offProgress&&s.offTimer>1.2){const c=s.offProgress.place-r,d=a-s.offProgress.progress;c>0&&d>4e-4&&s.limitsCooldown<=0&&(l=!0)}return s.offTimer=0,s.offProgress=null,s.wasOffTrack=!1,l}function ie(s){return s.replace(/[&<>"']/g,t=>{switch(t){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";default:return"&#39;"}})}function ka(s){switch(s){case"time":return"TIME TRIAL";case"championship":return"CHAMPIONSHIP";case"practice":return"PRACTICE";case"qualifying":return"QUALIFYING";default:return"QUICK RACE"}}const S2={redwhite:"repeating-linear-gradient(90deg,#e02020 0 8px,#f4f4f4 8px 16px)",bluewhite:"repeating-linear-gradient(90deg,#1b52e0 0 8px,#f4f4f4 8px 16px)",yellowblack:"repeating-linear-gradient(90deg,#e8c11a 0 8px,#1a1a1a 8px 16px)"};class ls{root;toastEl;toastTimer;finishRunning=0;constructor(t){this.root=t,this.toastEl=document.createElement("div"),this.toastEl.className="ui-toast hidden"}clear(){this.root.innerHTML="",this.root.appendChild(this.toastEl),this.root.classList.remove("ui-active")}mount(t){this.root.innerHTML=t,this.root.appendChild(this.toastEl),this.root.classList.add("ui-active")}toast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.add("hidden"),1800)}home(t){this.mount(`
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
            <span class="chip static">${ie(t.livery.teamName)} · #${ie(t.livery.number)}</span>
            <span class="chip static">${t.savedCount} CUSTOM CIRCUIT${t.savedCount===1?"":"S"}</span>
            <span class="chip static version">BUILD 0.9</span>
          </div>
        </div>
        <div class="corner-legend">WASD / ARROWS DRIVE · S REVERSE · SHIFT HANDBRAKE · SPACE ERS · C CAMERA · R RESET · ESC PAUSE · REMAP IN RACE SETUP</div>
      </div>
    `);const e={race:t.onRace,circuits:t.onCircuits,time:t.onTime,practice:t.onPractice,qualify:t.onQualify,champ:t.onChamp,garage:t.onGarage,draw:t.onDraw,settings:t.onSettings};this.root.querySelectorAll("[data-act]").forEach(n=>{const i=n.dataset.act;i&&e[i]&&n.addEventListener("click",e[i])})}tracks(t){const e=t.customs.map(a=>er(a)),n=(a,r)=>{const o=r?` · ${r.width}M · ${Kl[r.kerb]}`:"";return`
        <div class="track-card" data-pick="${ie(a.id)}">
          <canvas class="thumb" width="300" height="150" data-thumb="${ie(a.id)}"></canvas>
          <div class="card-meta">
            <div class="card-name">${ie(a.name)}</div>
            <div class="card-sub">${a.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"}${o}</div>
          </div>
          ${r?`<button class="del" data-del="${ie(r.id)}" title="Delete">×</button>`:""}
        </div>
      `};this.mount(`
      <div class="ui-screen">
        <div class="panel-wide">
          <div class="screen-head">
            <h2>SELECT CIRCUIT</h2>
            <span class="mode-tag">${ka(t.mode)}</span>
          </div>
          <div class="track-grid">
            ${t.presets.map(a=>n(a)).join("")}
            ${t.customs.map(a=>n(er(a),a)).join("")}
          </div>
          <div class="screen-actions">
            <button class="btn small" data-act="back">BACK</button>
            <button class="btn small primary" data-act="draw">DRAW NEW</button>
            <button class="btn small" data-act="export">EXPORT JSON</button>
            <label class="btn small filebtn">IMPORT JSON<input type="file" accept=".json,application/json" data-act="import" /></label>
          </div>
        </div>
      </div>
    `);const i=[...t.presets,...e];for(const a of Array.from(this.root.querySelectorAll("[data-thumb]"))){const r=a.dataset.thumb,o=i.find(l=>l.id===r);o&&this.renderThumb(a,o)}this.root.querySelectorAll("[data-pick]").forEach(a=>{a.addEventListener("click",r=>{if(r.target.closest("[data-del]"))return;const o=i.find(l=>l.id===a.dataset.pick);o&&t.onPick(o)})}),this.root.querySelectorAll("[data-del]").forEach(a=>{a.addEventListener("click",r=>{r.stopPropagation();const o=a.dataset.del;o&&t.onDelete(o)})}),this.root.querySelectorAll("[data-act]").forEach(a=>{const r=a.dataset.act;if(r==="back"&&a.addEventListener("click",t.onBack),r==="draw"&&a.addEventListener("click",t.onDraw),r==="export"&&a.addEventListener("click",t.onExport),r==="import"){const o=a;o.addEventListener("change",()=>{const l=o.files?.[0];l&&t.onImport(l)})}})}renderThumb(t,e){const n=t.getContext("2d");if(!n)return;const i=t.width,a=t.height;n.clearRect(0,0,i,a),n.fillStyle="#0a1220",n.fillRect(0,0,i,a),n.strokeStyle="rgba(53,231,255,0.07)",n.lineWidth=1;for(let p=0;p<i;p+=24)n.beginPath(),n.moveTo(p,0),n.lineTo(p,a),n.stroke();for(let p=0;p<a;p+=24)n.beginPath(),n.moveTo(0,p),n.lineTo(i,p),n.stroke();let r=1/0,o=-1/0,l=1/0,c=-1/0;for(const p of e.points)r=Math.min(r,p.x),o=Math.max(o,p.x),l=Math.min(l,p.z),c=Math.max(c,p.z);const d=18,h=Math.min((i-d*2)/(o-r||1),(a-d*2)/(c-l||1)),u=i/2-(r+o)/2*h,f=a/2-(l+c)/2*h,g=()=>{n.beginPath(),e.points.forEach((p,m)=>{const M=p.x*h+u,_=p.z*h+f;m===0?n.moveTo(M,_):n.lineTo(M,_)}),n.closePath()};g(),n.lineJoin="round",n.strokeStyle="rgba(0,0,0,0.7)",n.lineWidth=10,n.stroke(),g(),n.strokeStyle="#35e7ff",n.lineWidth=5,n.stroke(),g(),n.strokeStyle="#0a1220",n.lineWidth=2,n.stroke();const v=e.points[0];n.fillStyle="#ff3d81",n.fillRect(v.x*h+u-3,v.z*h+f-3,6,6)}briefing(t){let e=t.tyre;const n=t.weather==="wet",i=d=>M2(t.laps,t.trackLength,d,n,Ae[d].wearRate).text;this.mount(`
      <div class="ui-screen briefing-screen">
        <div class="panel-wide briefing-panel">
          <div class="briefing-head">
            <div>
              <span class="mode-tag">${ka(t.mode)}</span>
              <h2>${ie(t.track.name)}</h2>
              <div class="card-sub">${t.track.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"} · ${vo[t.difficulty]}</div>
            </div>
            <button class="btn primary brief-go" data-act="go">${t.mode==="qualifying"?"START QUALIFYING":t.mode==="practice"?"START PRACTICE":"LIGHTS OUT"}</button>
          </div>
          <div class="briefing-body">
            <canvas class="briefing-map" width="420" height="250" id="brief-map"></canvas>
            <div class="briefing-facts">
              <div class="fact"><span>LENGTH</span><b>${(t.trackLength/1e3).toFixed(2)} KM</b></div>
              <div class="fact"><span>LAPS</span><b>${t.laps}</b></div>
              <div class="fact"><span>WEATHER</span><b>${xo[t.weather]}</b></div>
              <div class="fact"><span>TRACK</span><b>${n?"WET":"DRY"}</b></div>
              <div class="fact"><span>STRATEGY</span><b id="brief-strategy">${i(e)}</b></div>
            </div>
          </div>
          <div class="field-label">AVAILABLE TYRES · PICK YOUR STARTING SET</div>
          <div class="brief-tyres">
            ${$a.map(d=>`<button class="brief-tyre${e===d?" active":""}" data-brief-tyre="${d}" style="--tyre:${Ae[d].color}"><b>${Ae[d].short}</b><span>${Ae[d].label}</span><em>${Ae[d].note}</em></button>`).join("")}
          </div>
          <div class="briefing-foot">
            <span class="card-sub">${t.mode==="qualifying"?"ENTER TO START · YOUR BEST LAP SETS THE STARTING GRID":"ENTER / LIGHTS OUT TO START · 1-5 CHANGES PIT TYRES DURING THE RACE"}</span>
            <button class="btn small" data-act="quit">BACK TO MENU</button>
          </div>
        </div>
      </div>
    `);const a=this.root.querySelector("#brief-map");a&&this.renderThumb(a,t.track);const r=d=>{e=d,this.root.querySelectorAll("[data-brief-tyre]").forEach(u=>{u.classList.toggle("active",u.dataset.briefTyre===d)});const h=this.root.querySelector("#brief-strategy");h&&(h.textContent=i(d)),t.onTyre(d)},o=d=>{if(d.code==="Enter"){d.preventDefault(),c();return}const h=["Digit1","Digit2","Digit3","Digit4","Digit5"].indexOf(d.code);h>=0&&r($a[h])},l=()=>window.removeEventListener("keydown",o),c=()=>{l(),t.onStart()};window.addEventListener("keydown",o),this.root.querySelectorAll("[data-brief-tyre]").forEach(d=>{d.addEventListener("click",()=>r(d.dataset.briefTyre))}),this.root.querySelector('[data-act="go"]')?.addEventListener("click",c),this.root.querySelector('[data-act="quit"]')?.addEventListener("click",()=>{l(),t.onQuit()})}setup(t){const e={...t.settings};let n=t.difficulty;const i=t.mode==="time"||t.mode==="qualifying",a=t.mode==="qualifying"?"START QUALIFYING":t.mode==="practice"?"START PRACTICE":"START RACE",r=["daylight","sunset","night","wet"],o=["redwhite","bluewhite","yellowblack"];this.mount(`
      <div class="ui-screen">
        <div class="panel-wide setup-panel">
          <div class="screen-head">
            <h2>RACE SETUP</h2>
            <span class="mode-tag">${ka(t.mode)}</span>
          </div>
          <div class="setup-grid">
            <div class="setup-col">
              <div class="track-summary">
                <canvas class="thumb small-thumb" width="240" height="120" id="setup-thumb"></canvas>
                <div>
                  <div class="card-name">${ie(t.track.name)}</div>
                  <div class="card-sub">${t.track.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"}</div>
                  <div class="card-sub">BEST LAP ${pn(t.bestLap==null?null:t.bestLap/1e3)}</div>
                  <div class="card-sub teamline">${ie(t.livery.teamName)} · ${ie(t.livery.driverName)} · #${ie(t.livery.number)}</div>
                </div>
              </div>

              <div class="field-label">ENVIRONMENT / WEATHER</div>
              <div class="theme-grid">
                ${r.map(h=>`<button class="theme-card theme-${h}${h===e.theme?" active":""}" data-theme="${h}"><span>${xo[h]}</span></button>`).join("")}
              </div>

              <div class="field-label">KERB STYLE</div>
              <div class="seg">
                ${o.map(h=>`<button class="segbtn${h===e.kerb?" active":""}" data-kerb="${h}"><i style="background:${S2[h]}"></i>${Kl[h]}</button>`).join("")}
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
                ${$a.map(h=>`<button class="segbtn${e.tyre===h?" active":""}" data-tyre="${h}"><i class="tyredot" style="background:${Ae[h].color}"></i>${Ae[h].label}</button>`).join("")}
              </div>
              <div class="card-sub" id="tyre-note">${Ae[e.tyre].note} · 1-5 IN RACE PICKS THE NEXT SET</div>

              <div class="field-label">DIFFICULTY</div>
              <div class="diff-row">
                ${["rookie","pro","ace"].map(h=>`<button class="diffbtn${h===n?" active":""}" data-diff="${h}">${vo[h]}</button>`).join("")}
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
    `);const l=this.root.querySelector("#setup-thumb");l&&this.renderThumb(l,t.track);const c=()=>t.onChange({...e},n);this.root.querySelectorAll("[data-theme]").forEach(h=>{h.addEventListener("click",()=>{e.theme=h.dataset.theme,this.root.querySelectorAll("[data-theme]").forEach(u=>u.classList.toggle("active",u===h)),c()})}),this.root.querySelectorAll("[data-kerb]").forEach(h=>{h.addEventListener("click",()=>{e.kerb=h.dataset.kerb,this.root.querySelectorAll("[data-kerb]").forEach(u=>u.classList.toggle("active",u===h)),c()})}),this.root.querySelectorAll("[data-range]").forEach(h=>{h.addEventListener("input",()=>{if(h.dataset.range==="width"){e.width=Number(h.value);const u=this.root.querySelector("#val-width");u&&(u.textContent=`${e.width} M`)}else if(h.dataset.range==="grid"){e.grid=Number(h.value);const u=this.root.querySelector("#val-grid");u&&(u.textContent=`P${e.grid} OF 10`)}else{e.laps=Number(h.value);const u=this.root.querySelector("#val-laps");u&&(u.textContent=`${e.laps} LAPS`)}c()})}),this.root.querySelectorAll("[data-tyre]").forEach(h=>{h.addEventListener("click",()=>{e.tyre=h.dataset.tyre,this.root.querySelectorAll("[data-tyre]").forEach(f=>f.classList.toggle("active",f===h));const u=this.root.querySelector("#tyre-note");u&&(u.textContent=`${Ae[e.tyre].note} · 1·2·3 IN RACE PICKS THE NEXT SET`),c()})}),this.root.querySelectorAll("[data-diff]").forEach(h=>{h.addEventListener("click",()=>{n=h.dataset.diff,this.root.querySelectorAll("[data-diff]").forEach(f=>f.classList.toggle("active",f===h));const u=this.root.querySelector("#diff-note");u&&(u.textContent=this.diffNote(n)),c()})});const d={start:t.onStart,garage:t.onGarage,controls:t.onControls,back:t.onBack,qualify:()=>t.onQualify?.()};this.root.querySelectorAll("[data-act]").forEach(h=>{const u=h.dataset.act;u&&d[u]&&h.addEventListener("click",d[u])})}diffNote(t){return t==="rookie"?"AI eases off. Corner brake + grip assist enabled for you.":t==="ace"?"Maximum AI pace, sharper braking, no assist.":"Balanced AI pace with no driving assists."}garage(t){const e=t.livery;this.mount(`
      <div class="ui-screen garage-screen">
        <div class="garage-panel">
          <div class="screen-head">
            <h2>GARAGE</h2>
            <span class="mode-tag">CONSTRUCTOR</span>
          </div>
          <div class="garage-fields">
            <label class="field"><span class="field-label">TEAM NAME</span>
              <input class="textin" id="g-team" maxlength="22" value="${ie(e.teamName)}" /></label>
            <label class="field"><span class="field-label">DRIVER NAME</span>
              <input class="textin" id="g-driver" maxlength="16" value="${ie(e.driverName)}" /></label>
            <label class="field"><span class="field-label">CAR NUMBER</span>
              <input class="textin" id="g-number" maxlength="2" value="${ie(e.number)}" /></label>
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
                ${["stripes","swoop","twotone","block"].map(u=>`<button class="patternbtn${u===e.pattern?" active":""}" data-pattern="${u}">${Zd[u]}</button>`).join("")}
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
    `);const n=this.root.querySelector("#g-team"),i=this.root.querySelector("#g-driver"),a=this.root.querySelector("#g-number"),r=this.root.querySelector("#g-primary"),o=this.root.querySelector("#g-secondary"),l=this.root.querySelector("#g-accent");let c=e.pattern;const d=()=>{const u=a.value.replace(/[^0-9]/g,"").slice(0,2)||"7";a.value=u,t.onChange({teamName:n.value.trim()||"Pixel Racing",driverName:(i.value.trim()||"YOU").toUpperCase(),number:u,primary:r.value,secondary:o.value,accent:l.value,pattern:c})};[n,i,a,r,o,l].forEach(u=>{u.addEventListener("input",d)}),this.root.querySelectorAll("[data-pattern]").forEach(u=>{u.addEventListener("click",()=>{c=u.dataset.pattern,this.root.querySelectorAll("[data-pattern]").forEach(f=>f.classList.toggle("active",f===u)),d()})});let h=t.autoRotate;this.root.querySelector('[data-act="zoom-in"]')?.addEventListener("click",()=>t.onZoom(-.15)),this.root.querySelector('[data-act="zoom-out"]')?.addEventListener("click",()=>t.onZoom(.15)),this.root.querySelector('[data-act="auto"]')?.addEventListener("click",u=>{h=!h;const f=u.currentTarget;f.classList.toggle("active",h),f.textContent=`TURNTABLE ${h?"ON":"OFF"}`,t.onAutoRotate(h)}),this.root.querySelectorAll('[data-act="back"]').forEach(u=>{u.addEventListener("click",t.onBack)})}draw(t){this.mount('<div class="ui-screen"><div class="panel-wide draw-panel"><div class="screen-head"><h2>DRAW A CIRCUIT</h2><span class="mode-tag">TRACK DESIGNER</span></div><div class="draw-wrap"><canvas id="draw-canvas" class="draw-canvas" width="900" height="520"></canvas><div class="draw-hint" id="draw-hint">DRAW A CLOSED LOOP · BRING THE END NEAR THE PINK START MARKER</div><div class="draw-error hidden" id="draw-error"></div></div><div class="draw-controls"><div class="draw-metric"><span class="field-label">AUTO LAP PREDICTION</span><b id="draw-len-val">— KM</b><small id="draw-len-note">ESTIMATED FROM THE DRAWN LINE</small></div><label class="field draw-control"><span class="field-label">TARGET LENGTH <b id="draw-length-val">AUTO</b></span><input class="range" type="range" min="1" max="8" step="0.05" value="3" id="draw-length" /><small id="draw-length-note">AUTO TARGET · MOVE THE SLIDER TO OVERRIDE</small></label><label class="field draw-control"><span class="field-label">SMOOTHNESS <b id="draw-smooth-val">58%</b></span><input class="range" type="range" min="0" max="100" step="1" value="58" id="draw-smooth" /><small>LOW PRESERVES SHARP TURNS · HIGH CLEANS POINTER WOBBLE</small></label><label class="field draw-control"><span class="field-label">TRACK WIDTH <b id="draw-width-val">14 M</b></span><input class="range" type="range" min="8" max="24" step="1" value="14" id="draw-width" /><small>SET THE TARMAC WIDTH BEFORE BUILDING</small></label></div><div class="draw-layout hidden" id="draw-layout"><div class="layout-head"><span class="field-label">CORNERS & DRS · DETECTED FROM THE BUILT LINE</span><b id="layout-len">0.00 KM</b></div><div class="corner-bank hidden" id="corner-bank-panel"><span class="field-label" id="corner-name">PICK A CORNER</span><input class="range" type="range" min="0" max="12" step="1" value="0" id="corner-bank" /><b id="corner-bank-val">0°</b></div><div class="drs-list" id="drs-list"></div></div><div class="draw-bar"><label class="field inline"><span class="field-label">CIRCUIT NAME</span><input class="textin" id="draw-name" maxlength="26" value="MY CIRCUIT" /></label><button class="btn small" data-act="clear">CLEAR</button><button class="btn small" data-act="cancel">BACK</button><button class="btn small primary" data-act="build">BUILD 3D CIRCUIT</button><button class="btn small primary hidden" data-act="save">SAVE CIRCUIT</button></div></div></div>');const e=this.root.querySelector("#draw-canvas"),n=e.getContext("2d"),i=this.root.querySelector("#draw-hint"),a=this.root.querySelector("#draw-error"),r=this.root.querySelector("#draw-len-val"),o=this.root.querySelector("#draw-len-note"),l=this.root.querySelector("#draw-length"),c=this.root.querySelector("#draw-length-val"),d=this.root.querySelector("#draw-length-note"),h=this.root.querySelector("#draw-smooth"),u=this.root.querySelector("#draw-smooth-val"),f=this.root.querySelector("#draw-width"),g=this.root.querySelector("#draw-width-val"),v=this.root.querySelector("#draw-layout"),p=this.root.querySelector("#corner-bank-panel"),m=this.root.querySelector("#corner-name"),M=this.root.querySelector("#corner-bank"),_=this.root.querySelector("#corner-bank-val"),y=this.root.querySelector("#drs-list"),A=this.root.querySelector("#layout-len"),w=this.root.querySelector('[data-act="build"]'),b=this.root.querySelector('[data-act="save"]');let C=[],L=[],x=!1,E=.58,H=14,O=0,W=3e3,Z=!1,V=null,$=[],q=[],ft=[],lt=-1,pt=null,qt=!1;const Yt="custom-"+Date.now().toString(36)+"-"+Math.floor(Math.random()*1e6).toString(36),tt=P=>{let z=1/0,j=-1/0,B=1/0,ot=-1/0;for(const nt of P)z=Math.min(z,nt.x),j=Math.max(j,nt.x),B=Math.min(B,nt.z),ot=Math.max(ot,nt.z);return{minX:z,maxX:j,minZ:B,maxZ:ot}};let rt=14;const bt=(P,z,j)=>{const B=Math.max(1e-6,z.maxX-z.minX),ot=Math.max(1e-6,z.maxZ-z.minZ),nt=Math.max(1e-6,j.maxX-j.minX),ht=Math.max(1e-6,j.maxZ-j.minZ),Ft=Math.min(nt/B,ht/ot),st=(z.minX+z.maxX)*.5,_t=(z.minZ+z.maxZ)*.5,kt=(j.minX+j.maxX)*.5,Bt=(j.minZ+j.maxZ)*.5;return{x:kt+(P.x-st)*Ft,z:Bt+(P.z-_t)*Ft}},yt=P=>{if(!C.length||!P.length){L=[];return}const z=tt(C),j=tt(P),B=Math.max(1e-6,j.maxX-j.minX),ot=Math.max(1e-6,j.maxZ-j.minZ),nt=Math.min((z.maxX-z.minX)/B,(z.maxZ-z.minZ)/ot);rt=Math.max(6,Math.min(40,H*nt)),L=P.map(ht=>bt(ht,j,z))},Gt=P=>{if(!C.length||!q.length){ft=[];return}const z=tt(C),j=P.bounds();ft=q.map(B=>bt(P.samples[B.apex].pos,j,z))},xt=(P=!1)=>{V=null,P||($=[],lt=-1),q=[],ft=[],pt=null,p.classList.add("hidden"),v.classList.add("hidden"),b.classList.add("hidden"),w.classList.remove("hidden"),w.textContent=P?"REBUILD 3D CIRCUIT":"BUILD 3D CIRCUIT",b.textContent="SAVE CIRCUIT"},Xt=(P,z,j,B=!1,ot=[])=>{P.length<2||(n.beginPath(),P.forEach((nt,ht)=>{ht===0?n.moveTo(nt.x,nt.z):n.lineTo(nt.x,nt.z)}),B&&n.closePath(),n.strokeStyle=z,n.lineWidth=j,n.lineJoin="round",n.lineCap="round",n.setLineDash(ot),n.stroke(),n.setLineDash([]))},Ct=()=>{const P=e.width,z=e.height;n.fillStyle="#080d16",n.fillRect(0,0,P,z),n.strokeStyle="rgba(53,231,255,0.075)",n.lineWidth=1;for(let B=0;B<=P;B+=40)n.beginPath(),n.moveTo(B,0),n.lineTo(B,z),n.stroke();for(let B=0;B<=z;B+=40)n.beginPath(),n.moveTo(0,B),n.lineTo(P,B),n.stroke();n.strokeStyle="rgba(255,61,129,0.18)",n.setLineDash([5,7]),n.strokeRect(10,10,P-20,z-20),n.setLineDash([]);const j=!x&&C.length>=8&&L.length>2;if(e.dataset.loopClosed=String(j),C.length>1&&Xt(C,"rgba(155,184,206,0.42)",2.2,!1),j?(Xt(L,"rgba(53,231,255,0.12)",rt+18,!0),Xt(L,"#152b3b",rt+8,!0),Xt(L,"rgba(73,172,204,0.9)",rt,!0),Xt(L,"rgba(230,251,255,0.92)",2,!0,[9,12])):C.length>1&&Xt(C,"#35e7ff",4,!1),C.length){const B=C[0];if(n.fillStyle="#ff3d81",n.beginPath(),n.arc(B.x,B.z,7,0,Math.PI*2),n.fill(),n.strokeStyle="#fff",n.lineWidth=2,n.stroke(),C.length>1&&!x){const ot=C[C.length-1];n.setLineDash([6,6]),n.strokeStyle="rgba(255,61,129,0.9)",n.lineWidth=2,n.beginPath(),n.moveTo(ot.x,ot.z),n.lineTo(B.x,B.z),n.stroke(),n.setLineDash([])}}!x&&ft.length&&ft.forEach((B,ot)=>{n.beginPath(),n.arc(B.x,B.z,14,0,Math.PI*2),n.fillStyle=ot===lt?"#ff3d81":"#101a2c",n.fill(),n.lineWidth=2,n.strokeStyle="#ffffff",n.stroke(),n.fillStyle="#ffffff",n.font="bold 13px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(String(ot+1),B.x,B.z+.5)})},Kt=P=>{const z=P.count;if(y.innerHTML="",!P.drsZones.length){y.innerHTML='<div class="drs-item"><span>NO DRS · LENGTHEN A STRAIGHT</span></div>';return}for(const[j,B]of P.drsZones.entries()){const ot=(B.end-B.start+z)%z,nt=Math.round(ot*P.spacing/10)*10;y.insertAdjacentHTML("beforeend",'<div class="drs-item"><b>DRS '+(j+1)+"</b> <span>T"+B.from+" → T"+B.to+"</span> <em>"+nt+" M</em></div>")}},D=P=>{pt=P,A.textContent=(P.length/1e3).toFixed(2)+" KM · "+q.length+" CORNERS",Kt(P),q[lt]?(p.classList.remove("hidden"),m.textContent="T"+(lt+1)+"  R "+Math.round(q[lt].radius)+"M  "+ls.bankDeg($[lt]??0)+"° BANK",M.value=String($[lt]??0),_.textContent=ls.bankDeg($[lt]??0)+"°"):(p.classList.add("hidden"),m.textContent=q.length?"TAP A NUMBERED CORNER ON THE MAP":"NO CORNERS DETECTED",M.value="",_.textContent="—"),Ct()},ve=()=>{const P=W/1e3;l.value=String(P),c.textContent=P.toFixed(2)+" KM",d.textContent=Z?"MANUAL TARGET · AUTO PREDICTION REMAINS ABOVE":"AUTO TARGET · MOVE THE SLIDER TO OVERRIDE"},Zt=P=>{O=P,r.textContent=(P/1e3).toFixed(2)+" KM",o.textContent="ESTIMATED FROM YOUR SKETCH · ASPECT RATIO PRESERVED",Z||(W=P),ve()};let Jt=0;const Ot=(P=!1)=>{const z=performance.now();if(!P&&z-Jt<120){Ct();return}Jt=z;const j={smoothness:E,width:H},B=lo(C,"PREVIEW",0,Yt,j);if(!B.def){L=[],O=0,r.textContent="— KM",o.textContent=B.error??"KEEP DRAWING TO ESTIMATE THE LAP",Z||(W=3e3,ve()),P&&Ct();return}const ot=ys(B.def.points,!0);Zt(ot);const nt=Z?lo(C,"PREVIEW",W,Yt,j):B;if(!nt.def){L=[],P&&Ct();return}if(yt(nt.def.points),P){const ht=new ul(nt.def.points,H/2,nt.def.elevation,2,[],nt.def.elevationProfile);q=ht.corners,Gt(ht),$.length!==q.length&&($=q.map(Ft=>dl(Ft.radius))),D(ht)}else Ct()},gt=P=>{const z=e.getBoundingClientRect(),j={x:(P.clientX-z.left)/z.width*e.width,z:(P.clientY-z.top)/z.height*e.height},B={x:Math.max(12,Math.min(e.width-12,j.x)),z:Math.max(12,Math.min(e.height-12,j.z))},ot=C[C.length-1];ot&&Math.hypot(ot.x-B.x,ot.z-B.z)<1.25||(C.push(B),Ot())};e.addEventListener("pointerdown",P=>{if(!x&&pt&&ft.length){const z=e.getBoundingClientRect(),j=(P.clientX-z.left)/z.width*e.width,B=(P.clientY-z.top)/z.height*e.height;let ot=-1,nt=484;if(ft.forEach((ht,Ft)=>{const st=ht.x-j,_t=ht.z-B,kt=st*st+_t*_t;kt<=nt&&(nt=kt,ot=Ft)}),ot>=0){qt=!0,lt=ot,D(pt),P.preventDefault();return}}x=!0,e.dataset.loopClosed="false",C=[],L=[],xt(),a.classList.add("hidden");try{e.setPointerCapture(P.pointerId)}catch{}gt(P)}),e.addEventListener("pointermove",P=>{x&&gt(P)});const Nt=()=>{if(qt){qt=!1;return}x&&(x=!1,C.length&&(Ot(!0),v.classList.remove("hidden"),i.textContent="SMOOTH THE LINE OR CHANGE WIDTH · TAP A NUMBERED CORNER TO BANK IT"))};e.addEventListener("pointerup",Nt),e.addEventListener("pointercancel",Nt),e.addEventListener("lostpointercapture",Nt);const R=(P=!0)=>{(V||q.length)&&xt(P),C.length>=8?Ot(!0):Ct()};h.addEventListener("input",()=>{E=Number(h.value)/100,u.textContent=h.value+"%",R(!0)}),l.addEventListener("input",()=>{Z=!0,W=Math.max(1e3,Math.min(8e3,Number(l.value)*1e3)),ve(),R(!0)}),f.addEventListener("input",()=>{H=Number(f.value),g.textContent=H+" M",R(!0)}),this.root.querySelector('[data-act="clear"]')?.addEventListener("click",()=>{C=[],L=[],$=[],a.classList.add("hidden"),xt(),v.classList.add("hidden"),O=0,W=3e3,Z=!1,r.textContent="— KM",o.textContent="ESTIMATED FROM THE DRAWN LINE",ve(),e.dataset.loopClosed="false",i.textContent="DRAW A CLOSED LOOP · BRING THE END NEAR THE PINK START MARKER",Ct()}),this.root.querySelector('[data-act="cancel"]')?.addEventListener("click",t.onCancel);const S=()=>{const P=this.root.querySelector("#draw-name")?.value??"My Circuit",z=lo(C,P,Z?W:0,Yt,{smoothness:E,width:H});if(z.error||!z.def)return a.textContent=z.error??"Could not build that loop.",a.classList.remove("hidden"),!1;a.classList.add("hidden");const j=z.def,B=new ul(j.points,H/2,j.elevation,2,[],j.elevationProfile),ot=Zv(B);if(!ot.ok)return V=null,a.textContent=ot.reason??"Not enough room for a pit lane.",a.classList.remove("hidden"),!1;const nt=yv(B.bridges.length);return nt.ok?(q=B.corners,Gt(B),$=q.map((ht,Ft)=>$[Ft]??dl(ht.radius)),j.banking=$.slice(),V=j,lt>=q.length&&(lt=-1),O<=0?Zt(B.length):ve(),yt(j.points),D(B),i.textContent="CIRCUIT BUILT · REVIEW THE SHAPE AND SAVE WHEN READY",!0):(V=null,a.textContent=nt.reason??"A maximum of 2 overlaps is allowed.",a.classList.remove("hidden"),i.textContent="SIMPLIFY THE SKETCH · MAXIMUM 2 BRIDGE CROSSINGS",!1)};w.addEventListener("click",()=>{S()&&(w.classList.add("hidden"),b.classList.remove("hidden"),b.textContent="SAVE CIRCUIT")}),b.addEventListener("click",()=>{if(!V)return;const P=this.root.querySelector("#draw-name")?.value??"";V.name=P.trim().slice(0,28)||V.name,V.banking=$.slice(),t.onSave(V)}),M.addEventListener("input",()=>{q[lt]&&($[lt]=Number(M.value),_.textContent=ls.bankDeg($[lt])+"°",m.textContent="T"+(lt+1)+"  R "+Math.round(q[lt].radius)+"M  "+ls.bankDeg($[lt])+"° BANK",V&&(V.banking=$.slice()))}),Ct()}results(t){const e=t.result,n=e.standings.find(u=>u.isPlayer),i=e.mode==="qualifying",a=i?"QUALIFYING CLASSIFICATION · BEST LAP SETS THE GRID":e.earlyFinalized?"EARLY FINALIZED · PROJECTED CLASSIFICATION · NO POINTS":e.provisional?"PROVISIONAL CLASSIFICATION · NO POINTS AWARDED":"FINAL CLASSIFICATION",r=e.standings[0]?.bestLap??null,o=e.standings.map(u=>`
        <tr class="${u.isPlayer?"me":""}">
          <td class="pos">P${u.position}${!i&&u.penalty>0&&u.positionBeforePenalty!==void 0&&u.positionBeforePenalty!==u.position?`<small class="pos-change">WAS P${u.positionBeforePenalty}</small>`:""}</td>
          <td><span class="dot" style="background:${this.teamColor(e,u)}"></span>${ie(u.name)}</td>
          <td class="team">${ie(u.team)}</td>
          ${i?`<td class="total">${u.bestLap!=null?pn(u.bestLap):"NO TIME"}</td>
          <td>${u.bestLap==null?"—":r!=null&&u.bestLap>r?`+${(u.bestLap-r).toFixed(3)}`:"POLE"}</td>`:`<td>${u.laps}</td>
          <td class="total">${u.totalTime!=null?`${u.finished?"":"~"}${pn(u.totalTime)}`:"DNF"}${u.penalty>0?`<em class="pen">+${u.penalty}S</em>`:""}</td>
          <td>${u.bestLap?pn(u.bestLap):"—"}</td>`}
          ${t.championship?`<td class="pts">${e.provisional?"—":`+${Hl[u.position-1]??0}`}</td>`:""}
        </tr>`).join("");this.mount(`
      <div class="ui-screen">
        <div class="panel-wide results-panel">
          <div class="screen-head">
            <h2>${i?"QUALIFYING RESULT":e.mode==="practice"?"PRACTICE RESULT":"RACE RESULT"}</h2>
            <span class="mode-tag${e.provisional?" provisional":""}">${a} · ${ka(e.mode)} · ${e.laps} LAPS</span>
          </div>
          <div class="result-hero">
            <div class="hero-pos">P${n?.position??1}</div>
            <div class="hero-meta">
              <div class="hero-title">${ie(e.trackName).toUpperCase()}</div>
              <div class="hero-sub">${ie(n?.team??"")} · FASTEST LAP ${e.fastestLap?`${ie(e.fastestLap.name)} ${pn(e.fastestLap.time)}`:"—"}</div>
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
                ${e.standings.map(u=>`<option value="${u.position}">${u.isPlayer?"YOU · ":""}${ie(u.name)}</option>`).join("")}
              </select>
            </div>
            <div id="stats-body"></div>
          </div>`}
          ${t.championship&&t.drivers&&!e.provisional?`<div class="champ-mini"><span>DRIVERS' STANDINGS</span>${t.drivers.slice(0,5).map((u,f)=>`<b>${f+1}. ${ie(u.name)} ${u.points}</b>`).join("")}</div>`:""}
          <div class="screen-actions">
            <button class="btn small" data-act="menu">MENU</button>
            ${i?"":'<button class="btn small" data-act="stats">RACE STATS</button>'}
            <button class="btn small" data-act="restart">${i?"RETRY QUALIFYING":"RESTART"}</button>
            <button class="btn primary" data-act="continue">${i?"START RACE":t.championship?"STANDINGS / NEXT ROUND":"CONTINUE"}</button>
          </div>
        </div>
      </div>
    `);const l=this.root.querySelector("#race-stats"),c=this.root.querySelector("#stats-body"),d=this.root.querySelector("#stats-driver"),h=()=>{const u=Number(d?.value??n?.position??1),f=e.standings.find(y=>y.position===u)??n??e.standings[0];if(!c||!f)return;const g=f.lapTimes.length?f.lapTimes.map((y,A)=>`<div class="stat-lap"><span>LAP ${A+1}</span><b>${pn(y)}</b></div>`).join(""):'<div class="card-sub">NO COMPLETED LAPS</div>',v=y=>y.map((A,w)=>`<span>S${w+1} ${A==null?"—":A.toFixed(3)}</span>`).join(""),p=f.pitStops.length?f.pitStops.map(y=>`<span>L${y.lap} ${Ae[y.from].short}→${Ae[y.to].short}</span>`).join(""):"<span>NO STOPS</span>",m=f.stints.map(y=>`<span>${Ae[y.tyre].label} L${y.fromLap}–${y.toLap}</span>`).join(""),M=f.penalties.length?f.penalties.map(y=>`<span>+${y.seconds}S ${ie(y.reason)}</span>`).join(""):"<span>NONE</span>",_=f.positionsGained>0?`+${f.positionsGained}`:String(f.positionsGained);c.innerHTML=`
        <div class="stats-grid">
          <div class="stat-block"><h4>${ie(f.name)} · P${f.position}</h4>
            <div class="stat-line"><span>GRID</span><b>P${f.gridPosition}</b></div>
            <div class="stat-line"><span>POSITIONS GAINED</span><b>${_}</b></div>
            <div class="stat-line"><span>BEST LAP</span><b>${f.bestLap?pn(f.bestLap):"—"}</b></div>
            <div class="stat-line"><span>FASTEST LAP OF RACE</span><b>${e.fastestLap?`${ie(e.fastestLap.name)} ${pn(e.fastestLap.time)}`:"—"}</b></div>
            <div class="stat-line"><span>BEST SECTORS</span><b class="stat-sectors">${v(f.bestSectors)}</b></div>
            <div class="stat-line"><span>WORST SECTORS</span><b class="stat-sectors">${v(f.worstSectors)}</b></div>
          </div>
          <div class="stat-block"><h4>PIT STOPS</h4><div class="stat-tags">${p}</div>
            <h4>TYRE USAGE</h4><div class="stat-tags">${m}</div>
            <h4>PENALTIES</h4><div class="stat-tags">${M}</div>
          </div>
          <div class="stat-block"><h4>LAP BY LAP</h4><div class="stat-laps">${g}</div></div>
        </div>`};d?.addEventListener("change",h),this.root.querySelector('[data-act="stats"]')?.addEventListener("click",()=>{const u=l?.classList.toggle("hidden")===!1,f=this.root.querySelector('[data-act="stats"]');f&&(f.textContent=u?"HIDE STATS":"RACE STATS"),u&&h()}),this.root.querySelector('[data-act="menu"]')?.addEventListener("click",t.onMenu),this.root.querySelector('[data-act="restart"]')?.addEventListener("click",t.onRestart),this.root.querySelector('[data-act="continue"]')?.addEventListener("click",t.onContinue)}finishChoice(t){this.finishRunning=t.running,this.mount(`
      <div class="ui-screen no-dim">
        <div class="panel finish-card">
          <div class="finish-head">${t.retired?"RETIRED · DNF":`CHEQUERED FLAG · P${t.position}`}</div>
          <div class="finish-sub">${t.retired?"THE RACE CONTINUES WITHOUT YOU":`OF ${t.total} DRIVERS`} · PROVISIONAL UNTIL THE FIELD FINISHES</div>
          <div class="finish-live" id="finish-live">${t.running} STILL RUNNING</div>
          <div class="finish-confirm hidden" id="finish-confirm">
            <div>FINALIZE EARLY? RUNNING CARS WILL USE PROJECTED FINISH TIMES. CLASSIFICATION IS PROVISIONAL; NO CHAMPIONSHIP POINTS ARE AWARDED.</div>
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
        <div class="spectate-driver-control">
          <button class="btn small" data-act="driver-prev" aria-label="Previous driver">◀</button>
          <select class="textin spectate-driver-select" id="spectate-driver" aria-label="Choose spectated driver">
            ${t.drivers.map(a=>`<option value="${a.id}" ${a.id===t.selectedDriverId?"selected":""}>P${a.position} · ${a.isPlayer?"YOU · ":""}${ie(a.name)}${a.finished?" · FINISHED":""}</option>`).join("")}
          </select>
          <button class="btn small" data-act="driver-next" aria-label="Next driver">▶</button>
        </div>
        <span class="spectate-live" id="finish-live">${t.running} STILL RUNNING</span>
        <button class="btn small" data-act="results">RESULTS (ESC)</button>
        <span class="spectate-confirm hidden" id="spectate-confirm">
          <span>FINALIZE EARLY? RUNNING CARS GET PROJECTED TIMES · NO POINTS</span>
          <button class="btn small" data-act="wait">WAIT</button>
          <button class="btn small primary" data-act="confirm-early">FINALIZE</button>
        </span>
      </div>
    `);const e=this.root.querySelector("#spectate-confirm"),n=this.root.querySelector('[data-act="results"]'),i=this.root.querySelector("#spectate-driver");i?.addEventListener("change",()=>{const a=Number(i.value);Number.isFinite(a)&&t.onSelectDriver(a)}),this.root.querySelector('[data-act="driver-prev"]')?.addEventListener("click",t.onPreviousDriver),this.root.querySelector('[data-act="driver-next]')?.addEventListener("click",t.onNextDriver),n?.addEventListener("click",()=>{this.finishRunning>0?(e?.classList.remove("hidden"),n.classList.add("hidden")):t.onResults()}),this.root.querySelector('[data-act="wait"]')?.addEventListener("click",()=>{e?.classList.add("hidden"),n?.classList.remove("hidden")}),this.root.querySelector('[data-act="confirm-early"]')?.addEventListener("click",t.onFinalizeEarly)}setSpectateDrivers(t,e){const n=this.root.querySelector("#spectate-driver");if(!n||document.activeElement===n)return;const i=t.map(a=>[a.id,a.position,a.finished?1:0].join(":")).join("|");n.dataset.signature!==i&&(n.innerHTML=t.map(a=>`<option value="${a.id}">P${a.position} · ${a.isPlayer?"YOU · ":""}${ie(a.name)}${a.finished?" · FINISHED":""}</option>`).join(""),n.dataset.signature=i),e!==null&&n.value!==String(e)&&(n.value=String(e))}setFinishLive(t,e){typeof e=="number"&&(this.finishRunning=e);const n=this.root.querySelector("#finish-live");n&&n.textContent!==t&&(n.textContent=t)}teamColor(t,e){if(e.isPlayer)return"#ff3d81";const n=t.standings.findIndex(a=>a.name===e.name),i=["#ff5a3c","#f0f0f5","#2158e0","#2f7dff","#1fa564","#b7e86b","#ffc02e","#f2762c","#7a4ddb","#35e7ff"];return i[n%i.length]}championship(t){const e=t.drivers.map((a,r)=>`<tr class="${a.isPlayer?"me":""}"><td class="pos">${r+1}</td><td>${ie(a.name)}</td><td class="team">${ie(a.team)}</td><td class="pts">${a.points}</td><td>${a.wins??0}</td></tr>`).join(""),n=t.constructors.map((a,r)=>`<tr><td class="pos">${r+1}</td><td>${ie(a.team)}</td><td class="pts">${a.points}</td></tr>`).join(""),i=t.state.season.map((a,r)=>{const o=r<t.state.round?"done":r===t.state.round?"next":"upcoming";return`<div class="cal-row ${o}">
          <span class="cal-round">R${r+1}</span>
          <span class="cal-name">${ie(a.name)}</span>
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
              <div class="hero-title">${t.nextTrack?ie(t.nextTrack.name).toUpperCase():"SEASON OVER"}</div>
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
            <button class="btn small${c?" primary":""}" data-toggle="${ie(o.id)}">${c?`R${l+1}`:"+"}</button>
            <span class="cal-name">${ie(o.name)}</span>
            <span class="cal-tag">${o.builtin?"OFFICIAL":"CUSTOM"}</span>
            <button class="btn small" data-up="${ie(o.id)}" ${!c||l===0?"disabled":""}>↑</button>
            <button class="btn small" data-down="${ie(o.id)}" ${!c||l===i.length-1?"disabled":""}>↓</button>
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
      `),this.root.querySelectorAll("[data-toggle]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.toggle,c=i.indexOf(l);c>=0?i.splice(c,1):i.push(l),a()})}),this.root.querySelectorAll("[data-up]").forEach(o=>{o.addEventListener("click",()=>{const l=i.indexOf(o.dataset.up);l>0&&([i[l-1],i[l]]=[i[l],i[l-1]]),a()})}),this.root.querySelectorAll("[data-down]").forEach(o=>{o.addEventListener("click",()=>{const l=i.indexOf(o.dataset.down);l>=0&&l<i.length-1&&([i[l+1],i[l]]=[i[l],i[l+1]]),a()})}),this.root.querySelector('[data-act="cancel"]')?.addEventListener("click",t.onCancel),this.root.querySelector('[data-act="confirm"]')?.addEventListener("click",()=>{t.onConfirm(i.map(o=>n.get(o)).filter(Boolean))})};a()}settings(t){const e={...t.graphics},n={...t.audio},i={...t.controller},a=qs,r=Math.round(e.steer*100);this.mount(`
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
              ${a.map(f=>`<button class="segbtn${e.res===f?" active":""}" data-res="${f}">${f.replace("x"," × ")}</button>`).join("")}
            </div>
            <div class="card-sub">NEAREST-NEIGHBOUR PIXEL RENDERING · MORE DETAIL AT HIGHER SIZES</div>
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
    `);const o=this.root.querySelector("[data-steer]"),l=this.root.querySelector("#val-steer");o?.addEventListener("input",()=>{const f=Number(o.value)/100;e.steer=f,l&&(l.textContent=`${Math.round(f*100)}%`),t.onSteer(f),t.onChange({...e})}),this.root.querySelectorAll("[data-res]").forEach(f=>{f.addEventListener("click",()=>{e.res=f.dataset.res,this.root.querySelectorAll("[data-res]").forEach(g=>{g.classList.toggle("active",g===f)}),t.onChange({...e})})}),this.bindOpt("crt",(f,g)=>{e.crt=g,t.onChange({...e})}),this.root.querySelectorAll("[data-audio]").forEach(f=>{f.addEventListener("input",()=>{const g=f.dataset.audio,v=Number(f.value)/100;n[g]=v;const p=this.root.querySelector(`#val-audio-${g}`);p&&(p.textContent=`${Math.round(v*100)}%`),t.onAudio({[g]:v})})});const c=this.root.querySelector("[data-mute]");c?.addEventListener("click",()=>{n.muted=!n.muted,c.classList.toggle("active",!n.muted);const f=c.querySelector("span");f&&(f.textContent=n.muted?"ON":"OFF"),t.onAudio({muted:n.muted})});const d=this.root.querySelector("[data-pad]");d?.addEventListener("click",()=>{i.enabled=!i.enabled,d.classList.toggle("active",i.enabled);const f=d.querySelector("span");f&&(f.textContent=i.enabled?"ON":"OFF"),t.onController({...i})});const h=this.root.querySelector("[data-pad-dead]");h?.addEventListener("input",()=>{i.deadzone=Number(h.value)/100;const f=this.root.querySelector("#val-pad-dead");f&&(f.textContent=`${Math.round(i.deadzone*100)}%`),t.onController({...i})});const u=this.root.querySelector("[data-pad-sens]");u?.addEventListener("input",()=>{i.sensitivity=Number(u.value)/100;const f=this.root.querySelector("#val-pad-sens");f&&(f.textContent=`${Math.round(i.sensitivity*100)}%`),t.onController({...i})}),this.root.querySelector('[data-act="back"]')?.addEventListener("click",t.onBack)}bindOpt(t,e){this.root.querySelectorAll(`[data-${t}]`).forEach(n=>{n.addEventListener("click",()=>{const i=!n.classList.contains("active");n.classList.toggle("active",i);const a=n.querySelector("span");a&&(a.textContent=i?"ON":"OFF"),e(n.dataset[t]??"",i)})})}pause(t){const e=Math.round(t.steer*100),n=p2({penalties:t.penalties,collisions:t.collisions}),i=Object.keys(Ys);this.mount(`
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
            ${i.map(o=>`<button class="segbtn${n===o?" active":""}" data-rule-preset="${o}">${Ys[o].label}</button>`).join("")}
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
    `);const a=this.root.querySelector("[data-steer]"),r=this.root.querySelector("#val-steer");a?.addEventListener("input",()=>{const o=Number(a.value)/100;r&&(r.textContent=`${Math.round(o*100)}%`),t.onSteer(o)}),this.bindOpt("opt",(o,l)=>{o==="penalties"?t.onPenalties(l):o==="collisions"&&t.onCollisions(l)}),this.root.querySelectorAll("[data-rule-preset]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.rulePreset,c=Ys[l];c&&t.onRules({...c.rules})})}),this.root.querySelector('[data-act="resume"]')?.addEventListener("click",t.onResume),this.root.querySelector('[data-act="controls"]')?.addEventListener("click",t.onControls),this.root.querySelector('[data-act="restart"]')?.addEventListener("click",t.onRestart),this.root.querySelector('[data-act="quit"]')?.addEventListener("click",t.onQuit)}controls(t){const e={...t.keybinds};let n=null,i="",a=!1;const r=()=>{this.mount(`
        <div class="ui-screen">
          <div class="panel-narrow controls-panel">
            <div class="screen-head">
              <h2>CONTROLS</h2>
              <span class="mode-tag">KEYBOARD</span>
            </div>
            <div class="ctrl-grid">
              ${us.map(l=>`
                <div class="ctrl-row">
                  <span class="ctrl-name">${al[l]}</span>
                  <button class="keybtn${n===l?" listening":""}" data-bind="${l}">
                    ${n===l?"PRESS A KEY":Fn(e[l])}
                  </button>
                </div>`).join("")}
            </div>
            <div class="ctrl-note">CLICK A KEY TO REBIND · ARROW KEYS ALWAYS STEER · ESC CLOSES A REBIND</div>
            <div class="ctrl-status${a?" error":""}" id="ctrl-status">${ie(i)}</div>
            <div class="screen-actions">
              <button class="btn small" data-act="reset">RESET DEFAULTS</button>
              <button class="btn primary" data-act="back">DONE</button>
            </div>
          </div>
        </div>
      `),this.root.querySelectorAll("[data-bind]").forEach(l=>{l.addEventListener("click",()=>{n=l.dataset.bind,i="",a=!1,r()})}),this.root.querySelector('[data-act="reset"]')?.addEventListener("click",()=>{Object.assign(e,_l),n=null,i="DEFAULTS RESTORED",a=!1,t.onChange({...e}),r()}),this.root.querySelector('[data-act="back"]')?.addEventListener("click",()=>{window.removeEventListener("keydown",o,!0),t.onBack()})},o=l=>{if(!n)return;if(l.preventDefault(),l.stopPropagation(),l.code==="Escape"){n=null,i="REBIND CANCELLED",a=!1,r();return}const c=n,d=b1(c,l.code,e);if(!d.ok){i=d.reason??"KEY UNAVAILABLE",a=!0,r();return}e[c]=l.code,t.onChange({...e}),n=null,i=`${al[c]} → ${Fn(l.code)}`,a=!1,r()};window.addEventListener("keydown",o,!0),r()}static fmtKm(t){return`${t/1e3}`.padStart(4,"0").slice(0,4)+" KM"}static meterTag(t){return`${Math.round(t)} M`}static bankDeg(t){return t.toFixed(t%1?1:0)}static zoneTag(t,e){return`<span>T${t} → T${e}</span>`}}class E2{constructor(t){this.canvas=t;const e=t.getContext("2d");if(!e)throw new Error("minimap 2d context unavailable");this.ctx=e,this.base=document.createElement("canvas"),this.base.width=t.width,this.base.height=t.height}canvas;ctx;base;scale=1;ox=0;oy=0;setPath(t){const e=this.canvas.width,n=this.canvas.height,i=t.bounds(),a=14,r=Math.max(1,i.maxX-i.minX),o=Math.max(1,i.maxZ-i.minZ);this.scale=Math.min((e-a*2)/r,(n-a*2)/o),this.ox=e/2-(i.minX+i.maxX)/2*this.scale,this.oy=n/2-(i.minZ+i.maxZ)/2*this.scale,this.base.width=e,this.base.height=n;const l=this.base.getContext("2d");l.clearRect(0,0,e,n),l.lineJoin="round",l.lineCap="round";const c=(f,g)=>{l.beginPath();for(let v=0;v<=t.count;v+=2){const p=t.sample(v),m=p.pos.x*this.scale+this.ox,M=p.pos.z*this.scale+this.oy;v===0?l.moveTo(m,M):l.lineTo(m,M)}l.closePath(),l.strokeStyle=g,l.lineWidth=f,l.stroke()};c(8,"rgba(0,0,0,0.55)"),c(5.5,"#33415a"),c(2.4,"#88a2c2");const d=t.sample(0),h=d.pos.x*this.scale+this.ox,u=d.pos.z*this.scale+this.oy;l.strokeStyle="#ffffff",l.lineWidth=2.5,l.beginPath(),l.moveTo(h-d.right.x*7,u-d.right.z*7),l.lineTo(h+d.right.x*7,u+d.right.z*7),l.stroke(),l.fillStyle="rgba(255,255,255,0.5)",l.fillRect(h-2,u-2,4,4)}draw(t){const e=this.canvas.width,n=this.canvas.height;this.ctx.clearRect(0,0,e,n),this.ctx.drawImage(this.base,0,0);for(const i of t){const a=i.x*this.scale+this.ox,r=i.z*this.scale+this.oy;i.isPlayer?(this.ctx.save(),this.ctx.translate(a,r),this.ctx.rotate(Math.atan2(Math.sin(i.yaw),Math.cos(i.yaw))),this.ctx.fillStyle="#ffffff",this.ctx.beginPath(),this.ctx.moveTo(0,-6),this.ctx.lineTo(4.5,5),this.ctx.lineTo(-4.5,5),this.ctx.closePath(),this.ctx.fill(),this.ctx.fillStyle="#ff3d81",this.ctx.beginPath(),this.ctx.moveTo(0,-3.5),this.ctx.lineTo(2.8,3),this.ctx.lineTo(-2.8,3),this.ctx.closePath(),this.ctx.fill(),this.ctx.restore()):(this.ctx.fillStyle=i.color,this.ctx.beginPath(),this.ctx.arc(a,r,2.6,0,Math.PI*2),this.ctx.fill(),this.ctx.strokeStyle="rgba(0,0,0,0.6)",this.ctx.lineWidth=1,this.ctx.stroke())}}}function b2(s){return s.replace(/[&<>"']/g,t=>t==="&"?"&amp;":t==="<"?"&lt;":t===">"?"&gt;":t==='"'?"&quot;":"&#39;")}const T2=5;function w2(s){if(s<60)return s.toFixed(1);const t=Math.floor(s/60),e=s-t*60;return`${t}:${e.toFixed(1).padStart(4,"0")}`}class A2{root;els={};minimap;lights=[];lightsHost=null;tyreChips=new Map;lastTiming=null;lastCount="";toastTimer=0;extraBase="";constructor(t){this.root=t,this.root.classList.add("hud-root"),this.root.innerHTML=`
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
    `;const e=["h-pos","h-total","h-lap","h-time","h-best","h-sectors","h-mode","h-track","h-extra","h-warning","h-limits","h-flag","h-race-msg","h-countdown","h-gear","h-speed","h-ers","h-boost","h-tyre","h-tyrewear","h-tyrenext","h-pit","h-toast","h-help","h-pitbox","h-pit-box","h-pit-dist","h-pit-tyres","h-pit-hint","h-tower","h-tower-rows","h-air","h-air-label","h-air-tow","h-air-dirty"];for(const r of e){const o=this.root.querySelector(`#${r}`);o&&(this.els[r]=o)}const n=this.root.querySelector("#h-minimap");if(!n)throw new Error("minimap canvas missing");this.minimap=new E2(n);const i=this.root.querySelector("#h-pit-tyres");i&&$a.forEach((r,o)=>{const l=document.createElement("div");l.className="pchip",l.style.setProperty("--tyre",Ae[r].color),l.innerHTML=`<b>${o+1}</b><span>${Ae[r].short}</span><em>${Ae[r].label}</em>`,i.appendChild(l),this.tyreChips.set(r,l)});const a=this.root.querySelector("#h-lights");if(this.lightsHost=a,a)for(let r=0;r<T2;r++){const o=document.createElement("span");o.className="startlight",a.appendChild(o),this.lights.push(o)}this.root.classList.add("hidden")}setControls(t){const e=this.els["h-help"];e&&(e.textContent=`${Fn(t.throttle)} / ${Fn(t.brake)} DRIVE · ${Fn(t.left)} / ${Fn(t.right)} STEER · ${Fn(t.handbrake)} HANDBRAKE · ${Fn(t.ers)} ERS · 1-5 PIT TYRES · T TIMING · C CAMERA · M SOUND · R RESET · ESC PAUSE`)}setTrack(t,e,n,i){this.minimap.setPath(t),this.els["h-track"]&&(this.els["h-track"].textContent=e.toUpperCase()),this.els["h-mode"]&&(this.els["h-mode"].textContent=n),this.extraBase=i,this.els["h-extra"]&&(this.els["h-extra"].textContent=i)}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}toast(t){const e=this.els["h-toast"];e&&(e.textContent=t,e.classList.remove("hidden"),this.toastTimer=2)}tickToast(t){this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&this.els["h-toast"]?.classList.add("hidden"))}update(t){const e=(m,M)=>{const _=this.els[m];_&&_.textContent!==M&&(_.textContent=M)};e("h-pos",`P${t.position}`),e("h-total",`/ ${t.total}`),e("h-lap",`${Math.min(t.totalLaps,Math.max(1,t.lap))}/${t.totalLaps}`),e("h-time",pn(t.lapTime)),e("h-best",pn(t.bestLap)),e("h-speed",String(Math.round(t.speed))),e("h-gear",t.speed<1?"N":String(t.gear));const n=this.els["h-ers"];n&&(n.style.width=`${Math.round(t.ers*100)}%`,n.classList.toggle("active",t.boostActive),n.classList.toggle("low",t.ers<.2));const i=this.els["h-tyre"];i&&(i.textContent!==t.tyre.short&&(i.textContent=t.tyre.short),i.style.color=t.tyre.color);const a=this.els["h-tyrewear"];a&&(a.style.width=`${Math.round((1-t.tyreWear)*100)}%`,a.style.background=t.tyre.color,a.classList.toggle("worn",t.tyreWear>.72)),e("h-tyrenext",`NEXT ${t.nextTyre.short} · ${Math.round((1-t.tyreWear)*100)}% LIFE${t.stops?` · ${t.stops} STOP${t.stops>1?"S":""}`:""}`);const r=this.els["h-pit"];r&&(r.classList.toggle("hidden",!t.pitMessage),r.textContent!==t.pitMessage&&(r.textContent=t.pitMessage));const o=this.els["h-pitbox"];if(o&&(o.classList.toggle("hidden",!t.pit.inLane),t.pit.inLane)){e("h-pit-box",`BOX ${t.pit.box}`),e("h-pit-dist",t.pit.serving?"CREW":t.pit.atBox?"STOP":`${Math.round(t.pit.toBox)} M`);for(const[m,M]of this.tyreChips)M.classList.toggle("sel",m===t.nextTyre.id);e("h-pit-hint",t.pit.serving?"1-5 CHANGES TYRES":"AUTO STOP · 1-5 TYRES")}const l=this.els["h-sectors"];if(l){const m=l.querySelectorAll("span"),M=t.sectorSplits??t.sectors;for(let _=0;_<3;_++){const y=M[_],A=m[_];if(!A)continue;const w=`S${_+1} ${y==null?"--":y.toFixed(2)}`;A.textContent!==w&&(A.textContent=w);const b=t.sectorSplits?.[_]??null,C=t.sectorBest?.[_]??null,L=t.sessionSectorBest?.[_]??null,x=b!=null&&L!=null&&Math.abs(b-L)<5e-4,E=b!=null&&C!=null&&Math.abs(b-C)<5e-4;A.classList.toggle("sb",x),A.classList.toggle("pb",E&&!x),A.title=x?"SESSION BEST SECTOR":E?"PERSONAL BEST SECTOR":C!=null?`PERSONAL BEST ${C.toFixed(2)}`:""}}const c=this.els["h-tower"];if(c&&(c.classList.toggle("hidden",!t.showTiming),t.timing!==this.lastTiming)){this.lastTiming=t.timing;const m=this.els["h-tower-rows"];m&&(m.innerHTML=t.timing.map(M=>{const _=Ae[M.tyre],y=M.finishTime!=null?pn(M.finishTime):M.position===1?"LEADER":M.lapped?`+${M.lapped}L`:M.gap!=null?`+${w2(M.gap)}`:"—",A=M.penalty>0?`<em class="tower-pen">+${M.penalty}</em>`:"";return`<div class="tower-row${M.isPlayer?" me":""}"><span class="tower-pos">P${M.position}</span><span class="tower-name">${b2(M.name)}${A}</span><span class="tower-gap">${y}</span><span class="tower-tyre" style="color:${_.color}">${_.short}</span></div>`}).join(""))}const d=this.els["h-warning"];d&&d.classList.toggle("hidden",!t.wrongWay);const h=this.els["h-limits"];h&&h.classList.toggle("hidden",!t.limitsWarning);const u=this.els["h-race-msg"];if(u){const m=t.raceMessage||"";u.classList.toggle("hidden",!m),u.textContent!==m&&(u.textContent=m)}const f=this.els["h-flag"];if(f){const m=t.flag==="red",M=t.flag==="yellow"||t.flag==="double-yellow",_=t.flag==="vsc",y=t.scPhase==="ending",A=m||M||_||y||t.blueFlag;f.classList.toggle("hidden",!A),f.classList.toggle("yellow",!m&&M),f.classList.toggle("red",m),f.classList.toggle("blue",!m&&!M&&t.blueFlag),f.classList.toggle("sc",!m&&(t.scActive||_||y)&&!t.blueFlag);const w=m?t.phase==="suspended"?"RED FLAG · RACE SUSPENDED":"RED FLAG":y?"SAFETY CAR IN · NO OVERTAKING UNTIL THE LINE":t.scActive?t.scPhase==="in-lap"?"SAFETY CAR · IN THIS LAP":"SAFETY CAR · NO OVERTAKING":_?"VIRTUAL SAFETY CAR · STAY UNDER THE LIMIT":t.blueFlag&&!M?"BLUE FLAG · LET LEADER THROUGH":t.flag==="double-yellow"?`DOUBLE YELLOW · SECTOR ${t.flagSector}`:t.flag==="yellow"?`YELLOW · SECTOR ${t.flagSector}`:"";f.textContent!==w&&(f.textContent=w)}const g=this.els["h-air"];if(g){const m=Math.max(0,Math.min(1,t.tow)),M=Math.max(0,Math.min(1,t.dirtyAir)),_=this.els["h-air-tow"],y=this.els["h-air-dirty"];_&&(_.style.width=`${Math.round(m*50)}%`),y&&(y.style.width=`${Math.round(M*50)}%`),g.classList.toggle("active",Math.max(m,M)>.06),g.classList.toggle("tow",m>M+.06),g.classList.toggle("dirty",M>m+.06);const A=this.els["h-air-label"];if(A){const w=M>m+.06?`DIRTY AIR ${Math.round(M*100)}%`:m>M+.06?`SLIPSTREAM ${Math.round(m*100)}%`:m>.06?"IN THE WAKE":"CLEAN AIR";A.textContent!==w&&(A.textContent=w)}}const v=this.els["h-countdown"];if(v){const m=t.phase==="countdown";if(v.classList.toggle("hidden",!m),m){const M=t.countdown>0?String(Math.ceil(t.countdown)):"GO";M!==this.lastCount&&(v.textContent=M,this.lastCount=M,v.classList.remove("pop"),v.offsetWidth,v.classList.add("pop"))}else this.lastCount=""}this.lightsHost?.classList.toggle("hidden",t.phase!=="countdown"),this.lights.forEach((m,M)=>{m.classList.toggle("on",t.phase==="countdown"&&M<t.lightsOn)});const p=this.els["h-extra"];p&&(p.textContent=t.offTrack?"OFF TRACK":t.penalty>0?`PENALTY +${t.penalty}S`:t.message||this.extraBase),this.minimap.draw(t.cars)}}const fo=.35,Sh=.41;function Ya(s){const t=new Se,e=new Se;t.add(e);let n=vh(s);const i=new Dt({map:n,flatShading:!0,shininess:60,specular:5592422}),a=new Dt({color:s.secondary,flatShading:!0}),r=new Dt({color:s.accent,flatShading:!0,emissive:new $t(s.accent).multiplyScalar(.18)}),o=new Dt({color:1315866,flatShading:!0}),l=new Dt({color:2302764,flatShading:!0,shininess:40}),c=new Dt({color:1315864,flatShading:!0,shininess:8}),d=new Dt({color:s.accent,flatShading:!0,emissive:new $t(s.accent).multiplyScalar(.25)}),h=new Dt({color:15790325,flatShading:!0}),u=new Dt({color:1778736,flatShading:!0,shininess:100}),f=[i,a,r,o,l,c,d,h,u],g=[],v=(O,W,Z,V)=>{g.push(O);const $=new dt(O,W);return $.position.set(...Z),V&&$.rotation.set(...V),e.add($),$};v(new zt(1.55,.1,4.4),l,[0,.3,-.1]),v(new zt(.95,.42,2.4),i,[0,.57,.2]),v(new zt(.5,.28,1.55),i,[0,.55,1.85]),v(new fi(.24,.62,4),a,[0,.52,2.72],[Math.PI/2,Math.PI/4,0]),v(new zt(2,.06,.52),l,[0,.24,2.3]),v(new zt(1.78,.05,.28),r,[0,.33,2.52]),v(new zt(.06,.32,.66),r,[.97,.28,2.4]),v(new zt(.06,.32,.66),r,[-.97,.28,2.4]),v(new zt(.46,.4,1.6),i,[.63,.55,-.1]),v(new zt(.46,.4,1.6),i,[-.63,.55,-.1]),v(new zt(.4,.28,.16),o,[.63,.6,.72]),v(new zt(.4,.28,.16),o,[-.63,.6,.72]),v(new zt(.56,.5,1.6),i,[0,.74,-.95]),v(new zt(.4,.3,.44),o,[0,1.02,-.36]),v(new zt(.06,.34,1.05),r,[0,1.06,-1.35]);const p=new _s(.38,.05,4,10,Math.PI*1.4);v(p,l,[0,1.02,.12],[-Math.PI/2,0,.5]),v(new zt(.07,.34,.07),l,[0,.86,.58]),v(new zt(.6,.18,.55),o,[0,.82,.28]),v(new Oi(.235,8,5),h,[0,.94,.3]),v(new zt(.28,.08,.14),u,[0,.96,.49]),v(new zt(1.42,.06,.44),a,[0,1.18,-2]),v(new zt(1.3,.05,.26),r,[0,1.3,-1.98]),v(new zt(.05,.52,.56),i,[.72,1.05,-2]),v(new zt(.05,.52,.56),i,[-.72,1.05,-2]),v(new zt(1.05,.05,.24),l,[0,.66,-2.06]),v(new zt(1.15,.18,.4),o,[0,.32,-2.24]),v(new zt(.12,.06,.06),r,[.34,.94,.62]),v(new zt(.12,.06,.06),r,[-.34,.94,.62]);let m=xh(s.number);const M=new De({map:m,transparent:!0,depthWrite:!1});f.push(M);const _=new Oe(.34,.34);g.push(_);for(const O of[1,-1]){const W=new dt(_,M);W.position.set(O*.285,.82,-.9),W.rotation.y=O*Math.PI*.5,e.add(W)}const y=[],A=[],w=(O,W,Z,V,$)=>{const q=new Se;q.position.set(O,Z,W),t.add(q);const ft=new Se;q.add(ft);const lt=new Pn(Z,Z,V,10);g.push(lt);const pt=new dt(lt,c);pt.rotation.z=Math.PI/2,ft.add(pt);const qt=new Pn(Z*.56,Z*.56,V+.02,8);g.push(qt);const Yt=new dt(qt,d);Yt.rotation.z=Math.PI/2,ft.add(Yt),$&&y.push(q),A.push(ft)};w(.88,1.55,fo,.32,!0),w(-.88,1.55,fo,.32,!0),w(.9,-1.6,Sh,.44,!1),w(-.9,-1.6,Sh,.44,!1);for(const O of[1,-1])v(new zt(.4,.04,.04),l,[O*.66,.42,1.55],[0,0,O*.2]),v(new zt(.4,.04,.04),l,[O*.66,.42,-1.6],[0,0,O*.2]);const b=(()=>{const O=document.createElement("canvas");O.width=O.height=32;const W=O.getContext("2d"),Z=W.createRadialGradient(16,16,2,16,16,16);Z.addColorStop(0,"rgba(0,0,0,0.55)"),Z.addColorStop(1,"rgba(0,0,0,0)"),W.fillStyle=Z,W.fillRect(0,0,32,32);const V=new cr(O);return V.magFilter=Ee,V.minFilter=Ee,V.generateMipmaps=!1,V})(),C=new De({map:b,transparent:!0,depthWrite:!1}),L=new Oe(3.2,6.2);g.push(L);const x=new dt(L,C);return x.rotation.x=-Math.PI/2,x.position.y=.03,t.add(x),{group:t,frontSteer:y,wheelSpins:A,setLivery:O=>{n.dispose(),n=vh(O),i.map=n,i.needsUpdate=!0,a.color.set(O.secondary),r.color.set(O.accent),r.emissive.set(O.accent).multiplyScalar(.18),d.color.set(O.accent),d.emissive.set(O.accent).multiplyScalar(.25),m.dispose(),m=xh(O.number),M.map=m,M.needsUpdate=!0},setGhost:O=>{for(const W of f)W.transparent=O,W.opacity=O?.35:1,W.depthWrite=!O,W.needsUpdate=!0;x.visible=!O},wheelRadius:fo,dispose(){for(const O of g)O.dispose();for(const O of f)O.dispose();i.map?.dispose(),M.map?.dispose(),M.dispose(),C.dispose(),b.dispose()}}}class R2{scene=new Ul;camera;car;turntable=new Se;time=0;autoRotate=!0;zoom=1;dragging=!1;lastPointerX=0;basePos=new U(4.6,2.9,7.6);lookTarget=new U(0,.85,0);constructor(t){this.scene.background=new $t(461588),this.camera=new nn(48,16/9,.1,120),this.camera.position.copy(this.basePos),this.camera.lookAt(this.lookTarget);const e=new vd(8300799,658968,1.1);this.scene.add(e),this.scene.add(new _d(3359846,.9));const n=new Xa(16770760,2.2);n.position.set(6,9,5),this.scene.add(n);const i=new Xa(3532799,1.6);i.position.set(-7,4,-6),this.scene.add(i);const a=new Xa(16727425,1.2);a.position.set(3,2,-8),this.scene.add(a);const r=tn(64),o=r.getContext("2d");o.fillStyle="#0b1220",o.fillRect(0,0,64,64),o.strokeStyle="rgba(53,231,255,0.35)",o.lineWidth=1,o.strokeRect(.5,.5,63,63),o.strokeStyle="rgba(53,231,255,0.1)";for(let m=16;m<64;m+=16)o.beginPath(),o.moveTo(m,0),o.lineTo(m,64),o.stroke(),o.beginPath(),o.moveTo(0,m),o.lineTo(64,m),o.stroke();const l=en(r);l.repeat.set(24,24);const c=new dt(new Oe(60,60),new Dt({map:l,color:8366280}));c.rotation.x=-Math.PI/2,c.position.y=-.02,this.scene.add(c);const d=new dt(new Pn(4.6,5,.36,24),new Dt({color:1252396,flatShading:!0,shininess:60}));d.position.y=.05,this.scene.add(d);const h=new dt(new _s(4.7,.07,4,28),new De({color:3532799}));h.rotation.x=-Math.PI/2,h.position.y=.25,this.scene.add(h),[3532799,16727425,10354524].forEach((m,M)=>{const _=new dt(new zt(.16,9,.16),new De({color:m}));_.position.set(-9+M*9,4.2,-10),this.scene.add(_)}),this.car=Ya(t),this.car.group.scale.setScalar(1.75),this.car.group.position.y=.15,this.turntable.add(this.car.group),this.scene.add(this.turntable),this.turntable.rotation.y=-.6;const f=document.createElement("canvas");f.width=256,f.height=64;const g=f.getContext("2d");g.fillStyle="#070b14",g.fillRect(0,0,256,64),g.fillStyle="#35e7ff",g.font="bold 30px monospace",g.textAlign="center",g.textBaseline="middle",g.fillText("APEX PIXELS F1",128,34);const v=new cr(f);v.magFilter=Ee,v.minFilter=Ee,v.generateMipmaps=!1;const p=new dt(new Oe(11,2.75),new De({map:v}));p.position.set(0,3.3,-11),this.scene.add(p)}setLivery(t){this.car.setLivery(t)}setAutoRotate(t){this.autoRotate=t}get isAutoRotating(){return this.autoRotate}setZoom(t){this.zoom=Math.max(.55,Math.min(1.8,t));const e=this.basePos.clone().sub(this.lookTarget).multiplyScalar(this.zoom);this.camera.position.copy(this.lookTarget).add(e),this.camera.lookAt(this.lookTarget)}zoomBy(t){this.setZoom(this.zoom+t)}rotateBy(t){this.turntable.rotation.y+=t}attachControls(t,e){t.addEventListener("pointerdown",i=>{if(!(!e()||i.button>0)){this.dragging=!0,this.lastPointerX=i.clientX;try{t.setPointerCapture(i.pointerId)}catch{}}}),t.addEventListener("pointermove",i=>{if(!this.dragging||!e())return;const a=i.clientX-this.lastPointerX;this.lastPointerX=i.clientX,this.rotateBy(a*.012)});const n=()=>{this.dragging=!1};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",i=>{e()&&(i.preventDefault(),this.zoomBy(i.deltaY>0?.12:-.12))},{passive:!1})}update(t){this.time+=t,this.autoRotate&&!this.dragging&&(this.turntable.rotation.y+=t*.4),this.turntable.position.y=Math.sin(this.time*.8)*.015}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}}const C2=2.8,P2=8.5,L2=24,Eh=55,I2=.86;function D2(s,t){const e=s.count;if(e<2||s.length<=0||s.spacing<=0)return[];const n=new Float64Array(e);for(let d=0;d<e;d++){const h=Math.abs(s.sample(d).curvature),u=h>1e-5?Math.sqrt(9.81*C2/h):Eh;n[d]=Math.max(L2,Math.min(Eh,u))*I2}for(let d=0;d<2;d++)for(let h=e-1;h>=0;h--){const u=(h+1)%e,f=Math.sqrt(n[u]*n[u]+2*P2*s.spacing);n[h]=Math.min(n[h],f)}const i=new Float64Array(e+1);for(let d=0;d<e;d++){const h=(d+1)%e,u=Math.max(1,(n[d]+n[h])*.5);i[d+1]=i[d]+s.spacing/u}const a=i[e],r=typeof t=="number"&&Number.isFinite(t)&&t>0?t/a:1,o=Math.max(1,Math.floor(e/1600)),l=[];for(let d=0;d<e;d+=o){const h=s.sample(d);l.push({t:i[d]*r,x:h.pos.x,y:h.pos.y,z:h.pos.z,yaw:s.yawAt(d)})}const c=s.sample(0);return l.push({t:a*r,x:c.pos.x,y:c.pos.y,z:c.pos.z,yaw:s.yawAt(0)}),l}const N2={daylight:{id:"daylight",name:"Daylight GP",sky:7976680,fog:10472426,fogDensity:.0016,hemiSky:12575999,hemiGround:4872762,hemiIntensity:1.05,sunColor:16774102,sunIntensity:2.1,sunPos:[180,260,120],ambient:8425640,ambientIntensity:.5,ground:"grass",wet:!1,grip:1,lights:!1,rain:!1,kerbGlow:0,sunDisc:16774084},sunset:{id:"sunset",name:"Sunset Desert",sky:15764043,fog:14252626,fogDensity:.0021,hemiSky:16757370,hemiGround:6964006,hemiIntensity:.9,sunColor:16761466,sunIntensity:2.3,sunPos:[-260,110,-160],ambient:11037258,ambientIntensity:.55,ground:"sand",wet:!1,grip:1,lights:!1,rain:!1,kerbGlow:.05,sunDisc:16767392},night:{id:"night",name:"Night Street",sky:593182,fog:857128,fogDensity:.0032,hemiSky:3361402,hemiGround:658968,hemiIntensity:.7,sunColor:10467583,sunIntensity:.7,sunPos:[-120,220,90],ambient:2767462,ambientIntensity:.6,ground:"grass",wet:!1,grip:1,lights:!0,rain:!1,kerbGlow:.55,sunDisc:14674175},wet:{id:"wet",name:"Wet Rain",sky:5925500,fog:6583434,fogDensity:.0042,hemiSky:11058383,hemiGround:3358794,hemiIntensity:1,sunColor:14082798,sunIntensity:.85,sunPos:[60,180,40],ambient:8031908,ambientIntensity:.7,ground:"grass",wet:!0,grip:.78,lights:!1,rain:!0,kerbGlow:.08,sunDisc:13622246}};function U2(){const t=new Float32Array(4200),e=new Float32Array(1400);for(let o=0;o<1400;o++)t[o*3]=(Math.random()-.5)*90,t[o*3+1]=Math.random()*45,t[o*3+2]=(Math.random()-.5)*90,e[o]=26+Math.random()*22;const n=new Qe;n.setAttribute("position",new _n(t,3));const i=new gd({map:qv(),color:13624575,size:.55,sizeAttenuation:!0,transparent:!0,opacity:.6,depthWrite:!1,alphaTest:.02}),a=new v1(n,i);a.frustumCulled=!1;const r=new U;return{object:a,update(o,l){r.copy(l.position);for(let c=0;c<1400;c++)t[c*3+1]-=e[c]*o,t[c*3]+=o*5,t[c*3+1]<-2&&(t[c*3+1]=42+Math.random()*12,t[c*3]=(Math.random()-.5)*90,t[c*3+2]=(Math.random()-.5)*90);n.attributes.position.needsUpdate=!0,a.position.set(r.x,r.y-12,r.z)},dispose(){n.dispose(),i.map?.dispose(),i.dispose()}}}function O2(s){const t=new Oi(1200,16,10),e=[],n=new $t(s.sky),i=new $t(s.fog),a=t.attributes.position,r=new $t;for(let c=0;c<a.count;c++){const d=a.getY(c)/1200,h=de.clamp(d*.5+.55,0,1);r.copy(i).lerp(n,h),e.push(r.r,r.g,r.b)}t.setAttribute("color",new be(e,3));const o=new De({vertexColors:!0,side:Je,fog:!1,depthWrite:!1}),l=new dt(t,o);return l.frustumCulled=!1,l.renderOrder=-10,l}const F2=7,Od=18,k2=6,bh={phase:"none",offset:null,cap:null,hold:!1};function z2(s){return s*s/(2*Od)}function B2(s){const{pit:t,count:e,spacing:n,state:i}=s;if(i.pitPhase==="service")return{phase:"service",offset:t.serviceLane,cap:0,hold:!0};const a=((s.index-t.entry)%e+e)%e;if(!(a<t.span)){i.pitPhase="none";const c=((t.entry-s.index)%e+e)%e*n;return!i.pitRequest||c>z2(s.speed)+40?bh:(i.pitPhase="approach",{phase:"approach",offset:c<45?t.fastLane:null,cap:Math.max(pi,Math.sqrt(2*Od*c)),hold:!1})}if(i.pitPhase==="out")return{phase:"out",offset:a>t.span-ir?0:t.fastLane,cap:pi,hold:!1};if(!i.pitRequest)return i.pitPhase="none",bh;const o=-Hs(s.index,e,s.box)*n;return o<-Math.max(k2,s.bayMetres)?(i.pitRequest=!1,i.pitPhase="out",{phase:"out",offset:t.fastLane,cap:pi,hold:!1}):(i.pitPhase="stopping",o<=.7?{phase:"stopping",offset:t.serviceLane,cap:0,hold:!0}:{phase:"stopping",offset:t.serviceLane,cap:Math.min(pi,Math.sqrt(2*F2*o)+.5),hold:!1})}const fn=780,G2=3.55,Wl=9.81,vl=28;function sr(s){return Math.min(vl,Math.max(.1,s*Wl*.9))}function ar(s,t=0){const e=1-.1*de.clamp(t,0,1);return Math.max(0,s*Wl*5.2*e)}function H2(s){return .72/(1+Math.max(0,s)*.015)}class V2{pos=new U;vel=new U;yaw=0;speed=0;steerSmooth=0;boost=1;gear=1;wheelDistance=0;wallImpact=0;boostActive=!1;draft=0;dirtyAir=0;maxSpeed;power;yawRate=0;slipAngle=0;damage=0;lateralLoad=0;wheelspin=0;locking=0;vLong=0;vLat=0;lastAx=0;constructor(t=88,e=27){this.maxSpeed=t,this.power=e}reset(t,e){this.pos.copy(t),this.yaw=e,this.vel.set(0,0,0),this.speed=0,this.vLong=0,this.vLat=0,this.yawRate=0,this.slipAngle=0,this.lastAx=0,this.steerSmooth=0,this.gear=1,this.wallImpact=0,this.draft=0,this.dirtyAir=0,this.lateralLoad=0,this.wheelspin=0,this.locking=0}syncBodyVelocity(){const t=Math.sin(this.yaw),e=Math.cos(this.yaw),n=Math.cos(this.yaw),i=-Math.sin(this.yaw);this.vLong=this.vel.x*t+this.vel.z*e,this.vLat=this.vel.x*n+this.vel.z*i,this.speed=Math.hypot(this.vel.x,this.vel.z)}applyImpulse(t,e,n=0,i=0){this.vel.x+=t,this.vel.z+=e,this.yawRate+=(i*t*fn-n*e*fn)/1180,this.yawRate=de.clamp(this.yawRate,-3,3),this.syncBodyVelocity()}addDamage(t){this.damage=de.clamp(this.damage+t,0,1)}limitSpeed(t){const e=Math.hypot(this.vel.x,this.vel.z);if(e<=t||e<1e-4)return;const n=Math.max(0,t)/e;this.vel.x*=n,this.vel.z*=n,this.syncBodyVelocity()}halt(){this.vel.set(0,0,0),this.yawRate=0,this.syncBodyVelocity()}step(t,e,n){this.syncBodyVelocity();const i={wall:!1,kerb:e.onKerb,offTrack:!e.onTrack,boostActive:!1,slide:0};this.steerSmooth+=(t.steer-this.steerSmooth)*Math.min(1,n*14);const a=this.speed,r=!e.onTrack,o=t.ers&&this.boost>.02&&t.throttle>.1;if(i.boostActive=o,this.boostActive=o,o)this.boost=Math.max(0,this.boost-.34*n);else{const $=t.brake>0&&a>6?.13:t.throttle<.2?.06:.012;this.boost=Math.min(1,this.boost+$*n)}const l=Math.max(.3,e.grip*(1-.16*this.damage)*(r?.85:1)),c=this.steerSmooth*H2(a),d=this.topSpeed,h=Math.max(0,1-Math.pow(Math.min(1,Math.abs(this.vLong)/Math.max(8,d)),2)),u=t.throttle*fn*this.power*h*(o?1.5:1),f=l*fn*Wl*1;this.wheelspin=t.throttle>.05&&f>0?de.clamp((u-f)/f,0,1):0;let g=Math.min(u,f),v=0;if(t.brake>0){const $=sr(l),q=t.brake*vl;this.locking=a>2&&q>$?de.clamp((q-$)/Math.max(1,$),0,1):0,v=Math.min(t.brake*fn*vl,fn*$)}else this.locking=0;t.throttle<.05&&t.brake>.5&&a<2&&(g=0,v=-t.brake*fn*6);const p=Math.abs(this.vLong)<.15?0:Math.sign(this.vLong),m=.4*this.vLong*Math.abs(this.vLong)+2*this.vLong,M=t.throttle<.1&&t.brake<.1?p*fn*1.2:p*fn*.3,_=r?p*fn*(e.onGravel?1.6:1):0;let A=(g-Math.sign(this.vLong||1)*Math.abs(v)-m-M-_)/fn;t.brake>0&&a>.5&&(A=Math.min(A,-sr(l)*t.brake)),t.brake>0&&a<.5&&t.throttle<.05&&(A=v/fn),t.handbrake&&a>3&&(this.vLong*=.995,A-=.5);const w=this.vLong/G2*Math.tan(c),b=Math.abs(this.vLong*w),C=ar(l,this.damage);let L=w;b>C&&Math.abs(this.vLong)>.5&&(L=Math.sign(w)*(C/Math.abs(this.vLong))),this.yawRate+=(L-this.yawRate)*Math.min(1,n*8),this.yawRate-=this.yawRate*.5*n,this.yawRate=de.clamp(this.yawRate,-2.6,2.6),this.vLong+=A*n,this.vLong=de.clamp(this.vLong,-12,d),this.vLat*=Math.max(0,1-1.8*n),this.vLat=de.clamp(this.vLat,-6,6),this.yaw+=this.yawRate*n,this.slipAngle=Math.atan2(this.vLat,Math.abs(this.vLong)+.6);const x=ar(l,this.damage);this.lateralLoad=x>.01?de.clamp(Math.abs(this.vLong*this.yawRate)/x,0,1.2):0;const E=Math.sin(this.yaw),H=Math.cos(this.yaw),O=Math.cos(this.yaw),W=-Math.sin(this.yaw);this.vel.set(E*this.vLong+O*this.vLat,0,H*this.vLong+W*this.vLat),this.speed=Math.hypot(this.vel.x,this.vel.z),this.pos.x+=this.vel.x*n,this.pos.z+=this.vel.z*n,this.wheelDistance+=this.speed*n,this.wallImpact=Math.max(0,this.wallImpact-n*3);const Z=this.maxSpeed/8;this.gear=this.speed<.8?1:Math.min(8,Math.floor(this.speed/Z)+1);const V=Math.min(1,Math.abs(this.yawRate)/2.6+Math.abs(this.vLat)/6);return i.slide=V,i}get topSpeed(){return this.maxSpeed*(this.boostActive?1.13:1)*(1+.055*this.draft)*(1-.02*this.dirtyAir)*(1-.12*this.damage)}get forward(){return Th.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),Th}}const Th=new U;function W2(s,t,e=null){const n=t==="wet"?.8:1,i=Js(s),a=e?Js(s,90):i;return{barrierOffsetAt(r,o=1){const l=s.halfWidth,c=s.wrap(r),d=o<0?-1:1;if(e&&d>0&&gn(e,c,s.count)){const u=je(s,a[c],c,d,zi);return Id(a[c],l,e.outer,u)}const h=je(s,i[c],c,d,zi);return ur(i[c],l,l+9.2,h)},resolve(r,o){const l=s.nearest(r,o),c=s.halfWidth,d=s.sample(l.index).right,h=e&&Nd(e,l.index,s.count)?e.inner:c+.3;if(!!e&&gn(e,l.index,s.count)&&l.lateral>h&&l.lateral<=e.outer+1.2)return{index:l.index,lateral:l.lateral,bankAngle:s.bankAngleAt(l.index),rightX:d.x,rightZ:d.z,onTrack:!0,onKerb:!1,onGravel:!1,onPitLane:!0,grip:n*.98};const f=Math.abs(l.lateral),g=f<=c,v=f>c&&f<=c+1.7,p=f>c+1.7&&f<=c+7;let m=n;return g||(m*=v?.92:.64),{index:l.index,lateral:l.lateral,bankAngle:s.bankAngleAt(l.index),rightX:d.x,rightZ:d.z,onTrack:g,onKerb:v,onGravel:p,onPitLane:!1,grip:m}}}}class q2{camera;mode=0;smoothed=new U;look=new U;fov=70;init=!1;constructor(t){this.camera=new nn(70,t,.3,1600),this.camera.position.set(0,6,-12)}cycle(){return this.mode=(this.mode+1)%4,this.mode}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}snap(t,e){this.init=!1,this.update(.016,t,e,0,0,null)}update(t,e,n,i,a,r){const o=Math.sin(n),l=Math.cos(n);let c=a;r?.kerb&&(c=Math.max(c,.22)),r?.offTrack&&(c=Math.max(c,.4));let d=0,h=0,u=0,f=0,g=0,v=0,p=70,m=7;if(this.mode===0){const _=8.6+i*.026,y=3.3+i*.008;d=e.x-o*_,h=e.y+y,u=e.z-l*_,f=e.x+o*(6+i*.06),g=e.y+1.1,v=e.z+l*(6+i*.06),p=68+Math.min(12,i*.2),m=6.5}else if(this.mode===1)d=e.x+o*.35+Math.cos(n)*0,h=e.y+1.16,u=e.z+l*.35,f=e.x+o*30,g=e.y+1.35,v=e.z+l*30,p=78,m=22;else if(this.mode===2){const _=16+i*.05;d=e.x-o*_,h=e.y+8.2,u=e.z-l*_,f=e.x+o*4,g=e.y+.7,v=e.z+l*4,p=64+Math.min(8,i*.1),m=4.2}else{const _=10+i*.03;d=e.x-o*_,h=e.y+26,u=e.z-l*_,f=e.x+o*10,g=e.y+.5,v=e.z+l*10,p=52,m=4}if(!this.init)this.smoothed.set(d,h,u),this.look.set(f,g,v),this.init=!0;else{const _=1-Math.exp(-t*m);this.smoothed.x+=(d-this.smoothed.x)*_,this.smoothed.y+=(h-this.smoothed.y)*_,this.smoothed.z+=(u-this.smoothed.z)*_;const y=this.mode===1?1:1-Math.exp(-t*9);this.look.x+=(f-this.look.x)*y,this.look.y+=(g-this.look.y)*y,this.look.z+=(v-this.look.z)*y}const M=c*.28;this.camera.position.set(this.smoothed.x+(Math.random()-.5)*M,Math.max(e.y+.55,this.smoothed.y+(Math.random()-.5)*M),this.smoothed.z+(Math.random()-.5)*M),this.camera.lookAt(this.look),this.mode===1&&(this.camera.rotation.z+=(Math.random()-.5)*c*.03),this.fov+=(p-this.fov)*Math.min(1,t*3),Math.abs(this.camera.fov-this.fov)>.05&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}}const X2={aggressive:{aggression:1,defense:.65,consistency:.72,tyreCare:1.12,braking:.045,lineBias:.15},defensive:{aggression:.5,defense:1,consistency:.86,tyreCare:.97,braking:-.02,lineBias:-.15},balanced:{aggression:.7,defense:.7,consistency:.85,tyreCare:1,braking:0,lineBias:0},smooth:{aggression:.55,defense:.6,consistency:.95,tyreCare:.82,braking:-.025,lineBias:.1},opportunistic:{aggression:.85,defense:.6,consistency:.78,tyreCare:.98,braking:.015,lineBias:-.1}},wh=["aggressive","defensive","balanced","smooth","opportunistic"];function $2(s){const t=Math.abs(Math.trunc(s));return wh[(t*7+3)%wh.length]}const Fd=.86,Y2=11.5,po=108,xl=new WeakMap;function kd(s){const t=xl.get(s);if(t)return t;const e=s.count,n=s.spacing,i=s.halfWidth,a=new Float32Array(e);for(let L=0;L<e;L++)a[L]=s.samples[L].curvature;const r=Math.max(1,Math.min(9,Math.round(8/n))),o=new Float32Array(e);let l=0;for(let L=-r;L<=r;L++)l+=r+1-Math.abs(L);for(let L=0;L<e;L++){let x=0;for(let E=-r;E<=r;E++)x+=a[((L+E)%e+e)%e]*(r+1-Math.abs(E));o[L]=x/l}const c=Math.max(.6,i-(i<=6?2.35:i<=8?2.3:2.4)),d=new Float32Array(e);for(let L=0;L<e;L++){const x=Math.max(-1,Math.min(1,o[L]*145));d[L]=x*c}const h=Math.max(18,Math.min(70,Math.round(2600/Math.max(1,n))));for(let L=0;L<h;L++){const x=d.slice();for(let E=0;E<e;E++){const H=x[(E-1+e)%e],O=x[E],W=x[(E+1)%e];d[E]=O+(H+W-2*O)*.28}}for(let L=0;L<e;L++)d[L]=Math.max(-c,Math.min(c,d[L]));const u=new Float32Array(e),f=new Float32Array(e);for(let L=0;L<e;L++){const x=s.samples[L],E=d[L];u[L]=x.pos.x+x.right.x*E,f[L]=x.pos.z+x.right.z*E}const g=new Float32Array(e),v=Math.max(1,Math.round(8/Math.max(.5,n)));for(let L=0;L<e;L++){const x=(L-v+e)%e,E=L,H=(L+v)%e,O=u[x],W=f[x],Z=u[E],V=f[E],$=u[H],q=f[H],ft=Math.atan2(Z-O,V-W);let pt=Math.atan2($-Z,q-V)-ft;for(;pt>Math.PI;)pt-=Math.PI*2;for(;pt<-Math.PI;)pt+=Math.PI*2;const qt=Math.hypot(Z-O,V-W),Yt=Math.hypot($-Z,q-V),tt=Math.max(.1,(qt+Yt)*.5);g[L]=pt/tt}const p=new Float32Array(e),m=Math.max(1,Math.min(9,Math.round(8/n)));let M=0;for(let L=-m;L<=m;L++)M+=m+1-Math.abs(L);for(let L=0;L<e;L++){let x=0;for(let E=-m;E<=m;E++)x+=g[((L+E)%e+e)%e]*(m+1-Math.abs(E));p[L]=x/M}const _=new Float32Array(e),y=ar(1,0)*Fd;for(let L=0;L<e;L++){const x=Math.abs(p[L]);_[L]=x>1e-5?Math.sqrt(y/x):po,_[L]=Math.min(_[L],po)}const w=2*sr(1)*n,b=2*Y2*n;for(let L=0;L<2;L++){for(let x=e-1;x>=0;x--){const E=_[(x+1)%e];_[x]=Math.min(_[x],Math.sqrt(E*E+w))}for(let x=0;x<e;x++){const E=_[(x-1+e)%e];_[x]=Math.min(_[x],Math.min(po,Math.sqrt(E*E+b)))}}const C={offset:d,curvature:o,lineCurvature:p,speed:_};return xl.set(s,C),C}function K2(s){return xl.get(s)??kd(s)}function Z2(s,t,e,n){const i=Math.max(.2,s),a=1-.1*Math.max(0,Math.min(1,t)),r=Math.max(.52,Math.min(1.01,.66+.18*Math.max(0,Math.min(1,e))+n.braking));return Math.sqrt(i*a*r/Fd)}const j2={rookie:.55,pro:1,ace:1.3};function zd(s){return s==="rookie"?93.5:s==="pro"?96:s==="ace"?98:96}function J2(s,t,e=.5){const n=de.clamp(s,0,1),i=Math.abs(Math.trunc(t))%7*.0012,a=de.clamp(e,0,1)*.004;return 1+n*.032+i+a}function Bd(s){return s==="rookie"?.35:s==="pro"?.68:.96}function Q2(s){let t=null;for(const e of s)!Number.isFinite(e.gap)||e.gap<=.05||(!t||e.gap<t.gap)&&(t=e);return t}function tx(s,t,e,n){const i=Math.max(0,s),r=4+Math.max(0,e)*.36,o=Math.max(0,t-r);return Math.sqrt(i*i+2*Math.max(.1,n)*o)}class ex{offset;phase=Math.random()*Math.PI*2;formPhase=Math.random()*Math.PI*2;formRate=.05+Math.random()*.08;clock=0;skill;pace;seed;reliability;personality;traits;tyreWearFactor;lastTargetSpeed=0;mistakeRisk=0;mistake=null;constructor(t,e=0,n=0,i){this.skill=t,this.seed=e,this.personality=i??$2(e),this.traits=X2[this.personality],this.tyreWearFactor=this.traits.tyreCare,this.reliability=.993+Math.random()*.006,this.offset=n,this.pace=J2(t,e,Math.random())}update(t,e,n){const{path:i,phys:a}=t,r=i.halfWidth,o=i.spacing,l=i.count,c=S=>(S%l+l)%l,d=a.speed,h=c(t.index),u=K2(i),f=this.traits;this.phase+=n*(1.3+this.skill),this.clock+=n;const g=t.launch===!0,v=t.pit??null,p=Math.max(.2,(t.grip??1)*(1-.1*Math.min(1,a.dirtyAir))),m=Z2(p,a.damage,this.skill,f),M=Math.round((4+d*.16)/o);let _=u.offset[c(h+M)]*(.96+Math.abs(this.seed)%5*.012)+f.lineBias;g&&(_=de.clamp(t.lateral,-r+1.8,r-1.8));const y=Math.abs(t.lateral),A=y>r-.25;!v&&A&&(_=Math.sign(t.lateral||1)*Math.max(0,r-2.1));const w=[];for(const S of t.cars){const P=(S.progress-t.progress)*i.length;P>-28&&P<170&&w.push({gap:P,lat:S.lateral,speed:S.speed})}const b=Q2(w),C=de.clamp(f.aggression*(.75+.35*j2[e]),.2,1.3);let L=!1;const x=r<6.3;let E=0;if(x){const S=Math.max(6,Math.round(75/o));for(let P=1;P<=S;P++)E=Math.max(E,Math.abs(i.sample(h+P).curvature))}if(!g&&!v&&!t.noOvertake&&b&&!(x&&E>.0035)){const S=d-b.speed,P=24+C*30+this.skill*8,z=Math.abs(b.lat-_)<4||Math.abs(b.lat-t.lateral)<3.8,j=S>.4||b.speed<22||b.gap<Math.max(8,d*.32);if(b.gap<P&&z&&j){const B=Math.abs(b.lat)>.5?b.lat>0?-1:1:this.seed%2===0?-1:1,ot=3.05;for(const nt of[B,-B]){const ht=de.clamp(b.lat+nt*ot,-r+1.55,r-1.55);if(!(Math.abs(ht-b.lat)<2.55||Math.abs(ht)>r-1.25||w.some(st=>Math.abs(st.lat-ht)<2.6&&st.gap>-9&&st.gap<b.gap+18))){_=ht,L=!0;break}}}}if(!g&&!v&&!L&&f.defense>.62){let S=null;for(const P of w)P.gap>=-.5||P.gap<-20||P.speed<d+.4||Math.abs(P.lat-_)>3.4||(!S||P.gap>S.gap)&&(S=P);if(S){const P=Math.sign(u.curvature[c(h+M)])||0;P!==0&&(_=de.clamp(_+P*f.defense*.9,-r+1.55,r-1.55))}}let H=!1,O=!1;const W=3.25,Z=-r+1.55,V=r-1.55;if(!v)for(const S of w){if(Math.abs(S.gap)>7||Math.abs(S.lat-t.lateral)>6.6)continue;O=!0;const P=t.lateral>=S.lat?1:-1;if(P>0){const z=Math.min(V,S.lat+W);_<z&&(z<=V?_=z:_=V)}else{const z=Math.max(Z,S.lat-W);_>z&&(z>=Z?_=z:_=Z)}if(Math.abs(S.lat-t.lateral)<2.2&&Math.abs(S.gap)<5){const z=P*1.4;_=de.clamp(_+z,Z,V),(_===Z||_===V)&&(H=!0)}}v?.offset!==void 0&&(_=v.offset);const $=v?3.4:A?4.2:H?4:g?4.5:O?1.35:2.6;this.offset+=(_-this.offset)*Math.min(1,n*$),this.offset=de.clamp(this.offset,-r+1.35,r-1.35);let q=0;const ft=Math.max(8,Math.round(60/o));for(let S=1;S<=ft;S++)q=Math.max(q,Math.abs(i.sample(h+S).curvature));const lt=Math.min(1,q*160),pt=b&&b.gap>-1&&b.gap<12?1:0,qt=Math.max(0,1-(t.grip??1)),Yt=(.0045+.032*(1-this.skill))*(.55+(1-f.consistency)*.6+.18*f.aggression)*(lt*.7+qt*1.6+pt*.25);if(this.mistake)this.mistake.timer-=n,this.mistake.timer<=0&&(this.mistake=null);else if(!t.cruise&&!g&&(this.mistakeRisk+=Yt*n,this.mistakeRisk>=1)){this.mistakeRisk=0;const S=Math.random(),P=S<.2&&d>12?"spin":S<.58?"wide":"lift";this.mistake={kind:P,timer:P==="lift"?1:2},P==="spin"&&(a.yawRate+=(Math.random()<.5?-1:1)*(.12+.18*(1-this.skill)))}if(this.mistake?.kind==="wide"){const S=this.offset>=0?1:-1;_=de.clamp(_+S*3,-r+1.3,r-1.3)}const tt=Math.min(1,.86+r*.0225),rt=u.speed[h]*m*tt,bt=a.topSpeed*(.965+.03*this.skill),Gt=1+(.006+(1-this.skill)*.008)*Math.sin(this.formPhase+this.clock*this.formRate);let xt=this.pace*Gt;if(t.leaderProgress!==void 0){const S=t.leaderProgress-t.progress;S>.02&&(xt*=1+Math.min(.018,(S-.02)*.22))}const Xt=t.playerProgress-t.progress;xt*=1+de.clamp(Xt*.45,-.012,.012),xt*=1+.038*a.draft;let Ct=Math.min(bt*xt,rt);const Kt=Math.abs(u.lineCurvature[h]??u.curvature[h]);if(Kt>1e-5){const S=Math.max(.52,Math.min(1,.66+.18*de.clamp(this.skill,0,1)+f.braking)),P=Math.sqrt(ar(p,a.damage)*S/Kt)*tt;Ct=Math.min(Ct,P)}if(this.mistake&&(Ct*=.92),A){const S=Math.max(0,y-(r-.25));Ct*=Math.max(.62,1-S*.08)}if(v&&(Ct=Math.min(Ct,v.targetSpeed)),t.speedLimit!==void 0&&(Ct=Math.min(Ct,t.speedLimit)),t.cruise&&(Ct=Math.min(Ct,16)),Ct=Math.max(v||t.cruise?0:15,Ct),!v){const S=sr(p);for(const P of w){if(P.gap<=.05||P.gap>Math.max(45,d*3.2))continue;const z=Math.abs(P.lat-t.lateral)<2.75,j=Math.abs(P.lat-this.offset)<2.7,B=Math.abs(P.lat-_)<2.55;if(!z&&!j&&!(B&&!L)||L&&!z&&!j)continue;const ot=g?3.5:0,nt=tx(P.speed,Math.max(0,P.gap-ot),d,S);Ct=Math.min(Ct,nt)}H&&b&&b.gap>0&&b.gap<12&&(Ct=Math.min(Ct,Math.max(0,b.speed-1)))}this.lastTargetSpeed=Ct;const D=v?.offset!==void 0?6+d*.16:5.5+d*.24,ve=i.offsetPoint(c(h+Math.round(D/o)),this.offset),Zt=Math.atan2(ve.x-a.pos.x,ve.z-a.pos.z),Jt=fl(Zt-a.yaw),Ot=de.clamp(Jt*2.2-a.yawRate*.68,-1,1);let gt=d<Ct?1:0;this.mistake?.kind==="lift"&&(gt*=.25);const Nt=d>Ct*1.02?de.clamp((d-Ct)/7,0,1):0,R=!v&&d<Ct-4&&d>28&&a.boost>.45&&Math.abs(u.curvature[h])<.004;return{throttle:gt,brake:Nt,steer:Ot,ers:R,handbrake:!1}}}const Ah=1.8,nx=6,Rh=9,ix=45,sx=60,Ch=32,ax=3,rx=20,ox=40,lx=12,cx=3.5,hx=6,Ph=190,dx=45,Lh=7,ux=.62,fx=.55,px=.3,mx=.72,gx=.5,vx=.17,Ih=.16,mo=40,xx=2;class _x{flag="none";zones=[];scPhase="none";scTimer=0;suspended=!1;redPhase="none";redTimer=0;vscPhase="none";vscTimer=0;incidents=[];spacing=5;blue=new Set;hazard=new Map;scCount=0;redCount=0;deployCooldown=0;redCooldown=0;clearTime=0;pending=[];sinceUpdate=0;setBlue(t,e){e?this.blue.add(t):this.blue.delete(t)}isBlue(t){return this.blue.has(t)}notifyCollision(t,e){if(t<9||this.suspended||this.redPhase!=="none")return;const n=this.incidents.find(a=>Math.abs(a.index-e)*this.spacing<60),i=t>15;n?(n.life=Lh,n.double=n.double||i):this.incidents.push({index:e,life:Lh,double:i})}forget(t){this.hazard.delete(t),this.blue.delete(t)}takeEvents(){const t=this.pending;return this.pending=[],t}update(t,e,n){this.sinceUpdate+=t,this.spacing=n.spacing,this.deployCooldown=Math.max(0,this.deployCooldown-t),this.redCooldown=Math.max(0,this.redCooldown-t);for(const p of this.incidents)p.life-=t;if(this.incidents=this.incidents.filter(p=>p.life>0),this.redPhase==="slowing"&&(this.redTimer+=t),!n.racing||this.suspended||this.sinceUpdate<.12)return;const i=this.sinceUpdate;this.sinceUpdate=0;const a=new Set;let r=0,o=0,l=0,c=null;for(const p of e){if(a.add(p.id),p.retired||p.finished){this.hazard.delete(p.id);continue}if(p.inPit){const y=this.hazard.get(p.id);y&&(y.time=Math.max(0,y.time-i*2));continue}const M=n.raceTime>6&&(p.speed<1.2||p.offTrack&&p.speed<3.5||p.damage>.9&&p.speed<8);let _=this.hazard.get(p.id);M?(_||(_={time:0,sector:Dh(p.index,n.count),index:p.index,onTrack:p.onTrack&&!p.offTrack},this.hazard.set(p.id,_)),_.index=p.index,_.time+=i,_.time>Ah&&(r++,_.onTrack&&o++,_.time>l&&(l=_.time,c=p))):_&&(_.time=Math.max(0,_.time-i*1.8),_.time<=0&&this.hazard.delete(p.id))}for(const p of[...this.hazard.keys()])a.has(p)||this.hazard.delete(p);const d=Math.ceil(Ph/n.spacing),h=Math.ceil(dx/n.spacing),u=[];for(const p of this.hazard.values()){if(p.time<=Ah)continue;const m=p.time>nx||p.onTrack?"double-yellow":"yellow";u.push({sector:p.sector,level:m,index:p.index,behind:d,ahead:h})}for(const p of this.incidents)u.push({sector:Dh(p.index,n.count),level:p.double?"double-yellow":"yellow",index:p.index,behind:d,ahead:h});this.zones=u,r>0?this.clearTime=0:this.clearTime+=i,this.redPhase!=="none"?this.flag="red":this.scPhase!=="none"&&this.scPhase!=="ending"?this.flag="yellow":this.vscPhase!=="none"?this.flag="vsc":u.some(p=>p.level==="double-yellow")?this.flag="double-yellow":u.length?this.flag="yellow":this.scPhase==="none"&&(this.flag="green");const f=this.redPhase!=="none",g=this.scPhase!=="none",v=this.scCount<ax&&n.lapsLeft>2;if(!g&&!f&&v&&this.deployCooldown<=0){const p=c!==null&&c.onTrack&&l>Rh,m=o>=2||r>=3;(p||m)&&(this.scPhase="deploying",this.scTimer=0,this.scCount++,this.deployCooldown=sx,this.vscPhase="none",this.pending.push({kind:"sc-deploy",reason:p?"STRANDED CAR":"MULTIPLE INCIDENTS"}))}if(!this.scLiveNow()&&!f)if(this.vscPhase==="none"){const p=c!==null&&l>lx,m=c!==null&&c.onTrack&&l>Rh&&!v;(p||m)&&(this.vscPhase="active",this.vscTimer=0,this.pending.push({kind:"vsc",on:!0}))}else this.vscPhase==="active"?(this.vscTimer+=i,r===0&&this.clearTime>4&&this.vscTimer>6&&(this.vscPhase="ending",this.vscTimer=0)):(this.vscTimer+=i,r>0?this.vscPhase="active":this.vscTimer>cx&&(this.vscPhase="none",this.flag="green",this.pending.push({kind:"vsc",on:!1})));if(this.scPhase==="deploying"||this.scPhase==="leading"){this.scTimer+=i;const p=n.queueFormed||this.scTimer>ox;this.scTimer>rx&&r===0&&this.clearTime>5&&p&&(this.scPhase="in-lap",this.pending.push({kind:"sc-in"}))}else(this.scPhase==="in-lap"||this.scPhase==="ending")&&(this.scTimer+=i);if(!this.suspended&&this.redPhase==="none"&&this.redCount<xx&&this.redCooldown<=0&&n.lapsLeft>0&&n.raceTime>20){const p=c!==null&&c.onTrack&&l>ix,m=o>=4&&l>10;(p||m)&&(this.redCount++,this.redCooldown=Ch,this.redPhase="slowing",this.redTimer=0,this.flag="red",this.scPhase="none",this.vscPhase="none",this.pending.push({kind:"red-flag",reason:"CIRCUIT BLOCKED"}))}}scLiveNow(){return this.scPhase!=="none"}get redSlowDone(){return this.redPhase==="slowing"&&this.redTimer>=hx}onRedStopped(){this.redPhase="stopped",this.suspended=!0,this.zones=[],this.incidents=[],this.hazard.clear(),this.flag="red"}onRestarted(){this.suspended=!1,this.redPhase="none",this.redTimer=0,this.hazard.clear(),this.zones=[],this.incidents=[],this.flag="green",this.clearTime=0,this.redCooldown=Ch}finish(){this.flag="chequered",this.zones=[],this.scPhase="none",this.vscPhase="none",this.redPhase="none",this.suspended=!1}markLeading(){this.scPhase==="deploying"&&(this.scPhase="leading")}scPulledIn(){this.scPhase==="in-lap"&&(this.scPhase="ending",this.scTimer=0)}scEnded(){this.scPhase!=="none"&&(this.scPhase="none",this.scTimer=0,this.deployCooldown=Math.max(this.deployCooldown,18),this.flag="green",this.pending.push("green"),this.pending.push("sc-ended"))}speedFactorAt(t,e){if(this.suspended)return 0;if(this.redPhase==="slowing")return Math.max(px,1-vx*this.redTimer);if(this.scPhase==="ending")return 1;if(this.scPhase!=="none")return Math.max(ux,1-Ih*this.scTimer);if(this.vscPhase!=="none")return Math.max(fx,1-Ih*(this.vscPhase==="active"?this.vscTimer:9));const n=this.zoneAt(t,e);if(!n)return 1;const i=n.level==="double-yellow"?gx:mx;let a=(t-n.index+e)%e;a>e/2&&(a-=e);const r=-a*this.spacing;if(r<=mo)return i;const o=Math.min(1,(r-mo)/(Ph-mo));return i+(1-i)*o}zoneAt(t,e){let n=null;for(const i of this.zones){let a=(t-i.index+e)%e;a>e/2&&(a-=e),!(a<-i.behind||a>i.ahead)&&(!n||i.level==="double-yellow")&&(n=i)}return n}overtakingAllowed(t,e){return this.suspended||this.redPhase!=="none"||this.scPhase!=="none"||this.vscPhase!=="none"?!1:!this.zoneAt(t,e)}get neutralised(){return this.scPhase!=="none"||this.vscPhase!=="none"||this.redPhase!=="none"}get busy(){return this.neutralised||this.suspended||this.zones.length>0}}function Dh(s,t){return Math.max(1,Math.min(3,Math.floor(s/Math.max(1,t)*3)+1))}function Mx(s,t,e){const n=Math.min(1.05,Bd(t)*(.93+e*13%9*.018)),a=zd(t)*(.994+e*7%10*9e-4)*(.7+.06*n);return Math.max(5,s/Math.max(15,a))*(.985+e*17%11*.003)}function yx(s,t){return $s.map((e,n)=>({key:Bi(e.name,e.team),name:e.name,team:e.team,number:e.number,isPlayer:!1,bestLap:Mx(s,t,n)}))}function Sx(s,t,e){return[{key:Zn,name:s.name,team:s.team,number:s.number,isPlayer:!0,bestLap:s.bestLap},...yx(t,e)].sort((i,a)=>i.bestLap==null&&a.bestLap==null?i.isPlayer!==a.isPlayer?i.isPlayer?-1:1:i.name.localeCompare(a.name):i.bestLap==null?1:a.bestLap==null?-1:i.bestLap-a.bestLap||i.name.localeCompare(a.name))}function Nh(s){const t={x:Math.sin(s.yaw),z:Math.cos(s.yaw)};return{forward:t,right:{x:t.z,z:-t.x}}}function Uh(s,t,e,n,i){return n*Math.abs(s.x*t.x+s.z*t.z)+i*Math.abs(s.x*e.x+s.z*e.z)}function Oh(s,t,e,n,i,a){const r=n.x*t.x+n.z*t.z,o=n.x*e.x+n.z*e.z,l=Math.abs(r)<1e-6?0:Math.sign(r),c=Math.abs(o)<1e-6?0:Math.sign(o);return{x:s.pos.x+t.x*l*i+e.x*c*a,z:s.pos.z+t.z*l*i+e.z*c*a}}function Ex(s,t,e,n){const i=Nh(s),a=Nh(t),r=t.pos.x-s.pos.x,o=t.pos.z-s.pos.z;let l=Number.POSITIVE_INFINITY,c=null;for(const u of[i.forward,i.right,a.forward,a.right]){const f=r*u.x+o*u.z,g=Uh(u,i.forward,i.right,e,n),v=Uh(u,a.forward,a.right,e,n),p=g+v-Math.abs(f);if(p<=0)return null;if(p<l){const m=f===0?1:Math.sign(f);l=p,c={x:u.x*m,z:u.z*m}}}if(!c)return null;const d=Oh(s,i.forward,i.right,c,e,n),h=Oh(t,a.forward,a.right,{x:-c.x,z:-c.z},e,n);return{normal:c,penetration:l,pointX:(d.x+h.x)*.5,pointZ:(d.z+h.z)*.5}}function bx(s,t,e=2.1,n=.95){const i=Ex(s,t,e,n);if(!i)return{collided:!1,penetration:0,closingSpeed:0};const{normal:a,penetration:r}=i,o=Math.max(0,r-.025)*.52;s.pos.x-=a.x*o,s.pos.z-=a.z*o,t.pos.x+=a.x*o,t.pos.z+=a.z*o;const l=t.vel.x-s.vel.x,c=t.vel.z-s.vel.z,d=l*a.x+c*a.z,h=Math.max(0,-d);if(d>=0)return{collided:!0,penetration:r,closingSpeed:0};const f=(1+(h<5?.025:.07))*h/2,g=l-a.x*d,v=c-a.z*d,p=Math.hypot(g,v),m=p>1e-6?{x:g/p,z:v/p}:{x:-a.z,z:a.x},M=p>1e-6?Math.max(-f*.18,Math.min(f*.18,-p/2)):0,_=a.x*f+m.x*M,y=a.z*f+m.z*M,A=(i.pointX-s.pos.x)*.24,w=(i.pointZ-s.pos.z)*.24,b=(i.pointX-t.pos.x)*.24,C=(i.pointZ-t.pos.z)*.24;s.applyImpulse(-_,-y,A,w),t.applyImpulse(_,y,b,C);const L=Math.max(0,h-6)**2/5200;return s.addDamage(L),t.addDamage(L),{collided:!0,penetration:r,closingSpeed:h}}function Tx(s,t){return s.map(e=>({car:e,totalTime:e.retired?null:e.finished?e.finishTime:t(e)+e.penalty})).sort((e,n)=>{if(e.car.retired!==n.car.retired)return e.car.retired?1:-1;const i=e.totalTime??Number.POSITIVE_INFINITY,a=n.totalTime??Number.POSITIVE_INFINITY;return i!==a?i-a:n.car.progress-e.car.progress})}function wx(s){return s.filter(t=>!t.retired).slice().sort((t,e)=>t.position-e.position)}function Ax(s){return s.filter(t=>!t.finished&&!t.retired).slice().sort((t,e)=>t.position-e.position)[0]??null}function Rx(s,t,e){const n=wx(s);if(!n.length)return null;const i=n.findIndex(r=>r.id===t);if(i<0)return e<0?n[n.length-1]:n[0];const a=e<0?-1:1;return n[(i+a+n.length)%n.length]}const Cx=95,go=.95,Fh=24,kh=18,zh=8,Px=2,Lx=120;class Ix{scene=new Ul;cameraRig;path;circuit;theme;trackId;trackName;mode;difficulty;totalLaps;cars=[];player;phase="countdown";countdown=4.2;lightsOn=0;time=0;finishTimer=0;spectating=!1;resultSent=!1;finishNoticeSent=!1;spectateTarget=null;lastViewCar=null;acc=0;resolver;rain=null;sky;ghostVisual=null;ghostTimeMs;storedGhostFrames=null;referenceGhost=!1;onPlayerFinished;camPos=new U;playerInPit=!1;playerAtBox=!1;lastGear=1;wasInPit=!1;briefing=!0;showTiming=!0;timing=[];sessionSectorBest=[null,null,null];timingClock=0;historyClock=0;penaltiesEnabled=!0;collisionsEnabled=!0;steerSensitivity=1;control=new _x;scVisual=null;scIndex=0;scIndexF=0;scSpeed=0;scActive=!1;scLaneTimer=0;message="";messageTimer=0;suspendedFor=0;resuming=!1;endingPrev=-1;restartLeader=null;queueHeld=new Map;constructor(t){this.trackId=t.trackDef.id,this.trackName=t.trackDef.name,this.mode=t.mode,this.difficulty=t.difficulty,this.totalLaps=Math.max(1,Math.min(10,t.settings.laps)),this.theme=N2[t.settings.theme],this.onPlayerFinished=t.onPlayerFinished,this.penaltiesEnabled=t.penalties??!0,this.collisionsEnabled=t.collisions??!0,Xe().setActive(!0),this.ghostTimeMs=t.ghostTimeMs;const e=this.theme.wet,n=t.settings.tyre??"medium",i=e&&n!=="inter"&&n!=="wet"?"inter":n,a=this.theme;this.scene.background=new $t(a.sky),this.scene.fog=new Nl(a.fog,a.fogDensity),this.sky=O2(a),this.scene.add(this.sky),this.scene.add(new vd(a.hemiSky,a.hemiGround,a.hemiIntensity)),this.scene.add(new _d(a.ambient,a.ambientIntensity));const r=new Xa(a.sunColor,a.sunIntensity);r.position.set(...a.sunPos),this.scene.add(r),this.circuit=Kv(t.trackDef,t.settings,a),this.path=this.circuit.path,kd(this.path),this.scene.add(this.circuit.group),this.resolver=W2(this.path,t.settings.theme,this.circuit.pitLane),a.rain&&(this.rain=U2(),this.scene.add(this.rain.object));const o=pl(this.path,10),l=t.mode==="time"||t.mode==="qualifying";let c=0,d=1,h=[];if(!l&&t.gridOrder&&t.gridOrder.length){const f=[Zn,...$s.map(p=>Bi(p.name,p.team))],g=m2(f,t.gridOrder),v=new Map(g.map((p,m)=>[p,m]));c=v.get(Zn)??0,d=c+1,h=$s.map((p,m)=>{const M=v.get(Bi(p.name,p.team))??m;return{slot:M,grid:M+1}})}else{const f=x2(l?1:t.settings.grid??10,l);c=f.playerSlot,d=f.playerGrid,h=f.aiSlots}const u=o[c];if(this.player=this.makeCar({isPlayer:!0,name:t.livery.driverName.toUpperCase()||"YOU",team:t.livery.teamName,number:t.livery.number,livery:t.livery,maxSpeed:Cx,power:38,skill:1,slot:u,tyre:i,pitLap:1/0,pitBox:this.circuit.pitLane.boxIndex,pitSlot:0,gridPosition:d}),this.cars.push(this.player),l||$s.forEach((f,g)=>{const v=Bd(t.difficulty),p=Math.min(1.05,v*(.93+g*13%9*.018)),m=h[g]??{slot:g,grid:g+1};this.cars.push(this.makeCar({isPlayer:!1,name:f.name,team:f.team,number:f.number,livery:f.livery,maxSpeed:zd(t.difficulty)*(.994+g*7%10*9e-4),power:33,skill:p,slot:o[m.slot],tyre:this.theme.wet?"inter":g%3===0?"soft":g%3===1?"medium":"hard",pitLap:1/0,pitBox:ml(this.circuit.pitLane,g+1,this.path.count),pitSlot:g+1,gridPosition:m.grid,personality:f.personality}))}),t.mode==="time"){const f=t.ghostFrames&&t.ghostFrames.length>1?t.ghostFrames:null;if(this.referenceGhost=!f,this.storedGhostFrames=f??D2(this.path,this.ghostTimeMs==null?null:this.ghostTimeMs/1e3),this.ghostTimeMs==null){const g=this.storedGhostFrames[this.storedGhostFrames.length-1];this.ghostTimeMs=g?g.t*1e3:null}this.storedGhostFrames.length>1&&(this.ghostVisual=Ya(t.livery),this.ghostVisual.setGhost(!0),this.ghostVisual.group.visible=!1,this.scene.add(this.ghostVisual.group))}this.scVisual=Ya({number:"SC",primary:"#e8ebf1",secondary:"#161a22",accent:"#ff8a00",pattern:"twotone"}),this.scVisual.group.visible=!1,this.scene.add(this.scVisual.group),this.cameraRig=new q2(16/9),this.cameraRig.snap(this.camPosOf(this.player),this.player.phys.yaw),this.updatePositions(),this.refreshTiming(),this.applyStartLights(),this.refreshCamPos(),this.cameraRig.snap(this.camPos,this.player.phys.yaw)}camPosOf(t){return new U(t.phys.pos.x,t.visY,t.phys.pos.z)}refreshCamPos(){const t=this.viewCar;this.camPos.set(t.phys.pos.x,t.visY,t.phys.pos.z),this.spectating&&t!==this.lastViewCar&&(this.lastViewCar=t,this.cameraRig.snap(this.camPos,t.phys.yaw))}get viewCar(){return this.spectating?((!this.spectateTarget||this.spectateTarget.retired)&&(this.spectateTarget=this.pickSpectate()),this.spectateTarget??this.player):this.player}getSpectateOptions(){return this.cars.filter(t=>!t.retired).slice().sort((t,e)=>t.position-e.position).map(t=>({id:t.id,name:t.name,position:t.position,isPlayer:t.isPlayer,finished:t.finished}))}get spectateDriverId(){return this.spectateTarget?.id??null}selectSpectateDriver(t){if(!this.spectating)return!1;const e=this.cars.find(n=>n.id===t&&!n.retired);return e?(this.spectateTarget=e,this.refreshCamPos(),this.cameraRig.snap(this.camPosOf(e),e.phys.yaw),!0):!1}cycleSpectateDriver(t){if(!this.spectating)return!1;const e=Rx(this.cars,this.spectateTarget?.id??null,t);return e?this.selectSpectateDriver(e.id):!1}startSpectate(){this.spectating=!0,this.spectateTarget=this.pickSpectate(),this.cameraRig.mode=3,this.lastViewCar=null;const t=this.spectateTarget??this.player;this.refreshCamPos(),this.cameraRig.snap(this.camPosOf(t),t.phys.yaw)}pickSpectate(){return Ax(this.cars)}get fieldDone(){return this.finishTimer>Lx?!0:this.cars.every(t=>t.finished||t.retired)}liveSummary(){return{running:this.cars.filter(t=>!t.finished&&!t.retired).length,total:this.cars.length}}takeResult(t=!1){this.resultSent=!0,this.spectating=!1;const e=this.cars.some(i=>!i.finished&&!i.retired),n=!e;return this.buildResult(n,t&&e)}cruiseFinished(t,e){if(t.retired)return;const n=this.resolver.resolve(t.phys.pos,t.hint);t.hint=n.index,t.lateral=n.lateral;const i=Math.round((8+t.phys.speed*.4)/this.path.spacing),a=this.path.offsetPoint(this.path.wrap(n.index+i),0),r=Math.atan2(a.x-t.phys.pos.x,a.z-t.phys.pos.z),o=fl(r-t.phys.yaw),l=de.clamp(o*2-t.phys.yawRate*.6,-1,1),c=13,d={throttle:t.phys.speed<c-1?.45:0,brake:t.phys.speed>c+3?.4:0,steer:l,ers:!1,handbrake:!1};t.phys.step(d,n,e),t.phys.limitSpeed(c+4),this.handleWalls(t,e),t.index=n.index,t.visX=t.phys.pos.x,t.visZ=t.phys.pos.z;const h=this.path.nearest(t.phys.pos,n.index),u=this.path.sample(h.index).pos.y+this.path.bankHeight(h.index,h.lateral);t.visY+=(u-t.visY)*Math.min(1,e*12),t.visual.group.position.set(t.visX,t.visY,t.visZ),t.visual.group.rotation.order="YXZ",t.visual.group.rotation.set(-this.roadPitch(h.index,t.phys.yaw),t.phys.yaw,-this.path.bankAngleAt(h.index));const f=t.phys.wheelDistance/.37;for(const g of t.visual.wheelSpins)g.rotation.x=f;for(const g of t.visual.frontSteer)g.rotation.y=t.phys.steerSmooth*.42}makeCar(t){const e=Ya(t.livery);e.group.position.set(t.slot.pos.x,t.slot.pos.y,t.slot.pos.z),e.group.rotation.order="YXZ",e.group.rotation.set(-this.roadPitch(t.slot.index,t.slot.yaw),t.slot.yaw,0),this.scene.add(e.group);const n=new V2(t.maxSpeed,t.power);n.reset(t.slot.pos,t.slot.yaw);const i=this.path.nearest(t.slot.pos,t.slot.index).lateral;return{id:this.cars.length,isPlayer:t.isPlayer,name:t.name,team:t.team,number:t.number,color:t.livery.primary,visual:e,phys:n,ai:t.isPlayer?null:new ex(t.skill,this.cars.length,i,t.personality),hint:t.slot.index,index:t.slot.index,lateral:0,crossings:0,lapStart:0,lastLap:null,bestLap:null,sectors:[null,null,null],finished:!1,finishTime:0,position:this.cars.length+1,progress:-1+t.slot.index/this.path.count,history:[{t:0,progress:-1+t.slot.index/this.path.count}],offTrack:!1,wrongWay:0,shake:0,stuck:0,startDelay:0,visX:t.slot.pos.x,visY:t.slot.pos.y,visZ:t.slot.pos.z,lapTrace:[],traceClock:0,lapTimes:[],sectorBest:[null,null,null],sectorWorst:[null,null,null],gridPosition:t.gridPosition,pitHistory:[],stints:[{tyre:t.tyre,fromLap:1,toLap:null}],penaltyLog:[],tyre:t.tyre,nextTyre:this.theme.wet?"inter":t.tyre==="medium"?"soft":"medium",pitBox:t.pitBox,pitSlot:t.pitSlot,tyreWear:0,tyreTemp:.64,stops:0,pitService:0,pitPhase:"none",pitRequest:!1,pitExit:!1,pitLap:t.pitLap,penalty:0,offTimer:0,limitsCooldown:0,incident:0,recoveries:0,retired:!1,damage:0,restartPending:!1,offProgress:null,yellowTime:0,yellowPenalised:!1,giveBack:null,lastPlace:0}}applyStartLights(){this.circuit.startLights.forEach((t,e)=>{t.mat.color.setHex(e<this.lightsOn?16720944:3804434)})}update(t,e){if(this.briefing){this.refreshCamPos(),this.cameraRig.update(Math.min(t,.05),this.camPos,this.player.phys.yaw,0,0,null);return}e.consume("KeyC")&&this.cameraRig.cycle(),this.phase==="racing"&&e.consume("KeyR")&&this.resetPlayer(),e.consume("KeyT")&&(this.showTiming=!this.showTiming),(this.phase==="racing"||this.phase==="suspended")&&(e.consume("Digit1")?this.player.nextTyre="soft":e.consume("Digit2")?this.player.nextTyre="medium":e.consume("Digit3")?this.player.nextTyre="hard":e.consume("Digit4")?this.player.nextTyre="inter":e.consume("Digit5")&&(this.player.nextTyre="wet"));const n=Math.min(t,.05);this.acc+=n;const i=1/120;let a=0;for(;this.acc>=i&&a<8;)this.step(i,e),this.acc-=i,a++;this.refreshCamPos();const r=this.viewCar;this.cameraRig.update(n,this.camPos,r.phys.yaw,r.phys.speed,this.spectating?0:r.shake,null),this.updateGhost(),this.updatePitMarker(),this.updateAudio(e),this.rain&&this.rain.update(n,this.cameraRig.camera)}updatePitMarker(){const t=this.circuit.pitMarker,e=Math.abs(Hs(this.player.index,this.path.count,this.player.pitBox))*this.path.spacing,n=this.phase==="racing"&&!this.player.pitExit&&this.player.pitService<=0&&(this.playerInPit||e<=220);if(t.visible=n,!n)return;const i=t.userData.spinner;i&&(i.rotation.y=this.time*.85);const a=Number(t.userData.baseY??-.75);t.position.y=a+Math.sin(this.time*3.2)*.22,t.scale.setScalar(1+.045*Math.sin(this.time*5.5))}updateAudio(t){const e=Xe(),n=this.player;n.phys.gear!==this.lastGear&&(e.shift(n.phys.gear>this.lastGear),this.lastGear=n.phys.gear);const i=Math.min(1,n.phys.speed/n.phys.maxSpeed),a=t.handbrake&&n.phys.speed>4?.65:0;e.update({speed:n.phys.speed,maxSpeed:n.phys.maxSpeed,gear:n.phys.gear,throttle:this.phase==="racing"?t.throttle:0,brake:t.brake,boost:n.phys.boostActive,slip:Math.min(1,Math.abs(n.phys.steerSmooth)*i*1.7+a),offTrack:n.offTrack}),this.playerInPit!==this.wasInPit&&(e.limiter(this.playerInPit),this.wasInPit=this.playerInPit)}step(t,e){if(this.phase==="countdown"){this.countdown=Math.max(0,this.countdown-t);const i=4.2-this.countdown,a=this.lightsOn;if(this.lightsOn=Math.min(5,Math.floor(i/.7)),this.applyStartLights(),this.lightsOn>a&&Xe().countdown(!1),this.countdown<=0){const r=this.resuming;this.resuming=!1,this.phase="racing",this.lightsOn=0,this.applyStartLights(),Xe().countdown(!0);for(const o of this.cars)o.startDelay=0,o.stuck=0,o.lapStart=r?this.time:0;r?(this.control.onRestarted(),this.message="GREEN FLAG · RACE RESUMED",this.messageTimer=4):this.time=0}return}if(this.phase==="finished"&&(this.finishTimer+=t,!this.finishNoticeSent&&this.finishTimer>=Px&&(this.finishNoticeSent=!0,this.onPlayerFinished(this.buildResult(!1)))),this.resultSent)return;if(this.phase==="suspended"){this.tickSuspension(t);return}if(this.time+=t,this.messageTimer=Math.max(0,this.messageTimer-t),this.messageTimer<=0&&(this.message=""),this.updateSafetyCar(t),this.updateProgresses(),this.historyClock+=t,this.historyClock>=.4){this.historyClock=0;for(const i of this.cars)i.history.push({t:this.time,progress:i.progress}),i.history.length>900&&i.history.shift()}let n=-1/0;for(const i of this.cars)i.retired||(n=Math.max(n,i.progress));Number.isFinite(n)||(n=0);for(const i of this.cars){if(i.shake=Math.max(0,i.shake-t*2.2),i.startDelay>0){i.startDelay=Math.max(0,i.startDelay-t);continue}if(i.finished){this.phase==="finished"&&!i.retired&&this.cruiseFinished(i,t);continue}const a=this.resolver.resolve(i.phys.pos,i.hint);i.hint=a.index,i.lateral=a.lateral,i.phys.pos.y=this.path.sample(a.index).pos.y;const r=this.airFor(i);i.phys.draft=r.tow,i.phys.dirtyAir=r.dirty,!this.theme.wet&&!this.control.neutralised&&this.inDrsZone(a.index)&&this.cars.some(c=>{if(c===i||c.finished)return!1;const d=this.path.distTo(i.index,c.index);return d>0&&d<Math.max(8,i.phys.speed*1.1)})&&(i.phys.draft=Math.max(i.phys.draft,1));const o=this.controlCapFor(i,a.index);if(i.pitService>0)this.tickPitService(i,t);else{!i.isPlayer&&i.pitRequest===!1&&i.stops===0&&this.aiWantsPit(i)&&(i.pitRequest=!0,i.nextTyre=this.aiNextTyre(i)),i.isPlayer&&!i.pitRequest&&i.pitPhase==="none"&&!i.pitExit&&a.onPitLane&&a.lateral>this.circuit.pitLane.inner+.6&&-Hs(a.index,this.path.count,i.pitBox)*this.path.spacing>-uh&&(i.pitRequest=!0);const l=B2({pit:this.circuit.pitLane,count:this.path.count,spacing:this.path.spacing,index:a.index,speed:i.phys.speed,onLane:a.onPitLane,box:i.pitBox,bayMetres:this.bayHalf*this.path.spacing,state:i});let c;i.isPlayer?(c={throttle:e.throttle,brake:e.brake,steer:Math.max(-1,Math.min(1,e.steer*this.steerSensitivity)),ers:e.ers,handbrake:e.handbrake},this.difficulty==="rookie"&&this.applyRookieAssist(i,a.index,c),l.offset!==null&&this.pitSteerAssist(i,a,l.offset,c)):c=i.ai.update({path:this.path,phys:i.phys,index:i.index,lateral:a.lateral,progress:i.progress,playerProgress:this.player.progress,grip:a.grip*this.tyreGripOf(i)*(this.theme.wet?.8:1),pit:this.aiPitTarget(l),speedLimit:o,noOvertake:!this.control.overtakingAllowed(a.index,this.path.count),launch:this.time<3,leaderProgress:n,cars:this.cars.filter(m=>m.id!==i.id).map(m=>({progress:m.progress,lateral:m.lateral,speed:m.phys.speed}))},this.difficulty,t),this.time<1.2&&(c.throttle*=Math.min(1,.42+this.time*.55));const d=this.control.busy&&i.phys.speed>o,h=i.isPlayer&&this.penaltiesEnabled&&!this.control.neutralised;d&&!h&&(c.throttle=0,c.brake=Math.max(c.brake,Math.min(1,(i.phys.speed-o)/7+.2))),i.isPlayer&&this.policeYellow(i,d&&h,t),this.control.isBlue(i.id)&&i.phys.speed>14&&(c.throttle=Math.min(c.throttle,.7));const u=this.control.scPhase;(this.scActive&&u!=="in-lap"||u==="ending"&&i!==this.restartLeader)&&this.holdBehindSafetyCar(i,c);const f=i.isPlayer&&this.difficulty==="rookie"?1.06:1,g=this.tyreGripOf(i),v=i.phys.step(c,{...a,grip:Math.min(1.12,a.grip*f*g)},t),p=i.phys.topSpeed*Qv(Ae[i.tyre],i.tyreWear);i.phys.speed>p&&i.phys.limitSpeed(p),this.applyPitLimit(i,a),l.cap!==null&&i.phys.limitSpeed(l.cap),this.wearTyres(i,a,t),l.hold&&this.beginPitService(i,a),i.isPlayer&&(this.playerInPit=a.onPitLane,this.playerAtBox=a.onPitLane&&i.pitRequest&&this.atPitBox(i,a.index),i.pitExit&&!gn(this.circuit.pitLane,a.index,this.path.count)&&(i.pitExit=!1)),this.handleWalls(i,t),this.trackCar(i,a.index,v),i.offTrack=v.offTrack,i.isPlayer&&this.applyTrackLimits(i,t),i.shake=Math.max(i.shake,v.wall?1:0,v.offTrack?.5:v.kerb?.28:0),i.phys.damage>=1&&this.retire(i),i.isPlayer||(this.tickReliability(i,t),i.phys.speed<1.2&&!i.finished&&!a.onPitLane&&this.time>4?i.stuck+=t*(this.queueHeld.get(i.id)??1):i.stuck=0,i.stuck>4&&(i.recoveries++,i.stuck=0,i.recoveries>=3||i.phys.damage>.85?this.retire(i):this.recoverCar(i)))}}this.resolveCarCollisions(),this.updateControl(t);for(const i of this.cars){if(i.retired)continue;const a=this.path.sample(i.index);i.phys.vel.x*a.tangent.x+i.phys.vel.z*a.tangent.z<-2&&i.phys.speed>3?i.wrongWay+=t:i.wrongWay=Math.max(0,i.wrongWay-t*3),i.visX=i.phys.pos.x,i.visZ=i.phys.pos.z;const o=this.path.nearest(i.phys.pos,i.index),c=this.path.sample(o.index).pos.y+this.path.bankHeight(o.index,o.lateral);i.visY+=(c-i.visY)*Math.min(1,t*20),i.visual.group.position.set(i.visX,i.visY,i.visZ),i.visual.group.rotation.order="YXZ",i.visual.group.rotation.set(-this.roadPitch(o.index,i.phys.yaw),i.phys.yaw,-this.path.bankAngleAt(o.index));const d=i.phys.wheelDistance/.37;for(const h of i.visual.wheelSpins)h.rotation.x=d;for(const h of i.visual.frontSteer)h.rotation.y=i.phys.steerSmooth*.42}this.timingClock+=t,this.timingClock>=2&&(this.timingClock=0,this.refreshTiming()),this.recordGhostTrace(t)}roadPitch(t,e){return this.path.roadPitch(t,e)}inDrsZone(t){const e=this.path.count;for(const n of this.path.drsZones){const i=(n.end-n.start+e)%e;if((t-n.start+e)%e<=i)return!0}return!1}airFor(t){if(t.phys.speed<kh)return{tow:0,dirty:0};let e=0,n=0;for(const i of this.cars){if(i===t||i.finished||i.phys.speed<kh)continue;const a=this.path.distTo(t.index,i.index);if(a<1||a>Fh)continue;const r=Math.abs(i.lateral-t.lateral);if(!(r>5)){if(a>=2.5){const o=(1-(a-2.5)/(Fh-2.5))*Math.max(.25,1-r/5);e=Math.max(e,o)}if(a<9&&r<3.4){const o=(1-a/9)*(1-r/3.4)*1.15;n=Math.max(n,o)}}}return{tow:Math.min(1,e),dirty:Math.min(1,n)}}wearTyres(t,e,n){const i=Ae[t.tyre],a=Math.min(1,t.phys.speed/Math.max(10,t.phys.maxSpeed)),r=Math.min(1.4,t.phys.lateralLoad),o=e2({lateralLoad:r,wheelspin:t.phys.wheelspin,locking:t.phys.locking,wet:this.theme.wet,speedRatio:a});t.tyreTemp=s2(t.tyreTemp,o,n,5);const l=t.ai?t.ai.tyreWearFactor:.94+.18*Math.min(1,r),c={lateralLoad:r,wheelspin:t.phys.wheelspin,locking:t.phys.locking,temperature:t.tyreTemp,offTrack:!e.onTrack,kerb:e.onKerb,wet:this.theme.wet,damage:t.phys.damage,style:l};t.tyreWear=i2(t.tyreWear,i,c,n)}aiWantsPit(t){if(t.isPlayer||t.stops>0||gn(this.circuit.pitLane,t.index,this.path.count))return!1;const e=Math.max(0,t.crossings-1);if(e>=this.totalLaps-1)return!1;const n=this.totalLaps-e;return e+1>=t.pitLap||t.tyreWear>.82&&n>=3}aiPitTarget(t){return t.cap===null&&t.offset===null?null:{offset:t.offset??void 0,targetSpeed:t.cap??pi}}pitApproach(){const t=this.player;if(t.finished||t.retired)return"";const e=this.path.count,a=((this.circuit.pitLane.entry-t.index)%e+e)%e*this.path.spacing,r=t.tyreWear>.72;return a>150?r&&!t.pitExit&&this.totalLaps>1?`PIT WINDOW OPEN · TYRES ${Math.round(t.tyreWear*100)}% WORN · 1-5 SELECTS TYRE`:"":r?`PIT ENTRY IN ${Math.round(a)} M · KEEP RIGHT · PIT WINDOW OPEN`:`PIT ENTRY IN ${Math.round(a)} M · KEEP RIGHT`}applyPitLimit(t,e){e.onPitLane&&(e.lateral<this.circuit.pitLane.inner-.1||t.phys.speed>pi&&t.phys.limitSpeed(pi))}get bayHalf(){return Math.max(3,Math.round(uh/this.path.spacing))}atPitBox(t,e){return Math.abs(Hs(e,this.path.count,t.pitBox))<=this.bayHalf}pitSteerAssist(t,e,n,i){const a=Math.round((6+t.phys.speed*.3)/this.path.spacing),r=this.path.offsetPoint(this.path.wrap(e.index+a),n),o=Math.atan2(r.x-t.phys.pos.x,r.z-t.phys.pos.z),l=fl(o-t.phys.yaw),c=de.clamp(l*2.2-t.phys.yawRate*.5,-1,1);i.steer=de.clamp(i.steer*.28+c*.72,-1,1)}beginPitService(t,e){t.pitService>0||!this.atPitBox(t,e.index)||t.phys.speed>2.2||(t.phys.halt(),t.pitService=ch,t.pitPhase="service",t.pitRequest=!1,t.isPlayer&&Xe().pitStop())}tickPitService(t,e){if(t.phys.halt(),t.pitService=Math.max(0,t.pitService-e),t.pitService>0)return;const n=t.tyre,i=t.nextTyre,a=Math.min(this.totalLaps,Math.max(1,t.crossings));t.tyre=i,t.tyreWear=0,t.tyreTemp=.64,t.stops++,t.pitHistory.push({lap:a,from:n,to:i,serviceTime:ch,raceTime:this.time});const r=t.stints[t.stints.length-1];r&&(r.toLap=a),t.stints.push({tyre:i,fromLap:a,toLap:null}),t.pitExit=!0,t.pitPhase="out",t.isPlayer?Xe().pitDone():t.nextTyre=this.aiNextTyre(t)}aiNextTyre(t){if(this.theme.wet)return"inter";const e=this.totalLaps-Math.max(0,t.crossings-1);return e>=4?"hard":e>=2?"medium":"soft"}tyreGripOf(t){const e=Ae[t.tyre];return Jv(e,t.tyreWear)*jv(e,this.theme.wet)}applyRookieAssist(t,e,n){let i=0;for(let a=1;a<=10;a++){const r=this.path.sample(e+Math.round(a*12/this.path.spacing));i=Math.max(i,Math.abs(r.curvature))}if(i>.004){const a=Math.sqrt(22/i);t.phys.speed>a*1.08&&(n.brake=Math.max(n.brake,.22),n.throttle=0)}t.offTrack&&(n.throttle=Math.min(n.throttle,.75))}handleWalls(t,e){const n=this.path.nearest(t.phys.pos,t.hint),i=this.path.sample(n.index),a=Math.sign(n.lateral)||1,r=this.resolver.barrierOffsetAt(n.index,a)-go,l=Math.abs(n.lateral)-r;if(l>0){t.phys.pos.x-=i.right.x*a*l,t.phys.pos.z-=i.right.z*a*l;const c=t.phys.vel.x*i.right.x+t.phys.vel.z*i.right.z;if(c*a>0){t.phys.vel.x-=i.right.x*c*1.25,t.phys.vel.z-=i.right.z*c*1.25;const d=Math.max(.45,1-(.3+Math.abs(c)*1.2)*e);t.phys.vel.multiplyScalar(d);const h=Math.abs(c);if(h>6){t.phys.addDamage(Math.max(0,h-6)/240);const u=i.right.x+i.right.z>=0?1:-1;t.phys.yawRate=de.clamp(t.phys.yawRate+u*Math.min(.5,h*.02),-2.4,2.4)}t.shake=Math.min(1,t.shake+(t.isPlayer?Math.min(1,.35+Math.abs(c)*.14):.35)),t.isPlayer&&Xe().impact(.35+Math.abs(c)*.14),h>9&&this.control.notifyCollision(h,n.index)}}this.handlePitWall(t,n,e)}handlePitWall(t,e,n){const i=this.circuit.pitLane;if(!Nd(i,e.index,this.path.count))return;const a=e.lateral-i.inner;if(Math.abs(a)>=go)return;const r=this.path.sample(e.index),o=a>=0?1:-1,l=i.inner+o*go-e.lateral;t.phys.pos.x+=r.right.x*l,t.phys.pos.z+=r.right.z*l;const c=t.phys.vel.x*r.right.x+t.phys.vel.z*r.right.z;if(c*o<0){t.phys.vel.x-=r.right.x*c*1.15,t.phys.vel.z-=r.right.z*c*1.15;const d=Math.max(.5,1-(.25+Math.abs(c)*1.1)*n);t.phys.vel.multiplyScalar(d),t.shake=Math.min(1,t.shake+(t.isPlayer?.35:.25)),t.isPlayer&&Xe().impact(.3+Math.abs(c)*.12)}}applyTrackLimits(t,e){y2(t,this.penaltiesEnabled,this.phase==="racing",t.offTrack,t.phys.speed,t.progress,t.position,e)&&(t.penalty+=5,t.penaltyLog.push({reason:"TRACK LIMITS · GAINED ADVANTAGE",seconds:5}),t.limitsCooldown=3,this.message=`${t.name} · 5s PENALTY · GAINED ADVANTAGE`,this.messageTimer=4)}gapAhead(t,e){const n=this.path.count;let i=(e-t+n)%n;return i>n/2&&(i-=n),i*this.path.spacing}leader(){let t=this.player;for(const e of this.cars)e.finished||e.progress>t.progress&&(t=e);return t}updateControl(t){for(const e of this.cars){if(e.finished){this.control.setBlue(e.id,!1);continue}let n=!1;for(const i of this.cars){if(i===e||i.finished||i.progress-e.progress<.9)continue;const a=this.gapAhead(e.index,i.index);if(a>-320&&a<-2){n=!0;break}}this.control.setBlue(e.id,n)}this.mode!=="time"&&this.mode!=="qualifying"&&this.control.update(t,this.cars.map(e=>({id:e.id,index:e.index,speed:e.phys.speed,progress:e.progress,offTrack:e.offTrack,onTrack:!e.offTrack,inPit:e.isPlayer?this.playerInPit:gn(this.circuit.pitLane,e.index,this.path.count),retired:e.retired,finished:e.finished,damage:e.phys.damage})),{count:this.path.count,lapsLeft:this.totalLaps-Math.max(0,this.player.crossings-1),racing:this.phase==="racing",raceTime:this.time,spacing:this.path.spacing,queueFormed:this.queueFormed()});for(const e of this.control.takeEvents())e==="green"||e==="sc-ended"||(e.kind==="red-flag"?(this.message="RED FLAG · SLOW DOWN · RETURN TO PIT LANE",this.messageTimer=6,Xe().impact(.4)):e.kind==="vsc"&&(this.message=e.on?"VIRTUAL SAFETY CAR · STAY UNDER THE LIMIT":"VSC ENDED · GREEN",this.messageTimer=4));this.control.redSlowDone&&this.suspendRace(),!this.control.neutralised&&this.queueHeld.size&&this.queueHeld.clear(),this.policeOvertake(t)}controlCapFor(t,e){const n=t.phys.maxSpeed;return this.control.scPhase==="ending"&&t===this.restartLeader?(this.path.count-e)*this.path.spacing>260?n*.5:n:this.control.speedFactorAt(e,this.path.count)*n}queueFormed(){if(!this.scActive)return!1;const t=this.leader(),e=this.cars.filter(r=>!r.retired&&!r.finished&&r.progress>t.progress-.9&&!gn(this.circuit.pitLane,r.index,this.path.count)).sort((r,o)=>o.progress-r.progress);let n=this.scIndex,i=95,a=0;for(const r of e){if(r.offTrack||r.phys.speed<2)continue;const o=this.gapAhead(r.index,n);if(o>i||o<-12){a++;continue}n=r.index,i=70}return a<=1}policeYellow(t,e,n){if(!e||this.phase!=="racing"){t.yellowTime=0,this.control.zoneAt(t.index,this.path.count)||(t.yellowPenalised=!1);return}t.yellowTime+=n,t.yellowTime>.4&&this.messageTimer<1&&(this.message="YELLOW FLAG · LIFT",this.messageTimer=1.2),t.yellowTime>1.6&&!t.yellowPenalised&&(t.yellowPenalised=!0,t.penalty+=5,t.penaltyLog.push({reason:"YELLOW FLAG · SPEEDING",seconds:5}),this.message=`${t.name} · 5s PENALTY · IGNORED YELLOW FLAG`,this.messageTimer=4)}policeOvertake(t){const e=this.player;if(!this.penaltiesEnabled||this.phase!=="racing"||e.finished){e.giveBack=null,e.lastPlace=e.position;return}if(e.giveBack)e.giveBack.timer-=t,e.position>=e.giveBack.place?(e.giveBack=null,this.message="POSITION RETURNED",this.messageTimer=2.5):e.giveBack.timer<=0&&(e.giveBack=null,e.penalty+=5,e.penaltyLog.push({reason:"OVERTAKING UNDER FLAG",seconds:5}),this.message=`${e.name} · 5s PENALTY · OVERTAKING UNDER FLAG`,this.messageTimer=4);else if(e.lastPlace>0&&e.position<e.lastPlace&&!this.control.overtakingAllowed(e.index,this.path.count)){const n=this.cars.find(a=>a.position===e.position+1);!n||n.retired||n.finished||n.phys.speed<6||gn(this.circuit.pitLane,n.index,this.path.count)||this.playerInPit||(e.giveBack={place:e.lastPlace,timer:8},this.message="NO OVERTAKING · GIVE THE POSITION BACK",this.messageTimer=5)}e.lastPlace=e.position}updateSafetyCar(t){const e=this.control;if(!this.scActive&&e.scPhase==="deploying"){const l=this.leader();this.scIndexF=l.index+Math.round(55/this.path.spacing),this.scIndex=this.path.wrap(Math.round(this.scIndexF)),this.scSpeed=Math.max(10,l.phys.speed*.45),this.scActive=!0,this.scLaneTimer=0,this.scVisual&&(this.scVisual.group.visible=!0),this.message="SAFETY CAR DEPLOYED · NO OVERTAKING",this.messageTimer=5}if(e.scPhase==="ending"){const l=this.leader();this.restartLeader=l;const c=this.path.count,d=this.endingPrev>=0&&this.endingPrev-l.index>c/2;this.endingPrev=l.index,(d||e.scTimer>45)&&(this.endSafetyCar(),this.message="GREEN FLAG · RACING",this.messageTimer=3);return}if(!this.scActive)return;let n=0;for(let l=1;l<=12;l++){const c=this.path.sample(this.scIndex+Math.round(l*8/this.path.spacing));n=Math.max(n,Math.abs(c.curvature))}const i=n>.002?Math.sqrt(15/n):99,a=e.scPhase==="in-lap"?de.clamp(i,14,42):de.clamp(i,12,28);this.scSpeed=Math.max(0,this.scSpeed+Math.max(-7*t,Math.min(3*t,a-this.scSpeed))),this.scIndexF+=this.scSpeed*t/this.path.spacing;const r=this.path.count;this.scIndexF=(this.scIndexF%r+r)%r,this.scIndex=this.path.wrap(Math.round(this.scIndexF));const o=this.path.sample(this.scIndex);if(this.scVisual){const l=this.scVisual.group;l.position.set(o.pos.x,o.pos.y+.02,o.pos.z),l.rotation.order="YXZ",l.rotation.set(-this.roadPitch(this.scIndex,Math.atan2(o.tangent.x,o.tangent.z)),Math.atan2(o.tangent.x,o.tangent.z),-this.path.bankAngleAt(this.scIndex));for(const c of this.scVisual.wheelSpins)c.rotation.x+=this.scSpeed*t/.37}if(e.scPhase==="deploying"&&e.scTimer>2.5&&e.markLeading(),e.scPhase==="in-lap"){this.scLaneTimer+=t;const l=this.gapAhead(this.scIndex,this.circuit.pitLane.entry);(this.scLaneTimer>.5&&l<=0&&l>-90||this.scLaneTimer>70)&&(this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1),this.endingPrev=-1,e.scPulledIn(),this.message="SAFETY CAR IN · GREEN AT THE LINE",this.messageTimer=5)}}endSafetyCar(){this.scActive=!1,this.scIndexF=0,this.endingPrev=-1,this.restartLeader=null,this.scVisual&&(this.scVisual.group.visible=!1),this.control.scEnded()}holdBehindSafetyCar(t,e){const n=this.control.scPhase==="ending";if(t.offTrack){this.queueHeld.delete(t.id);return}let i=1/0,a=99;if(this.scActive){const l=this.gapAhead(t.index,this.scIndex);l>-8&&l<160&&(i=l)}for(const l of this.cars){if(l===t||l.finished||l.retired||l.offTrack||Math.abs(l.lateral-t.lateral)>5.5)continue;const c=this.gapAhead(t.index,l.index);c>1.5&&c<i&&(i=c,a=l.phys.speed)}if(!Number.isFinite(i))return;const r=t.phys.speed;i<22&&r<4?this.queueHeld.set(t.id,a>1.5?0:.35):this.queueHeld.delete(t.id);const o=n?7+r*.28:10+r*.5;if(i<o){const l=1-Math.max(0,i)/o;i<o*.55&&r>3?(e.throttle=0,e.brake=Math.max(e.brake,Math.min(1,.1+l*.95))):e.throttle=Math.min(e.throttle,.5)}i<3&&r>this.scSpeed+2&&!n&&t.phys.limitSpeed(Math.max(this.scSpeed,r-.07))}suspendRace(){if(this.phase==="racing"){this.phase="suspended",this.suspendedFor=0,this.resuming=!1,this.scActive=!1,this.restartLeader=null,this.scVisual&&(this.scVisual.group.visible=!1),this.control.scPhase="none",this.control.onRedStopped();for(const t of this.cars)if(!t.finished){if(!t.isPlayer&&t.phys.damage>.7){this.retire(t);continue}t.phys.halt(),t.phys.steerSmooth=0,t.stuck=0,t.incident=0,t.pitService=0,t.pitPhase="none",t.pitRequest=!1,t.giveBack=null,t.phys.damage*=.25}this.playerInPit=!1,this.playerAtBox=!1,this.message="RED FLAG · RACE SUSPENDED · PICK YOUR TYRES (1-5)",this.messageTimer=8,Xe().impact(.6)}}tickSuspension(t){this.suspendedFor+=t;for(const e of this.cars)e.finished||e.phys.halt();this.suspendedFor>zh&&!this.resuming&&this.gridRestart()}gridRestart(){const t=this.cars.filter(n=>!n.retired&&!n.finished).sort((n,i)=>i.progress-n.progress),e=pl(this.path,10);t.forEach((n,i)=>{const a=e[Math.min(i,e.length-1)];n.phys.reset(a.pos,a.yaw),n.hint=a.index,n.index=a.index,n.lateral=0,n.crossings=Math.max(1,n.crossings),n.restartPending=!0,n.lapStart=this.time,n.sectors=[null,null,null],n.lapTrace=[],n.history=[{t:this.time,progress:n.progress}],n.pitService=0,n.pitExit=!1,n.pitPhase="none",n.pitRequest=!1,n.stuck=0,n.incident=0,n.offTimer=0,n.offProgress=null,n.giveBack=null,n.lastPlace=0,n.yellowTime=0,n.yellowPenalised=!1,n.tyre=n.isPlayer?n.nextTyre:this.aiNextTyre(n),n.tyreWear=0,n.tyreTemp=.64,n.isPlayer||(n.nextTyre=this.aiNextTyre(n),n.pitLap=1/0),n.visual.group.position.copy(a.pos),n.visual.group.rotation.order="YXZ",n.visual.group.rotation.set(-this.roadPitch(a.index,a.yaw),a.yaw,0)}),this.playerInPit=!1,this.playerAtBox=!1,this.updatePositions(),this.refreshTiming(),this.refreshCamPos(),this.cameraRig.snap(this.camPosOf(this.player),this.player.phys.yaw),this.phase="countdown",this.resuming=!0,this.suspendedFor=0,this.countdown=4.2,this.lightsOn=0,this.applyStartLights(),this.message="RESTART · GRID FORMATION",this.messageTimer=4}tickReliability(t,e){if(this.phase!=="racing"||t.retired||!t.ai)return;const n=(1-t.ai.reliability)*.02*(1+t.phys.damage*6)*e;Math.random()<n&&(t.phys.addDamage(1),this.message=`${t.name} · MECHANICAL FAILURE`,this.messageTimer=4,this.control.forget(t.id))}retire(t){if(t.retired)return;t.retired=!0,t.finished=!0,t.finishTime=Number.POSITIVE_INFINITY,t.phys.vel.set(0,0,0),t.phys.speed=0,t.phys.yawRate=0;const e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=e.lateral>=0?1:-1,a=this.path.halfWidth+3.4;t.phys.pos.set(n.pos.x+n.right.x*i*a,n.pos.y,n.pos.z+n.right.z*i*a),t.visual.group.position.set(t.phys.pos.x,t.visY,t.phys.pos.z),this.control.forget(t.id),this.message=t.isPlayer?"RETIRED · DNF":`${t.name} · RETIRED`,this.messageTimer=4,t.isPlayer&&(this.phase="finished",this.finishTimer=0,this.resultSent=!1,this.control.finish(),this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1))}setPenalties(t){this.penaltiesEnabled=t,t||(this.player.offTimer=0)}setCollisions(t){this.collisionsEnabled=t}setSteerSensitivity(t){this.steerSensitivity=Math.max(.3,Math.min(2,t))}resolveCarCollisions(){if(this.collisionsEnabled)for(let t=0;t<this.cars.length;t++){const e=this.cars[t];if(e.finished)continue;const n=gn(this.circuit.pitLane,e.index,this.path.count);for(let i=t+1;i<this.cars.length;i++){const a=this.cars[i];if(a.finished)continue;const r=gn(this.circuit.pitLane,a.index,this.path.count);if((n||r)&&(Math.abs(e.lateral-a.lateral)>2.2||e.pitService>0||a.pitService>0))continue;const o=a.phys.pos.x-e.phys.pos.x,l=a.phys.pos.z-e.phys.pos.z;if(o*o+l*l>7.2*7.2)continue;const c=bx(e.phys,a.phys);if(c.collided&&c.closingSpeed>6){const d=c.closingSpeed,h=Math.min(1,d/22);e.shake=Math.max(e.shake,h),a.shake=Math.max(a.shake,h),(e.isPlayer||a.isPlayer)&&(this.player.shake=Math.max(this.player.shake,Math.min(1,.3+d/18)),Xe().impact(Math.min(1,.2+d/20))),this.control.notifyCollision(d,e.index)}}}}trackCar(t,e,n){const i=this.path.count,a=t.index,r=e,o=g2(a,r,i);if(t.progress+=o.signed*this.path.spacing/this.path.length,o.crossedLine){if(t.restartPending)t.restartPending=!1,t.lapStart=this.time;else{if(t.crossings++,t.crossings>1){const c=this.time-t.lapStart;t.lastLap=c,t.lapTimes.push(c),(!t.bestLap||c<t.bestLap)&&(t.bestLap=c);const d=t.sectors[1]!=null?Math.max(0,c-t.sectors[1]):c;this.recordSector(t,2,d),t.isPlayer&&this.onPlayerLap(c,t)}t.lapStart=this.time,v2(t.crossings,this.totalLaps)&&(t.finished=!0,t.finishTime=this.time+t.penalty,t.isPlayer&&(this.phase="finished",this.finishTimer=0,t.visual.group.visible=!0,this.control.finish(),this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1),this.message="CHEQUERED FLAG",this.messageTimer=6))}t.sectors=[null,null,null],t.lapTrace=[],t.traceClock=0}for(let c=0;c<2;c++)if(o.crossedSectors[c]){const d=this.time-t.lapStart,h=d-(c>0?t.sectors[c-1]??0:0);t.sectors[c]=d,h>0&&this.recordSector(t,c,h)}t.index=r,this.updatePositions()}recordSector(t,e,n){if(!Number.isFinite(n)||n<=0)return;const i=t.sectorBest[e];(i==null||n<i)&&(t.sectorBest[e]=n);const a=t.sectorWorst[e];(a==null||n>a)&&(t.sectorWorst[e]=n);const r=this.sessionSectorBest[e];(r==null||n<r)&&(this.sessionSectorBest[e]=n)}onPlayerLap(t,e){if(this.mode==="time"){const n=this.ghostTimeMs;(!n||t*1e3<n)&&e.lapTrace.length>8&&(nv(this.trackId,e.lapTrace),this.ghostTimeMs=t*1e3,this.storedGhostFrames=e.lapTrace,this.referenceGhost=!1)}e.sectors[2]=t}recordGhostTrace(t){if(this.mode!=="time"||this.phase!=="racing")return;const e=this.player;if(e.finished||(e.traceClock+=t,e.traceClock<.04))return;e.traceClock=0;const n=this.path.sample(e.index);e.lapTrace.push({t:this.time-e.lapStart,x:e.phys.pos.x,y:n.pos.y,z:e.phys.pos.z,yaw:e.phys.yaw}),e.lapTrace.length>4e3&&e.lapTrace.shift()}updateGhost(){if(!this.ghostVisual)return;const t=this.storedGhostFrames;if(!t||t.length<2||this.phase!=="racing"){this.ghostVisual.group.visible=!1;return}const e=this.time-this.player.lapStart;if(e>t[t.length-1].t+.1){this.ghostVisual.group.visible=!1;return}let n=0,i=t.length-1;for(;n<i-1;){const c=n+i>>1;t[c].t<=e?n=c:i=c}const a=t[n],r=t[i],o=Math.max(0,Math.min(1,(e-a.t)/Math.max(.001,r.t-a.t)));let l=r.yaw-a.yaw;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;this.ghostVisual.group.position.set(a.x+(r.x-a.x)*o,a.y+(r.y-a.y)*o,a.z+(r.z-a.z)*o),this.ghostVisual.group.rotation.y=a.yaw+l*o,this.ghostVisual.group.visible=!0}updateProgresses(){this.updatePositions()}updatePositions(){[...this.cars].sort((e,n)=>e.retired&&n.retired?n.progress-e.progress:e.retired?1:n.retired?-1:e.finished&&n.finished?e.finishTime-n.finishTime:e.finished?-1:n.finished?1:n.progress-e.progress).forEach((e,n)=>{e.position=n+1})}resetPlayer(){const t=this.player,e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=de.clamp(e.lateral,-this.path.halfWidth*.6,this.path.halfWidth*.6),a=new U(n.pos.x+n.right.x*i,n.pos.y,n.pos.z+n.right.z*i);t.phys.reset(a,Math.atan2(n.tangent.x,n.tangent.z)),t.hint=e.index,t.index=e.index,t.shake=0,this.cameraRig.snap(this.camPosOf(t),t.phys.yaw)}recoverCar(t){const e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=de.clamp(e.lateral,-this.path.halfWidth*.5,this.path.halfWidth*.5);t.phys.reset(new U(n.pos.x+n.right.x*i,n.pos.y,n.pos.z+n.right.z*i),Math.atan2(n.tangent.x,n.tangent.z)),t.hint=e.index,t.index=e.index}hudFlagState(){const t=this.control,e=this.spectating?this.viewCar:this.player;if(t.flag!=="yellow"&&t.flag!=="double-yellow")return{flag:t.flag,sector:1};if(t.neutralised)return{flag:t.flag,sector:t.zones[0]?.sector??1};const n=Math.round(300/this.path.spacing),i=t.zoneAt(e.index,this.path.count)??t.zoneAt(e.index+n,this.path.count);return i?{flag:i.level,sector:i.sector}:{flag:"green",sector:1}}getHudState(){const t=this.player,e=this.spectating?this.viewCar:t,n=this.hudFlagState(),i=e.bestLap??(this.ghostTimeMs?this.ghostTimeMs/1e3:null);return{position:e.position,total:this.cars.length,lap:Math.min(this.totalLaps,Math.max(1,e.crossings)),totalLaps:this.totalLaps,lapTime:this.phase==="countdown"?0:this.time-e.lapStart,bestLap:i,lastLap:e.lastLap,speed:e.phys.speed*3.6,gear:e.phys.gear,ers:e.phys.boost,boostActive:e.phys.boostActive,countdown:this.countdown,lightsOn:this.lightsOn,phase:this.phase,offTrack:e.offTrack,penalty:e.penalty,flag:n.flag,flagSector:n.sector,redCountdown:this.phase==="suspended"?Math.max(0,zh-this.suspendedFor):0,scActive:this.scActive,scPhase:this.control.scPhase,blueFlag:this.control.isBlue(e.id),raceMessage:this.message,limitsWarning:this.phase==="racing"&&e.offTrack&&e.offTimer>.9,tow:e.phys.draft,dirtyAir:e.phys.dirtyAir,wrongWay:e.wrongWay>.55,sectors:e.sectors,sectorSplits:[0,1,2].map(a=>{const r=e.sectors[a];if(r==null)return null;const o=a>0?e.sectors[a-1]:0;return o==null?null:Math.max(0,r-o)}),sectorBest:e.sectorBest.slice(),sessionSectorBest:this.sessionSectorBest.slice(),tyre:Ae[e.tyre],nextTyre:Ae[e.nextTyre],timing:this.timing,showTiming:this.showTiming,tyreWear:e.tyreWear,stops:e.stops,pitMessage:t.pitService>0?`FITTING ${Ae[t.nextTyre].label} · ${t.pitService.toFixed(1)}`:this.playerAtBox?"STOP IN BOX":this.playerInPit?`PIT LANE · LIMITER ${Math.round(pi*3.6)}`:this.pitApproach(),pit:{inLane:this.playerInPit,atBox:this.playerAtBox,serving:t.pitService>0,box:t.pitSlot+1,toBox:this.playerInPit?Math.max(0,-Hs(t.index,this.path.count,t.pitBox)*this.path.spacing):0},cars:this.cars.map(a=>({x:a.visX,z:a.visZ,yaw:a.phys.yaw,color:a.color,isPlayer:a.isPlayer||this.spectating&&a===e})),message:this.phase==="finished"?this.player.retired?"RETIRED · DNF":this.spectating?"SPECTATING · FIELD STILL RUNNING":"CHEQUERED FLAG":this.message||(this.mode==="time"?i?`${this.referenceGhost?"PACE GHOST":"GHOST"} ${pn(i)}`:"NO GHOST YET":this.mode==="qualifying"?"QUALIFYING · BEST LAP SETS THE GRID":"")}}buildQualifyingResult(){const t=this.player,e=Sx({name:t.name,team:t.team,number:t.number,bestLap:t.bestLap},this.path.length,this.difficulty),n=t.lapTimes.slice(),i=e.map((r,o)=>({name:r.name,team:r.team,number:r.number,isPlayer:r.isPlayer,position:o+1,laps:r.isPlayer?n.length:this.totalLaps,bestLap:r.bestLap,totalTime:r.bestLap,finished:r.bestLap!=null,penalty:0,retired:!1,disqualified:!1,lapTimes:r.isPlayer?n:[],bestSectors:r.isPlayer?t.sectorBest.slice():[null,null,null],worstSectors:r.isPlayer?t.sectorWorst.slice():[null,null,null],gridPosition:o+1,positionsGained:0,pitStops:r.isPlayer?t.pitHistory.map(l=>({...l})):[],stints:r.isPlayer?t.stints.map(l=>({tyre:l.tyre,fromLap:l.fromLap,toLap:l.toLap??Math.max(1,n.length)})):[],penalties:r.isPlayer?t.penaltyLog.map(l=>({...l})):[]})),a=e[0]?.bestLap??null;return{trackId:this.trackId,trackName:this.trackName,mode:this.mode,difficulty:this.difficulty,laps:this.totalLaps,standings:i,bestLap:t.bestLap,fastestLap:a!=null?{name:e[0].name,time:a}:null,playerFinished:t.bestLap!=null,provisional:!1,earlyFinalized:!1}}buildResult(t=!0,e=!1){if(this.mode==="qualifying")return this.buildQualifyingResult();const n=Tx(this.cars,l=>this.projectFinish(l)),i=new Map([...n].sort((l,c)=>{if(l.car.retired!==c.car.retired)return l.car.retired?1:-1;const d=l.totalTime===null?Number.POSITIVE_INFINITY:l.totalTime-l.car.penalty,h=c.totalTime===null?Number.POSITIVE_INFINITY:c.totalTime-c.car.penalty;return d!==h?d-h:c.car.progress-l.car.progress}).map(({car:l},c)=>[l,c+1])),a=n.map(({car:l,totalTime:c},d)=>({name:l.name,team:l.team,number:l.number,isPlayer:l.isPlayer,position:d+1,positionBeforePenalty:i.get(l)??d+1,laps:Math.max(0,l.crossings-1),bestLap:l.bestLap,totalTime:l.retired?null:c,finished:l.finished&&!l.retired,penalty:l.penalty,retired:l.retired,disqualified:!1,lapTimes:l.lapTimes.slice(),bestSectors:l.sectorBest.slice(),worstSectors:l.sectorWorst.slice(),gridPosition:l.gridPosition,positionsGained:l.gridPosition-(d+1),pitStops:l.pitHistory.map(h=>({...h})),stints:l.stints.map(h=>({tyre:h.tyre,fromLap:h.fromLap,toLap:h.toLap??Math.max(1,l.lapTimes.length)})),penalties:l.penaltyLog.map(h=>({...h}))}));let r=null;for(const l of this.cars)l.bestLap&&(!r||l.bestLap<r.time)&&(r={name:l.name,time:l.bestLap});const o=this.player;return t&&o.bestLap&&tv(this.trackId,o.bestLap*1e3),{trackId:this.trackId,trackName:this.trackName,mode:this.mode,difficulty:this.difficulty,laps:this.totalLaps,standings:a,bestLap:o.bestLap,fastestLap:r,playerFinished:o.finished&&!o.retired,provisional:!t,earlyFinalized:e}}setPaused(t){Xe().setPaused(t)}setBriefing(t){this.briefing=t,this.acc=0,Xe().setPaused(t)}setStartTyre(t){this.phase==="countdown"&&(this.player.tyre=t,this.player.tyreWear=0,this.player.tyreTemp=.64,this.player.stints.length&&(this.player.stints[0].tyre=t))}projectFinish(t){const e=Math.max(0,this.totalLaps-t.progress)*this.path.length,n=t.lastLap?this.path.length/t.lastLap:Math.max(20,t.phys.speed);return this.time+e/Math.max(15,n)}gapTo(t,e){const n=(t.progress-e.progress)*this.path.length;if(n<=.5)return 0;const i=t.history;for(let r=i.length-1;r>0;r--){const o=i[r-1],l=i[r];if(o.progress<=e.progress&&e.progress<=l.progress){const c=(e.progress-o.progress)/Math.max(1e-9,l.progress-o.progress);return Math.max(0,this.time-(o.t+(l.t-o.t)*c))}}const a=t.lastLap?this.path.length/t.lastLap:Math.max(15,t.phys.speed);return n/Math.max(15,a)}refreshTiming(){const t=[...this.cars].sort((e,n)=>e.position-n.position);this.timing=t.map((e,n)=>{const i=n>0?t[n-1]:null;let a=null,r=0;if(i){const o=(i.progress-e.progress)*this.path.length;r=Math.max(0,Math.floor(o/this.path.length)),r||(a=this.gapTo(i,e))}return{position:e.position,name:e.name,number:e.number,isPlayer:e.isPlayer,gap:a,lapped:r,lastLap:e.lastLap,bestLap:e.bestLap,tyre:e.tyre,stops:e.stops,penalty:e.penalty,finishTime:e.finished&&!e.retired?e.finishTime:null}})}dispose(){Xe().setActive(!1),this.circuit.dispose();for(const t of this.cars)t.visual.dispose();this.ghostVisual?.dispose(),this.rain?.dispose(),this.sky.geometry.dispose(),this.sky.material.dispose(),this.scene.clear()}setAspect(t){this.cameraRig.setAspect(t)}}function Dx(s){switch(s){case"time":return"TIME TRIAL";case"championship":return"CHAMPIONSHIP";case"practice":return"PRACTICE";case"qualifying":return"QUALIFYING";default:return"QUICK RACE"}}class Nx{renderer;input=new hv;ui;hud;garage;race=null;livery;settings;graphics;raceRules;difficulty;keybinds;audioSettings;controllerSettings;controlsOpen=!1;savedTracks;selectedTrack=Ui[0];setupTrack=Ui[0];setupMode="quick";champ=null;raceChampRound=null;paused=!1;resultsOpen=!1;briefingOpen=!1;finishOpen=!1;spectating=!1;liveClock=0;lastGridOrder=null;qualiTargetMode="quick";last=performance.now();constructor(){const t=document.querySelector("#game"),e=document.querySelector("#ui"),n=document.querySelector("#hud");if(!t||!e||!n)throw new Error("Missing DOM roots");if(this.graphics=K1(),this.renderer=new E1(t,this.graphics.res),this.applyCrt(),this.ui=new ls(e),this.hud=new A2(n),k1(i=>{this.race?this.hud.toast(i):this.ui.toast(i)}),this.input.attach(),this.livery=H1(),this.settings=W1(),this.raceRules=Z1(),this.difficulty=q1(),this.keybinds=$1(),this.audioSettings=wd(),this.controllerSettings=J1(),this.input.setKeybinds(this.keybinds),this.input.setControllerSettings(this.controllerSettings),this.hud.setControls(this.keybinds),this.savedTracks=G1(),sv(this.savedTracks),this.champ=f2(),this.champ){const i=Oa(this.champ,this.livery);i!==this.champ&&(this.champ=i,Fa(this.champ))}this.garage=new R2(this.livery),this.garage.attachControls(t,()=>!this.race),this.setupTouchControls(n),this.updateAspect(),document.documentElement.dataset.res=this.graphics.res,window.addEventListener("resize",()=>{this.renderer.resize(),this.updateAspect()}),this.showHome(),requestAnimationFrame(this.tick)}tick=t=>{const e=Math.min(.06,Math.max(1e-4,(t-this.last)/1e3));if(this.last=t,this.input.consume("KeyP")&&this.cycleResolution(),this.input.consume("KeyM")){const n=Xe().toggleMute()?"SOUND OFF":"SOUND ON";this.race?this.hud.toast(n):this.ui.toast(n)}this.input.consume("Escape")&&!this.controlsOpen&&(this.finishOpen||this.spectating?this.race&&this.race.fieldDone?this.endRace(!1):this.race&&this.hud.toast("FIELD STILL RUNNING · USE RESULTS TO CONFIRM EARLY FINALIZE"):this.togglePause()),this.race?(this.paused||this.race.update(e,this.input),this.hud.update(this.race.getHudState()),this.hud.tickToast(e),this.updateRaceEnd(e),this.renderer.render(this.race.scene,this.race.cameraRig.camera)):(this.garage.update(e),this.renderer.render(this.garage.scene,this.garage.camera)),this.input.endFrame(),requestAnimationFrame(this.tick)};updateAspect(){const t=this.renderer.width/this.renderer.height;this.garage.setAspect(t),this.race?.setAspect(t)}applyCrt(){document.querySelector("#scanlines")?.classList.toggle("hidden",!this.graphics.crt)}showSettings(){this.disposeRace(),this.ui.settings({graphics:this.graphics,audio:this.audioSettings,controller:this.controllerSettings,onChange:t=>{const e=t.res!==this.graphics.res;this.graphics=t,Ua(t),e&&(this.renderer.setResolution(t.res),this.updateAspect()),this.applyCrt(),this.race?.setSteerSensitivity(t.steer)},onSteer:t=>{this.graphics={...this.graphics,steer:t},Ua(this.graphics),this.race?.setSteerSensitivity(t)},onAudio:t=>{this.audioSettings={...this.audioSettings,...t},Xe().setVolumes(t)},onController:t=>{this.controllerSettings={...t},this.input.setControllerSettings(t),Q1(t)},onBack:()=>this.showHome()})}setupTouchControls(t){if(!(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches||typeof navigator<"u"&&navigator.maxTouchPoints>0))return;const n=document.createElement("div");n.className="touch-controls",n.innerHTML=`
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
    `,t.appendChild(n),n.querySelectorAll("[data-touch]").forEach(i=>{const a=i.dataset.touch,r=o=>l=>{l.preventDefault(),this.input.setTouch({[a]:o}),i.classList.toggle("active",o)};i.addEventListener("pointerdown",r(!0)),i.addEventListener("pointerup",r(!1)),i.addEventListener("pointercancel",r(!1)),i.addEventListener("pointerleave",r(!1))})}cycleResolution(){const t=this.renderer.cycleResolution();this.graphics={...this.graphics,res:t},document.documentElement.dataset.res=t,Ua(this.graphics),this.updateAspect();const e=`RENDER ${t} PX`;this.race?this.hud.toast(e):this.ui.toast(e)}disposeRace(){this.race&&(this.race.dispose(),this.race=null),this.hud.hide(),this.paused=!1,this.resultsOpen=!1,this.controlsOpen=!1,this.briefingOpen=!1,this.finishOpen=!1,this.spectating=!1}customDefs(){return this.savedTracks.map(t=>er(t))}showHome(){this.disposeRace(),this.ui.clear(),this.garage.setLivery(this.livery),this.ui.home({livery:this.livery,savedCount:this.savedTracks.length,onRace:()=>this.startRace(this.selectedTrack,"quick"),onCircuits:()=>this.showTracks("quick"),onTime:()=>this.showTracks("time"),onChamp:()=>this.openChampionship(),onPractice:()=>this.showTracks("practice"),onQualify:()=>this.showTracks("qualifying"),onGarage:()=>this.showGarage("home"),onDraw:()=>this.showDraw(),onSettings:()=>this.showSettings()})}showTracks(t){this.disposeRace(),this.ui.tracks({mode:t,presets:Ui,customs:this.savedTracks,onPick:e=>{this.selectedTrack=e,this.showSetup(e,t)},onBack:()=>this.showHome(),onDelete:e=>{const n=this.savedTracks.find(i=>i.id===e);n&&window.confirm(`Delete "${n.name}"?`)&&(this.savedTracks=this.savedTracks.filter(i=>i.id!==e),Na(this.savedTracks),this.showTracks(t))},onDraw:()=>this.showDraw(),onExport:()=>this.exportTracks(),onImport:e=>this.importTracks(e,t)})}showSetup(t,e,n=!1){this.disposeRace(),this.setupTrack=t,this.setupMode=e,n||(this.settings={...this.settings,grid:Un.grid}),this.ui.setup({track:t,mode:e,settings:sh(t,this.settings),difficulty:this.difficulty,livery:this.livery,bestLap:ih(t.id),onChange:(i,a)=>{this.difficulty=a,t.builtin?this.settings={...i}:(this.settings={...this.settings,grid:i.grid??10,laps:i.laps,theme:i.theme,tyre:i.tyre},t.width=i.width,t.kerb=i.kerb,this.savedTracks=this.savedTracks.map(r=>r.id===t.id?{...r,width:i.width,kerb:i.kerb,updated:Date.now()}:r),Na(this.savedTracks)),nh(this.settings),X1(a)},onStart:()=>this.startRace(t,e),onBack:()=>{e==="championship"&&this.champ?this.showChampionship():this.showTracks(e)},onGarage:()=>this.showGarage("setup"),onControls:()=>this.showControls("setup"),onQualify:e==="quick"||e==="championship"?()=>this.startRace(t,"qualifying",{targetMode:e}):void 0})}startRace(t,e,n){this.ui.clear(),this.race?.dispose(),this.race=null,this.hud.hide(),this.paused=!1,this.resultsOpen=!1,this.finishOpen=!1,this.spectating=!1,this.liveClock=0,this.setupTrack=t,this.setupMode=e,this.selectedTrack=t,e==="qualifying"&&(this.qualiTargetMode=n?.targetMode??"quick");const i=e==="qualifying"?null:n?.gridOrder??null;this.lastGridOrder=i,this.raceChampRound=e==="championship"&&this.champ&&n?.scoring!==!1?this.champ.round:null;const a=sh(t,this.settings),r=e==="time"?iv(t.id):null;this.race=new Ix({trackDef:t,settings:a,livery:this.livery,mode:e,difficulty:this.difficulty,ghostFrames:r,ghostTimeMs:ih(t.id),penalties:this.raceRules.penalties,collisions:this.raceRules.collisions,gridOrder:i,onPlayerFinished:l=>this.showFinishChoice(l)}),this.race.setAspect(this.renderer.width/this.renderer.height),this.race.setSteerSensitivity(this.graphics.steer),this.race.setPaused(!1),this.hud.setTrack(this.race.path,t.name,Dx(e),`${vo[this.difficulty]} · ${xo[a.theme]}`),this.hud.setControls(this.keybinds),this.hud.hide();const o=this.race;this.briefingOpen=!0,o.setBriefing(!0),this.ui.briefing({track:t,trackLength:o.path.length,mode:e,weather:a.theme,laps:a.laps,difficulty:this.difficulty,tyre:o.player.tyre,onTyre:l=>{this.settings={...this.settings,tyre:l},nh(this.settings),o.setStartTyre(l)},onStart:()=>{this.briefingOpen=!1,o.setBriefing(!1),this.ui.clear(),this.hud.show()},onQuit:()=>{this.briefingOpen=!1,this.showHome()}})}showFinishChoice(t){if(this.resultsOpen||this.finishOpen)return;if(t.mode==="qualifying"){this.endRace(!1);return}const e=t.standings.find(i=>i.isPlayer),n=t.standings.filter(i=>!i.finished&&!i.retired).length;this.finishOpen=!0,this.liveClock=0,this.ui.finishChoice({position:e?.position??1,total:t.standings.length,running:n,retired:!!e?.retired,onSpectate:()=>{this.race&&(this.finishOpen=!1,this.spectating=!0,this.liveClock=0,this.race.startSpectate(),this.ui.spectateBar({running:this.race.liveSummary().running,drivers:this.race.getSpectateOptions(),selectedDriverId:this.race.spectateDriverId,onSelectDriver:i=>this.race?.selectSpectateDriver(i),onPreviousDriver:()=>this.race?.cycleSpectateDriver(-1),onNextDriver:()=>this.race?.cycleSpectateDriver(1),onResults:()=>this.endRace(!1),onFinalizeEarly:()=>this.endRace(!0)}))},onResults:()=>this.endRace(!1),onFinalizeEarly:()=>this.endRace(!0),onMenu:()=>this.showHome()})}updateRaceEnd(t){if(!this.race||this.resultsOpen||!this.finishOpen&&!this.spectating||(this.liveClock+=t,this.liveClock<.4))return;this.liveClock=0;const e=this.race.liveSummary().running;this.ui.setFinishLive(e>0?`${e} STILL RUNNING`:"ALL CARS FINISHED",e),this.spectating&&this.ui.setSpectateDrivers(this.race.getSpectateOptions(),this.race.spectateDriverId),this.spectating&&this.race.fieldDone&&this.endRace(!1)}endRace(t=!1){!this.race||this.resultsOpen||(this.finishOpen=!1,this.spectating=!1,this.liveClock=0,this.onRaceFinish(this.race.takeResult(t)))}onRaceFinish(t){this.paused=!0,this.finishOpen=!1,this.spectating=!1,this.race?.setPaused(!0),this.resultsOpen=!0;let e=!1,n=!1;t.mode==="championship"&&!t.provisional&&this.raceChampRound!==null&&this.champ&&this.champ.round===this.raceChampRound&&(this.champ=Oa(this.champ,this.livery),this.champ=l2(this.champ,t.standings.map(r=>({name:r.name,team:r.team,position:r.position,isPlayer:r.isPlayer,finished:r.finished,retired:r.retired,disqualified:r.disqualified}))),n=!0,Fa(this.champ)||(e=!0)),this.raceChampRound=null;const i=this.champ,a=t.mode==="qualifying"?t.standings.map(r=>r.isPlayer?Zn:Bi(r.name,r.team)):null;this.ui.results({result:t,championship:t.mode==="championship"&&n,roundInfo:n&&i?{round:Math.max(0,i.round-1),total:i.season.length}:void 0,drivers:n&&i?yh(i):void 0,onRestart:()=>{t.mode==="qualifying"?this.startRace(this.setupTrack,"qualifying",{targetMode:this.qualiTargetMode}):this.startRace(this.setupTrack,this.setupMode,{scoring:t.mode==="championship"?!1:void 0,gridOrder:this.lastGridOrder??void 0})},onMenu:()=>this.showHome(),onContinue:()=>{t.mode==="qualifying"?a?this.startRace(this.setupTrack,this.qualiTargetMode,{gridOrder:a}):this.showSetup(this.setupTrack,this.qualiTargetMode):t.mode==="championship"?this.showChampionship():this.showHome()}}),e&&this.ui.toast("SAVE FAILED · CHAMPIONSHIP NOT STORED")}togglePause(){!this.race||this.resultsOpen||this.briefingOpen||(this.paused=!this.paused,this.controlsOpen=!1,this.race.setPaused(this.paused),this.paused?this.showPause():this.ui.clear())}showPause(){this.race&&this.ui.pause({penalties:this.raceRules.penalties,collisions:this.raceRules.collisions,steer:this.graphics.steer,onSteer:t=>{this.graphics={...this.graphics,steer:t},Ua(this.graphics),this.race?.setSteerSensitivity(t)},onPenalties:t=>{this.raceRules={...this.raceRules,penalties:t},so(this.raceRules),this.race?.setPenalties(t)},onCollisions:t=>{this.raceRules={...this.raceRules,collisions:t},so(this.raceRules),this.race?.setCollisions(t)},onRules:t=>{this.raceRules={...t},so(this.raceRules),this.race?.setPenalties(t.penalties),this.race?.setCollisions(t.collisions),this.showPause()},onResume:()=>this.togglePause(),onControls:()=>this.showControls("pause"),onRestart:()=>this.startRace(this.setupTrack,this.setupMode),onQuit:()=>this.showHome()})}showControls(t){this.controlsOpen=!0,this.ui.controls({keybinds:this.keybinds,onChange:e=>{this.keybinds=e,this.input.setKeybinds(e),this.hud.setControls(e),Y1(e)},onBack:()=>{this.controlsOpen=!1,t==="setup"?this.showSetup(this.setupTrack,this.setupMode,!0):this.paused?this.showPause():this.showHome()}})}showGarage(t){this.ui.garage({livery:this.livery,autoRotate:this.garage.isAutoRotating,onChange:e=>{if(this.livery=e,V1(e),this.garage.setLivery(e),this.champ){const n=Oa(this.champ,e);n!==this.champ&&(this.champ=n,Fa(this.champ))}},onZoom:e=>this.garage.zoomBy(e),onAutoRotate:e=>this.garage.setAutoRotate(e),onBack:()=>{t==="setup"?this.showSetup(this.setupTrack,this.setupMode,!0):this.showHome()}})}showDraw(){this.disposeRace(),this.ui.draw({onSave:t=>{const e=this.savedTracks.find(a=>a.id===t.id)??null,n=dv(t,this.settings,e);this.savedTracks=[...this.savedTracks.filter(a=>a.id!==n.id),n];const i=Na(this.savedTracks);this.ui.toast(i?`Saved "${n.name}"`:"SAVE FAILED · CIRCUIT NOT STORED"),this.showSetup(er(n),"quick")},onCancel:()=>this.showTracks("quick")})}exportTracks(){const t=JSON.stringify(this.savedTracks,null,2),e=new Blob([t],{type:"application/json"}),n=URL.createObjectURL(e),i=document.createElement("a");i.href=n,i.download="apex-pixels-circuits.json",i.click(),URL.revokeObjectURL(n),this.ui.toast("Exported circuits JSON")}importTracks(t,e){const n=new FileReader;n.onload=()=>{try{const i=JSON.parse(String(n.result)),a=Array.isArray(i)?i:i.tracks;if(!Array.isArray(a))throw new Error("invalid");const r=[];for(const o of a){const l=Td(o);!l||l.points.length<12||(l.id=`import-${Date.now().toString(36)}-${r.length}`,l.name=l.name||"Imported Circuit",l.width=l.width||this.settings.width,l.kerb=l.kerb||this.settings.kerb,l.updated=Date.now(),r.push(l))}if(!r.length){this.ui.toast("No valid circuits found");return}this.savedTracks=[...r,...this.savedTracks],Na(this.savedTracks),this.ui.toast(`Imported ${r.length} circuit(s)`),this.showTracks(e)}catch{this.ui.toast("Invalid JSON file")}},n.readAsText(t)}openChampionship(){if(!this.champ){this.showSeasonBuilder();return}this.showChampionship()}showSeasonBuilder(){this.disposeRace(),this.ui.seasonBuilder({presets:Ui,customs:this.customDefs(),initial:this.champ?.season??gl(this.customDefs()),onConfirm:t=>{this.champ=Oa(r2(this.customDefs(),this.livery,t),this.livery),Fa(this.champ),this.showChampionship()},onCancel:()=>{this.champ?this.showChampionship():this.showHome()}})}showChampionship(){this.disposeRace();const t=this.champ;if(!t){this.showHome();return}this.garage.setLivery(this.livery);const e=t.complete?null:t.season[t.round]??null;this.ui.championship({state:t,drivers:yh(t),constructors:c2(t),nextTrack:e,complete:t.complete,onStart:()=>{e&&this.showSetup(e,"championship")},onReset:()=>{window.confirm("Start a brand new season? Current standings will be erased.")&&this.showSeasonBuilder()},onBack:()=>this.showHome()})}}new Nx;
