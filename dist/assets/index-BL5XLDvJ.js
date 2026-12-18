(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();const ta={res:"640x360",crt:!0,steer:1},lr={penalties:!0,collisions:!0},vi={master:.8,engine:.8,environment:.7,effects:.8,muted:!1},Ds={enabled:!0,deadzone:.14,sensitivity:1},nl={throttle:"KeyW",brake:"KeyS",left:"KeyA",right:"KeyD",handbrake:"ShiftLeft",ers:"Space"},ti={teamName:"Pixel Racing",driverName:"YOU",number:"07",primary:"#e63b2e",secondary:"#101018",accent:"#ffd447",pattern:"stripes"},Hn={width:18,kerb:"redwhite",laps:3,theme:"daylight",tyre:"medium",grid:10},eo={rookie:"ROOKIE",pro:"PRO",ace:"ACE"},no={daylight:"DAYLIGHT GP",sunset:"SUNSET DESERT",night:"NIGHT STREET",wet:"WET RAIN"},Cl={redwhite:"RED / WHITE",bluewhite:"BLUE / WHITE",yellowblack:"YELLOW / BLACK"},bd={stripes:"CLASSIC STRIPES",swoop:"SIDEPOD SWOOP",twotone:"TWO-TONE SPLIT",block:"RETRO BLOCK"};const il="169",Td=0,Pl=1,wd=2,yh=1,Ad=2,Gn=3,ui=0,Ke=1,Ce=2,di=0,as=1,Ll=2,Il=3,Dl=4,Rd=5,Ai=100,Cd=101,Pd=102,Ld=103,Id=104,Dd=200,Nd=201,Ud=202,Od=203,io=204,so=205,Fd=206,kd=207,Bd=208,zd=209,Gd=210,Hd=211,Vd=212,Wd=213,qd=214,ao=0,ro=1,oo=2,cs=3,lo=4,co=5,ho=6,uo=7,sl=0,Xd=1,$d=2,qn=0,Yd=1,Kd=2,Zd=3,jd=4,Jd=5,Qd=6,tu=7,Sh=300,hs=301,ds=302,fo=303,po=304,Ja=306,Hs=1e3,Vn=1001,mo=1002,Se=1003,eu=1004,ea=1005,Sn=1006,cr=1007,Ci=1008,$n=1009,Eh=1010,bh=1011,Vs=1012,al=1013,Di=1014,Ln=1015,Xs=1016,rl=1017,ol=1018,us=1020,Th=35902,wh=1021,Ah=1022,bn=1023,Rh=1024,Ch=1025,rs=1026,fs=1027,ll=1028,cl=1029,Ph=1030,hl=1031,dl=1033,Ia=33776,Da=33777,Na=33778,Ua=33779,go=35840,vo=35841,xo=35842,_o=35843,Mo=36196,yo=37492,So=37496,Eo=37808,bo=37809,To=37810,wo=37811,Ao=37812,Ro=37813,Co=37814,Po=37815,Lo=37816,Io=37817,Do=37818,No=37819,Uo=37820,Oo=37821,Oa=36492,Fo=36494,ko=36495,Lh=36283,Bo=36284,zo=36285,Go=36286,nu=3200,iu=3201,Ih=0,su=1,li="",hn="srgb",Yn="srgb-linear",ul="display-p3",Qa="display-p3-linear",Ha="linear",xe="srgb",Va="rec709",Wa="p3",Gi=7680,Nl=519,au=512,ru=513,ou=514,Dh=515,lu=516,cu=517,hu=518,du=519,Ul=35044,Ol="300 es",Wn=2e3,qa=2001;class xs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fl=1234567;const Os=Math.PI/180,Ws=180/Math.PI;function _s(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[s&255]+He[s>>8&255]+He[s>>16&255]+He[s>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Be(s,t,e){return Math.max(t,Math.min(e,s))}function fl(s,t){return(s%t+t)%t}function uu(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function fu(s,t,e){return s!==t?(e-s)/(t-s):0}function Fs(s,t,e){return(1-e)*s+e*t}function pu(s,t,e,n){return Fs(s,t,1-Math.exp(-e*n))}function mu(s,t=1){return t-Math.abs(fl(s,t*2)-t)}function gu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function vu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function xu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function _u(s,t){return s+Math.random()*(t-s)}function Mu(s){return s*(.5-Math.random())}function yu(s){s!==void 0&&(Fl=s);let t=Fl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Su(s){return s*Os}function Eu(s){return s*Ws}function bu(s){return(s&s-1)===0&&s!==0}function Tu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function wu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Au(s,t,e,n,i){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+n)/2),d=r((t+n)/2),h=a((t-n)/2),u=r((t-n)/2),f=a((n-t)/2),v=r((n-t)/2);switch(i){case"XYX":s.set(o*d,l*h,l*u,o*c);break;case"YZY":s.set(l*u,o*d,l*h,o*c);break;case"ZXZ":s.set(l*h,l*u,o*d,o*c);break;case"XZX":s.set(o*d,l*v,l*f,o*c);break;case"YXY":s.set(l*f,o*d,l*v,o*c);break;case"ZYZ":s.set(l*v,l*f,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ns(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function $e(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const pe={DEG2RAD:Os,RAD2DEG:Ws,generateUUID:_s,clamp:Be,euclideanModulo:fl,mapLinear:uu,inverseLerp:fu,lerp:Fs,damp:pu,pingpong:mu,smoothstep:gu,smootherstep:vu,randInt:xu,randFloat:_u,randFloatSpread:Mu,seededRandom:yu,degToRad:Su,radToDeg:Eu,isPowerOfTwo:bu,ceilPowerOfTwo:Tu,floorPowerOfTwo:wu,setQuaternionFromProperEuler:Au,normalize:$e,denormalize:ns};class re{constructor(t=0,e=0){re.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class te{constructor(t,e,n,i,a,r,o,l,c){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c)}set(t,e,n,i,a,r,o,l,c){const d=this.elements;return d[0]=t,d[1]=i,d[2]=o,d[3]=e,d[4]=a,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],v=n[8],g=i[0],p=i[3],m=i[6],_=i[1],x=i[4],y=i[7],C=i[2],A=i[5],T=i[8];return a[0]=r*g+o*_+l*C,a[3]=r*p+o*x+l*A,a[6]=r*m+o*y+l*T,a[1]=c*g+d*_+h*C,a[4]=c*p+d*x+h*A,a[7]=c*m+d*y+h*T,a[2]=u*g+f*_+v*C,a[5]=u*p+f*x+v*A,a[8]=u*m+f*y+v*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*o*c-n*a*d+n*o*l+i*a*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=d*r-o*c,u=o*l-d*a,f=c*a-r*l,v=e*h+n*u+i*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=h*g,t[1]=(i*c-d*n)*g,t[2]=(o*n-i*r)*g,t[3]=u*g,t[4]=(d*e-i*l)*g,t[5]=(i*a-o*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(r*e-n*a)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(hr.makeScale(t,e)),this}rotate(t){return this.premultiply(hr.makeRotation(-t)),this}translate(t,e){return this.premultiply(hr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const hr=new te;function Nh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Xa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ru(){const s=Xa("canvas");return s.style.display="block",s}const kl={};function Fa(s){s in kl||(kl[s]=!0,console.warn(s))}function Cu(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function Pu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Lu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Bl=new te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),zl=new te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),bs={[Yn]:{transfer:Ha,primaries:Va,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[hn]:{transfer:xe,primaries:Va,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Qa]:{transfer:Ha,primaries:Wa,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(zl),fromReference:s=>s.applyMatrix3(Bl)},[ul]:{transfer:xe,primaries:Wa,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(zl),fromReference:s=>s.applyMatrix3(Bl).convertLinearToSRGB()}},Iu=new Set([Yn,Qa]),fe={enabled:!0,_workingColorSpace:Yn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Iu.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=bs[t].toReference,i=bs[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return bs[s].primaries},getTransfer:function(s){return s===li?Ha:bs[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(bs[t].luminanceCoefficients)}};function os(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function dr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Hi;class Du{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hi===void 0&&(Hi=Xa("canvas")),Hi.width=t.width,Hi.height=t.height;const n=Hi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Xa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=os(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(os(e[n]/255)*255):e[n]=os(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nu=0;class Uh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(ur(i[r].image)):a.push(ur(i[r]))}else a=ur(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function ur(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Du.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Uu=0;class qe extends xs{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=Vn,i=Vn,a=Sn,r=Ci,o=bn,l=$n,c=qe.DEFAULT_ANISOTROPY,d=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=_s(),this.name="",this.source=new Uh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Sh;qe.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,n=0,i=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],v=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-g)<.01&&Math.abs(v-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+g)<.1&&Math.abs(v+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,y=(f+1)/2,C=(m+1)/2,A=(d+u)/4,T=(h+g)/4,R=(v+p)/4;return x>y&&x>C?x<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(x),i=A/n,a=T/n):y>C?y<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(y),n=A/i,a=R/i):C<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(C),n=T/a,i=R/a),this.set(n,i,a,e),this}let _=Math.sqrt((p-v)*(p-v)+(h-g)*(h-g)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(p-v)/_,this.y=(h-g)/_,this.z=(u-d)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ou extends xs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new qe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Uh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fi extends Ou{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Oh extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Se,this.minFilter=Se,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fu extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Se,this.minFilter=Se,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $s{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const u=a[r+0],f=a[r+1],v=a[r+2],g=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=v,t[e+3]=g;return}if(h!==g||l!==u||c!==f||d!==v){let p=1-o;const m=l*u+c*f+d*v+h*g,_=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const C=Math.sqrt(x),A=Math.atan2(C,m*_);p=Math.sin(p*A)/C,o=Math.sin(o*A)/C}const y=o*_;if(l=l*p+u*y,c=c*p+f*y,d=d*p+v*y,h=h*p+g*y,p===1-o){const C=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=C,c*=C,d*=C,h*=C}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=a[r],u=a[r+1],f=a[r+2],v=a[r+3];return t[e]=o*v+d*h+l*f-c*u,t[e+1]=l*v+d*u+c*h-o*f,t[e+2]=c*v+d*f+o*u-l*h,t[e+3]=d*v-o*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(i/2),h=o(a/2),u=l(n/2),f=l(i/2),v=l(a/2);switch(r){case"XYZ":this._x=u*d*h+c*f*v,this._y=c*f*h-u*d*v,this._z=c*d*v+u*f*h,this._w=c*d*h-u*f*v;break;case"YXZ":this._x=u*d*h+c*f*v,this._y=c*f*h-u*d*v,this._z=c*d*v-u*f*h,this._w=c*d*h+u*f*v;break;case"ZXY":this._x=u*d*h-c*f*v,this._y=c*f*h+u*d*v,this._z=c*d*v+u*f*h,this._w=c*d*h-u*f*v;break;case"ZYX":this._x=u*d*h-c*f*v,this._y=c*f*h+u*d*v,this._z=c*d*v-u*f*h,this._w=c*d*h+u*f*v;break;case"YZX":this._x=u*d*h+c*f*v,this._y=c*f*h+u*d*v,this._z=c*d*v-u*f*h,this._w=c*d*h-u*f*v;break;case"XZY":this._x=u*d*h-c*f*v,this._y=c*f*h-u*d*v,this._z=c*d*v+u*f*h,this._w=c*d*h+u*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(a-c)*f,this._z=(r-i)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(a+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(a-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(r-i)/f,this._x=(a+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+r*o+i*c-a*l,this._y=i*d+r*l+a*o-n*c,this._z=a*d+r*c+n*l-i*o,this._w=r*d-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+i*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=a*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),d=2*(o*e-a*i),h=2*(a*n-r*e);return this.x=e+l*c+r*h-o*d,this.y=n+l*d+o*c-a*h,this.z=i+l*h+a*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fr.copy(this).projectOnVector(t),this.sub(fr)}reflect(t){return this.sub(fr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fr=new I,Gl=new $s;class Ui{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,xn):xn.fromBufferAttribute(a,r),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),ia.subVectors(this.max,Ts),Vi.subVectors(t.a,Ts),Wi.subVectors(t.b,Ts),qi.subVectors(t.c,Ts),ei.subVectors(Wi,Vi),ni.subVectors(qi,Wi),xi.subVectors(Vi,qi);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-xi.z,xi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,xi.z,0,-xi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-xi.y,xi.x,0];return!pr(e,Vi,Wi,qi,ia)||(e=[1,0,0,0,1,0,0,0,1],!pr(e,Vi,Wi,qi,ia))?!1:(sa.crossVectors(ei,ni),e=[sa.x,sa.y,sa.z],pr(e,Vi,Wi,qi,ia))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Un=[new I,new I,new I,new I,new I,new I,new I,new I],xn=new I,na=new Ui,Vi=new I,Wi=new I,qi=new I,ei=new I,ni=new I,xi=new I,Ts=new I,ia=new I,sa=new I,_i=new I;function pr(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){_i.fromArray(s,a);const o=i.x*Math.abs(_i.x)+i.y*Math.abs(_i.y)+i.z*Math.abs(_i.z),l=t.dot(_i),c=e.dot(_i),d=n.dot(_i);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const ku=new Ui,ws=new I,mr=new I;class Ms{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ku.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ws.subVectors(t,this.center);const e=ws.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ws,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ws.copy(t.center).add(mr)),this.expandByPoint(ws.copy(t.center).sub(mr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const On=new I,gr=new I,aa=new I,ii=new I,vr=new I,ra=new I,xr=new I;class Fh{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){gr.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(gr);const a=t.distanceTo(e)*.5,r=-this.direction.dot(aa),o=ii.dot(this.direction),l=-ii.dot(aa),c=ii.lengthSq(),d=Math.abs(1-r*r);let h,u,f,v;if(d>0)if(h=r*l-o,u=r*o-l,v=a*d,h>=0)if(u>=-v)if(u<=v){const g=1/d;h*=g,u*=g,f=h*(h+r*u+2*o)+u*(r*h+u+2*l)+c}else u=a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;else u=-a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-v?(h=Math.max(0,-(-r*a+o)),u=h>0?-a:Math.min(Math.max(-a,-l),a),f=-h*h+u*(u+2*l)+c):u<=v?(h=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(h=Math.max(0,-(r*a+o)),u=h>0?a:Math.min(Math.max(-a,-l),a),f=-h*h+u*(u+2*l)+c);else u=r>0?-a:a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(gr).addScaledVector(aa,u),f}intersectSphere(t,e){On.subVectors(t.center,this.origin);const n=On.dot(this.direction),i=On.dot(On)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),d>=0?(a=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(a=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,i,a){vr.subVectors(e,t),ra.subVectors(n,t),xr.crossVectors(vr,ra);let r=this.direction.dot(xr),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ii.subVectors(this.origin,t);const l=o*this.direction.dot(ra.crossVectors(ii,ra));if(l<0)return null;const c=o*this.direction.dot(vr.cross(ii));if(c<0||l+c>r)return null;const d=-o*ii.dot(xr);return d<0?null:this.at(d/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,i,a,r,o,l,c,d,h,u,f,v,g,p){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c,d,h,u,f,v,g,p)}set(t,e,n,i,a,r,o,l,c,d,h,u,f,v,g,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=v,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Xi.setFromMatrixColumn(t,0).length(),a=1/Xi.setFromMatrixColumn(t,1).length(),r=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const u=r*d,f=r*h,v=o*d,g=o*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+v*c,e[5]=u-g*c,e[9]=-o*l,e[2]=g-u*c,e[6]=v+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*d,f=l*h,v=c*d,g=c*h;e[0]=u+g*o,e[4]=v*o-f,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-o,e[2]=f*o-v,e[6]=g+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*d,f=l*h,v=c*d,g=c*h;e[0]=u-g*o,e[4]=-r*h,e[8]=v+f*o,e[1]=f+v*o,e[5]=r*d,e[9]=g-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*d,f=r*h,v=o*d,g=o*h;e[0]=l*d,e[4]=v*c-f,e[8]=u*c+g,e[1]=l*h,e[5]=g*c+u,e[9]=f*c-v,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,v=o*l,g=o*c;e[0]=l*d,e[4]=g-u*h,e[8]=v*h+f,e[1]=h,e[5]=r*d,e[9]=-o*d,e[2]=-c*d,e[6]=f*h+v,e[10]=u-g*h}else if(t.order==="XZY"){const u=r*l,f=r*c,v=o*l,g=o*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+g,e[5]=r*d,e[9]=f*h-v,e[2]=v*h-f,e[6]=o*d,e[10]=g*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bu,t,zu)}lookAt(t,e,n){const i=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),si.crossVectors(n,nn),si.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),si.crossVectors(n,nn)),si.normalize(),oa.crossVectors(nn,si),i[0]=si.x,i[4]=oa.x,i[8]=nn.x,i[1]=si.y,i[5]=oa.y,i[9]=nn.y,i[2]=si.z,i[6]=oa.z,i[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],v=n[2],g=n[6],p=n[10],m=n[14],_=n[3],x=n[7],y=n[11],C=n[15],A=i[0],T=i[4],R=i[8],W=i[12],M=i[1],E=i[5],H=i[9],D=i[13],z=i[2],K=i[6],V=i[10],J=i[14],q=i[3],dt=i[7],rt=i[11],xt=i[15];return a[0]=r*A+o*M+l*z+c*q,a[4]=r*T+o*E+l*K+c*dt,a[8]=r*R+o*H+l*V+c*rt,a[12]=r*W+o*D+l*J+c*xt,a[1]=d*A+h*M+u*z+f*q,a[5]=d*T+h*E+u*K+f*dt,a[9]=d*R+h*H+u*V+f*rt,a[13]=d*W+h*D+u*J+f*xt,a[2]=v*A+g*M+p*z+m*q,a[6]=v*T+g*E+p*K+m*dt,a[10]=v*R+g*H+p*V+m*rt,a[14]=v*W+g*D+p*J+m*xt,a[3]=_*A+x*M+y*z+C*q,a[7]=_*T+x*E+y*K+C*dt,a[11]=_*R+x*H+y*V+C*rt,a[15]=_*W+x*D+y*J+C*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],v=t[3],g=t[7],p=t[11],m=t[15];return v*(+a*l*h-i*c*h-a*o*u+n*c*u+i*o*f-n*l*f)+g*(+e*l*f-e*c*u+a*r*u-i*r*f+i*c*d-a*l*d)+p*(+e*c*h-e*o*f-a*r*h+n*r*f+a*o*d-n*c*d)+m*(-i*o*d-e*l*h+e*o*u+i*r*h-n*r*u+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],v=t[12],g=t[13],p=t[14],m=t[15],_=h*p*c-g*u*c+g*l*f-o*p*f-h*l*m+o*u*m,x=v*u*c-d*p*c-v*l*f+r*p*f+d*l*m-r*u*m,y=d*g*c-v*h*c+v*o*f-r*g*f-d*o*m+r*h*m,C=v*h*l-d*g*l-v*o*u+r*g*u+d*o*p-r*h*p,A=e*_+n*x+i*y+a*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return t[0]=_*T,t[1]=(g*u*a-h*p*a-g*i*f+n*p*f+h*i*m-n*u*m)*T,t[2]=(o*p*a-g*l*a+g*i*c-n*p*c-o*i*m+n*l*m)*T,t[3]=(h*l*a-o*u*a-h*i*c+n*u*c+o*i*f-n*l*f)*T,t[4]=x*T,t[5]=(d*p*a-v*u*a+v*i*f-e*p*f-d*i*m+e*u*m)*T,t[6]=(v*l*a-r*p*a-v*i*c+e*p*c+r*i*m-e*l*m)*T,t[7]=(r*u*a-d*l*a+d*i*c-e*u*c-r*i*f+e*l*f)*T,t[8]=y*T,t[9]=(v*h*a-d*g*a-v*n*f+e*g*f+d*n*m-e*h*m)*T,t[10]=(r*g*a-v*o*a+v*n*c-e*g*c-r*n*m+e*o*m)*T,t[11]=(d*o*a-r*h*a-d*n*c+e*h*c+r*n*f-e*o*f)*T,t[12]=C*T,t[13]=(d*g*i-v*h*i+v*n*u-e*g*u-d*n*p+e*h*p)*T,t[14]=(v*o*i-r*g*i-v*n*l+e*g*l+r*n*p-e*o*p)*T,t[15]=(r*h*i-d*o*i+d*n*l-e*h*l-r*n*u+e*o*u)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,d=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+n,d*l-i*r,0,c*l-i*o,d*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,d=r+r,h=o+o,u=a*c,f=a*d,v=a*h,g=r*d,p=r*h,m=o*h,_=l*c,x=l*d,y=l*h,C=n.x,A=n.y,T=n.z;return i[0]=(1-(g+m))*C,i[1]=(f+y)*C,i[2]=(v-x)*C,i[3]=0,i[4]=(f-y)*A,i[5]=(1-(u+m))*A,i[6]=(p+_)*A,i[7]=0,i[8]=(v+x)*T,i[9]=(p-_)*T,i[10]=(1-(u+g))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=Xi.set(i[0],i[1],i[2]).length();const r=Xi.set(i[4],i[5],i[6]).length(),o=Xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],_n.copy(this);const c=1/a,d=1/r,h=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=d,_n.elements[5]*=d,_n.elements[6]*=d,_n.elements[8]*=h,_n.elements[9]*=h,_n.elements[10]*=h,e.setFromRotationMatrix(_n),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,a,r,o=Wn){const l=this.elements,c=2*a/(e-t),d=2*a/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i);let f,v;if(o===Wn)f=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===qa)f=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=Wn){const l=this.elements,c=1/(e-t),d=1/(n-i),h=1/(r-a),u=(e+t)*c,f=(n+i)*d;let v,g;if(o===Wn)v=(r+a)*h,g=-2*h;else if(o===qa)v=a*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Xi=new I,_n=new ge,Bu=new I(0,0,0),zu=new I(1,1,1),si=new I,oa=new I,nn=new I,Hl=new ge,Vl=new $s;class In{constructor(t=0,e=0,n=0,i=In.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],d=i[9],h=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Be(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class kh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gu=0;const Wl=new I,$i=new $s,Fn=new ge,la=new I,As=new I,Hu=new I,Vu=new $s,ql=new I(1,0,0),Xl=new I(0,1,0),$l=new I(0,0,1),Yl={type:"added"},Wu={type:"removed"},Yi={type:"childadded",child:null},_r={type:"childremoved",child:null};class we extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new I,e=new In,n=new $s,i=new I(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new te}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(ql,t)}rotateY(t){return this.rotateOnAxis(Xl,t)}rotateZ(t){return this.rotateOnAxis($l,t)}translateOnAxis(t,e){return Wl.copy(t).applyQuaternion(this.quaternion),this.position.add(Wl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ql,t)}translateY(t){return this.translateOnAxis(Xl,t)}translateZ(t){return this.translateOnAxis($l,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?la.copy(t):la.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(As,la,this.up):Fn.lookAt(la,As,this.up),this.quaternion.setFromRotationMatrix(Fn),i&&(Fn.extractRotation(i.matrixWorld),$i.setFromRotationMatrix(Fn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yl),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wu),_r.child=t,this.dispatchEvent(_r),_r.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yl),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,t,Hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),v=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=i,n;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}we.DEFAULT_UP=new I(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new I,kn=new I,Mr=new I,Bn=new I,Ki=new I,Zi=new I,Kl=new I,yr=new I,Sr=new I,Er=new I,br=new me,Tr=new me,wr=new me;class En{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Mn.subVectors(t,e),i.cross(Mn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){Mn.subVectors(i,e),kn.subVectors(n,e),Mr.subVectors(t,e);const r=Mn.dot(Mn),o=Mn.dot(kn),l=Mn.dot(Mr),c=kn.dot(kn),d=kn.dot(Mr),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,f=(c*l-o*d)*u,v=(r*d-o*l)*u;return a.set(1-f-v,v,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,i,a,r,o,l){return this.getBarycoord(t,e,n,i,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Bn.x),l.addScaledVector(r,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return br.setScalar(0),Tr.setScalar(0),wr.setScalar(0),br.fromBufferAttribute(t,e),Tr.fromBufferAttribute(t,n),wr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(br,a.x),r.addScaledVector(Tr,a.y),r.addScaledVector(wr,a.z),r}static isFrontFacing(t,e,n,i){return Mn.subVectors(n,e),kn.subVectors(t,e),Mn.cross(kn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),Mn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return En.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return En.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return En.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return En.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return En.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;Ki.subVectors(i,n),Zi.subVectors(a,n),yr.subVectors(t,n);const l=Ki.dot(yr),c=Zi.dot(yr);if(l<=0&&c<=0)return e.copy(n);Sr.subVectors(t,i);const d=Ki.dot(Sr),h=Zi.dot(Sr);if(d>=0&&h<=d)return e.copy(i);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(n).addScaledVector(Ki,r);Er.subVectors(t,a);const f=Ki.dot(Er),v=Zi.dot(Er);if(v>=0&&f<=v)return e.copy(a);const g=f*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(Zi,o);const p=d*v-f*h;if(p<=0&&h-d>=0&&f-v>=0)return Kl.subVectors(a,i),o=(h-d)/(h-d+(f-v)),e.copy(i).addScaledVector(Kl,o);const m=1/(p+g+u);return r=g*m,o=u*m,e.copy(n).addScaledVector(Ki,r).addScaledVector(Zi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},ca={h:0,s:0,l:0};function Ar(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=fl(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Ar(r,a,t+1/3),this.g=Ar(r,a,t),this.b=Ar(r,a,t-1/3)}return fe.toWorkingColorSpace(this,i),this}setStyle(t,e=hn){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){const n=Bh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return fe.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Be(Ve.r*255,0,255))*65536+Math.round(Be(Ve.g*255,0,255))*256+Math.round(Be(Ve.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(Ve.copy(this),e);const n=Ve.r,i=Ve.g,a=Ve.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=d<=.5?h/(r+o):h/(2-r-o),r){case n:l=(i-a)/h+(i<a?6:0);break;case i:l=(a-n)/h+2;break;case a:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=hn){fe.fromWorkingColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,i=Ve.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(ca);const n=Fs(ai.h,ca.h,e),i=Fs(ai.s,ca.s,e),a=Fs(ai.l,ca.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new $t;$t.NAMES=Bh;let qu=0;class ys extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=as,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=so,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==io&&(n.blendSrc=this.blendSrc),this.blendDst!==so&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Le extends ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new I,ha=new re;class pn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ul,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array),a=$e(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ul&&(t.usage=this.usage),t}}class zh extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Gh extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ae extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Xu=0;const on=new ge,Rr=new we,ji=new I,sn=new Ui,Rs=new Ui,Oe=new I;class Qe extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nh(t)?Gh:zh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new te().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Rr.lookAt(t),Rr.updateMatrix(),this.applyMatrix4(Rr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const a=t[n];e.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new Ae(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];sn.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(sn.min,Rs.min),sn.expandByPoint(Oe),Oe.addVectors(sn.max,Rs.max),sn.expandByPoint(Oe)):(sn.expandByPoint(Rs.min),sn.expandByPoint(Rs.max))}sn.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)Oe.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Oe.fromBufferAttribute(o,c),l&&(ji.fromBufferAttribute(t,c),Oe.add(ji)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new I,l[R]=new I;const c=new I,d=new I,h=new I,u=new re,f=new re,v=new re,g=new I,p=new I;function m(R,W,M){c.fromBufferAttribute(n,R),d.fromBufferAttribute(n,W),h.fromBufferAttribute(n,M),u.fromBufferAttribute(a,R),f.fromBufferAttribute(a,W),v.fromBufferAttribute(a,M),d.sub(c),h.sub(c),f.sub(u),v.sub(u);const E=1/(f.x*v.y-v.x*f.y);isFinite(E)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(h,-f.y).multiplyScalar(E),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-v.x).multiplyScalar(E),o[R].add(g),o[W].add(g),o[M].add(g),l[R].add(p),l[W].add(p),l[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,W=_.length;R<W;++R){const M=_[R],E=M.start,H=M.count;for(let D=E,z=E+H;D<z;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const x=new I,y=new I,C=new I,A=new I;function T(R){C.fromBufferAttribute(i,R),A.copy(C);const W=o[R];x.copy(W),x.sub(C.multiplyScalar(C.dot(W))).normalize(),y.crossVectors(A,W);const E=y.dot(l[R])<0?-1:1;r.setXYZW(R,x.x,x.y,x.z,E)}for(let R=0,W=_.length;R<W;++R){const M=_[R],E=M.start,H=M.count;for(let D=E,z=E+H;D<z;D+=3)T(t.getX(D+0)),T(t.getX(D+1)),T(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new I,a=new I,r=new I,o=new I,l=new I,c=new I,d=new I,h=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){const v=t.getX(u+0),g=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),r.fromBufferAttribute(e,p),d.subVectors(r,a),h.subVectors(i,a),d.cross(h),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),o.add(d),l.add(d),c.add(d),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,a),h.subVectors(i,a),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let f=0,v=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*d;for(let m=0;m<d;m++)u[v++]=c[f++]}return new pn(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Qe,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(i[l]=d,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(e))}const a=t.morphAttributes;for(const c in a){const d=[],h=a[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zl=new ge,Mi=new Fh,da=new Ms,jl=new I,ua=new I,fa=new I,pa=new I,Cr=new I,ma=new I,Jl=new I,ga=new I;class ht extends we{constructor(t=new Qe,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){ma.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=o[l],h=a[l];d!==0&&(Cr.fromBufferAttribute(h,t),r?ma.addScaledVector(Cr,d):ma.addScaledVector(Cr.sub(e),d))}e.add(ma)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(a),Mi.copy(t.ray).recast(t.near),!(da.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(da,jl)===null||Mi.origin.distanceToSquared(jl)>(t.far-t.near)**2))&&(Zl.copy(a).invert(),Mi.copy(t.ray).applyMatrix4(Zl),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,g=u.length;v<g;v++){const p=u[v],m=r[p.materialIndex],_=Math.max(p.start,f.start),x=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,C=x;y<C;y+=3){const A=o.getX(y),T=o.getX(y+1),R=o.getX(y+2);i=va(this,m,t,n,c,d,h,A,T,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const v=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let p=v,m=g;p<m;p+=3){const _=o.getX(p),x=o.getX(p+1),y=o.getX(p+2);i=va(this,r,t,n,c,d,h,_,x,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,g=u.length;v<g;v++){const p=u[v],m=r[p.materialIndex],_=Math.max(p.start,f.start),x=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,C=x;y<C;y+=3){const A=y,T=y+1,R=y+2;i=va(this,m,t,n,c,d,h,A,T,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const v=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let p=v,m=g;p<m;p+=3){const _=p,x=p+1,y=p+2;i=va(this,r,t,n,c,d,h,_,x,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function $u(s,t,e,n,i,a,r,o){let l;if(t.side===Ke?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,t.side===ui,o),l===null)return null;ga.copy(o),ga.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(ga);return c<e.near||c>e.far?null:{distance:c,point:ga.clone(),object:s}}function va(s,t,e,n,i,a,r,o,l,c){s.getVertexPosition(o,ua),s.getVertexPosition(l,fa),s.getVertexPosition(c,pa);const d=$u(s,t,e,n,ua,fa,pa,Jl);if(d){const h=new I;En.getBarycoord(Jl,ua,fa,pa,h),i&&(d.uv=En.getInterpolatedAttribute(i,o,l,c,h,new re)),a&&(d.uv1=En.getInterpolatedAttribute(a,o,l,c,h,new re)),r&&(d.normal=En.getInterpolatedAttribute(r,o,l,c,h,new I),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new I,materialIndex:0};En.getNormal(ua,fa,pa,u.normal),d.face=u,d.barycoord=h}return d}class Ft extends Qe{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,f=0;v("z","y","x",-1,-1,n,e,t,r,a,0),v("z","y","x",1,-1,n,e,-t,r,a,1),v("x","z","y",1,1,t,n,e,i,r,2),v("x","z","y",1,-1,t,n,-e,i,r,3),v("x","y","z",1,-1,t,e,n,i,a,4),v("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(h,2));function v(g,p,m,_,x,y,C,A,T,R,W){const M=y/T,E=C/R,H=y/2,D=C/2,z=A/2,K=T+1,V=R+1;let J=0,q=0;const dt=new I;for(let rt=0;rt<V;rt++){const xt=rt*E-D;for(let Yt=0;Yt<K;Yt++){const ft=Yt*M-H;dt[g]=ft*_,dt[p]=xt*x,dt[m]=z,c.push(dt.x,dt.y,dt.z),dt[g]=0,dt[p]=0,dt[m]=A>0?1:-1,d.push(dt.x,dt.y,dt.z),h.push(Yt/T),h.push(1-rt/R),J+=1}}for(let rt=0;rt<R;rt++)for(let xt=0;xt<T;xt++){const Yt=u+xt+K*rt,ft=u+xt+K*(rt+1),Q=u+(xt+1)+K*(rt+1),tt=u+(xt+1)+K*rt;l.push(Yt,ft,tt),l.push(ft,Q,tt),q+=6}o.addGroup(f,q,W),f+=q,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ft(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ps(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ye(s){const t={};for(let e=0;e<s.length;e++){const n=ps(s[e]);for(const i in n)t[i]=n[i]}return t}function Yu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Hh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const Ku={clone:ps,merge:Ye};var Zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pi extends ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zu,this.fragmentShader=ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=Yu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vh extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new I,Ql=new re,tc=new re;class Je extends Vh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,Ql,tc),e.subVectors(tc,Ql)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Os*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ji=-90,Qi=1;class Ju extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Je(Ji,Qi,t,e);i.layers=this.layers,this.add(i);const a=new Je(Ji,Qi,t,e);a.layers=this.layers,this.add(a);const r=new Je(Ji,Qi,t,e);r.layers=this.layers,this.add(r);const o=new Je(Ji,Qi,t,e);o.layers=this.layers,this.add(o);const l=new Je(Ji,Qi,t,e);l.layers=this.layers,this.add(l);const c=new Je(Ji,Qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Wh extends qe{constructor(t,e,n,i,a,r,o,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:hs,super(t,e,n,i,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qu extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Wh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ft(5,5,5),a=new pi({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:di});a.uniforms.tEquirect.value=e;const r=new ht(i,a),o=e.minFilter;return e.minFilter===Ci&&(e.minFilter=Sn),new Ju(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}const Pr=new I,tf=new I,ef=new te;class Ti{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Pr.subVectors(n,e).cross(tf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Pr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ef.getNormalMatrix(t),i=this.coplanarPoint(Pr).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new Ms,xa=new I;class pl{constructor(t=new Ti,e=new Ti,n=new Ti,i=new Ti,a=new Ti,r=new Ti){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){const n=this.planes,i=t.elements,a=i[0],r=i[1],o=i[2],l=i[3],c=i[4],d=i[5],h=i[6],u=i[7],f=i[8],v=i[9],g=i[10],p=i[11],m=i[12],_=i[13],x=i[14],y=i[15];if(n[0].setComponents(l-a,u-c,p-f,y-m).normalize(),n[1].setComponents(l+a,u+c,p+f,y+m).normalize(),n[2].setComponents(l+r,u+d,p+v,y+_).normalize(),n[3].setComponents(l-r,u-d,p-v,y-_).normalize(),n[4].setComponents(l-o,u-h,p-g,y-x).normalize(),e===Wn)n[5].setComponents(l+o,u+h,p+g,y+x).normalize();else if(e===qa)n[5].setComponents(o,h,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(xa.x=i.normal.x>0?t.max.x:t.min.x,xa.y=i.normal.y>0?t.max.y:t.min.y,xa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(xa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function qh(){let s=null,t=!1,e=null,n=null;function i(a,r){e(a,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function nf(s){const t=new WeakMap;function e(o,l){const c=o.array,d=o.usage,h=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,d);else{h.sort((f,v)=>f.start-v.start);let u=0;for(let f=1;f<h.length;f++){const v=h[u],g=h[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++u,h[u]=g)}h.length=u+1;for(let f=0,v=h.length;f<v;f++){const g=h[f];s.bufferSubData(c,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}class Ie extends Qe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,d=l+1,h=t/o,u=e/l,f=[],v=[],g=[],p=[];for(let m=0;m<d;m++){const _=m*u-r;for(let x=0;x<c;x++){const y=x*h-a;v.push(y,-_,0),g.push(0,0,1),p.push(x/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){const x=_+c*m,y=_+c*(m+1),C=_+1+c*(m+1),A=_+1+c*m;f.push(x,y,A),f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new Ae(v,3)),this.setAttribute("normal",new Ae(g,3)),this.setAttribute("uv",new Ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ie(t.width,t.height,t.widthSegments,t.heightSegments)}}var sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,af=`#ifdef USE_ALPHAHASH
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
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hf=`#ifdef USE_AOMAP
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
#endif`,df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uf=`#ifdef USE_BATCHING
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
#endif`,ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vf=`#ifdef USE_IRIDESCENCE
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
#endif`,xf=`#ifdef USE_BUMPMAP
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
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Af=`#define PI 3.141592653589793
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
} // validated`,Rf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cf=`vec3 transformedNormal = objectNormal;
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
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,If=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uf=`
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
}`,Of=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qf=`#ifdef USE_GRADIENTMAP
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
}`,Xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kf=`uniform bool receiveShadow;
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
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,jf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ep=`PhysicalMaterial material;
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
#endif`,np=`struct PhysicalMaterial {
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
}`,ip=`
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wp=`#ifdef USE_NORMALMAP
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
#endif`,Ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hp=`float getShadowMask() {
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
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`#include <common>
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
}`,hm=`#if DEPTH_PACKING == 3200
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
}`,dm=`#define DISTANCE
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
}`,um=`#define DISTANCE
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`uniform float scale;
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
}`,gm=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,xm=`uniform vec3 diffuse;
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
}`,_m=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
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
}`,ym=`#define MATCAP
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
}`,Sm=`#define MATCAP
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
}`,Em=`#define NORMAL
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
}`,bm=`#define NORMAL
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
}`,Tm=`#define PHONG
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
}`,wm=`#define PHONG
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
}`,Am=`#define STANDARD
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
}`,Rm=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Pm=`#define TOON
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
}`,Lm=`uniform float size;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Nm=`uniform vec3 color;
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
}`,Um=`uniform float rotation;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:sf,alphahash_pars_fragment:af,alphamap_fragment:rf,alphamap_pars_fragment:of,alphatest_fragment:lf,alphatest_pars_fragment:cf,aomap_fragment:hf,aomap_pars_fragment:df,batching_pars_vertex:uf,batching_vertex:ff,begin_vertex:pf,beginnormal_vertex:mf,bsdfs:gf,iridescence_fragment:vf,bumpmap_pars_fragment:xf,clipping_planes_fragment:_f,clipping_planes_pars_fragment:Mf,clipping_planes_pars_vertex:yf,clipping_planes_vertex:Sf,color_fragment:Ef,color_pars_fragment:bf,color_pars_vertex:Tf,color_vertex:wf,common:Af,cube_uv_reflection_fragment:Rf,defaultnormal_vertex:Cf,displacementmap_pars_vertex:Pf,displacementmap_vertex:Lf,emissivemap_fragment:If,emissivemap_pars_fragment:Df,colorspace_fragment:Nf,colorspace_pars_fragment:Uf,envmap_fragment:Of,envmap_common_pars_fragment:Ff,envmap_pars_fragment:kf,envmap_pars_vertex:Bf,envmap_physical_pars_fragment:Zf,envmap_vertex:zf,fog_vertex:Gf,fog_pars_vertex:Hf,fog_fragment:Vf,fog_pars_fragment:Wf,gradientmap_pars_fragment:qf,lightmap_pars_fragment:Xf,lights_lambert_fragment:$f,lights_lambert_pars_fragment:Yf,lights_pars_begin:Kf,lights_toon_fragment:jf,lights_toon_pars_fragment:Jf,lights_phong_fragment:Qf,lights_phong_pars_fragment:tp,lights_physical_fragment:ep,lights_physical_pars_fragment:np,lights_fragment_begin:ip,lights_fragment_maps:sp,lights_fragment_end:ap,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:cp,map_fragment:hp,map_pars_fragment:dp,map_particle_fragment:up,map_particle_pars_fragment:fp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:vp,morphnormal_vertex:xp,morphtarget_pars_vertex:_p,morphtarget_vertex:Mp,normal_fragment_begin:yp,normal_fragment_maps:Sp,normal_pars_fragment:Ep,normal_pars_vertex:bp,normal_vertex:Tp,normalmap_pars_fragment:wp,clearcoat_normal_fragment_begin:Ap,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Pp,opaque_fragment:Lp,packing:Ip,premultiplied_alpha_fragment:Dp,project_vertex:Np,dithering_fragment:Up,dithering_pars_fragment:Op,roughnessmap_fragment:Fp,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:Bp,shadowmap_pars_vertex:zp,shadowmap_vertex:Gp,shadowmask_pars_fragment:Hp,skinbase_vertex:Vp,skinning_pars_vertex:Wp,skinning_vertex:qp,skinnormal_vertex:Xp,specularmap_fragment:$p,specularmap_pars_fragment:Yp,tonemapping_fragment:Kp,tonemapping_pars_fragment:Zp,transmission_fragment:jp,transmission_pars_fragment:Jp,uv_pars_fragment:Qp,uv_pars_vertex:tm,uv_vertex:em,worldpos_vertex:nm,background_vert:im,background_frag:sm,backgroundCube_vert:am,backgroundCube_frag:rm,cube_vert:om,cube_frag:lm,depth_vert:cm,depth_frag:hm,distanceRGBA_vert:dm,distanceRGBA_frag:um,equirect_vert:fm,equirect_frag:pm,linedashed_vert:mm,linedashed_frag:gm,meshbasic_vert:vm,meshbasic_frag:xm,meshlambert_vert:_m,meshlambert_frag:Mm,meshmatcap_vert:ym,meshmatcap_frag:Sm,meshnormal_vert:Em,meshnormal_frag:bm,meshphong_vert:Tm,meshphong_frag:wm,meshphysical_vert:Am,meshphysical_frag:Rm,meshtoon_vert:Cm,meshtoon_frag:Pm,points_vert:Lm,points_frag:Im,shadow_vert:Dm,shadow_frag:Nm,sprite_vert:Um,sprite_frag:Om},gt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Cn={basic:{uniforms:Ye([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ye([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ye([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ye([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ye([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ye([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ye([gt.points,gt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ye([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ye([gt.common,gt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ye([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ye([gt.sprite,gt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Ye([gt.common,gt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Ye([gt.lights,gt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Cn.physical={uniforms:Ye([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const _a={r:0,b:0,g:0},Si=new In,Fm=new ge;function km(s,t,e,n,i,a,r){const o=new $t(0);let l=a===!0?0:1,c,d,h=null,u=0,f=null;function v(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function g(_){let x=!1;const y=v(_);y===null?m(o,l):y&&y.isColor&&(m(y,1),x=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(_,x){const y=v(x);y&&(y.isCubeTexture||y.mapping===Ja)?(d===void 0&&(d=new ht(new Ft(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:ps(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),Si.copy(x.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Fm.makeRotationFromEuler(Si)),d.material.toneMapped=fe.getTransfer(y.colorSpace)!==xe,(h!==y||u!==y.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,h=y,u=y.version,f=s.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ht(new Ie(2,2),new pi({name:"BackgroundMaterial",uniforms:ps(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=fe.getTransfer(y.colorSpace)!==xe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,x){_.getRGB(_a,Hh(s)),n.buffers.color.setClear(_a.r,_a.g,_a.b,x,r)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),l=x,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(o,l)},render:g,addToRenderList:p}}function Bm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let a=i,r=!1;function o(M,E,H,D,z){let K=!1;const V=h(D,H,E);a!==V&&(a=V,c(a.object)),K=f(M,D,H,z),K&&v(M,D,H,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,y(M,E,H,D),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function d(M){return s.deleteVertexArray(M)}function h(M,E,H){const D=H.wireframe===!0;let z=n[M.id];z===void 0&&(z={},n[M.id]=z);let K=z[E.id];K===void 0&&(K={},z[E.id]=K);let V=K[D];return V===void 0&&(V=u(l()),K[D]=V),V}function u(M){const E=[],H=[],D=[];for(let z=0;z<e;z++)E[z]=0,H[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:H,attributeDivisors:D,object:M,attributes:{},index:null}}function f(M,E,H,D){const z=a.attributes,K=E.attributes;let V=0;const J=H.getAttributes();for(const q in J)if(J[q].location>=0){const rt=z[q];let xt=K[q];if(xt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor)),rt===void 0||rt.attribute!==xt||xt&&rt.data!==xt.data)return!0;V++}return a.attributesNum!==V||a.index!==D}function v(M,E,H,D){const z={},K=E.attributes;let V=0;const J=H.getAttributes();for(const q in J)if(J[q].location>=0){let rt=K[q];rt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor));const xt={};xt.attribute=rt,rt&&rt.data&&(xt.data=rt.data),z[q]=xt,V++}a.attributes=z,a.attributesNum=V,a.index=D}function g(){const M=a.newAttributes;for(let E=0,H=M.length;E<H;E++)M[E]=0}function p(M){m(M,0)}function m(M,E){const H=a.newAttributes,D=a.enabledAttributes,z=a.attributeDivisors;H[M]=1,D[M]===0&&(s.enableVertexAttribArray(M),D[M]=1),z[M]!==E&&(s.vertexAttribDivisor(M,E),z[M]=E)}function _(){const M=a.newAttributes,E=a.enabledAttributes;for(let H=0,D=E.length;H<D;H++)E[H]!==M[H]&&(s.disableVertexAttribArray(H),E[H]=0)}function x(M,E,H,D,z,K,V){V===!0?s.vertexAttribIPointer(M,E,H,z,K):s.vertexAttribPointer(M,E,H,D,z,K)}function y(M,E,H,D){g();const z=D.attributes,K=H.getAttributes(),V=E.defaultAttributeValues;for(const J in K){const q=K[J];if(q.location>=0){let dt=z[J];if(dt===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),dt!==void 0){const rt=dt.normalized,xt=dt.itemSize,Yt=t.get(dt);if(Yt===void 0)continue;const ft=Yt.buffer,Q=Yt.type,tt=Yt.bytesPerElement,bt=Q===s.INT||Q===s.UNSIGNED_INT||dt.gpuType===al;if(dt.isInterleavedBufferAttribute){const yt=dt.data,Bt=yt.stride,Dt=dt.offset;if(yt.isInstancedInterleavedBuffer){for(let Vt=0;Vt<q.locationSize;Vt++)m(q.location+Vt,yt.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Vt=0;Vt<q.locationSize;Vt++)p(q.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,ft);for(let Vt=0;Vt<q.locationSize;Vt++)x(q.location+Vt,xt/q.locationSize,Q,rt,Bt*tt,(Dt+xt/q.locationSize*Vt)*tt,bt)}else{if(dt.isInstancedBufferAttribute){for(let yt=0;yt<q.locationSize;yt++)m(q.location+yt,dt.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let yt=0;yt<q.locationSize;yt++)p(q.location+yt);s.bindBuffer(s.ARRAY_BUFFER,ft);for(let yt=0;yt<q.locationSize;yt++)x(q.location+yt,xt/q.locationSize,Q,rt,xt*tt,xt/q.locationSize*yt*tt,bt)}}else if(V!==void 0){const rt=V[J];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(q.location,rt);break;case 3:s.vertexAttrib3fv(q.location,rt);break;case 4:s.vertexAttrib4fv(q.location,rt);break;default:s.vertexAttrib1fv(q.location,rt)}}}}_()}function C(){R();for(const M in n){const E=n[M];for(const H in E){const D=E[H];for(const z in D)d(D[z].object),delete D[z];delete E[H]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const E=n[M.id];for(const H in E){const D=E[H];for(const z in D)d(D[z].object),delete D[z];delete E[H]}delete n[M.id]}function T(M){for(const E in n){const H=n[E];if(H[M.id]===void 0)continue;const D=H[M.id];for(const z in D)d(D[z].object),delete D[z];delete H[M.id]}}function R(){W(),r=!0,a!==i&&(a=i,c(a.object))}function W(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:W,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:p,disableUnusedAttributes:_}}function zm(s,t,e){let n;function i(c){n=c}function a(c,d){s.drawArrays(n,c,d),e.update(d,n,1)}function r(c,d,h){h!==0&&(s.drawArraysInstanced(n,c,d,h),e.update(d,n,h))}function o(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let f=0;for(let v=0;v<h;v++)f+=d[v];e.update(f,n,1)}function l(c,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)r(c[v],d[v],u[v]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let v=0;for(let g=0;g<h;g++)v+=d[g];for(let g=0;g<u.length;g++)e.update(v,n,u[g])}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Gm(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){return!(T!==bn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const R=T===Xs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==$n&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ln&&!R)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const T=t.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:C,maxSamples:A}}function Hm(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new Ti,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||i;return i=u,n=h.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const v=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,m=s.get(h);if(!i||v===null||v.length===0||a&&!p)a?d(null):c();else{const _=a?0:n,x=_*4;let y=m.clippingState||null;l.value=y,y=d(v,u,x,f);for(let C=0;C!==x;++C)y[C]=e[C];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,v){const g=h!==null?h.length:0;let p=null;if(g!==0){if(p=l.value,v!==!0||p===null){const m=f+g*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,y=f;x!==g;++x,y+=4)r.copy(h[x]).applyMatrix4(_,o),r.normal.toArray(p,y),p[y+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function Vm(s){let t=new WeakMap;function e(r,o){return o===fo?r.mapping=hs:o===po&&(r.mapping=ds),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===fo||o===po)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Qu(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class ml extends Vh{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const is=4,ec=[.125,.215,.35,.446,.526,.582],Ri=20,Lr=new ml,nc=new $t;let Ir=null,Dr=0,Nr=0,Ur=!1;const wi=(1+Math.sqrt(5))/2,ts=1/wi,ic=[new I(-wi,ts,0),new I(wi,ts,0),new I(-ts,0,wi),new I(ts,0,wi),new I(0,wi,-ts),new I(0,wi,ts),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class sc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ir=this._renderer.getRenderTarget(),Dr=this._renderer.getActiveCubeFace(),Nr=this._renderer.getActiveMipmapLevel(),Ur=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ir,Dr,Nr),this._renderer.xr.enabled=Ur,t.scissorTest=!1,Ma(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hs||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ir=this._renderer.getRenderTarget(),Dr=this._renderer.getActiveCubeFace(),Nr=this._renderer.getActiveMipmapLevel(),Ur=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Xs,format:bn,colorSpace:Yn,depthBuffer:!1},i=ac(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ac(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wm(a)),this._blurMaterial=qm(a,t,e)}return i}_compileMaterial(t){const e=new ht(this._lodPlanes[0],t);this._renderer.compile(e,Lr)}_sceneToCubeUV(t,e,n,i){const o=new Je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(nc),d.toneMapping=qn,d.autoClear=!1;const f=new Le({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),v=new ht(new Ft,f);let g=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,g=!0):(f.color.copy(nc),g=!0);for(let m=0;m<6;m++){const _=m%3;_===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):_===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const x=this._cubeSize;Ma(i,_*x,m>2?x:0,x,x),d.setRenderTarget(i),g&&d.render(v,o),d.render(t,o)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===hs||t.mapping===ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=oc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rc());const a=i?this._cubemapMaterial:this._equirectMaterial,r=new ht(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Ma(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Lr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=ic[(i-a-1)%ic.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",a),this._halfBlur(r,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new ht(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,v=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),g=a/v,p=isFinite(a)?1+Math.floor(d*g):Ri;p>Ri&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ri}`);const m=[];let _=0;for(let T=0;T<Ri;++T){const R=T/g,W=Math.exp(-R*R/2);m.push(W),T===0?_+=W:T<p&&(_+=2*W)}for(let T=0;T<m.length;T++)m[T]=m[T]/_;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=v,u.mipInt.value=x-n;const y=this._sizeLods[i],C=3*y*(i>x-is?i-x+is:0),A=4*(this._cubeSize-y);Ma(e,C,A,3*y,2*y),l.setRenderTarget(e),l.render(h,Lr)}}function Wm(s){const t=[],e=[],n=[];let i=s;const a=s-is+1+ec.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);e.push(o);let l=1/o;r>s-is?l=ec[r-s+is-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,v=6,g=3,p=2,m=1,_=new Float32Array(g*v*f),x=new Float32Array(p*v*f),y=new Float32Array(m*v*f);for(let A=0;A<f;A++){const T=A%3*2/3-1,R=A>2?0:-1,W=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];_.set(W,g*v*A),x.set(u,p*v*A);const M=[A,A,A,A,A,A];y.set(M,m*v*A)}const C=new Qe;C.setAttribute("position",new pn(_,g)),C.setAttribute("uv",new pn(x,p)),C.setAttribute("faceIndex",new pn(y,m)),t.push(C),i>is&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ac(s,t,e){const n=new fi(s,t,e);return n.texture.mapping=Ja,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ma(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function qm(s,t,e){const n=new Float32Array(Ri),i=new I(0,1,0);return new pi({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:gl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function rc(){return new pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function oc(){return new pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function gl(){return`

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
	`}function Xm(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===fo||l===po,d=l===hs||l===ds;if(c||d){let h=t.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new sc(s)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||d&&f&&i(f)?(e===null&&(e=new sc(s)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function i(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function $m(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Fa("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ym(s,t,e,n){const i={},a=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const v in u.attributes)t.remove(u.attributes[v]);for(const v in u.morphAttributes){const g=u.morphAttributes[v];for(let p=0,m=g.length;p<m;p++)t.remove(g[p])}u.removeEventListener("dispose",r),delete i[u.id];const f=a.get(u);f&&(t.remove(f),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(h,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const v in u)t.update(u[v],s.ARRAY_BUFFER);const f=h.morphAttributes;for(const v in f){const g=f[v];for(let p=0,m=g.length;p<m;p++)t.update(g[p],s.ARRAY_BUFFER)}}function c(h){const u=[],f=h.index,v=h.attributes.position;let g=0;if(f!==null){const _=f.array;g=f.version;for(let x=0,y=_.length;x<y;x+=3){const C=_[x+0],A=_[x+1],T=_[x+2];u.push(C,A,A,T,T,C)}}else if(v!==void 0){const _=v.array;g=v.version;for(let x=0,y=_.length/3-1;x<y;x+=3){const C=x+0,A=x+1,T=x+2;u.push(C,A,A,T,T,C)}}else return;const p=new(Nh(u)?Gh:zh)(u,1);p.version=g;const m=a.get(h);m&&t.remove(m),a.set(h,p)}function d(h){const u=a.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function Km(s,t,e){let n;function i(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,f){s.drawElements(n,f,a,u*r),e.update(f,n,1)}function c(u,f,v){v!==0&&(s.drawElementsInstanced(n,f,a,u*r,v),e.update(f,n,v))}function d(u,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,v);let p=0;for(let m=0;m<v;m++)p+=f[m];e.update(p,n,1)}function h(u,f,v,g){if(v===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)c(u[m]/r,f[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,a,u,0,g,0,v);let m=0;for(let _=0;_<v;_++)m+=f[_];for(let _=0;_<g.length;_++)e.update(m,n,g[_])}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Zm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function jm(s,t,e){const n=new WeakMap,i=new me;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;v===!0&&(y=1),g===!0&&(y=2),p===!0&&(y=3);let C=o.attributes.position.count*y,A=1;C>t.maxTextureSize&&(A=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const T=new Float32Array(C*A*4*h),R=new Oh(T,C,A,h);R.type=Ln,R.needsUpdate=!0;const W=y*4;for(let E=0;E<h;E++){const H=m[E],D=_[E],z=x[E],K=C*A*4*E;for(let V=0;V<H.count;V++){const J=V*W;v===!0&&(i.fromBufferAttribute(H,V),T[K+J+0]=i.x,T[K+J+1]=i.y,T[K+J+2]=i.z,T[K+J+3]=0),g===!0&&(i.fromBufferAttribute(D,V),T[K+J+4]=i.x,T[K+J+5]=i.y,T[K+J+6]=i.z,T[K+J+7]=0),p===!0&&(i.fromBufferAttribute(z,V),T[K+J+8]=i.x,T[K+J+9]=i.y,T[K+J+10]=i.z,T[K+J+11]=z.itemSize===4?i.w:1)}}u={count:h,texture:R,size:new re(C,A)},n.set(o,u),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let v=0;for(let p=0;p<c.length;p++)v+=c[p];const g=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function Jm(s,t,e,n){let i=new WeakMap;function a(l){const c=n.render.frame,d=l.geometry,h=t.get(l,d);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return h}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}class Xh extends qe{constructor(t,e,n,i,a,r,o,l,c,d=rs){if(d!==rs&&d!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===rs&&(n=Di),n===void 0&&d===fs&&(n=us),super(null,i,a,r,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Se,this.minFilter=l!==void 0?l:Se,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const $h=new qe,lc=new Xh(1,1),Yh=new Oh,Kh=new Fu,Zh=new Wh,cc=[],hc=[],dc=new Float32Array(16),uc=new Float32Array(9),fc=new Float32Array(4);function Ss(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=cc[i];if(a===void 0&&(a=new Float32Array(i),cc[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function tr(s,t){let e=hc[t];e===void 0&&(e=new Int32Array(t),hc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Qm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function t0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function e0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function n0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function i0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;fc.set(n),s.uniformMatrix2fv(this.addr,!1,fc),Ne(e,n)}}function s0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;uc.set(n),s.uniformMatrix3fv(this.addr,!1,uc),Ne(e,n)}}function a0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;dc.set(n),s.uniformMatrix4fv(this.addr,!1,dc),Ne(e,n)}}function r0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function o0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function l0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function c0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function h0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function d0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function u0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function f0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function p0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(lc.compareFunction=Dh,a=lc):a=$h,e.setTexture2D(t||a,i)}function m0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Kh,i)}function g0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Zh,i)}function v0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Yh,i)}function x0(s){switch(s){case 5126:return Qm;case 35664:return t0;case 35665:return e0;case 35666:return n0;case 35674:return i0;case 35675:return s0;case 35676:return a0;case 5124:case 35670:return r0;case 35667:case 35671:return o0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return h0;case 36294:return d0;case 36295:return u0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return v0}}function _0(s,t){s.uniform1fv(this.addr,t)}function M0(s,t){const e=Ss(t,this.size,2);s.uniform2fv(this.addr,e)}function y0(s,t){const e=Ss(t,this.size,3);s.uniform3fv(this.addr,e)}function S0(s,t){const e=Ss(t,this.size,4);s.uniform4fv(this.addr,e)}function E0(s,t){const e=Ss(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function b0(s,t){const e=Ss(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function T0(s,t){const e=Ss(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function w0(s,t){s.uniform1iv(this.addr,t)}function A0(s,t){s.uniform2iv(this.addr,t)}function R0(s,t){s.uniform3iv(this.addr,t)}function C0(s,t){s.uniform4iv(this.addr,t)}function P0(s,t){s.uniform1uiv(this.addr,t)}function L0(s,t){s.uniform2uiv(this.addr,t)}function I0(s,t){s.uniform3uiv(this.addr,t)}function D0(s,t){s.uniform4uiv(this.addr,t)}function N0(s,t,e){const n=this.cache,i=t.length,a=tr(e,i);De(n,a)||(s.uniform1iv(this.addr,a),Ne(n,a));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||$h,a[r])}function U0(s,t,e){const n=this.cache,i=t.length,a=tr(e,i);De(n,a)||(s.uniform1iv(this.addr,a),Ne(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Kh,a[r])}function O0(s,t,e){const n=this.cache,i=t.length,a=tr(e,i);De(n,a)||(s.uniform1iv(this.addr,a),Ne(n,a));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Zh,a[r])}function F0(s,t,e){const n=this.cache,i=t.length,a=tr(e,i);De(n,a)||(s.uniform1iv(this.addr,a),Ne(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Yh,a[r])}function k0(s){switch(s){case 5126:return _0;case 35664:return M0;case 35665:return y0;case 35666:return S0;case 35674:return E0;case 35675:return b0;case 35676:return T0;case 5124:case 35670:return w0;case 35667:case 35671:return A0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return P0;case 36294:return L0;case 36295:return I0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return F0}}class B0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x0(e.type)}}class z0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=k0(e.type)}}class G0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const Or=/(\w+)(\])?(\[|\.)?/g;function pc(s,t){s.seq.push(t),s.map[t.id]=t}function H0(s,t,e){const n=s.name,i=n.length;for(Or.lastIndex=0;;){const a=Or.exec(n),r=Or.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){pc(e,c===void 0?new B0(o,s,t):new z0(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new G0(o),pc(e,h)),e=h}}}class ka{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),r=t.getUniformLocation(e,a.name);H0(a,r,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function mc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const V0=37297;let W0=0;function q0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}function X0(s){const t=fe.getPrimaries(fe.workingColorSpace),e=fe.getPrimaries(s);let n;switch(t===e?n="":t===Wa&&e===Va?n="LinearDisplayP3ToLinearSRGB":t===Va&&e===Wa&&(n="LinearSRGBToLinearDisplayP3"),s){case Yn:case Qa:return[n,"LinearTransferOETF"];case hn:case ul:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function gc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+q0(s.getShaderSource(t),r)}else return i}function $0(s,t){const e=X0(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Y0(s,t){let e;switch(t){case Yd:e="Linear";break;case Kd:e="Reinhard";break;case Zd:e="Cineon";break;case jd:e="ACESFilmic";break;case Qd:e="AgX";break;case tu:e="Neutral";break;case Jd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ya=new I;function K0(){fe.getLuminanceCoefficients(ya);const s=ya.x.toFixed(4),t=ya.y.toFixed(4),e=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function j0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function J0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function Ns(s){return s!==""}function vc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ho(s){return s.replace(Q0,eg)}const tg=new Map;function eg(s,t){let e=Qt[t];if(e===void 0){const n=tg.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ho(e)}const ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _c(s){return s.replace(ng,ig)}function ig(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Mc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function sg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===yh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ad?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function ag(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case hs:case ds:t="ENVMAP_TYPE_CUBE";break;case Ja:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ds&&(t="ENVMAP_MODE_REFRACTION"),t}function og(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case sl:t="ENVMAP_BLENDING_MULTIPLY";break;case Xd:t="ENVMAP_BLENDING_MIX";break;case $d:t="ENVMAP_BLENDING_ADD";break}return t}function lg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function cg(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=sg(e),c=ag(e),d=rg(e),h=og(e),u=lg(e),f=Z0(e),v=j0(a),g=i.createProgram();let p,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ns).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ns).join(`
`),m.length>0&&(m+=`
`)):(p=[Mc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),m=[Mc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==qn?Y0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,$0("linearToOutputTexel",e.outputColorSpace),K0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ns).join(`
`)),r=Ho(r),r=vc(r,e),r=xc(r,e),o=Ho(o),o=vc(o,e),o=xc(o,e),r=_c(r),o=_c(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=_+p+r,y=_+m+o,C=mc(i,i.VERTEX_SHADER,x),A=mc(i,i.FRAGMENT_SHADER,y);i.attachShader(g,C),i.attachShader(g,A),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(E){if(s.debug.checkShaderErrors){const H=i.getProgramInfoLog(g).trim(),D=i.getShaderInfoLog(C).trim(),z=i.getShaderInfoLog(A).trim();let K=!0,V=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,C,A);else{const J=gc(i,C,"vertex"),q=gc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+H+`
`+J+`
`+q)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(D===""||z==="")&&(V=!1);V&&(E.diagnostics={runnable:K,programLog:H,vertexShader:{log:D,prefix:p},fragmentShader:{log:z,prefix:m}})}i.deleteShader(C),i.deleteShader(A),R=new ka(i,g),W=J0(i,g)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let W;this.getAttributes=function(){return W===void 0&&T(this),W};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(g,V0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=A,this}let hg=0;class dg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ug(t),e.set(t,n)),n}}class ug{constructor(t){this.id=hg++,this.code=t,this.usedTimes=0}}function fg(s,t,e,n,i,a,r){const o=new kh,l=new dg,c=new Set,d=[],h=i.logarithmicDepthBuffer,u=i.reverseDepthBuffer,f=i.vertexTextures;let v=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,E,H,D,z){const K=D.fog,V=z.geometry,J=M.isMeshStandardMaterial?D.environment:null,q=(M.isMeshStandardMaterial?e:t).get(M.envMap||J),dt=q&&q.mapping===Ja?q.image.height:null,rt=g[M.type];M.precision!==null&&(v=i.getMaxPrecision(M.precision),v!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",v,"instead."));const xt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Yt=xt!==void 0?xt.length:0;let ft=0;V.morphAttributes.position!==void 0&&(ft=1),V.morphAttributes.normal!==void 0&&(ft=2),V.morphAttributes.color!==void 0&&(ft=3);let Q,tt,bt,yt;if(rt){const ze=Cn[rt];Q=ze.vertexShader,tt=ze.fragmentShader}else Q=M.vertexShader,tt=M.fragmentShader,l.update(M),bt=l.getVertexShaderID(M),yt=l.getFragmentShaderID(M);const Bt=s.getRenderTarget(),Dt=z.isInstancedMesh===!0,Vt=z.isBatchedMesh===!0,Kt=!!M.map,ee=!!M.matcap,L=!!q,de=!!M.aoMap,Wt=!!M.lightMap,Jt=!!M.bumpMap,Nt=!!M.normalMap,Tt=!!M.displacementMap,lt=!!M.emissiveMap,w=!!M.metalnessMap,S=!!M.roughnessMap,P=M.anisotropy>0,G=M.clearcoat>0,Y=M.dispersion>0,k=M.iridescence>0,at=M.sheen>0,et=M.transmission>0,ut=P&&!!M.anisotropyMap,qt=G&&!!M.clearcoatMap,st=G&&!!M.clearcoatNormalMap,St=G&&!!M.clearcoatRoughnessMap,Ot=k&&!!M.iridescenceMap,zt=k&&!!M.iridescenceThicknessMap,vt=at&&!!M.sheenColorMap,ie=at&&!!M.sheenRoughnessMap,Xt=!!M.specularMap,Zt=!!M.specularColorMap,U=!!M.specularIntensityMap,wt=et&&!!M.transmissionMap,Z=et&&!!M.thicknessMap,nt=!!M.gradientMap,_t=!!M.alphaMap,Et=M.alphaTest>0,ne=!!M.alphaHash,ve=!!M.extensions;let Ue=qn;M.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(Ue=s.toneMapping);const jt={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:Q,fragmentShader:tt,defines:M.defines,customVertexShaderID:bt,customFragmentShaderID:yt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:v,batching:Vt,batchingColor:Vt&&z._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&z.instanceColor!==null,instancingMorph:Dt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Bt===null?s.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:Yn,alphaToCoverage:!!M.alphaToCoverage,map:Kt,matcap:ee,envMap:L,envMapMode:L&&q.mapping,envMapCubeUVHeight:dt,aoMap:de,lightMap:Wt,bumpMap:Jt,normalMap:Nt,displacementMap:f&&Tt,emissiveMap:lt,normalMapObjectSpace:Nt&&M.normalMapType===su,normalMapTangentSpace:Nt&&M.normalMapType===Ih,metalnessMap:w,roughnessMap:S,anisotropy:P,anisotropyMap:ut,clearcoat:G,clearcoatMap:qt,clearcoatNormalMap:st,clearcoatRoughnessMap:St,dispersion:Y,iridescence:k,iridescenceMap:Ot,iridescenceThicknessMap:zt,sheen:at,sheenColorMap:vt,sheenRoughnessMap:ie,specularMap:Xt,specularColorMap:Zt,specularIntensityMap:U,transmission:et,transmissionMap:wt,thicknessMap:Z,gradientMap:nt,opaque:M.transparent===!1&&M.blending===as&&M.alphaToCoverage===!1,alphaMap:_t,alphaTest:Et,alphaHash:ne,combine:M.combine,mapUv:Kt&&p(M.map.channel),aoMapUv:de&&p(M.aoMap.channel),lightMapUv:Wt&&p(M.lightMap.channel),bumpMapUv:Jt&&p(M.bumpMap.channel),normalMapUv:Nt&&p(M.normalMap.channel),displacementMapUv:Tt&&p(M.displacementMap.channel),emissiveMapUv:lt&&p(M.emissiveMap.channel),metalnessMapUv:w&&p(M.metalnessMap.channel),roughnessMapUv:S&&p(M.roughnessMap.channel),anisotropyMapUv:ut&&p(M.anisotropyMap.channel),clearcoatMapUv:qt&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:st&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(M.sheenRoughnessMap.channel),specularMapUv:Xt&&p(M.specularMap.channel),specularColorMapUv:Zt&&p(M.specularColorMap.channel),specularIntensityMapUv:U&&p(M.specularIntensityMap.channel),transmissionMapUv:wt&&p(M.transmissionMap.channel),thicknessMapUv:Z&&p(M.thicknessMap.channel),alphaMapUv:_t&&p(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Nt||P),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!V.attributes.uv&&(Kt||_t),fog:!!K,useFog:M.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:u,skinning:z.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Yt,morphTextureStride:ft,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Kt&&M.map.isVideoTexture===!0&&fe.getTransfer(M.map.colorSpace)===xe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ce,flipSided:M.side===Ke,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ve&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&M.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function _(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const H in M.defines)E.push(H),E.push(M.defines[H]);return M.isRawShaderMaterial===!1&&(x(E,M),y(E,M),E.push(s.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function x(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function y(M,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.alphaToCoverage&&o.enable(20),M.push(o.mask)}function C(M){const E=g[M.type];let H;if(E){const D=Cn[E];H=Ku.clone(D.uniforms)}else H=M.uniforms;return H}function A(M,E){let H;for(let D=0,z=d.length;D<z;D++){const K=d[D];if(K.cacheKey===E){H=K,++H.usedTimes;break}}return H===void 0&&(H=new cg(s,E,M,a),d.push(H)),H}function T(M){if(--M.usedTimes===0){const E=d.indexOf(M);d[E]=d[d.length-1],d.pop(),M.destroy()}}function R(M){l.remove(M)}function W(){l.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:C,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:d,dispose:W}}function pg(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function mg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function yc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Sc(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(h,u,f,v,g,p){let m=s[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:f,groupOrder:v,renderOrder:h.renderOrder,z:g,group:p},s[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=f,m.groupOrder=v,m.renderOrder=h.renderOrder,m.z=g,m.group=p),t++,m}function o(h,u,f,v,g,p){const m=r(h,u,f,v,g,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(h,u,f,v,g,p){const m=r(h,u,f,v,g,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(h,u){e.length>1&&e.sort(h||mg),n.length>1&&n.sort(u||yc),i.length>1&&i.sort(u||yc)}function d(){for(let h=t,u=s.length;h<u;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:o,unshift:l,finish:d,sort:c}}function gg(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new Sc,s.set(n,[r])):i>=a.length?(r=new Sc,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function vg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new $t};break;case"SpotLight":e={position:new I,direction:new I,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function xg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let _g=0;function Mg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function yg(s){const t=new vg,e=xg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,a=new ge,r=new ge;function o(c){let d=0,h=0,u=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let f=0,v=0,g=0,p=0,m=0,_=0,x=0,y=0,C=0,A=0,T=0;c.sort(Mg);for(let W=0,M=c.length;W<M;W++){const E=c[W],H=E.color,D=E.intensity,z=E.distance,K=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=H.r*D,h+=H.g*D,u+=H.b*D;else if(E.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(E.sh.coefficients[V],D);T++}else if(E.isDirectionalLight){const V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const J=E.shadow,q=e.get(E);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=E.shadow.matrix,_++}n.directional[f]=V,f++}else if(E.isSpotLight){const V=t.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(H).multiplyScalar(D),V.distance=z,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,n.spot[g]=V;const J=E.shadow;if(E.map&&(n.spotLightMap[C]=E.map,C++,J.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[g]=J.matrix,E.castShadow){const q=e.get(E);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.spotShadow[g]=q,n.spotShadowMap[g]=K,y++}g++}else if(E.isRectAreaLight){const V=t.get(E);V.color.copy(H).multiplyScalar(D),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),n.rectArea[p]=V,p++}else if(E.isPointLight){const V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){const J=E.shadow,q=e.get(E);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,q.shadowCameraNear=J.camera.near,q.shadowCameraFar=J.camera.far,n.pointShadow[v]=q,n.pointShadowMap[v]=K,n.pointShadowMatrix[v]=E.shadow.matrix,x++}n.point[v]=V,v++}else if(E.isHemisphereLight){const V=t.get(E);V.skyColor.copy(E.color).multiplyScalar(D),V.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[m]=V,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const R=n.hash;(R.directionalLength!==f||R.pointLength!==v||R.spotLength!==g||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==_||R.numPointShadows!==x||R.numSpotShadows!==y||R.numSpotMaps!==C||R.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=p,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,R.directionalLength=f,R.pointLength=v,R.spotLength=g,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=_,R.numPointShadows=x,R.numSpotShadows=y,R.numSpotMaps=C,R.numLightProbes=T,n.version=_g++)}function l(c,d){let h=0,u=0,f=0,v=0,g=0;const p=d.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){const x=c[m];if(x.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),h++}else if(x.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),f++}else if(x.isRectAreaLight){const y=n.rectArea[v];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),r.identity(),a.copy(x.matrixWorld),a.premultiply(p),r.extractRotation(a),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),v++}else if(x.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),u++}else if(x.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Ec(s){const t=new yg(s),e=[],n=[];function i(d){c.camera=d,e.length=0,n.length=0}function a(d){e.push(d)}function r(d){n.push(d)}function o(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function Sg(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new Ec(s),t.set(i,[o])):a>=r.length?(o=new Ec(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Eg extends ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class bg extends ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wg=`uniform sampler2D shadow_pass;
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
}`;function Ag(s,t,e){let n=new pl;const i=new re,a=new re,r=new me,o=new Eg({depthPacking:iu}),l=new bg,c={},d=e.maxTextureSize,h={[ui]:Ke,[Ke]:ui,[Ce]:Ce},u=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Tg,fragmentShader:wg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const v=new Qe;v.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ht(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yh;let m=this.type;this.render=function(A,T,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const W=s.getRenderTarget(),M=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),H=s.state;H.setBlending(di),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const D=m!==Gn&&this.type===Gn,z=m===Gn&&this.type!==Gn;for(let K=0,V=A.length;K<V;K++){const J=A[K],q=J.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const dt=q.getFrameExtents();if(i.multiply(dt),a.copy(q.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/dt.x),i.x=a.x*dt.x,q.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/dt.y),i.y=a.y*dt.y,q.mapSize.y=a.y)),q.map===null||D===!0||z===!0){const xt=this.type!==Gn?{minFilter:Se,magFilter:Se}:{};q.map!==null&&q.map.dispose(),q.map=new fi(i.x,i.y,xt),q.map.texture.name=J.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();const rt=q.getViewportCount();for(let xt=0;xt<rt;xt++){const Yt=q.getViewport(xt);r.set(a.x*Yt.x,a.y*Yt.y,a.x*Yt.z,a.y*Yt.w),H.viewport(r),q.updateMatrices(J,xt),n=q.getFrustum(),y(T,R,q.camera,J,this.type)}q.isPointLightShadow!==!0&&this.type===Gn&&_(q,R),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(W,M,E)};function _(A,T){const R=t.update(g);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new fi(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(T,null,R,u,g,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(T,null,R,f,g,null)}function x(A,T,R,W){let M=null;const E=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)M=E;else if(M=R.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const H=M.uuid,D=T.uuid;let z=c[H];z===void 0&&(z={},c[H]=z);let K=z[D];K===void 0&&(K=M.clone(),z[D]=K,T.addEventListener("dispose",C)),M=K}if(M.visible=T.visible,M.wireframe=T.wireframe,W===Gn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:h[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const H=s.properties.get(M);H.light=R}return M}function y(A,T,R,W,M){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Gn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const D=t.update(A),z=A.material;if(Array.isArray(z)){const K=D.groups;for(let V=0,J=K.length;V<J;V++){const q=K[V],dt=z[q.materialIndex];if(dt&&dt.visible){const rt=x(A,dt,W,M);A.onBeforeShadow(s,A,T,R,D,rt,q),s.renderBufferDirect(R,null,D,rt,A,q),A.onAfterShadow(s,A,T,R,D,rt,q)}}}else if(z.visible){const K=x(A,z,W,M);A.onBeforeShadow(s,A,T,R,D,K,null),s.renderBufferDirect(R,null,D,K,A,null),A.onAfterShadow(s,A,T,R,D,K,null)}}const H=A.children;for(let D=0,z=H.length;D<z;D++)y(H[D],T,R,W,M)}function C(A){A.target.removeEventListener("dispose",C);for(const R in c){const W=c[R],M=A.target.uuid;M in W&&(W[M].dispose(),delete W[M])}}}const Rg={[ao]:ro,[oo]:ho,[lo]:uo,[cs]:co,[ro]:ao,[ho]:oo,[uo]:lo,[co]:cs};function Cg(s){function t(){let U=!1;const wt=new me;let Z=null;const nt=new me(0,0,0,0);return{setMask:function(_t){Z!==_t&&!U&&(s.colorMask(_t,_t,_t,_t),Z=_t)},setLocked:function(_t){U=_t},setClear:function(_t,Et,ne,ve,Ue){Ue===!0&&(_t*=ve,Et*=ve,ne*=ve),wt.set(_t,Et,ne,ve),nt.equals(wt)===!1&&(s.clearColor(_t,Et,ne,ve),nt.copy(wt))},reset:function(){U=!1,Z=null,nt.set(-1,0,0,0)}}}function e(){let U=!1,wt=!1,Z=null,nt=null,_t=null;return{setReversed:function(Et){wt=Et},setTest:function(Et){Et?bt(s.DEPTH_TEST):yt(s.DEPTH_TEST)},setMask:function(Et){Z!==Et&&!U&&(s.depthMask(Et),Z=Et)},setFunc:function(Et){if(wt&&(Et=Rg[Et]),nt!==Et){switch(Et){case ao:s.depthFunc(s.NEVER);break;case ro:s.depthFunc(s.ALWAYS);break;case oo:s.depthFunc(s.LESS);break;case cs:s.depthFunc(s.LEQUAL);break;case lo:s.depthFunc(s.EQUAL);break;case co:s.depthFunc(s.GEQUAL);break;case ho:s.depthFunc(s.GREATER);break;case uo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}nt=Et}},setLocked:function(Et){U=Et},setClear:function(Et){_t!==Et&&(s.clearDepth(Et),_t=Et)},reset:function(){U=!1,Z=null,nt=null,_t=null}}}function n(){let U=!1,wt=null,Z=null,nt=null,_t=null,Et=null,ne=null,ve=null,Ue=null;return{setTest:function(jt){U||(jt?bt(s.STENCIL_TEST):yt(s.STENCIL_TEST))},setMask:function(jt){wt!==jt&&!U&&(s.stencilMask(jt),wt=jt)},setFunc:function(jt,ze,vn){(Z!==jt||nt!==ze||_t!==vn)&&(s.stencilFunc(jt,ze,vn),Z=jt,nt=ze,_t=vn)},setOp:function(jt,ze,vn){(Et!==jt||ne!==ze||ve!==vn)&&(s.stencilOp(jt,ze,vn),Et=jt,ne=ze,ve=vn)},setLocked:function(jt){U=jt},setClear:function(jt){Ue!==jt&&(s.clearStencil(jt),Ue=jt)},reset:function(){U=!1,wt=null,Z=null,nt=null,_t=null,Et=null,ne=null,ve=null,Ue=null}}}const i=new t,a=new e,r=new n,o=new WeakMap,l=new WeakMap;let c={},d={},h=new WeakMap,u=[],f=null,v=!1,g=null,p=null,m=null,_=null,x=null,y=null,C=null,A=new $t(0,0,0),T=0,R=!1,W=null,M=null,E=null,H=null,D=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,V=0;const J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(J)[1]),K=V>=1):J.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),K=V>=2);let q=null,dt={};const rt=s.getParameter(s.SCISSOR_BOX),xt=s.getParameter(s.VIEWPORT),Yt=new me().fromArray(rt),ft=new me().fromArray(xt);function Q(U,wt,Z,nt){const _t=new Uint8Array(4),Et=s.createTexture();s.bindTexture(U,Et),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ne=0;ne<Z;ne++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(wt,0,s.RGBA,1,1,nt,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(wt+ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return Et}const tt={};tt[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),tt[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),tt[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),a.setClear(1),r.setClear(0),bt(s.DEPTH_TEST),a.setFunc(cs),Wt(!1),Jt(Pl),bt(s.CULL_FACE),L(di);function bt(U){c[U]!==!0&&(s.enable(U),c[U]=!0)}function yt(U){c[U]!==!1&&(s.disable(U),c[U]=!1)}function Bt(U,wt){return d[U]!==wt?(s.bindFramebuffer(U,wt),d[U]=wt,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=wt),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=wt),!0):!1}function Dt(U,wt){let Z=u,nt=!1;if(U){Z=h.get(wt),Z===void 0&&(Z=[],h.set(wt,Z));const _t=U.textures;if(Z.length!==_t.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,ne=_t.length;Et<ne;Et++)Z[Et]=s.COLOR_ATTACHMENT0+Et;Z.length=_t.length,nt=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,nt=!0);nt&&s.drawBuffers(Z)}function Vt(U){return f!==U?(s.useProgram(U),f=U,!0):!1}const Kt={[Ai]:s.FUNC_ADD,[Cd]:s.FUNC_SUBTRACT,[Pd]:s.FUNC_REVERSE_SUBTRACT};Kt[Ld]=s.MIN,Kt[Id]=s.MAX;const ee={[Dd]:s.ZERO,[Nd]:s.ONE,[Ud]:s.SRC_COLOR,[io]:s.SRC_ALPHA,[Gd]:s.SRC_ALPHA_SATURATE,[Bd]:s.DST_COLOR,[Fd]:s.DST_ALPHA,[Od]:s.ONE_MINUS_SRC_COLOR,[so]:s.ONE_MINUS_SRC_ALPHA,[zd]:s.ONE_MINUS_DST_COLOR,[kd]:s.ONE_MINUS_DST_ALPHA,[Hd]:s.CONSTANT_COLOR,[Vd]:s.ONE_MINUS_CONSTANT_COLOR,[Wd]:s.CONSTANT_ALPHA,[qd]:s.ONE_MINUS_CONSTANT_ALPHA};function L(U,wt,Z,nt,_t,Et,ne,ve,Ue,jt){if(U===di){v===!0&&(yt(s.BLEND),v=!1);return}if(v===!1&&(bt(s.BLEND),v=!0),U!==Rd){if(U!==g||jt!==R){if((p!==Ai||x!==Ai)&&(s.blendEquation(s.FUNC_ADD),p=Ai,x=Ai),jt)switch(U){case as:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ll:s.blendFunc(s.ONE,s.ONE);break;case Il:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case as:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ll:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Il:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}m=null,_=null,y=null,C=null,A.set(0,0,0),T=0,g=U,R=jt}return}_t=_t||wt,Et=Et||Z,ne=ne||nt,(wt!==p||_t!==x)&&(s.blendEquationSeparate(Kt[wt],Kt[_t]),p=wt,x=_t),(Z!==m||nt!==_||Et!==y||ne!==C)&&(s.blendFuncSeparate(ee[Z],ee[nt],ee[Et],ee[ne]),m=Z,_=nt,y=Et,C=ne),(ve.equals(A)===!1||Ue!==T)&&(s.blendColor(ve.r,ve.g,ve.b,Ue),A.copy(ve),T=Ue),g=U,R=!1}function de(U,wt){U.side===Ce?yt(s.CULL_FACE):bt(s.CULL_FACE);let Z=U.side===Ke;wt&&(Z=!Z),Wt(Z),U.blending===as&&U.transparent===!1?L(di):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),i.setMask(U.colorWrite);const nt=U.stencilWrite;r.setTest(nt),nt&&(r.setMask(U.stencilWriteMask),r.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),r.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Tt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?bt(s.SAMPLE_ALPHA_TO_COVERAGE):yt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(U){W!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),W=U)}function Jt(U){U!==Td?(bt(s.CULL_FACE),U!==M&&(U===Pl?s.cullFace(s.BACK):U===wd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):yt(s.CULL_FACE),M=U}function Nt(U){U!==E&&(K&&s.lineWidth(U),E=U)}function Tt(U,wt,Z){U?(bt(s.POLYGON_OFFSET_FILL),(H!==wt||D!==Z)&&(s.polygonOffset(wt,Z),H=wt,D=Z)):yt(s.POLYGON_OFFSET_FILL)}function lt(U){U?bt(s.SCISSOR_TEST):yt(s.SCISSOR_TEST)}function w(U){U===void 0&&(U=s.TEXTURE0+z-1),q!==U&&(s.activeTexture(U),q=U)}function S(U,wt,Z){Z===void 0&&(q===null?Z=s.TEXTURE0+z-1:Z=q);let nt=dt[Z];nt===void 0&&(nt={type:void 0,texture:void 0},dt[Z]=nt),(nt.type!==U||nt.texture!==wt)&&(q!==Z&&(s.activeTexture(Z),q=Z),s.bindTexture(U,wt||tt[U]),nt.type=U,nt.texture=wt)}function P(){const U=dt[q];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function G(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ot(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(U){Yt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Yt.copy(U))}function vt(U){ft.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),ft.copy(U))}function ie(U,wt){let Z=l.get(wt);Z===void 0&&(Z=new WeakMap,l.set(wt,Z));let nt=Z.get(U);nt===void 0&&(nt=s.getUniformBlockIndex(wt,U.name),Z.set(U,nt))}function Xt(U,wt){const nt=l.get(wt).get(U);o.get(wt)!==nt&&(s.uniformBlockBinding(wt,nt,U.__bindingPointIndex),o.set(wt,nt))}function Zt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},q=null,dt={},d={},h=new WeakMap,u=[],f=null,v=!1,g=null,p=null,m=null,_=null,x=null,y=null,C=null,A=new $t(0,0,0),T=0,R=!1,W=null,M=null,E=null,H=null,D=null,Yt.set(0,0,s.canvas.width,s.canvas.height),ft.set(0,0,s.canvas.width,s.canvas.height),i.reset(),a.reset(),r.reset()}return{buffers:{color:i,depth:a,stencil:r},enable:bt,disable:yt,bindFramebuffer:Bt,drawBuffers:Dt,useProgram:Vt,setBlending:L,setMaterial:de,setFlipSided:Wt,setCullFace:Jt,setLineWidth:Nt,setPolygonOffset:Tt,setScissorTest:lt,activeTexture:w,bindTexture:S,unbindTexture:P,compressedTexImage2D:G,compressedTexImage3D:Y,texImage2D:St,texImage3D:Ot,updateUBOMapping:ie,uniformBlockBinding:Xt,texStorage2D:qt,texStorage3D:st,texSubImage2D:k,texSubImage3D:at,compressedTexSubImage2D:et,compressedTexSubImage3D:ut,scissor:zt,viewport:vt,reset:Zt}}function bc(s,t,e,n){const i=Pg(n);switch(e){case wh:return s*t;case Rh:return s*t;case Ch:return s*t*2;case ll:return s*t/i.components*i.byteLength;case cl:return s*t/i.components*i.byteLength;case Ph:return s*t*2/i.components*i.byteLength;case hl:return s*t*2/i.components*i.byteLength;case Ah:return s*t*3/i.components*i.byteLength;case bn:return s*t*4/i.components*i.byteLength;case dl:return s*t*4/i.components*i.byteLength;case Ia:case Da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Na:case Ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vo:case _o:return Math.max(s,16)*Math.max(t,8)/4;case go:case xo:return Math.max(s,8)*Math.max(t,8)/2;case Mo:case yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case So:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case To:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case wo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Co:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Po:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Lo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Io:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Do:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case No:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Oa:case Fo:case ko:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Lh:case Bo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case zo:case Go:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pg(s){switch(s){case $n:case Eh:return{byteLength:1,components:1};case Vs:case bh:case Xs:return{byteLength:2,components:1};case rl:case ol:return{byteLength:2,components:4};case Di:case al:case Ln:return{byteLength:4,components:1};case Th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Lg(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(w,S){return f?new OffscreenCanvas(w,S):Xa("canvas")}function g(w,S,P){let G=1;const Y=lt(w);if((Y.width>P||Y.height>P)&&(G=P/Math.max(Y.width,Y.height)),G<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const k=Math.floor(G*Y.width),at=Math.floor(G*Y.height);h===void 0&&(h=v(k,at));const et=S?v(k,at):h;return et.width=k,et.height=at,et.getContext("2d").drawImage(w,0,0,k,at),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+k+"x"+at+")."),et}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),w;return w}function p(w){return w.generateMipmaps&&w.minFilter!==Se&&w.minFilter!==Sn}function m(w){s.generateMipmap(w)}function _(w,S,P,G,Y=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let k=S;if(S===s.RED&&(P===s.FLOAT&&(k=s.R32F),P===s.HALF_FLOAT&&(k=s.R16F),P===s.UNSIGNED_BYTE&&(k=s.R8)),S===s.RED_INTEGER&&(P===s.UNSIGNED_BYTE&&(k=s.R8UI),P===s.UNSIGNED_SHORT&&(k=s.R16UI),P===s.UNSIGNED_INT&&(k=s.R32UI),P===s.BYTE&&(k=s.R8I),P===s.SHORT&&(k=s.R16I),P===s.INT&&(k=s.R32I)),S===s.RG&&(P===s.FLOAT&&(k=s.RG32F),P===s.HALF_FLOAT&&(k=s.RG16F),P===s.UNSIGNED_BYTE&&(k=s.RG8)),S===s.RG_INTEGER&&(P===s.UNSIGNED_BYTE&&(k=s.RG8UI),P===s.UNSIGNED_SHORT&&(k=s.RG16UI),P===s.UNSIGNED_INT&&(k=s.RG32UI),P===s.BYTE&&(k=s.RG8I),P===s.SHORT&&(k=s.RG16I),P===s.INT&&(k=s.RG32I)),S===s.RGB_INTEGER&&(P===s.UNSIGNED_BYTE&&(k=s.RGB8UI),P===s.UNSIGNED_SHORT&&(k=s.RGB16UI),P===s.UNSIGNED_INT&&(k=s.RGB32UI),P===s.BYTE&&(k=s.RGB8I),P===s.SHORT&&(k=s.RGB16I),P===s.INT&&(k=s.RGB32I)),S===s.RGBA_INTEGER&&(P===s.UNSIGNED_BYTE&&(k=s.RGBA8UI),P===s.UNSIGNED_SHORT&&(k=s.RGBA16UI),P===s.UNSIGNED_INT&&(k=s.RGBA32UI),P===s.BYTE&&(k=s.RGBA8I),P===s.SHORT&&(k=s.RGBA16I),P===s.INT&&(k=s.RGBA32I)),S===s.RGB&&P===s.UNSIGNED_INT_5_9_9_9_REV&&(k=s.RGB9_E5),S===s.RGBA){const at=Y?Ha:fe.getTransfer(G);P===s.FLOAT&&(k=s.RGBA32F),P===s.HALF_FLOAT&&(k=s.RGBA16F),P===s.UNSIGNED_BYTE&&(k=at===xe?s.SRGB8_ALPHA8:s.RGBA8),P===s.UNSIGNED_SHORT_4_4_4_4&&(k=s.RGBA4),P===s.UNSIGNED_SHORT_5_5_5_1&&(k=s.RGB5_A1)}return(k===s.R16F||k===s.R32F||k===s.RG16F||k===s.RG32F||k===s.RGBA16F||k===s.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function x(w,S){let P;return w?S===null||S===Di||S===us?P=s.DEPTH24_STENCIL8:S===Ln?P=s.DEPTH32F_STENCIL8:S===Vs&&(P=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Di||S===us?P=s.DEPTH_COMPONENT24:S===Ln?P=s.DEPTH_COMPONENT32F:S===Vs&&(P=s.DEPTH_COMPONENT16),P}function y(w,S){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==Se&&w.minFilter!==Sn?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function C(w){const S=w.target;S.removeEventListener("dispose",C),T(S),S.isVideoTexture&&d.delete(S)}function A(w){const S=w.target;S.removeEventListener("dispose",A),W(S)}function T(w){const S=n.get(w);if(S.__webglInit===void 0)return;const P=w.source,G=u.get(P);if(G){const Y=G[S.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&R(w),Object.keys(G).length===0&&u.delete(P)}n.remove(w)}function R(w){const S=n.get(w);s.deleteTexture(S.__webglTexture);const P=w.source,G=u.get(P);delete G[S.__cacheKey],r.memory.textures--}function W(w){const S=n.get(w);if(w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(S.__webglFramebuffer[G]))for(let Y=0;Y<S.__webglFramebuffer[G].length;Y++)s.deleteFramebuffer(S.__webglFramebuffer[G][Y]);else s.deleteFramebuffer(S.__webglFramebuffer[G]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[G])}else{if(Array.isArray(S.__webglFramebuffer))for(let G=0;G<S.__webglFramebuffer.length;G++)s.deleteFramebuffer(S.__webglFramebuffer[G]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let G=0;G<S.__webglColorRenderbuffer.length;G++)S.__webglColorRenderbuffer[G]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[G]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const P=w.textures;for(let G=0,Y=P.length;G<Y;G++){const k=n.get(P[G]);k.__webglTexture&&(s.deleteTexture(k.__webglTexture),r.memory.textures--),n.remove(P[G])}n.remove(w)}let M=0;function E(){M=0}function H(){const w=M;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),M+=1,w}function D(w){const S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function z(w,S){const P=n.get(w);if(w.isVideoTexture&&Nt(w),w.isRenderTargetTexture===!1&&w.version>0&&P.__version!==w.version){const G=w.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ft(P,w,S);return}}e.bindTexture(s.TEXTURE_2D,P.__webglTexture,s.TEXTURE0+S)}function K(w,S){const P=n.get(w);if(w.version>0&&P.__version!==w.version){ft(P,w,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,P.__webglTexture,s.TEXTURE0+S)}function V(w,S){const P=n.get(w);if(w.version>0&&P.__version!==w.version){ft(P,w,S);return}e.bindTexture(s.TEXTURE_3D,P.__webglTexture,s.TEXTURE0+S)}function J(w,S){const P=n.get(w);if(w.version>0&&P.__version!==w.version){Q(P,w,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+S)}const q={[Hs]:s.REPEAT,[Vn]:s.CLAMP_TO_EDGE,[mo]:s.MIRRORED_REPEAT},dt={[Se]:s.NEAREST,[eu]:s.NEAREST_MIPMAP_NEAREST,[ea]:s.NEAREST_MIPMAP_LINEAR,[Sn]:s.LINEAR,[cr]:s.LINEAR_MIPMAP_NEAREST,[Ci]:s.LINEAR_MIPMAP_LINEAR},rt={[au]:s.NEVER,[du]:s.ALWAYS,[ru]:s.LESS,[Dh]:s.LEQUAL,[ou]:s.EQUAL,[hu]:s.GEQUAL,[lu]:s.GREATER,[cu]:s.NOTEQUAL};function xt(w,S){if(S.type===Ln&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Sn||S.magFilter===cr||S.magFilter===ea||S.magFilter===Ci||S.minFilter===Sn||S.minFilter===cr||S.minFilter===ea||S.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,q[S.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,q[S.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,q[S.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,dt[S.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,dt[S.minFilter]),S.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Se||S.minFilter!==ea&&S.minFilter!==Ci||S.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const P=t.get("EXT_texture_filter_anisotropic");s.texParameterf(w,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Yt(w,S){let P=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",C));const G=S.source;let Y=u.get(G);Y===void 0&&(Y={},u.set(G,Y));const k=D(S);if(k!==w.__cacheKey){Y[k]===void 0&&(Y[k]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,P=!0),Y[k].usedTimes++;const at=Y[w.__cacheKey];at!==void 0&&(Y[w.__cacheKey].usedTimes--,at.usedTimes===0&&R(S)),w.__cacheKey=k,w.__webglTexture=Y[k].texture}return P}function ft(w,S,P){let G=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(G=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(G=s.TEXTURE_3D);const Y=Yt(w,S),k=S.source;e.bindTexture(G,w.__webglTexture,s.TEXTURE0+P);const at=n.get(k);if(k.version!==at.__version||Y===!0){e.activeTexture(s.TEXTURE0+P);const et=fe.getPrimaries(fe.workingColorSpace),ut=S.colorSpace===li?null:fe.getPrimaries(S.colorSpace),qt=S.colorSpace===li||et===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let st=g(S.image,!1,i.maxTextureSize);st=Tt(S,st);const St=a.convert(S.format,S.colorSpace),Ot=a.convert(S.type);let zt=_(S.internalFormat,St,Ot,S.colorSpace,S.isVideoTexture);xt(G,S);let vt;const ie=S.mipmaps,Xt=S.isVideoTexture!==!0,Zt=at.__version===void 0||Y===!0,U=k.dataReady,wt=y(S,st);if(S.isDepthTexture)zt=x(S.format===fs,S.type),Zt&&(Xt?e.texStorage2D(s.TEXTURE_2D,1,zt,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,zt,st.width,st.height,0,St,Ot,null));else if(S.isDataTexture)if(ie.length>0){Xt&&Zt&&e.texStorage2D(s.TEXTURE_2D,wt,zt,ie[0].width,ie[0].height);for(let Z=0,nt=ie.length;Z<nt;Z++)vt=ie[Z],Xt?U&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,vt.width,vt.height,St,Ot,vt.data):e.texImage2D(s.TEXTURE_2D,Z,zt,vt.width,vt.height,0,St,Ot,vt.data);S.generateMipmaps=!1}else Xt?(Zt&&e.texStorage2D(s.TEXTURE_2D,wt,zt,st.width,st.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,St,Ot,st.data)):e.texImage2D(s.TEXTURE_2D,0,zt,st.width,st.height,0,St,Ot,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xt&&Zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,wt,zt,ie[0].width,ie[0].height,st.depth);for(let Z=0,nt=ie.length;Z<nt;Z++)if(vt=ie[Z],S.format!==bn)if(St!==null)if(Xt){if(U)if(S.layerUpdates.size>0){const _t=bc(vt.width,vt.height,S.format,S.type);for(const Et of S.layerUpdates){const ne=vt.data.subarray(Et*_t/vt.data.BYTES_PER_ELEMENT,(Et+1)*_t/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,Et,vt.width,vt.height,1,St,ne,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,vt.width,vt.height,st.depth,St,vt.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,zt,vt.width,vt.height,st.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,vt.width,vt.height,st.depth,St,Ot,vt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Z,zt,vt.width,vt.height,st.depth,0,St,Ot,vt.data)}else{Xt&&Zt&&e.texStorage2D(s.TEXTURE_2D,wt,zt,ie[0].width,ie[0].height);for(let Z=0,nt=ie.length;Z<nt;Z++)vt=ie[Z],S.format!==bn?St!==null?Xt?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,vt.width,vt.height,St,vt.data):e.compressedTexImage2D(s.TEXTURE_2D,Z,zt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?U&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,vt.width,vt.height,St,Ot,vt.data):e.texImage2D(s.TEXTURE_2D,Z,zt,vt.width,vt.height,0,St,Ot,vt.data)}else if(S.isDataArrayTexture)if(Xt){if(Zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,wt,zt,st.width,st.height,st.depth),U)if(S.layerUpdates.size>0){const Z=bc(st.width,st.height,S.format,S.type);for(const nt of S.layerUpdates){const _t=st.data.subarray(nt*Z/st.data.BYTES_PER_ELEMENT,(nt+1)*Z/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,st.width,st.height,1,St,Ot,_t)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,St,Ot,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,zt,st.width,st.height,st.depth,0,St,Ot,st.data);else if(S.isData3DTexture)Xt?(Zt&&e.texStorage3D(s.TEXTURE_3D,wt,zt,st.width,st.height,st.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,St,Ot,st.data)):e.texImage3D(s.TEXTURE_3D,0,zt,st.width,st.height,st.depth,0,St,Ot,st.data);else if(S.isFramebufferTexture){if(Zt)if(Xt)e.texStorage2D(s.TEXTURE_2D,wt,zt,st.width,st.height);else{let Z=st.width,nt=st.height;for(let _t=0;_t<wt;_t++)e.texImage2D(s.TEXTURE_2D,_t,zt,Z,nt,0,St,Ot,null),Z>>=1,nt>>=1}}else if(ie.length>0){if(Xt&&Zt){const Z=lt(ie[0]);e.texStorage2D(s.TEXTURE_2D,wt,zt,Z.width,Z.height)}for(let Z=0,nt=ie.length;Z<nt;Z++)vt=ie[Z],Xt?U&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,St,Ot,vt):e.texImage2D(s.TEXTURE_2D,Z,zt,St,Ot,vt);S.generateMipmaps=!1}else if(Xt){if(Zt){const Z=lt(st);e.texStorage2D(s.TEXTURE_2D,wt,zt,Z.width,Z.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,St,Ot,st)}else e.texImage2D(s.TEXTURE_2D,0,zt,St,Ot,st);p(S)&&m(G),at.__version=k.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function Q(w,S,P){if(S.image.length!==6)return;const G=Yt(w,S),Y=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+P);const k=n.get(Y);if(Y.version!==k.__version||G===!0){e.activeTexture(s.TEXTURE0+P);const at=fe.getPrimaries(fe.workingColorSpace),et=S.colorSpace===li?null:fe.getPrimaries(S.colorSpace),ut=S.colorSpace===li||at===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const qt=S.isCompressedTexture||S.image[0].isCompressedTexture,st=S.image[0]&&S.image[0].isDataTexture,St=[];for(let nt=0;nt<6;nt++)!qt&&!st?St[nt]=g(S.image[nt],!0,i.maxCubemapSize):St[nt]=st?S.image[nt].image:S.image[nt],St[nt]=Tt(S,St[nt]);const Ot=St[0],zt=a.convert(S.format,S.colorSpace),vt=a.convert(S.type),ie=_(S.internalFormat,zt,vt,S.colorSpace),Xt=S.isVideoTexture!==!0,Zt=k.__version===void 0||G===!0,U=Y.dataReady;let wt=y(S,Ot);xt(s.TEXTURE_CUBE_MAP,S);let Z;if(qt){Xt&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,wt,ie,Ot.width,Ot.height);for(let nt=0;nt<6;nt++){Z=St[nt].mipmaps;for(let _t=0;_t<Z.length;_t++){const Et=Z[_t];S.format!==bn?zt!==null?Xt?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,0,0,Et.width,Et.height,zt,Et.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,ie,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,0,0,Et.width,Et.height,zt,vt,Et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,ie,Et.width,Et.height,0,zt,vt,Et.data)}}}else{if(Z=S.mipmaps,Xt&&Zt){Z.length>0&&wt++;const nt=lt(St[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,wt,ie,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(st){Xt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,St[nt].width,St[nt].height,zt,vt,St[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ie,St[nt].width,St[nt].height,0,zt,vt,St[nt].data);for(let _t=0;_t<Z.length;_t++){const ne=Z[_t].image[nt].image;Xt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,0,0,ne.width,ne.height,zt,vt,ne.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,ie,ne.width,ne.height,0,zt,vt,ne.data)}}else{Xt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,zt,vt,St[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ie,zt,vt,St[nt]);for(let _t=0;_t<Z.length;_t++){const Et=Z[_t];Xt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,0,0,zt,vt,Et.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,ie,zt,vt,Et.image[nt])}}}p(S)&&m(s.TEXTURE_CUBE_MAP),k.__version=Y.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function tt(w,S,P,G,Y,k){const at=a.convert(P.format,P.colorSpace),et=a.convert(P.type),ut=_(P.internalFormat,at,et,P.colorSpace);if(!n.get(S).__hasExternalTextures){const st=Math.max(1,S.width>>k),St=Math.max(1,S.height>>k);Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?e.texImage3D(Y,k,ut,st,St,S.depth,0,at,et,null):e.texImage2D(Y,k,ut,st,St,0,at,et,null)}e.bindFramebuffer(s.FRAMEBUFFER,w),Jt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,G,Y,n.get(P).__webglTexture,0,Wt(S)):(Y===s.TEXTURE_2D||Y>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,G,Y,n.get(P).__webglTexture,k),e.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(w,S,P){if(s.bindRenderbuffer(s.RENDERBUFFER,w),S.depthBuffer){const G=S.depthTexture,Y=G&&G.isDepthTexture?G.type:null,k=x(S.stencilBuffer,Y),at=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=Wt(S);Jt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,et,k,S.width,S.height):P?s.renderbufferStorageMultisample(s.RENDERBUFFER,et,k,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,k,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,w)}else{const G=S.textures;for(let Y=0;Y<G.length;Y++){const k=G[Y],at=a.convert(k.format,k.colorSpace),et=a.convert(k.type),ut=_(k.internalFormat,at,et,k.colorSpace),qt=Wt(S);P&&Jt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,ut,S.width,S.height):Jt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,ut,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ut,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function yt(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),z(S.depthTexture,0);const G=n.get(S.depthTexture).__webglTexture,Y=Wt(S);if(S.depthTexture.format===rs)Jt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,G,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,G,0);else if(S.depthTexture.format===fs)Jt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,G,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function Bt(w){const S=n.get(w),P=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){const G=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),G){const Y=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,G.removeEventListener("dispose",Y)};G.addEventListener("dispose",Y),S.__depthDisposeCallback=Y}S.__boundDepthTexture=G}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");yt(S.__webglFramebuffer,w)}else if(P){S.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[G]),S.__webglDepthbuffer[G]===void 0)S.__webglDepthbuffer[G]=s.createRenderbuffer(),bt(S.__webglDepthbuffer[G],w,!1);else{const Y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,k=S.__webglDepthbuffer[G];s.bindRenderbuffer(s.RENDERBUFFER,k),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,k)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),bt(S.__webglDepthbuffer,w,!1);else{const G=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,G,s.RENDERBUFFER,Y)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(w,S,P){const G=n.get(w);S!==void 0&&tt(G.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),P!==void 0&&Bt(w)}function Vt(w){const S=w.texture,P=n.get(w),G=n.get(S);w.addEventListener("dispose",A);const Y=w.textures,k=w.isWebGLCubeRenderTarget===!0,at=Y.length>1;if(at||(G.__webglTexture===void 0&&(G.__webglTexture=s.createTexture()),G.__version=S.version,r.memory.textures++),k){P.__webglFramebuffer=[];for(let et=0;et<6;et++)if(S.mipmaps&&S.mipmaps.length>0){P.__webglFramebuffer[et]=[];for(let ut=0;ut<S.mipmaps.length;ut++)P.__webglFramebuffer[et][ut]=s.createFramebuffer()}else P.__webglFramebuffer[et]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){P.__webglFramebuffer=[];for(let et=0;et<S.mipmaps.length;et++)P.__webglFramebuffer[et]=s.createFramebuffer()}else P.__webglFramebuffer=s.createFramebuffer();if(at)for(let et=0,ut=Y.length;et<ut;et++){const qt=n.get(Y[et]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),r.memory.textures++)}if(w.samples>0&&Jt(w)===!1){P.__webglMultisampledFramebuffer=s.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let et=0;et<Y.length;et++){const ut=Y[et];P.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,P.__webglColorRenderbuffer[et]);const qt=a.convert(ut.format,ut.colorSpace),st=a.convert(ut.type),St=_(ut.internalFormat,qt,st,ut.colorSpace,w.isXRRenderTarget===!0),Ot=Wt(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,St,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,P.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(P.__webglDepthRenderbuffer=s.createRenderbuffer(),bt(P.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(k){e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture),xt(s.TEXTURE_CUBE_MAP,S);for(let et=0;et<6;et++)if(S.mipmaps&&S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)tt(P.__webglFramebuffer[et][ut],w,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,ut);else tt(P.__webglFramebuffer[et],w,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);p(S)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){for(let et=0,ut=Y.length;et<ut;et++){const qt=Y[et],st=n.get(qt);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),xt(s.TEXTURE_2D,qt),tt(P.__webglFramebuffer,w,qt,s.COLOR_ATTACHMENT0+et,s.TEXTURE_2D,0),p(qt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let et=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(et=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,G.__webglTexture),xt(et,S),S.mipmaps&&S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)tt(P.__webglFramebuffer[ut],w,S,s.COLOR_ATTACHMENT0,et,ut);else tt(P.__webglFramebuffer,w,S,s.COLOR_ATTACHMENT0,et,0);p(S)&&m(et),e.unbindTexture()}w.depthBuffer&&Bt(w)}function Kt(w){const S=w.textures;for(let P=0,G=S.length;P<G;P++){const Y=S[P];if(p(Y)){const k=w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,at=n.get(Y).__webglTexture;e.bindTexture(k,at),m(k),e.unbindTexture()}}}const ee=[],L=[];function de(w){if(w.samples>0){if(Jt(w)===!1){const S=w.textures,P=w.width,G=w.height;let Y=s.COLOR_BUFFER_BIT;const k=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=n.get(w),et=S.length>1;if(et)for(let ut=0;ut<S.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let ut=0;ut<S.length;ut++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Y|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Y|=s.STENCIL_BUFFER_BIT)),et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,at.__webglColorRenderbuffer[ut]);const qt=n.get(S[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qt,0)}s.blitFramebuffer(0,0,P,G,0,0,P,G,Y,s.NEAREST),l===!0&&(ee.length=0,L.length=0,ee.push(s.COLOR_ATTACHMENT0+ut),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ee.push(k),L.push(k),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let ut=0;ut<S.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,at.__webglColorRenderbuffer[ut]);const qt=n.get(S[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const S=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Wt(w){return Math.min(i.maxSamples,w.samples)}function Jt(w){const S=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Nt(w){const S=r.render.frame;d.get(w)!==S&&(d.set(w,S),w.update())}function Tt(w,S){const P=w.colorSpace,G=w.format,Y=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||P!==Yn&&P!==li&&(fe.getTransfer(P)===xe?(G!==bn||Y!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),S}function lt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=E,this.setTexture2D=z,this.setTexture2DArray=K,this.setTexture3D=V,this.setTextureCube=J,this.rebindTextures=Dt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Jt}function Ig(s,t){function e(n,i=li){let a;const r=fe.getTransfer(i);if(n===$n)return s.UNSIGNED_BYTE;if(n===rl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return s.BYTE;if(n===bh)return s.SHORT;if(n===Vs)return s.UNSIGNED_SHORT;if(n===al)return s.INT;if(n===Di)return s.UNSIGNED_INT;if(n===Ln)return s.FLOAT;if(n===Xs)return s.HALF_FLOAT;if(n===wh)return s.ALPHA;if(n===Ah)return s.RGB;if(n===bn)return s.RGBA;if(n===Rh)return s.LUMINANCE;if(n===Ch)return s.LUMINANCE_ALPHA;if(n===rs)return s.DEPTH_COMPONENT;if(n===fs)return s.DEPTH_STENCIL;if(n===ll)return s.RED;if(n===cl)return s.RED_INTEGER;if(n===Ph)return s.RG;if(n===hl)return s.RG_INTEGER;if(n===dl)return s.RGBA_INTEGER;if(n===Ia||n===Da||n===Na||n===Ua)if(r===xe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Ia)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Ia)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===go||n===vo||n===xo||n===_o)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===go)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_o)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mo||n===yo||n===So)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Mo||n===yo)return r===xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===So)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Eo||n===bo||n===To||n===wo||n===Ao||n===Ro||n===Co||n===Po||n===Lo||n===Io||n===Do||n===No||n===Uo||n===Oo)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Eo)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bo)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===To)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wo)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ro)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Co)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Po)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lo)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Io)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===No)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oo)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===Fo||n===ko)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Oa)return r===xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ko)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lh||n===Bo||n===zo||n===Go)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Oa)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Bo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Go)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class Dg extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class _e extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ng={type:"move"};class Fr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const g of t.hand.values()){const p=e.getJointPose(g,n),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,v=.005;c.inputState.pinching&&u>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Og=`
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

}`;class Fg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new qe,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new pi({vertexShader:Ug,fragmentShader:Og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ht(new Ie(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kg extends xs{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,v=null;const g=new Fg,p=e.getContextAttributes();let m=null,_=null;const x=[],y=[],C=new re;let A=null;const T=new Je;T.layers.enable(1),T.viewport=new me;const R=new Je;R.layers.enable(2),R.viewport=new me;const W=[T,R],M=new Dg;M.layers.enable(1),M.layers.enable(2);let E=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let tt=x[Q];return tt===void 0&&(tt=new Fr,x[Q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Q){let tt=x[Q];return tt===void 0&&(tt=new Fr,x[Q]=tt),tt.getGripSpace()},this.getHand=function(Q){let tt=x[Q];return tt===void 0&&(tt=new Fr,x[Q]=tt),tt.getHandSpace()};function D(Q){const tt=y.indexOf(Q.inputSource);if(tt===-1)return;const bt=x[tt];bt!==void 0&&(bt.update(Q.inputSource,Q.frame,c||r),bt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",K);for(let Q=0;Q<x.length;Q++){const tt=y[Q];tt!==null&&(y[Q]=null,x[Q].disconnect(tt))}E=null,H=null,g.reset(),t.setRenderTarget(m),f=null,u=null,h=null,i=null,_=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",z),i.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0){const tt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new fi(f.framebufferWidth,f.framebufferHeight,{format:bn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let tt=null,bt=null,yt=null;p.depth&&(yt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=p.stencil?fs:rs,bt=p.stencil?us:Di);const Bt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:a};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(Bt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new fi(u.textureWidth,u.textureHeight,{format:bn,type:$n,depthTexture:new Xh(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),ft.setContext(i),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Q){for(let tt=0;tt<Q.removed.length;tt++){const bt=Q.removed[tt],yt=y.indexOf(bt);yt>=0&&(y[yt]=null,x[yt].disconnect(bt))}for(let tt=0;tt<Q.added.length;tt++){const bt=Q.added[tt];let yt=y.indexOf(bt);if(yt===-1){for(let Dt=0;Dt<x.length;Dt++)if(Dt>=y.length){y.push(bt),yt=Dt;break}else if(y[Dt]===null){y[Dt]=bt,yt=Dt;break}if(yt===-1)break}const Bt=x[yt];Bt&&Bt.connect(bt)}}const V=new I,J=new I;function q(Q,tt,bt){V.setFromMatrixPosition(tt.matrixWorld),J.setFromMatrixPosition(bt.matrixWorld);const yt=V.distanceTo(J),Bt=tt.projectionMatrix.elements,Dt=bt.projectionMatrix.elements,Vt=Bt[14]/(Bt[10]-1),Kt=Bt[14]/(Bt[10]+1),ee=(Bt[9]+1)/Bt[5],L=(Bt[9]-1)/Bt[5],de=(Bt[8]-1)/Bt[0],Wt=(Dt[8]+1)/Dt[0],Jt=Vt*de,Nt=Vt*Wt,Tt=yt/(-de+Wt),lt=Tt*-de;if(tt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(lt),Q.translateZ(Tt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Bt[10]===-1)Q.projectionMatrix.copy(tt.projectionMatrix),Q.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const w=Vt+Tt,S=Kt+Tt,P=Jt-lt,G=Nt+(yt-lt),Y=ee*Kt/S*w,k=L*Kt/S*w;Q.projectionMatrix.makePerspective(P,G,Y,k,w,S),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function dt(Q,tt){tt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(tt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let tt=Q.near,bt=Q.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),M.near=R.near=T.near=tt,M.far=R.far=T.far=bt,(E!==M.near||H!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,H=M.far);const yt=Q.parent,Bt=M.cameras;dt(M,yt);for(let Dt=0;Dt<Bt.length;Dt++)dt(Bt[Dt],yt);Bt.length===2?q(M,T,R):M.projectionMatrix.copy(T.projectionMatrix),rt(Q,M,yt)};function rt(Q,tt,bt){bt===null?Q.matrix.copy(tt.matrixWorld):(Q.matrix.copy(bt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(tt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(tt.projectionMatrix),Q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ws*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let xt=null;function Yt(Q,tt){if(d=tt.getViewerPose(c||r),v=tt,d!==null){const bt=d.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let yt=!1;bt.length!==M.cameras.length&&(M.cameras.length=0,yt=!0);for(let Dt=0;Dt<bt.length;Dt++){const Vt=bt[Dt];let Kt=null;if(f!==null)Kt=f.getViewport(Vt);else{const L=h.getViewSubImage(u,Vt);Kt=L.viewport,Dt===0&&(t.setRenderTargetTextures(_,L.colorTexture,u.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(_))}let ee=W[Dt];ee===void 0&&(ee=new Je,ee.layers.enable(Dt),ee.viewport=new me,W[Dt]=ee),ee.matrix.fromArray(Vt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Vt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Dt===0&&(M.matrix.copy(ee.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),yt===!0&&M.cameras.push(ee)}const Bt=i.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")){const Dt=h.getDepthInformation(bt[0]);Dt&&Dt.isValid&&Dt.texture&&g.init(t,Dt,i.renderState)}}for(let bt=0;bt<x.length;bt++){const yt=y[bt],Bt=x[bt];yt!==null&&Bt!==void 0&&Bt.update(yt,tt,c||r)}xt&&xt(Q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),v=null}const ft=new qh;ft.setAnimationLoop(Yt),this.setAnimationLoop=function(Q){xt=Q},this.dispose=function(){}}}const Ei=new In,Bg=new ge;function zg(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Hh(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,_,x,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(p,m):m.isMeshToonMaterial?(a(p,m),h(p,m)):m.isMeshPhongMaterial?(a(p,m),d(p,m)):m.isMeshStandardMaterial?(a(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(a(p,m),v(p,m)):m.isMeshDepthMaterial?a(p,m):m.isMeshDistanceMaterial?(a(p,m),g(p,m)):m.isMeshNormalMaterial?a(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,x):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ke&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ke&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=t.get(m),x=_.envMap,y=_.envMapRotation;x&&(p.envMap.value=x,Ei.copy(y),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),p.envMapRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(Ei)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){const _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Gg(s,t,e,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){const y=x.program;n.uniformBlockBinding(_,y)}function c(_,x){let y=i[_.id];y===void 0&&(v(_),y=d(_),i[_.id]=y,_.addEventListener("dispose",p));const C=x.program;n.updateUBOMapping(_,C);const A=t.render.frame;a[_.id]!==A&&(u(_),a[_.id]=A)}function d(_){const x=h();_.__bindingPointIndex=x;const y=s.createBuffer(),C=_.__size,A=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,C,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function h(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const x=i[_.id],y=_.uniforms,C=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let A=0,T=y.length;A<T;A++){const R=Array.isArray(y[A])?y[A]:[y[A]];for(let W=0,M=R.length;W<M;W++){const E=R[W];if(f(E,A,W,C)===!0){const H=E.__offset,D=Array.isArray(E.value)?E.value:[E.value];let z=0;for(let K=0;K<D.length;K++){const V=D[K],J=g(V);typeof V=="number"||typeof V=="boolean"?(E.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,H+z,E.__data)):V.isMatrix3?(E.__data[0]=V.elements[0],E.__data[1]=V.elements[1],E.__data[2]=V.elements[2],E.__data[3]=0,E.__data[4]=V.elements[3],E.__data[5]=V.elements[4],E.__data[6]=V.elements[5],E.__data[7]=0,E.__data[8]=V.elements[6],E.__data[9]=V.elements[7],E.__data[10]=V.elements[8],E.__data[11]=0):(V.toArray(E.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,x,y,C){const A=_.value,T=x+"_"+y;if(C[T]===void 0)return typeof A=="number"||typeof A=="boolean"?C[T]=A:C[T]=A.clone(),!0;{const R=C[T];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return C[T]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function v(_){const x=_.uniforms;let y=0;const C=16;for(let T=0,R=x.length;T<R;T++){const W=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,E=W.length;M<E;M++){const H=W[M],D=Array.isArray(H.value)?H.value:[H.value];for(let z=0,K=D.length;z<K;z++){const V=D[z],J=g(V),q=y%C,dt=q%J.boundary,rt=q+dt;y+=dt,rt!==0&&C-rt<J.storage&&(y+=C-rt),H.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=J.storage}}}const A=y%C;return A>0&&(y+=C-A),_.__size=y,_.__cache={},this}function g(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function p(_){const x=_.target;x.removeEventListener("dispose",p);const y=r.indexOf(x.__bindingPointIndex);r.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete a[x.id]}function m(){for(const _ in i)s.deleteBuffer(i[_]);r=[],i={},a={}}return{bind:l,update:c,dispose:m}}class Hg{constructor(t={}){const{canvas:e=Ru(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const f=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const m=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=qn,this.toneMappingExposure=1;const x=this;let y=!1,C=0,A=0,T=null,R=-1,W=null;const M=new me,E=new me;let H=null;const D=new $t(0);let z=0,K=e.width,V=e.height,J=1,q=null,dt=null;const rt=new me(0,0,K,V),xt=new me(0,0,K,V);let Yt=!1;const ft=new pl;let Q=!1,tt=!1;const bt=new ge,yt=new ge,Bt=new I,Dt=new me,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function ee(){return T===null?J:1}let L=n;function de(b,O){return e.getContext(b,O)}try{const b={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${il}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",Et,!1),L===null){const O="webgl2";if(L=de(O,b),L===null)throw de(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Wt,Jt,Nt,Tt,lt,w,S,P,G,Y,k,at,et,ut,qt,st,St,Ot,zt,vt,ie,Xt,Zt,U;function wt(){Wt=new $m(L),Wt.init(),Xt=new Ig(L,Wt),Jt=new Gm(L,Wt,t,Xt),Nt=new Cg(L),Jt.reverseDepthBuffer&&Nt.buffers.depth.setReversed(!0),Tt=new Zm(L),lt=new pg,w=new Lg(L,Wt,Nt,lt,Jt,Xt,Tt),S=new Vm(x),P=new Xm(x),G=new nf(L),Zt=new Bm(L,G),Y=new Ym(L,G,Tt,Zt),k=new Jm(L,Y,G,Tt),zt=new jm(L,Jt,w),st=new Hm(lt),at=new fg(x,S,P,Wt,Jt,Zt,st),et=new zg(x,lt),ut=new gg,qt=new Sg(Wt),Ot=new km(x,S,P,Nt,k,u,l),St=new Ag(x,k,Jt),U=new Gg(L,Tt,Jt,Nt),vt=new zm(L,Wt,Tt),ie=new Km(L,Wt,Tt),Tt.programs=at.programs,x.capabilities=Jt,x.extensions=Wt,x.properties=lt,x.renderLists=ut,x.shadowMap=St,x.state=Nt,x.info=Tt}wt();const Z=new kg(x,L);this.xr=Z,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const b=Wt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Wt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(b){b!==void 0&&(J=b,this.setSize(K,V,!1))},this.getSize=function(b){return b.set(K,V)},this.setSize=function(b,O,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=b,V=O,e.width=Math.floor(b*J),e.height=Math.floor(O*J),X===!0&&(e.style.width=b+"px",e.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(K*J,V*J).floor()},this.setDrawingBufferSize=function(b,O,X){K=b,V=O,J=X,e.width=Math.floor(b*X),e.height=Math.floor(O*X),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(M)},this.getViewport=function(b){return b.copy(rt)},this.setViewport=function(b,O,X,$){b.isVector4?rt.set(b.x,b.y,b.z,b.w):rt.set(b,O,X,$),Nt.viewport(M.copy(rt).multiplyScalar(J).round())},this.getScissor=function(b){return b.copy(xt)},this.setScissor=function(b,O,X,$){b.isVector4?xt.set(b.x,b.y,b.z,b.w):xt.set(b,O,X,$),Nt.scissor(E.copy(xt).multiplyScalar(J).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(b){Nt.setScissorTest(Yt=b)},this.setOpaqueSort=function(b){q=b},this.setTransparentSort=function(b){dt=b},this.getClearColor=function(b){return b.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(b=!0,O=!0,X=!0){let $=0;if(b){let B=!1;if(T!==null){const ot=T.texture.format;B=ot===dl||ot===hl||ot===cl}if(B){const ot=T.texture.type,Mt=ot===$n||ot===Di||ot===Vs||ot===us||ot===rl||ot===ol,Rt=Ot.getClearColor(),Pt=Ot.getClearAlpha(),kt=Rt.r,Gt=Rt.g,pt=Rt.b;Mt?(f[0]=kt,f[1]=Gt,f[2]=pt,f[3]=Pt,L.clearBufferuiv(L.COLOR,0,f)):(v[0]=kt,v[1]=Gt,v[2]=pt,v[3]=Pt,L.clearBufferiv(L.COLOR,0,v))}else $|=L.COLOR_BUFFER_BIT}O&&($|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),X&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),ut.dispose(),qt.dispose(),lt.dispose(),S.dispose(),P.dispose(),k.dispose(),Zt.dispose(),U.dispose(),at.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Kn),Z.removeEventListener("sessionend",an),Dn.stop()};function nt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const b=Tt.autoReset,O=St.enabled,X=St.autoUpdate,$=St.needsUpdate,B=St.type;wt(),Tt.autoReset=b,St.enabled=O,St.autoUpdate=X,St.needsUpdate=$,St.type=B}function Et(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ne(b){const O=b.target;O.removeEventListener("dispose",ne),ve(O)}function ve(b){Ue(b),lt.remove(b)}function Ue(b){const O=lt.get(b).programs;O!==void 0&&(O.forEach(function(X){at.releaseProgram(X)}),b.isShaderMaterial&&at.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,X,$,B,ot){O===null&&(O=Vt);const Mt=B.isMesh&&B.matrixWorld.determinant()<0,Rt=sr(b,O,X,$,B);Nt.setMaterial($,Mt);let Pt=X.index,kt=1;if($.wireframe===!0){if(Pt=Y.getWireframeAttribute(X),Pt===void 0)return;kt=2}const Gt=X.drawRange,pt=X.attributes.position;let se=Gt.start*kt,ue=(Gt.start+Gt.count)*kt;ot!==null&&(se=Math.max(se,ot.start*kt),ue=Math.min(ue,(ot.start+ot.count)*kt)),Pt!==null?(se=Math.max(se,0),ue=Math.min(ue,Pt.count)):pt!=null&&(se=Math.max(se,0),ue=Math.min(ue,pt.count));const Me=ue-se;if(Me<0||Me===1/0)return;Zt.setup(B,$,Rt,X,Pt);let Xe,le=vt;if(Pt!==null&&(Xe=G.get(Pt),le=ie,le.setIndex(Xe)),B.isMesh)$.wireframe===!0?(Nt.setLineWidth($.wireframeLinewidth*ee()),le.setMode(L.LINES)):le.setMode(L.TRIANGLES);else if(B.isLine){let Lt=$.linewidth;Lt===void 0&&(Lt=1),Nt.setLineWidth(Lt*ee()),B.isLineSegments?le.setMode(L.LINES):B.isLineLoop?le.setMode(L.LINE_LOOP):le.setMode(L.LINE_STRIP)}else B.isPoints?le.setMode(L.POINTS):B.isSprite&&le.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)le.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))le.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Lt=B._multiDrawStarts,Re=B._multiDrawCounts,ce=B._multiDrawCount,en=Pt?G.get(Pt).bytesPerElement:1,jn=lt.get($).currentProgram.getUniforms();for(let Fe=0;Fe<ce;Fe++)jn.setValue(L,"_gl_DrawID",Fe),le.render(Lt[Fe]/en,Re[Fe])}else if(B.isInstancedMesh)le.renderInstances(se,Me,B.count);else if(X.isInstancedBufferGeometry){const Lt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Re=Math.min(X.instanceCount,Lt);le.renderInstances(se,Me,Re)}else le.render(se,Me)};function jt(b,O,X){b.transparent===!0&&b.side===Ce&&b.forceSinglePass===!1?(b.side=Ke,b.needsUpdate=!0,ki(b,O,X),b.side=ui,b.needsUpdate=!0,ki(b,O,X),b.side=Ce):ki(b,O,X)}this.compile=function(b,O,X=null){X===null&&(X=b),p=qt.get(X),p.init(O),_.push(p),X.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),b!==X&&b.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const $=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ot=B.material;if(ot)if(Array.isArray(ot))for(let Mt=0;Mt<ot.length;Mt++){const Rt=ot[Mt];jt(Rt,X,B),$.add(Rt)}else jt(ot,X,B),$.add(ot)}),_.pop(),p=null,$},this.compileAsync=function(b,O,X=null){const $=this.compile(b,O,X);return new Promise(B=>{function ot(){if($.forEach(function(Mt){lt.get(Mt).currentProgram.isReady()&&$.delete(Mt)}),$.size===0){B(b);return}setTimeout(ot,10)}Wt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let ze=null;function vn(b){ze&&ze(b)}function Kn(){Dn.stop()}function an(){Dn.start()}const Dn=new qh;Dn.setAnimationLoop(vn),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(b){ze=b,Z.setAnimationLoop(b),b===null?Dn.stop():Dn.start()},Z.addEventListener("sessionstart",Kn),Z.addEventListener("sessionend",an),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(O),O=Z.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,O,T),p=qt.get(b,_.length),p.init(O),_.push(p),yt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ft.setFromProjectionMatrix(yt),tt=this.localClippingEnabled,Q=st.init(this.clippingPlanes,tt),g=ut.get(b,m.length),g.init(),m.push(g),Z.enabled===!0&&Z.isPresenting===!0){const ot=x.xr.getDepthSensingMesh();ot!==null&&Oi(ot,O,-1/0,x.sortObjects)}Oi(b,O,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(q,dt),Kt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Kt&&Ot.addToRenderList(g,b),this.info.render.frame++,Q===!0&&st.beginShadows();const X=p.state.shadowsArray;St.render(X,b,O),Q===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,B=g.transmissive;if(p.setupLights(),O.isArrayCamera){const ot=O.cameras;if(B.length>0)for(let Mt=0,Rt=ot.length;Mt<Rt;Mt++){const Pt=ot[Mt];Ks($,B,b,Pt)}Kt&&Ot.render(b);for(let Mt=0,Rt=ot.length;Mt<Rt;Mt++){const Pt=ot[Mt];Ys(g,b,Pt,Pt.viewport)}}else B.length>0&&Ks($,B,b,O),Kt&&Ot.render(b),Ys(g,b,O);T!==null&&(w.updateMultisampleRenderTarget(T),w.updateRenderTargetMipmap(T)),b.isScene===!0&&b.onAfterRender(x,b,O),Zt.resetDefaultState(),R=-1,W=null,_.pop(),_.length>0?(p=_[_.length-1],Q===!0&&st.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function Oi(b,O,X,$){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ft.intersectsSprite(b)){$&&Dt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(yt);const Mt=k.update(b),Rt=b.material;Rt.visible&&g.push(b,Mt,Rt,X,Dt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ft.intersectsObject(b))){const Mt=k.update(b),Rt=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Dt.copy(b.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Dt.copy(Mt.boundingSphere.center)),Dt.applyMatrix4(b.matrixWorld).applyMatrix4(yt)),Array.isArray(Rt)){const Pt=Mt.groups;for(let kt=0,Gt=Pt.length;kt<Gt;kt++){const pt=Pt[kt],se=Rt[pt.materialIndex];se&&se.visible&&g.push(b,Mt,se,X,Dt.z,pt)}}else Rt.visible&&g.push(b,Mt,Rt,X,Dt.z,null)}}const ot=b.children;for(let Mt=0,Rt=ot.length;Mt<Rt;Mt++)Oi(ot[Mt],O,X,$)}function Ys(b,O,X,$){const B=b.opaque,ot=b.transmissive,Mt=b.transparent;p.setupLightsView(X),Q===!0&&st.setGlobalState(x.clippingPlanes,X),$&&Nt.viewport(M.copy($)),B.length>0&&Fi(B,O,X),ot.length>0&&Fi(ot,O,X),Mt.length>0&&Fi(Mt,O,X),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Ks(b,O,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new fi(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Xs:$n,minFilter:Ci,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const ot=p.state.transmissionRenderTarget[$.id],Mt=$.viewport||M;ot.setSize(Mt.z,Mt.w);const Rt=x.getRenderTarget();x.setRenderTarget(ot),x.getClearColor(D),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),Kt&&Ot.render(X);const Pt=x.toneMapping;x.toneMapping=qn;const kt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Q===!0&&st.setGlobalState(x.clippingPlanes,$),Fi(b,X,$),w.updateMultisampleRenderTarget(ot),w.updateRenderTargetMipmap(ot),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let pt=0,se=O.length;pt<se;pt++){const ue=O[pt],Me=ue.object,Xe=ue.geometry,le=ue.material,Lt=ue.group;if(le.side===Ce&&Me.layers.test($.layers)){const Re=le.side;le.side=Ke,le.needsUpdate=!0,Zs(Me,X,$,Xe,le,Lt),le.side=Re,le.needsUpdate=!0,Gt=!0}}Gt===!0&&(w.updateMultisampleRenderTarget(ot),w.updateRenderTargetMipmap(ot))}x.setRenderTarget(Rt),x.setClearColor(D,z),kt!==void 0&&($.viewport=kt),x.toneMapping=Pt}function Fi(b,O,X){const $=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ot=b.length;B<ot;B++){const Mt=b[B],Rt=Mt.object,Pt=Mt.geometry,kt=$===null?Mt.material:$,Gt=Mt.group;Rt.layers.test(X.layers)&&Zs(Rt,O,X,Pt,kt,Gt)}}function Zs(b,O,X,$,B,ot){b.onBeforeRender(x,O,X,$,B,ot),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(x,O,X,$,b,ot),B.transparent===!0&&B.side===Ce&&B.forceSinglePass===!1?(B.side=Ke,B.needsUpdate=!0,x.renderBufferDirect(X,O,$,B,b,ot),B.side=ui,B.needsUpdate=!0,x.renderBufferDirect(X,O,$,B,b,ot),B.side=Ce):x.renderBufferDirect(X,O,$,B,b,ot),b.onAfterRender(x,O,X,$,B,ot)}function ki(b,O,X){O.isScene!==!0&&(O=Vt);const $=lt.get(b),B=p.state.lights,ot=p.state.shadowsArray,Mt=B.state.version,Rt=at.getParameters(b,B.state,ot,O,X),Pt=at.getProgramCacheKey(Rt);let kt=$.programs;$.environment=b.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(b.isMeshStandardMaterial?P:S).get(b.envMap||$.environment),$.envMapRotation=$.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,kt===void 0&&(b.addEventListener("dispose",ne),kt=new Map,$.programs=kt);let Gt=kt.get(Pt);if(Gt!==void 0){if($.currentProgram===Gt&&$.lightsStateVersion===Mt)return Zn(b,Rt),Gt}else Rt.uniforms=at.getUniforms(b),b.onBeforeCompile(Rt,x),Gt=at.acquireProgram(Rt,Pt),kt.set(Pt,Gt),$.uniforms=Rt.uniforms;const pt=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(pt.clippingPlanes=st.uniform),Zn(b,Rt),$.needsLights=Js(b),$.lightsStateVersion=Mt,$.needsLights&&(pt.ambientLightColor.value=B.state.ambient,pt.lightProbe.value=B.state.probe,pt.directionalLights.value=B.state.directional,pt.directionalLightShadows.value=B.state.directionalShadow,pt.spotLights.value=B.state.spot,pt.spotLightShadows.value=B.state.spotShadow,pt.rectAreaLights.value=B.state.rectArea,pt.ltc_1.value=B.state.rectAreaLTC1,pt.ltc_2.value=B.state.rectAreaLTC2,pt.pointLights.value=B.state.point,pt.pointLightShadows.value=B.state.pointShadow,pt.hemisphereLights.value=B.state.hemi,pt.directionalShadowMap.value=B.state.directionalShadowMap,pt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,pt.spotShadowMap.value=B.state.spotShadowMap,pt.spotLightMatrix.value=B.state.spotLightMatrix,pt.spotLightMap.value=B.state.spotLightMap,pt.pointShadowMap.value=B.state.pointShadowMap,pt.pointShadowMatrix.value=B.state.pointShadowMatrix),$.currentProgram=Gt,$.uniformsList=null,Gt}function Bi(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=ka.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Zn(b,O){const X=lt.get(b);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function sr(b,O,X,$,B){O.isScene!==!0&&(O=Vt),w.resetTextureUnits();const ot=O.fog,Mt=$.isMeshStandardMaterial?O.environment:null,Rt=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Yn,Pt=($.isMeshStandardMaterial?P:S).get($.envMap||Mt),kt=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Gt=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),pt=!!X.morphAttributes.position,se=!!X.morphAttributes.normal,ue=!!X.morphAttributes.color;let Me=qn;$.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Me=x.toneMapping);const Xe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,le=Xe!==void 0?Xe.length:0,Lt=lt.get($),Re=p.state.lights;if(Q===!0&&(tt===!0||b!==W)){const Ge=b===W&&$.id===R;st.setState($,b,Ge)}let ce=!1;$.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Re.state.version||Lt.outputColorSpace!==Rt||B.isBatchedMesh&&Lt.batching===!1||!B.isBatchedMesh&&Lt.batching===!0||B.isBatchedMesh&&Lt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Lt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Lt.instancing===!1||!B.isInstancedMesh&&Lt.instancing===!0||B.isSkinnedMesh&&Lt.skinning===!1||!B.isSkinnedMesh&&Lt.skinning===!0||B.isInstancedMesh&&Lt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Lt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Lt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Lt.instancingMorph===!1&&B.morphTexture!==null||Lt.envMap!==Pt||$.fog===!0&&Lt.fog!==ot||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==st.numPlanes||Lt.numIntersection!==st.numIntersection)||Lt.vertexAlphas!==kt||Lt.vertexTangents!==Gt||Lt.morphTargets!==pt||Lt.morphNormals!==se||Lt.morphColors!==ue||Lt.toneMapping!==Me||Lt.morphTargetsCount!==le)&&(ce=!0):(ce=!0,Lt.__version=$.version);let en=Lt.currentProgram;ce===!0&&(en=ki($,O,B));let jn=!1,Fe=!1,mi=!1;const Ee=en.getUniforms(),An=Lt.uniforms;if(Nt.useProgram(en.program)&&(jn=!0,Fe=!0,mi=!0),$.id!==R&&(R=$.id,Fe=!0),jn||W!==b){Jt.reverseDepthBuffer?(bt.copy(b.projectionMatrix),Pu(bt),Lu(bt),Ee.setValue(L,"projectionMatrix",bt)):Ee.setValue(L,"projectionMatrix",b.projectionMatrix),Ee.setValue(L,"viewMatrix",b.matrixWorldInverse);const Ge=Ee.map.cameraPosition;Ge!==void 0&&Ge.setValue(L,Bt.setFromMatrixPosition(b.matrixWorld)),Jt.logarithmicDepthBuffer&&Ee.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ee.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),W!==b&&(W=b,Fe=!0,mi=!0)}if(B.isSkinnedMesh){Ee.setOptional(L,B,"bindMatrix"),Ee.setOptional(L,B,"bindMatrixInverse");const Ge=B.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Ee.setValue(L,"boneTexture",Ge.boneTexture,w))}B.isBatchedMesh&&(Ee.setOptional(L,B,"batchingTexture"),Ee.setValue(L,"batchingTexture",B._matricesTexture,w),Ee.setOptional(L,B,"batchingIdTexture"),Ee.setValue(L,"batchingIdTexture",B._indirectTexture,w),Ee.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Ee.setValue(L,"batchingColorTexture",B._colorsTexture,w));const gi=X.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&zt.update(B,X,en),(Fe||Lt.receiveShadow!==B.receiveShadow)&&(Lt.receiveShadow=B.receiveShadow,Ee.setValue(L,"receiveShadow",B.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(An.envMap.value=Pt,An.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(An.envMapIntensity.value=O.environmentIntensity),Fe&&(Ee.setValue(L,"toneMappingExposure",x.toneMappingExposure),Lt.needsLights&&js(An,mi),ot&&$.fog===!0&&et.refreshFogUniforms(An,ot),et.refreshMaterialUniforms(An,$,J,V,p.state.transmissionRenderTarget[b.id]),ka.upload(L,Bi(Lt),An,w)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ka.upload(L,Bi(Lt),An,w),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ee.setValue(L,"center",B.center),Ee.setValue(L,"modelViewMatrix",B.modelViewMatrix),Ee.setValue(L,"normalMatrix",B.normalMatrix),Ee.setValue(L,"modelMatrix",B.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ge=$.uniformsGroups;for(let Jn=0,zi=Ge.length;Jn<zi;Jn++){const Qs=Ge[Jn];U.update(Qs,en),U.bind(Qs,en)}}return en}function js(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Js(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(b,O,X){lt.get(b.texture).__webglTexture=O,lt.get(b.depthTexture).__webglTexture=X;const $=lt.get(b);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=X===void 0,$.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,O){const X=lt.get(b);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,X=0){T=b,C=O,A=X;let $=!0,B=null,ot=!1,Mt=!1;if(b){const Pt=lt.get(b);if(Pt.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(Pt.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(Pt.__hasExternalTextures)w.rebindTextures(b,lt.get(b.texture).__webglTexture,lt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const pt=b.depthTexture;if(Pt.__boundDepthTexture!==pt){if(pt!==null&&lt.has(pt)&&(b.width!==pt.image.width||b.height!==pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}const kt=b.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Mt=!0);const Gt=lt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Gt[O])?B=Gt[O][X]:B=Gt[O],ot=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?B=lt.get(b).__webglMultisampledFramebuffer:Array.isArray(Gt)?B=Gt[X]:B=Gt,M.copy(b.viewport),E.copy(b.scissor),H=b.scissorTest}else M.copy(rt).multiplyScalar(J).floor(),E.copy(xt).multiplyScalar(J).floor(),H=Yt;if(Nt.bindFramebuffer(L.FRAMEBUFFER,B)&&$&&Nt.drawBuffers(b,B),Nt.viewport(M),Nt.scissor(E),Nt.setScissorTest(H),ot){const Pt=lt.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pt.__webglTexture,X)}else if(Mt){const Pt=lt.get(b.texture),kt=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.__webglTexture,X||0,kt)}R=-1},this.readRenderTargetPixels=function(b,O,X,$,B,ot,Mt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=lt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt]),Rt){Nt.bindFramebuffer(L.FRAMEBUFFER,Rt);try{const Pt=b.texture,kt=Pt.format,Gt=Pt.type;if(!Jt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-$&&X>=0&&X<=b.height-B&&L.readPixels(O,X,$,B,Xt.convert(kt),Xt.convert(Gt),ot)}finally{const Pt=T!==null?lt.get(T).__webglFramebuffer:null;Nt.bindFramebuffer(L.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(b,O,X,$,B,ot,Mt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=lt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt]),Rt){const Pt=b.texture,kt=Pt.format,Gt=Pt.type;if(!Jt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=b.width-$&&X>=0&&X<=b.height-B){Nt.bindFramebuffer(L.FRAMEBUFFER,Rt);const pt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,pt),L.bufferData(L.PIXEL_PACK_BUFFER,ot.byteLength,L.STREAM_READ),L.readPixels(O,X,$,B,Xt.convert(kt),Xt.convert(Gt),0);const se=T!==null?lt.get(T).__webglFramebuffer:null;Nt.bindFramebuffer(L.FRAMEBUFFER,se);const ue=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Cu(L,ue,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,pt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ot),L.deleteBuffer(pt),L.deleteSync(ue),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,O=null,X=0){b.isTexture!==!0&&(Fa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,b=arguments[1]);const $=Math.pow(2,-X),B=Math.floor(b.image.width*$),ot=Math.floor(b.image.height*$),Mt=O!==null?O.x:0,Rt=O!==null?O.y:0;w.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Mt,Rt,B,ot),Nt.unbindTexture()},this.copyTextureToTexture=function(b,O,X=null,$=null,B=0){b.isTexture!==!0&&(Fa("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,b=arguments[1],O=arguments[2],B=arguments[3]||0,X=null);let ot,Mt,Rt,Pt,kt,Gt;X!==null?(ot=X.max.x-X.min.x,Mt=X.max.y-X.min.y,Rt=X.min.x,Pt=X.min.y):(ot=b.image.width,Mt=b.image.height,Rt=0,Pt=0),$!==null?(kt=$.x,Gt=$.y):(kt=0,Gt=0);const pt=Xt.convert(O.format),se=Xt.convert(O.type);w.setTexture2D(O,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);const ue=L.getParameter(L.UNPACK_ROW_LENGTH),Me=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Xe=L.getParameter(L.UNPACK_SKIP_PIXELS),le=L.getParameter(L.UNPACK_SKIP_ROWS),Lt=L.getParameter(L.UNPACK_SKIP_IMAGES),Re=b.isCompressedTexture?b.mipmaps[B]:b.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Re.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Re.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Rt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Pt),b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,B,kt,Gt,ot,Mt,pt,se,Re.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,B,kt,Gt,Re.width,Re.height,pt,Re.data):L.texSubImage2D(L.TEXTURE_2D,B,kt,Gt,ot,Mt,pt,se,Re),L.pixelStorei(L.UNPACK_ROW_LENGTH,ue),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Me),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xe),L.pixelStorei(L.UNPACK_SKIP_ROWS,le),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Lt),B===0&&O.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Nt.unbindTexture()},this.copyTextureToTexture3D=function(b,O,X=null,$=null,B=0){b.isTexture!==!0&&(Fa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,$=arguments[1]||null,b=arguments[2],O=arguments[3],B=arguments[4]||0);let ot,Mt,Rt,Pt,kt,Gt,pt,se,ue;const Me=b.isCompressedTexture?b.mipmaps[B]:b.image;X!==null?(ot=X.max.x-X.min.x,Mt=X.max.y-X.min.y,Rt=X.max.z-X.min.z,Pt=X.min.x,kt=X.min.y,Gt=X.min.z):(ot=Me.width,Mt=Me.height,Rt=Me.depth,Pt=0,kt=0,Gt=0),$!==null?(pt=$.x,se=$.y,ue=$.z):(pt=0,se=0,ue=0);const Xe=Xt.convert(O.format),le=Xt.convert(O.type);let Lt;if(O.isData3DTexture)w.setTexture3D(O,0),Lt=L.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)w.setTexture2DArray(O,0),Lt=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);const Re=L.getParameter(L.UNPACK_ROW_LENGTH),ce=L.getParameter(L.UNPACK_IMAGE_HEIGHT),en=L.getParameter(L.UNPACK_SKIP_PIXELS),jn=L.getParameter(L.UNPACK_SKIP_ROWS),Fe=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Me.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Me.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pt),L.pixelStorei(L.UNPACK_SKIP_ROWS,kt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Gt),b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Lt,B,pt,se,ue,ot,Mt,Rt,Xe,le,Me.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Lt,B,pt,se,ue,ot,Mt,Rt,Xe,Me.data):L.texSubImage3D(Lt,B,pt,se,ue,ot,Mt,Rt,Xe,le,Me),L.pixelStorei(L.UNPACK_ROW_LENGTH,Re),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ce),L.pixelStorei(L.UNPACK_SKIP_PIXELS,en),L.pixelStorei(L.UNPACK_SKIP_ROWS,jn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Fe),B===0&&O.generateMipmaps&&L.generateMipmap(Lt),Nt.unbindTexture()},this.initRenderTarget=function(b){lt.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),Nt.unbindTexture()},this.resetState=function(){C=0,A=0,T=null,Nt.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===ul?"display-p3":"srgb",e.unpackColorSpace=fe.workingColorSpace===Qa?"display-p3":"srgb"}}class vl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new vl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class xl extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Vg extends qe{constructor(t=null,e=1,n=1,i,a,r,o,l,c=Se,d=Se,h,u){super(null,r,o,l,c,d,i,a,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tc extends pn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const es=new ge,wc=new ge,Sa=[],Ac=new Ui,Wg=new ge,Cs=new ht,Ps=new Ms;class Rn extends ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),Ac.copy(t.boundingBox).applyMatrix4(es),this.boundingBox.union(Ac)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),Ps.copy(t.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),t.ray.intersectsSphere(Ps)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,es),wc.multiplyMatrices(n,es),Cs.matrixWorld=wc,Cs.raycast(t,Sa);for(let r=0,o=Sa.length;r<o;r++){const l=Sa[r];l.instanceId=a,l.object=this,e.push(l)}Sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Tc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vg(new Float32Array(i*this.count),i,this.count,ll,Ln));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class jh extends ys{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Rc=new ge,Vo=new Fh,Ea=new Ms,ba=new I;class qg extends we{constructor(t=new Qe,e=new jh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(i),Ea.radius+=a,t.ray.intersectsSphere(Ea)===!1)return;Rc.copy(i).invert(),Vo.copy(t.ray).applyMatrix4(Rc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let v=u,g=f;v<g;v++){const p=c.getX(v);ba.fromBufferAttribute(h,p),Cc(ba,p,l,i,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let v=u,g=f;v<g;v++)ba.fromBufferAttribute(h,v),Cc(ba,v,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Cc(s,t,e,n,i,a,r){const o=Vo.distanceSqToPoint(s);if(o<e){const l=new I;Vo.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class er extends qe{constructor(t,e,n,i,a,r,o,l,c){super(t,e,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xg{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(i),e.push(a),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(a-1);const d=n[i],u=n[i+1]-d,f=(r-d)/u;return(i+f)/(a-1)}getTangent(t,e){let i=t-1e-4,a=t+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),l=e||(r.isVector2?new re:new I);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,i=[],a=[],r=[],o=new I,l=new ge;for(let f=0;f<=t;f++){const v=f/t;i[f]=this.getTangentAt(v,new I)}a[0]=new I,r[0]=new I;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Be(i[f-1].dot(i[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,v))}r[f].crossVectors(i[f],a[f])}if(e===!0){let f=Math.acos(Be(a[0].dot(a[t]),-1,1));f/=t,i[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let v=1;v<=t;v++)a[v].applyMatrix4(l.makeRotationAxis(i[v],f*v)),r[v].crossVectors(i[v],a[v])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function _l(){let s=0,t=0,e=0,n=0;function i(a,r,o,l){s=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){i(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,d,h){let u=(r-a)/c-(o-a)/(c+d)+(o-r)/d,f=(o-r)/d-(l-r)/(d+h)+(l-o)/h;u*=d,f*=d,i(r,o,u,f)},calc:function(a){const r=a*a,o=r*a;return s+t*a+e*r+n*o}}}const Ta=new I,kr=new _l,Br=new _l,zr=new _l;class $g extends Xg{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,a=i.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,d;this.closed||o>0?c=i[(o-1)%a]:(Ta.subVectors(i[0],i[1]).add(i[0]),c=Ta);const h=i[o%a],u=i[(o+1)%a];if(this.closed||o+2<a?d=i[(o+2)%a]:(Ta.subVectors(i[a-1],i[a-2]).add(i[a-1]),d=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f);g<1e-4&&(g=1),v<1e-4&&(v=g),p<1e-4&&(p=g),kr.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,v,g,p),Br.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,v,g,p),zr.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,v,g,p)}else this.curveType==="catmullrom"&&(kr.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),Br.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),zr.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(kr.calc(l),Br.calc(l),zr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Tn extends Qe{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const d=[],h=[],u=[],f=[];let v=0;const g=[],p=n/2;let m=0;_(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(f,2));function _(){const y=new I,C=new I;let A=0;const T=(e-t)/n;for(let R=0;R<=a;R++){const W=[],M=R/a,E=M*(e-t)+t;for(let H=0;H<=i;H++){const D=H/i,z=D*l+o,K=Math.sin(z),V=Math.cos(z);C.x=E*K,C.y=-M*n+p,C.z=E*V,h.push(C.x,C.y,C.z),y.set(K,T,V).normalize(),u.push(y.x,y.y,y.z),f.push(D,1-M),W.push(v++)}g.push(W)}for(let R=0;R<i;R++)for(let W=0;W<a;W++){const M=g[W][R],E=g[W+1][R],H=g[W+1][R+1],D=g[W][R+1];t>0&&(d.push(M,E,D),A+=3),e>0&&(d.push(E,H,D),A+=3)}c.addGroup(m,A,0),m+=A}function x(y){const C=v,A=new re,T=new I;let R=0;const W=y===!0?t:e,M=y===!0?1:-1;for(let H=1;H<=i;H++)h.push(0,p*M,0),u.push(0,M,0),f.push(.5,.5),v++;const E=v;for(let H=0;H<=i;H++){const z=H/i*l+o,K=Math.cos(z),V=Math.sin(z);T.x=W*V,T.y=p*M,T.z=W*K,h.push(T.x,T.y,T.z),u.push(0,M,0),A.x=K*.5+.5,A.y=V*.5*M+.5,f.push(A.x,A.y),v++}for(let H=0;H<i;H++){const D=C+H,z=E+H;y===!0?d.push(z,z+1,D):d.push(z+1,z,D),R+=3}c.addGroup(m,R,y===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ci extends Tn{constructor(t=1,e=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new ci(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nr extends Qe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],r=[];o(i),c(n),d(),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(a.slice(),3)),this.setAttribute("uv",new Ae(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const x=new I,y=new I,C=new I;for(let A=0;A<e.length;A+=3)f(e[A+0],x),f(e[A+1],y),f(e[A+2],C),l(x,y,C,_)}function l(_,x,y,C){const A=C+1,T=[];for(let R=0;R<=A;R++){T[R]=[];const W=_.clone().lerp(y,R/A),M=x.clone().lerp(y,R/A),E=A-R;for(let H=0;H<=E;H++)H===0&&R===A?T[R][H]=W:T[R][H]=W.clone().lerp(M,H/E)}for(let R=0;R<A;R++)for(let W=0;W<2*(A-R)-1;W++){const M=Math.floor(W/2);W%2===0?(u(T[R][M+1]),u(T[R+1][M]),u(T[R][M])):(u(T[R][M+1]),u(T[R+1][M+1]),u(T[R+1][M]))}}function c(_){const x=new I;for(let y=0;y<a.length;y+=3)x.x=a[y+0],x.y=a[y+1],x.z=a[y+2],x.normalize().multiplyScalar(_),a[y+0]=x.x,a[y+1]=x.y,a[y+2]=x.z}function d(){const _=new I;for(let x=0;x<a.length;x+=3){_.x=a[x+0],_.y=a[x+1],_.z=a[x+2];const y=p(_)/2/Math.PI+.5,C=m(_)/Math.PI+.5;r.push(y,1-C)}v(),h()}function h(){for(let _=0;_<r.length;_+=6){const x=r[_+0],y=r[_+2],C=r[_+4],A=Math.max(x,y,C),T=Math.min(x,y,C);A>.9&&T<.1&&(x<.2&&(r[_+0]+=1),y<.2&&(r[_+2]+=1),C<.2&&(r[_+4]+=1))}}function u(_){a.push(_.x,_.y,_.z)}function f(_,x){const y=_*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function v(){const _=new I,x=new I,y=new I,C=new I,A=new re,T=new re,R=new re;for(let W=0,M=0;W<a.length;W+=9,M+=6){_.set(a[W+0],a[W+1],a[W+2]),x.set(a[W+3],a[W+4],a[W+5]),y.set(a[W+6],a[W+7],a[W+8]),A.set(r[M+0],r[M+1]),T.set(r[M+2],r[M+3]),R.set(r[M+4],r[M+5]),C.copy(_).add(x).add(y).divideScalar(3);const E=p(C);g(A,M+0,_,E),g(T,M+2,x,E),g(R,M+4,y,E)}}function g(_,x,y,C){C<0&&_.x===1&&(r[x]=_.x-1),y.x===0&&y.z===0&&(r[x]=C/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nr(t.vertices,t.indices,t.radius,t.details)}}class Ml extends nr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ml(t.radius,t.detail)}}class $a extends nr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $a(t.radius,t.detail)}}class Li extends Qe{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const d=[],h=new I,u=new I,f=[],v=[],g=[],p=[];for(let m=0;m<=n;m++){const _=[],x=m/n;let y=0;m===0&&r===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){const A=C/e;h.x=-t*Math.cos(i+A*a)*Math.sin(r+x*o),h.y=t*Math.cos(r+x*o),h.z=t*Math.sin(i+A*a)*Math.sin(r+x*o),v.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),p.push(A+y,1-x),_.push(c++)}d.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const x=d[m][_+1],y=d[m][_],C=d[m+1][_],A=d[m+1][_+1];(m!==0||r>0)&&f.push(x,y,A),(m!==n-1||l<Math.PI)&&f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new Ae(v,3)),this.setAttribute("normal",new Ae(g,3)),this.setAttribute("uv",new Ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ms extends Qe{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],l=[],c=[],d=new I,h=new I,u=new I;for(let f=0;f<=n;f++)for(let v=0;v<=i;v++){const g=v/i*a,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(g),h.y=(t+e*Math.cos(p))*Math.sin(g),h.z=e*Math.sin(p),o.push(h.x,h.y,h.z),d.x=t*Math.cos(g),d.y=t*Math.sin(g),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(v/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let v=1;v<=i;v++){const g=(i+1)*f+v-1,p=(i+1)*(f-1)+v-1,m=(i+1)*(f-1)+v,_=(i+1)*f+v;r.push(g,p,_),r.push(p,m,_)}this.setIndex(r),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class It extends ys{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $t(16777215),this.specular=new $t(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ih,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ir extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Jh extends ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Gr=new ge,Pc=new I,Lc=new I;class Qh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pc),Lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lc),e.updateMatrixWorld(),Gr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ic=new ge,Ls=new I,Hr=new I;class Yg extends Qh{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Ls.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ls),Hr.copy(n.position),Hr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Hr),n.updateMatrixWorld(),i.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Ic.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ic)}}class Kg extends ir{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Zg extends Qh{constructor(){super(new ml(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ba extends ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Zg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class td extends ir{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);const Dc={"640x360":[640,360],"800x450":[800,450],"960x540":[960,540],"1280x720":[1280,720]},ks=["640x360","800x450","960x540","1280x720"];class jg{renderer;canvas;target;quadScene;quadCamera;quadMat;quad;width;height;resName="640x360";constructor(t,e="640x360"){this.canvas=t,this.renderer=new Hg({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=hn,this.renderer.toneMapping=qn,this.renderer.shadowMap.enabled=!1,this.renderer.autoClear=!1;const[n,i]=Dc[e];this.width=n,this.height=i,this.resName=e,this.target=this.makeTarget(n,i),this.quadScene=new xl,this.quadCamera=new ml(-1,1,1,-1,0,1),this.quadMat=new Le({map:this.target.texture,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.quad=new ht(new Ie(2,2),this.quadMat),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.renderer.setSize(n,i,!1),this.canvas.width=n,this.canvas.height=i,this.resize()}makeTarget(t,e){const n=new fi(t,e,{minFilter:Se,magFilter:Se,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,samples:0});return n.texture.colorSpace=Yn,n}setResolution(t){if(t===this.resName)return;const[e,n]=Dc[t];this.resName=t,this.width=e,this.height=n,this.target.dispose(),this.target=this.makeTarget(e,n),this.quadMat.map=this.target.texture,this.quadMat.needsUpdate=!0,this.renderer.setSize(e,n,!1),this.canvas.width=e,this.canvas.height=n,this.resize()}get resolutionName(){return this.resName}cycleResolution(){const t=ks.indexOf(this.resName),e=ks[(t+1)%ks.length];return this.setResolution(e),e}resize(){const t=window.innerWidth,e=window.innerHeight,n=this.width/this.height;let i=t,a=e;t/e>n?i=e*n:a=t/n,this.canvas.style.width=`${Math.round(i)}px`,this.canvas.style.height=`${Math.round(a)}px`}render(t,e){this.renderer.setRenderTarget(this.target),this.renderer.clear(),this.renderer.render(t,e),this.renderer.setRenderTarget(null),this.renderer.clear(),this.renderer.render(this.quadScene,this.quadCamera)}}const ls=["throttle","brake","left","right","handbrake","ers"],Wo={throttle:"THROTTLE",brake:"BRAKE / REVERSE",left:"STEER LEFT",right:"STEER RIGHT",handbrake:"HANDBRAKE",ers:"ERS BOOST"},Nc={Space:"SPACE",ShiftLeft:"L-SHIFT",ShiftRight:"R-SHIFT",ControlLeft:"L-CTRL",ControlRight:"R-CTRL",AltLeft:"L-ALT",AltRight:"R-ALT",ArrowUp:"UP",ArrowDown:"DOWN",ArrowLeft:"LEFT",ArrowRight:"RIGHT",Enter:"ENTER",Tab:"TAB",Backspace:"BKSP",CapsLock:"CAPS",Comma:"COMMA",Period:"PERIOD",Slash:"SLASH",Semicolon:"SEMI",Quote:"QUOTE",BracketLeft:"[",BracketRight:"]",Backquote:"`",Minus:"-",Equal:"=",Backslash:"\\"};function Pn(s){return s?Nc[s]?Nc[s]:s.startsWith("Key")?s.slice(3):s.startsWith("Digit")?s.slice(5):s.startsWith("Numpad")?`NUM ${s.slice(6)}`:s.toUpperCase():"—"}const Bs={ArrowUp:"DEFAULT THROTTLE",ArrowDown:"DEFAULT BRAKE / REVERSE",ArrowLeft:"DEFAULT STEER LEFT",ArrowRight:"DEFAULT STEER RIGHT",Escape:"PAUSE / BACK",KeyP:"CYCLE RENDER RESOLUTION",KeyM:"MUTE SOUND",KeyC:"CHANGE CAMERA",KeyR:"RESET CAR TO TRACK",KeyT:"TOGGLE TIMING TOWER",Enter:"CONFIRM / START RACE",Digit1:"PIT TYRE 1",Digit2:"PIT TYRE 2",Digit3:"PIT TYRE 3",Digit4:"PIT TYRE 4",Digit5:"PIT TYRE 5"};function Jg(s,t,e){if(!t)return{ok:!1,reason:"NO KEY DETECTED"};if(Bs[t])return{ok:!1,reason:`${Pn(t)} IS RESERVED FOR ${Bs[t]}`};for(const n of ls)if(n!==s&&e[n]===t)return{ok:!1,reason:`${Pn(t)} IS ALREADY USED BY ${Wo[n]}`,duplicateOf:n};return{ok:!0}}function ed(s){const t={},e=new Set;if(s&&typeof s=="object")for(const i of ls){const a=typeof s[i]=="string"?s[i]:"";a&&!e.has(a)&&!Bs[a]&&(t[i]=a,e.add(a))}for(const i of ls){if(t[i])continue;const a=nl[i];!e.has(a)&&!Bs[a]&&(t[i]=a,e.add(a))}const n="ABCDEFGHIJKLMNOPQRSTUVWXYZ";for(const i of ls)if(!t[i])for(const a of n){const r=`Key${a}`;if(!e.has(r)&&!Bs[r]){t[i]=r,e.add(r);break}}return t}const Qg={length:5793,points:[[263.8,-802],[283.9,-803.2],[304.1,-804.4],[324.3,-805.6],[344.4,-806.8],[364.6,-808.5],[384.3,-812.7],[401.5,-823.1],[414.8,-838.2],[430.4,-850.8],[449.1,-858.2],[468.7,-863.2],[488.2,-868.2],[507.6,-874],[526.8,-880.2],[546,-886.6],[565.1,-893],[584.3,-899.5],[603.4,-905.9],[622.6,-912.3],[641.7,-918.8],[660.9,-925.2],[680.1,-931.5],[699.5,-937.1],[719.3,-940.8],[739.3,-940.5],[758.7,-935.2],[775.9,-924.9],[789.7,-910.5],[799.4,-892.9],[805,-873.6],[808,-853.6],[810,-833.5],[811.9,-813.4],[813.8,-793.3],[815.7,-773.2],[817.7,-753.1],[819.7,-733],[821.8,-712.9],[823.8,-692.8],[825.7,-672.7],[826.7,-652.5],[824.7,-632.5],[816.6,-614.4],[802.6,-600.1],[785.8,-589],[768.2,-579.1],[750.4,-569.5],[732.7,-559.9],[714.9,-550.3],[697.1,-540.6],[679.4,-530.9],[661.8,-521.1],[644.2,-511.2],[626.5,-501.3],[608.9,-491.5],[591.3,-481.6],[573.6,-471.8],[555.9,-462],[538.3,-452.2],[520.7,-442.2],[503.4,-431.8],[486.5,-420.8],[470,-409.1],[453.8,-397],[438.1,-384.4],[422.6,-371.4],[407.3,-358.2],[392,-345.1],[376.6,-331.9],[361.3,-318.7],[346,-305.6],[330.7,-292.4],[315.5,-279.1],[300.4,-265.6],[285.4,-252.1],[270.4,-238.5],[255.5,-225],[240.4,-211.5],[225.3,-198.1],[210.2,-184.7],[195,-171.4],[179.8,-158],[164.6,-144.7],[149.5,-131.4],[134.3,-118],[119.1,-104.7],[103.9,-91.4],[88.8,-78],[73.6,-64.7],[58.4,-51.4],[43.3,-38],[28.1,-24.7],[12.9,-11.3],[-2,2.3],[-15.9,16.9],[-26.7,33.8],[-31.6,53.2],[-32.1,73.3],[-32,93.5],[-34.2,113.6],[-39.9,132.9],[-49.2,150.7],[-61.4,166.8],[-75.2,181.5],[-88.4,196.8],[-98.2,214.4],[-103.9,233.7],[-107.2,253.6],[-109.8,273.7],[-112.2,293.7],[-114.7,313.8],[-117.1,333.8],[-119.5,353.9],[-121.9,373.9],[-124.1,394],[-126.3,414.1],[-128.4,434.2],[-130.5,454.3],[-132.6,474.4],[-134.6,494.5],[-136.7,514.6],[-138.8,534.7],[-140.9,554.7],[-143,574.8],[-145,594.9],[-147.1,615],[-149.2,635.1],[-151.3,655.2],[-153.3,675.3],[-155.4,695.4],[-157.5,715.5],[-159.6,735.6],[-161.6,755.7],[-163.7,775.8],[-165.8,795.9],[-167.9,816],[-170,836.1],[-172,856.2],[-174.1,876.3],[-176.2,896.3],[-178.3,916.4],[-180.3,936.5],[-182.4,956.6],[-184.5,976.7],[-186.6,996.8],[-188.7,1016.9],[-190.7,1037],[-192.8,1057.1],[-194.9,1077.2],[-197,1097.3],[-199,1117.4],[-201.1,1137.5],[-203.5,1157.5],[-206.9,1177.5],[-212.8,1196.7],[-222.8,1214.2],[-236.8,1228.7],[-254,1239.2],[-273.2,1245.2],[-293.4,1246.5],[-313.3,1243.3],[-332.3,1236.5],[-350.2,1227],[-366.5,1215.2],[-381.2,1201.3],[-394,1185.7],[-404.8,1168.6],[-413.9,1150.6],[-421.4,1131.8],[-427.5,1112.6],[-432.2,1092.9],[-435.4,1073],[-437.5,1052.9],[-438.6,1032.7],[-439.3,1012.6],[-439.7,992.4],[-440.1,972.2],[-440.6,952],[-441.1,931.8],[-441.5,911.6],[-441.7,891.4],[-441.7,871.2],[-441.3,851],[-440.5,830.8],[-439.2,810.6],[-437.5,790.5],[-435.6,770.4],[-433.7,750.3],[-431.7,730.2],[-429.6,710.1],[-427.5,690],[-425.4,669.9],[-423.3,649.8],[-421.3,629.7],[-419.2,609.6],[-417.1,589.5],[-415,569.4],[-412.8,549.3],[-410.5,529.3],[-408.1,509.2],[-405.6,489.2],[-403.2,469.1],[-400.9,449],[-399,428.9],[-397.2,408.8],[-395.5,388.7],[-393.8,368.6],[-392.1,348.4],[-390.4,328.3],[-388.7,308.2],[-387,288],[-385.2,267.9],[-383.5,247.8],[-381.8,227.7],[-380.1,207.5],[-378.4,187.4],[-376.7,167.3],[-375,147.1],[-373.3,127],[-371.6,106.9],[-369.8,86.8],[-368.1,66.6],[-366.4,46.5],[-364.7,26.4],[-362.9,6.2],[-361.1,-13.9],[-359.2,-34],[-357.4,-54.1],[-355.5,-74.2],[-353.7,-94.3],[-351.8,-114.5],[-349.8,-134.6],[-346.2,-154.4],[-335.3,-171.1],[-319.1,-183.1],[-308.4,-199.3],[-308.5,-219.2],[-312.9,-238.9],[-318,-258.5],[-322.9,-278.1],[-327.1,-297.8],[-330.1,-317.8],[-331.6,-337.9],[-331.7,-358.1],[-330.8,-378.3],[-329.4,-398.5],[-327.9,-418.6],[-326.3,-438.8],[-324.8,-458.9],[-323.2,-479],[-321.1,-499.1],[-318,-519.1],[-313.6,-538.8],[-307.8,-558.1],[-300.8,-577.1],[-292.6,-595.5],[-283.2,-613.4],[-272.5,-630.6],[-260.6,-646.9],[-247.6,-662.3],[-233.6,-676.9],[-218.8,-690.6],[-203.1,-703.3],[-186.7,-715.1],[-169.6,-725.9],[-152.1,-735.9],[-134,-744.9],[-115.5,-752.9],[-96.5,-759.9],[-77.2,-766],[-57.7,-771.2],[-38,-775.4],[-18,-778.7],[2,-781.2],[22.1,-783.2],[42.2,-785],[62.4,-786.7],[82.5,-788.4],[102.6,-790.2],[122.7,-791.9],[142.9,-793.6],[163,-795.3],[183.1,-796.9],[203.3,-798.3],[223.4,-799.6],[243.6,-800.8]]},t1={length:5891,points:[[2.8,849.3],[-8.2,866.5],[-19.3,883.7],[-30.6,900.7],[-42.3,917.4],[-55.2,933.3],[-70.1,947.3],[-87.3,958.1],[-106.5,964.9],[-126.8,966.8],[-147,964.1],[-166.2,957.2],[-183.2,945.9],[-197.2,931],[-208.3,913.9],[-217.8,895.8],[-226.8,877.5],[-236.3,859.4],[-246.5,841.7],[-257.5,824.5],[-269.4,807.9],[-282,791.8],[-295.1,776.2],[-308.7,760.9],[-322.7,746],[-336.7,731.2],[-350.5,716.1],[-363.9,700.7],[-377,685.1],[-390.2,669.4],[-403.6,654],[-418.6,640.4],[-437.4,634.2],[-456.6,639.7],[-474.5,649.5],[-493.8,655.3],[-513.3,650.9],[-529.6,638.6],[-543.1,623.4],[-554.8,606.6],[-564.4,588.6],[-572.2,569.7],[-578,550.1],[-580.7,529.9],[-577.9,509.7],[-569.9,491],[-558.9,473.8],[-547,457.2],[-534.6,440.9],[-522.2,424.7],[-509.7,408.5],[-497.3,392.3],[-484.9,376.1],[-472.5,359.9],[-460,343.7],[-447.6,327.5],[-435.2,311.3],[-422.7,295.1],[-410.3,278.8],[-397.9,262.6],[-385.5,246.4],[-373,230.2],[-360.6,214],[-348.2,197.8],[-335.7,181.6],[-323.2,165.5],[-310.7,149.3],[-298.1,133.3],[-284.9,117.7],[-270.2,103.5],[-253,92.7],[-233.7,86.3],[-213.5,84.1],[-193.1,84.8],[-172.8,86.9],[-152.5,89.7],[-132.3,92.7],[-112.1,95.2],[-91.7,96.9],[-71.3,96.9],[-51,94.9],[-31.1,90.5],[-12.1,83.3],[5.7,73.3],[22.4,61.5],[38.5,49],[54.6,36.3],[70.5,23.6],[86.5,10.9],[102.5,-1.8],[118.5,-14.5],[134.8,-26.9],[151.8,-38],[170.8,-44.7],[190.1,-41],[203.7,-26.4],[211.7,-7.7],[217.7,11.8],[223.7,31.3],[231.9,50],[246.4,63.8],[265.8,63],[280.6,49.8],[290.3,31.9],[297.7,12.9],[303.8,-6.6],[308.8,-26.4],[312.5,-46.5],[314.3,-66.8],[313.3,-87.1],[308,-106.7],[297.6,-124.1],[283.9,-139.2],[269,-153.3],[254,-167],[238.9,-180.8],[223.8,-194.6],[208.7,-208.4],[193.6,-222.1],[178.6,-235.9],[163.5,-249.7],[148.4,-263.4],[133.3,-277.2],[118.2,-291],[103.1,-304.8],[88,-318.5],[73,-332.3],[57.9,-346.1],[42.8,-359.8],[27.7,-373.6],[12.6,-387.4],[-2.5,-401.2],[-17.6,-414.9],[-32.6,-428.7],[-47.7,-442.5],[-62.8,-456.2],[-77.9,-470],[-93,-483.8],[-108.1,-497.6],[-123.1,-511.3],[-138.2,-525.1],[-153.4,-538.8],[-169.1,-551.8],[-186,-563.3],[-204.6,-571.6],[-224.7,-575.2],[-244.9,-573.2],[-263.5,-564.9],[-277.5,-550.2],[-285.5,-531.5],[-289.6,-511.5],[-292.5,-491.2],[-296.3,-471.2],[-303.5,-452.2],[-316.3,-436.7],[-334.3,-427.8],[-354.3,-426.8],[-373.2,-433.7],[-388.1,-447.2],[-396.6,-465.5],[-397.6,-485.7],[-392.8,-505.5],[-385,-524.3],[-376.2,-542.7],[-367,-561],[-357.8,-579.2],[-348.6,-597.5],[-339.2,-615.6],[-329,-633.3],[-317.3,-650],[-304.1,-665.6],[-289.8,-680.1],[-274.6,-693.8],[-258.6,-706.5],[-241.5,-717.7],[-223.3,-726.9],[-204.2,-734.2],[-184.5,-739.7],[-164.4,-743.4],[-144.2,-746],[-123.9,-748.2],[-103.5,-750.2],[-83.2,-752.1],[-62.9,-753.9],[-42.5,-755.8],[-22.2,-757.7],[-1.8,-759.5],[18.5,-761.4],[38.8,-763.2],[59.2,-765],[79.5,-766.8],[99.9,-768.6],[120.2,-770.4],[140.6,-772.1],[160.9,-773.9],[181.3,-775.7],[201.6,-777.3],[222,-778.4],[242.5,-778.2],[262.7,-775.5],[282.1,-769.2],[299.7,-758.9],[314.7,-745.1],[326.8,-728.7],[336.1,-710.5],[343.4,-691.4],[349.4,-671.9],[354.7,-652.2],[359.8,-632.4],[364.9,-612.6],[370,-592.8],[374.9,-573],[379,-553],[382.4,-532.9],[385.2,-512.6],[387.6,-492.3],[389.6,-472],[391.2,-451.6],[392.4,-431.3],[393.5,-410.9],[394.5,-390.5],[395.5,-370.1],[396.2,-349.6],[396.8,-329.2],[397.5,-308.8],[398.6,-288.4],[400.7,-268.1],[405.1,-248.2],[412,-229],[420.6,-210.5],[429.7,-192.2],[437.5,-173.4],[442,-153.5],[441.6,-133.2],[437.3,-113.3],[430.9,-93.9],[423.9,-74.7],[417.2,-55.4],[412,-35.7],[409.3,-15.5],[410.4,4.8],[415.5,24.5],[424.1,42.9],[434.7,60.4],[445.5,77.7],[454.4,96],[459.3,115.7],[458.8,135.9],[452.6,155.2],[441.5,172.1],[426.8,186.3],[410.3,198.3],[393.1,209.2],[375.6,219.8],[358.8,231.4],[343.6,244.9],[330.5,260.6],[319.3,277.6],[309.1,295.3],[299.3,313.2],[289.7,331.2],[280,349.2],[270.4,367.2],[260.7,385.2],[250.9,403.2],[241.2,421.1],[231.4,439.1],[221.7,457],[211.9,475],[202.2,492.9],[192.4,510.9],[182.7,528.8],[172.9,546.8],[163.2,564.7],[153.4,582.6],[143.7,600.6],[133.9,618.5],[124.2,636.5],[114.4,654.4],[104.7,672.4],[94.9,690.3],[85.1,708.3],[75.4,726.2],[65.6,744.2],[55.9,762.1],[45.9,779.9],[35.6,797.6],[24.8,814.9],[13.9,832.2]]},e1={length:7004,points:[[572.9,341.5],[578.4,361.1],[584,380.7],[589.4,400.4],[594.6,420.1],[598.1,440.2],[597.3,460.4],[589.6,479.1],[576.5,494.7],[562.3,509.3],[551.1,526.1],[545.9,545.5],[546.3,565.8],[549.6,585.9],[553.9,605.9],[558,625.9],[560.7,646],[559.9,666.3],[553.6,685.4],[541.8,701.9],[526.8,715.6],[510.5,727.8],[493.8,739.5],[477,751.1],[460.2,762.7],[443.4,774.3],[426.6,785.9],[409.9,797.5],[393.1,809.1],[376.3,820.7],[359.5,832.3],[342.7,843.9],[325.9,855.5],[308.9,866.6],[290.9,876.2],[271.3,881.4],[251.3,879.3],[234,868.7],[223.6,851.4],[221.6,831.2],[227.8,812],[240.3,796],[256.1,783.2],[273.1,771.9],[290.4,761.1],[307.7,750.4],[324.9,739.4],[341.3,727.3],[355.1,712.5],[363.5,694.3],[365.1,674.2],[361.7,654.2],[355.9,634.6],[349.4,615.3],[342.8,596],[336.3,576.6],[329.9,557.3],[323.9,537.8],[318.4,518.1],[313.4,498.4],[308.9,478.5],[304.8,458.5],[301,438.5],[297.1,418.4],[293.3,398.4],[289.5,378.4],[285.6,358.3],[281.9,338.3],[278.3,318.2],[274.8,298.1],[271.5,278],[268.1,257.9],[264.1,237.9],[258.5,218.3],[250,199.8],[238.1,183.4],[223.1,169.7],[205.7,159.2],[186.6,152.1],[166.7,148.1],[146.4,145.9],[126.1,144.8],[105.7,145],[85.4,147.3],[65.7,152.2],[46.8,159.7],[29.1,169.9],[13.1,182.4],[-1.1,197],[-13.2,213.4],[-23.5,231],[-32.3,249.4],[-40.4,268.1],[-48.1,287],[-55.7,305.9],[-63.2,324.9],[-70.8,343.8],[-78.4,362.8],[-86,381.7],[-93.6,400.6],[-101.2,419.6],[-108.8,438.5],[-116.4,457.4],[-124,476.3],[-131.6,495.2],[-139.7,514],[-149,532.1],[-160.8,548.7],[-175.9,562.3],[-194,571.6],[-213.9,575.6],[-234.2,574.2],[-253.6,568],[-272,559.2],[-290.6,550.9],[-310.4,546],[-330.7,546.2],[-350.3,551.7],[-367.6,562.4],[-382,576.7],[-394.4,592.9],[-405.7,609.9],[-416.8,627.1],[-427.7,644.3],[-438.7,661.5],[-449.6,678.7],[-460.6,695.9],[-471.6,713],[-483.3,729.8],[-497,744.7],[-514.2,755.3],[-533.9,758.6],[-553.6,754.4],[-571.7,745.2],[-588.6,733.8],[-605.2,721.8],[-621.7,709.8],[-638,697.6],[-653.8,684.7],[-668,670.2],[-679.6,653.5],[-687.8,634.9],[-692.2,615.1],[-692.7,594.8],[-689.6,574.7],[-684.1,555.1],[-677.4,535.8],[-670,516.8],[-662,498.1],[-652.8,479.9],[-642.7,462.2],[-631.7,445],[-619.8,428.5],[-607,412.5],[-593.7,397.1],[-579.9,382],[-565.8,367.4],[-551.3,353],[-536.7,338.8],[-521.8,324.8],[-506.5,311.3],[-490.6,298.6],[-474,286.7],[-456.8,275.8],[-439.1,265.6],[-421.2,255.9],[-403.1,246.4],[-385.1,236.9],[-367,227.5],[-348.9,218.1],[-330.8,208.6],[-312.7,199.2],[-294.7,189.6],[-277,179.6],[-259.7,168.7],[-243.2,156.8],[-227.5,143.7],[-212.9,129.5],[-199.2,114.4],[-186.7,98.3],[-175.2,81.5],[-164.8,63.9],[-155.2,45.9],[-146.3,27.6],[-137.7,9.1],[-129.3,-9.5],[-120.9,-28.1],[-112.6,-46.7],[-104.3,-65.4],[-96.5,-84.2],[-89.9,-103.5],[-85.4,-123.4],[-83.8,-143.6],[-85.3,-163.9],[-89.5,-183.8],[-95.7,-203.3],[-102.8,-222.4],[-110.2,-241.4],[-117.5,-260.4],[-124.8,-279.5],[-132.1,-298.5],[-139.4,-317.6],[-146.5,-336.7],[-153.7,-355.8],[-160.6,-375],[-167.2,-394.3],[-172.9,-413.9],[-177.7,-433.7],[-181.9,-453.7],[-185.3,-473.8],[-188.2,-494],[-190.6,-514.2],[-192.5,-534.5],[-194.1,-554.9],[-195.6,-575.2],[-197,-595.6],[-198.3,-615.9],[-199.5,-636.3],[-199.2,-656.6],[-193,-675.8],[-175.5,-686],[-156.7,-693.5],[-146.7,-709.6],[-151.4,-729.1],[-161.1,-747],[-171.7,-764.4],[-182.3,-781.8],[-192.8,-799.3],[-203.1,-816.9],[-213.3,-834.6],[-223.4,-852.4],[-233.5,-870.1],[-243.6,-887.8],[-253.7,-905.5],[-263.8,-923.3],[-273.9,-941],[-283.9,-958.7],[-294,-976.4],[-304.2,-994.1],[-314.3,-1011.9],[-324.4,-1029.6],[-334.5,-1047.3],[-344.7,-1065],[-354.8,-1082.7],[-364.9,-1100.4],[-375.1,-1118.1],[-385.2,-1135.8],[-395.3,-1153.5],[-405.1,-1171.4],[-412,-1190.4],[-404.9,-1207.3],[-385.4,-1207.8],[-366.4,-1200.3],[-348.1,-1191.4],[-329.7,-1182.5],[-311.3,-1173.7],[-293,-1164.8],[-274.7,-1155.7],[-256.8,-1146],[-239.2,-1135.7],[-222,-1124.7],[-205.2,-1113.1],[-188.8,-1101],[-172.6,-1088.6],[-156.7,-1075.8],[-141.3,-1062.4],[-126.4,-1048.4],[-112.2,-1033.8],[-98.6,-1018.7],[-85.2,-1003.2],[-72.1,-987.6],[-59,-972],[-45.9,-956.4],[-32.8,-940.8],[-19.6,-925.1],[-6.5,-909.5],[6.6,-893.9],[19.7,-878.2],[32.8,-862.6],[45.9,-847],[59.1,-831.4],[72.6,-816.1],[87.2,-801.9],[103.2,-789.2],[120,-777.7],[136.8,-766.2],[152.8,-753.5],[166.8,-738.7],[178.2,-721.7],[186.9,-703.3],[193.2,-683.9],[197.5,-664],[200.9,-643.9],[205.2,-623.9],[211.7,-604.6],[220.6,-586.2],[230.8,-568.6],[241.5,-551.2],[252.3,-533.9],[263.2,-516.6],[274,-499.3],[284.8,-482],[295.6,-464.7],[306.4,-447.4],[317.2,-430.2],[328.1,-412.9],[338.9,-395.6],[349.6,-378.2],[359.8,-360.6],[369.2,-342.5],[377.6,-323.9],[385.1,-304.9],[391.7,-285.6],[397.6,-266.1],[403.3,-246.5],[409,-226.9],[414.6,-207.3],[420.2,-187.7],[425.8,-168.1],[431.5,-148.5],[437.1,-128.9],[442.7,-109.3],[448.3,-89.7],[453.9,-70],[459.6,-50.4],[465.2,-30.8],[470.8,-11.2],[476.5,8.4],[482.2,28],[487.8,47.6],[493.5,67.2],[499.2,86.7],[504.8,106.3],[510.5,125.9],[516.2,145.5],[521.8,165.1],[527.5,184.7],[533.2,204.3],[538.9,223.9],[544.5,243.5],[550.2,263.1],[555.9,282.7],[561.5,302.3],[567.2,321.9]]},n1={length:5807,points:[[-573.5,-81.7],[-554.5,-74.4],[-535.5,-67.2],[-516.4,-60.2],[-497.2,-53.4],[-478,-46.7],[-458.8,-40],[-439.5,-33.5],[-420.2,-27.2],[-400.8,-21],[-381.4,-14.9],[-362,-8.7],[-342.7,-2.3],[-323.4,4.2],[-304.2,10.9],[-285,17.8],[-266,24.9],[-247,32.1],[-227.9,39.2],[-208.6,45.7],[-188.8,50.2],[-168.5,51.3],[-148.3,48.9],[-128.6,43.8],[-109.4,37.1],[-90.7,29.2],[-72.4,20.3],[-54.6,10.4],[-37.4,-.5],[-20.9,-12.5],[-5.2,-25.3],[10.1,-38.8],[25,-52.6],[39.8,-66.5],[54.7,-80.4],[69.6,-94.3],[84.5,-108.2],[99.4,-122],[114.6,-135.5],[130.3,-148.5],[146.9,-160.2],[165.4,-168.1],[185.3,-167],[204.3,-159.8],[224.1,-156.7],[242.9,-163.3],[260,-174.3],[277.4,-184.8],[296.3,-192.2],[316.3,-195.7],[336.7,-195.7],[356.8,-193.1],[376.6,-188.2],[395.7,-181.3],[414,-172.5],[431.5,-162.1],[448,-150.2],[463.4,-136.9],[477.8,-122.5],[491.6,-107.5],[504.9,-92.1],[517.9,-76.5],[530.8,-60.8],[543.7,-45],[556.6,-29.3],[569.4,-13.5],[582.3,2.2],[595.2,18],[608.1,33.7],[621,49.5],[633.9,65.2],[646.8,80.9],[659.7,96.7],[672.6,112.4],[685.5,128.1],[698.5,143.7],[711.5,159.4],[724.5,175],[737.5,190.7],[750.5,206.3],[763.5,222],[776.5,237.6],[789.5,253.3],[802.4,269],[815.3,284.8],[828.2,300.5],[841.1,316.3],[853.9,332],[866.8,347.8],[879.7,363.6],[892.5,379.3],[905.4,395.1],[918.2,410.9],[930.9,426.8],[942.7,443.3],[952.7,461.1],[959.2,480.3],[961.7,500.5],[960.1,520.7],[955.6,540.6],[949,559.8],[939.8,577.9],[926.4,593],[908.7,602.5],[888.8,604.7],[869.4,599.6],[852.6,588.5],[838.8,573.7],[826.9,557.2],[815.6,540.2],[804.5,523.2],[793.4,506.1],[782.3,489.1],[771.2,472.1],[759.7,455.3],[746.9,439.5],[731.4,426.5],[713,418.1],[693.2,414],[673,411.9],[652.8,409.1],[633.5,403],[616.7,391.8],[604.1,376],[595.6,357.6],[589.4,338.2],[584,318.6],[578,299.2],[570,280.5],[558.7,263.6],[543.8,249.8],[526,240],[506.4,234.3],[486.3,231.7],[466,230.4],[445.7,228.2],[426.1,223.1],[408.1,213.7],[393,200.2],[381.9,183.2],[375.1,164.2],[372.9,144],[375.1,123.8],[380.3,104.2],[386.8,84.9],[393.3,65.6],[398.2,45.9],[399.7,25.7],[396.4,5.8],[387.9,-12.5],[374.7,-27.8],[358.4,-39.9],[340.8,-50.1],[322.6,-59.2],[303.9,-67.2],[284.7,-73.8],[264.9,-78.4],[244.8,-81.1],[224.5,-81.9],[204.2,-80.5],[184.3,-76.7],[164.9,-70.4],[146.3,-62.4],[128.3,-52.8],[111.2,-41.8],[95.2,-29.3],[80.3,-15.5],[66.2,-.8],[52.8,14.5],[39.8,30.1],[26.8,45.8],[13.9,61.5],[.9,77.2],[-12.2,92.7],[-26.6,107.1],[-43.6,118],[-62.8,124.1],[-83,127],[-103.2,128.9],[-123.5,130.8],[-143.7,132.6],[-164,133.7],[-184.2,131.6],[-201.3,121.2],[-210.5,103.1],[-216.1,83.5],[-220.9,63.7],[-225.6,43.9],[-230,24.1],[-233.9,4.1],[-237.5,-15.9],[-241,-36],[-244.4,-56],[-247.9,-76.1],[-251.4,-96.1],[-254.8,-116.2],[-258.2,-136.2],[-261.2,-156.4],[-262.7,-176.6],[-261.6,-196.9],[-257.5,-216.8],[-250.9,-236],[-243.2,-254.9],[-235.6,-273.7],[-230.7,-293.3],[-235.7,-311.9],[-253.8,-315.7],[-269.3,-302.8],[-281,-286.1],[-291.4,-268.7],[-301.8,-251.2],[-312.5,-233.9],[-323.4,-216.7],[-334.8,-199.9],[-347.2,-183.7],[-360.9,-168.7],[-376.1,-155.3],[-392.8,-143.6],[-410.7,-134.1],[-429.7,-127],[-449.5,-122.3],[-469.6,-119.3],[-489.9,-117.6],[-510.2,-117.1],[-530.5,-118.1],[-550.7,-120.7],[-570.6,-124.7],[-590.4,-129.7],[-609.9,-135.5],[-629.1,-142],[-648.1,-149.2],[-666.8,-157.3],[-684.9,-166.6],[-702.3,-177],[-719,-188.7],[-734.7,-201.6],[-749.6,-215.5],[-763.4,-230.4],[-776.1,-246.3],[-787.5,-263.1],[-797.5,-280.8],[-806.1,-299.2],[-813.8,-318.1],[-821.1,-337.1],[-828.3,-356.1],[-835.9,-375],[-844,-393.6],[-853.3,-411.7],[-864.8,-428.4],[-879.7,-442],[-897.9,-450.6],[-917.7,-454.4],[-938,-454.4],[-958.2,-451.8],[-977.8,-446.7],[-996.4,-438.5],[-1012.4,-426.2],[-1023.7,-409.6],[-1028.6,-390],[-1027.1,-369.9],[-1020.1,-350.8],[-1008.9,-333.9],[-995.1,-318.9],[-980.1,-305.2],[-964.7,-291.9],[-949.3,-278.7],[-933.7,-265.6],[-917.8,-252.8],[-901.6,-240.5],[-885.1,-228.6],[-868.4,-217],[-851.5,-205.7],[-834.3,-194.8],[-816.8,-184.4],[-798.9,-174.7],[-780.7,-165.6],[-762.5,-156.6],[-744.3,-147.6],[-725.9,-138.9],[-707.2,-130.8],[-688.2,-123.5],[-669.1,-116.5],[-649.9,-109.8],[-630.7,-103.1],[-611.5,-96.2],[-592.5,-89]]},i1={length:3337,points:[[-341.7,144.1],[-339.6,123],[-335.9,102.1],[-331.2,81.3],[-326.5,60.6],[-320.9,40.2],[-308.6,23.7],[-289.3,15.5],[-268.4,11.9],[-247.3,9.1],[-226.3,6],[-205.4,2],[-184.7,-2.9],[-164.2,-8.5],[-143.8,-14.4],[-123.3,-20.2],[-102.8,-25.5],[-82,-30],[-61.1,-33.7],[-40.2,-37.5],[-19.6,-42.9],[.3,-50.3],[19.7,-58.9],[39.1,-67.5],[58.9,-75.4],[79.2,-81.7],[99.9,-86.5],[120.8,-90.3],[141.6,-94.4],[162.1,-100.1],[181.3,-108.9],[198.2,-121.6],[211.6,-137.9],[219.7,-157.4],[221.3,-178.4],[217,-199.1],[207.8,-218.1],[194.9,-234.9],[181.4,-251.4],[172,-270.4],[172.7,-291.5],[181.1,-310.9],[192.8,-328.7],[205.4,-345.8],[218.1,-362.8],[230.7,-379.9],[243.3,-397],[255.9,-414.2],[268.6,-431.2],[282.2,-447.5],[299.3,-459.3],[318.6,-455.9],[330.3,-438.7],[337.9,-418.9],[347.3,-399.8],[359.7,-382.6],[373.5,-381.3],[365.1,-400.7],[356.2,-419.9],[358,-440.3],[375,-452.9],[395,-459.9],[415.8,-461.1],[431.4,-448.9],[435.7,-428.5],[435.5,-407.2],[434.1,-386],[431.8,-364.9],[428.9,-343.8],[425.4,-322.9],[421.4,-302],[416.5,-281.3],[410.5,-260.9],[403,-241],[394,-221.8],[383.5,-203.3],[371.7,-185.6],[358.8,-168.7],[345.1,-152.5],[330.5,-137],[314.7,-122.8],[297.6,-110.2],[279.5,-99.1],[261,-88.7],[242,-79],[222.9,-69.7],[203.6,-60.7],[184.2,-52.2],[164.4,-44.4],[144.3,-37.5],[123.8,-31.7],[103.2,-26.6],[82.4,-22.1],[61.6,-18],[41,-12.6],[22.3,-2.7],[3.9,7.7],[-16.8,11.5],[-38,11.8],[-59.2,13],[-80.3,15.5],[-101.4,18.3],[-122.5,21.1],[-143.5,24],[-164.6,27],[-185.6,30.1],[-206.6,33.4],[-227.5,37.5],[-247.2,45],[-263.2,58.6],[-274.2,76.6],[-282,96.4],[-287.6,116.9],[-291,137.8],[-292.2,159],[-290.6,180.2],[-283.9,200.3],[-272.5,218.2],[-261.8,236.5],[-255.1,256.7],[-251,277.6],[-247.4,298.5],[-243.8,319.4],[-241.6,340.5],[-244.4,361.5],[-250.4,381.9],[-251.5,402.8],[-246.4,423.3],[-238.1,442.8],[-227.8,461.4],[-215.5,478.7],[-200.8,494],[-184.2,507.2],[-167.7,520.6],[-160.4,539],[-175.3,552.8],[-195.6,558.4],[-216.6,557.6],[-234.8,547.5],[-246.7,529.9],[-257.2,511.5],[-268.5,493.5],[-279.5,475.3],[-288.9,456.2],[-296.6,436.4],[-303.1,416.2],[-309.1,395.8],[-314.9,375.3],[-320.4,354.8],[-325.4,334.2],[-329.6,313.3],[-333.1,292.4],[-336.1,271.3],[-338.7,250.2],[-340.7,229.1],[-342.2,207.9],[-342.9,186.6],[-342.8,165.4]]},s1={length:5412,points:[[-147.4,598.7],[-165.3,608.7],[-183.2,618.7],[-201,628.7],[-218.9,638.7],[-236.9,648.4],[-255.8,656.2],[-275.7,657.4],[-292.4,646.9],[-303.5,629.8],[-311.6,611],[-317.4,591.3],[-320.2,571.1],[-320.9,550.6],[-320.6,530.1],[-320.1,509.7],[-319.5,489.2],[-318.8,468.7],[-318.2,448.3],[-317.5,427.8],[-316.8,407.3],[-316.2,386.8],[-315.5,366.4],[-314.9,345.9],[-314.2,325.4],[-313.5,305],[-312.6,284.5],[-311.4,264.1],[-310,243.6],[-308.6,223.2],[-307.3,202.8],[-305.9,182.3],[-304.5,161.9],[-303.1,141.5],[-301.7,121],[-300.3,100.6],[-298.9,80.2],[-297.5,59.7],[-296.2,39.3],[-295.1,18.8],[-294.2,-1.6],[-293.6,-22.1],[-293,-42.6],[-292.5,-63],[-291.9,-83.5],[-291.3,-104],[-290.8,-124.5],[-290.2,-144.9],[-289.6,-165.4],[-289,-185.9],[-288.5,-206.4],[-287.9,-226.8],[-287.3,-247.3],[-286.8,-267.8],[-286.2,-288.2],[-285.6,-308.7],[-284.9,-329.2],[-284.2,-349.7],[-283.4,-370.1],[-282.5,-390.6],[-281.7,-411],[-280.9,-431.5],[-280.1,-452],[-279.2,-472.4],[-278.4,-492.9],[-277.5,-513.4],[-275.2,-533.7],[-265.5,-550.6],[-246.6,-550.5],[-230.1,-538.6],[-215,-524.8],[-198.3,-513.1],[-178.5,-508.1],[-158.2,-510.2],[-138.4,-515.5],[-118.8,-521.5],[-99,-526.7],[-78.8,-529.8],[-58.4,-530.1],[-38,-527.9],[-17.8,-524.4],[2.3,-520.5],[22.4,-516.7],[42.5,-512.8],[62.6,-508.9],[82.7,-505],[102.8,-501.1],[122.9,-497.2],[143,-493.3],[163.1,-489.4],[183.3,-485.5],[203.4,-481.6],[223.5,-477.7],[243.6,-473.8],[263.7,-469.9],[283.8,-466],[303.9,-462.1],[324,-458.3],[344.1,-454.4],[364.2,-450.5],[384.3,-446.6],[404.4,-442.7],[424.5,-438.8],[444.6,-434.8],[464.6,-430.1],[483.4,-422.6],[497.3,-408.5],[499.8,-388.9],[492,-370.3],[479,-354.7],[463.6,-341.1],[447.5,-328.5],[431.1,-316.2],[414.8,-303.9],[398.8,-291],[383.6,-277.4],[369,-263],[354.8,-248.2],[340.9,-233.2],[328.2,-217.1],[317.3,-199.8],[308.1,-181.5],[298.8,-163.3],[287,-146.6],[270.8,-134.1],[251.3,-127.9],[230.9,-127.1],[210.5,-129],[190.1,-130.8],[169.7,-129.9],[150.2,-124.1],[133,-113.3],[118.2,-99.2],[104.8,-83.6],[92.1,-67.6],[79.4,-51.5],[66.7,-35.4],[54,-19.4],[41.3,-3.3],[28.6,12.7],[15.2,28.2],[-.4,41.2],[-19.6,44.2],[-31.8,29.2],[-33.7,8.9],[-32,-11.5],[-29,-31.7],[-25.6,-51.9],[-22.3,-72.1],[-18.9,-92.3],[-15.5,-112.5],[-12.1,-132.7],[-8.8,-152.9],[-5.5,-173.2],[-2.3,-193.4],[.8,-213.6],[3.9,-233.9],[6.8,-254.2],[9,-274.5],[8.7,-294.9],[4.3,-314.8],[-4.7,-333],[-17.6,-348.9],[-32.8,-362.5],[-50.7,-371.9],[-67.6,-364.7],[-73.8,-345.2],[-77,-325],[-79.7,-304.7],[-82.4,-284.4],[-85,-264.1],[-87.2,-243.7],[-88.9,-223.3],[-90.2,-202.8],[-91.3,-182.4],[-92.4,-162],[-93.5,-141.5],[-94.7,-121.1],[-95.8,-100.6],[-96.9,-80.1],[-98,-59.7],[-99.1,-39.2],[-100.1,-18.8],[-101.1,1.7],[-102,22.1],[-102.8,42.6],[-103.5,63.1],[-104.3,83.5],[-105,104],[-105.8,124.5],[-106.5,144.9],[-107.3,165.4],[-108.1,185.9],[-109,206.3],[-109.8,226.8],[-110.6,247.2],[-111.5,267.7],[-112.1,288.2],[-111.7,308.6],[-108.4,328.7],[-98.8,346.4],[-82.5,357.9],[-62.7,362.6],[-42.4,362.3],[-22.3,358.4],[-3.1,351.4],[14.8,341.7],[31.5,329.8],[46.4,315.9],[59.4,300],[70.1,282.6],[78.9,264.1],[86.7,245.2],[94.5,226.3],[103,207.7],[113.3,189.9],[125.9,173.9],[141,160.1],[158.1,149],[176.9,141],[196.9,136.3],[217.3,135.1],[237.6,137.2],[257.4,142.5],[276.4,150.1],[294.9,158.9],[313.3,167.9],[331.6,177],[349.8,186.4],[367.5,196.7],[383.9,209],[397.8,224],[407.3,242.1],[408.9,262.2],[400.8,280.6],[386.7,295.4],[370.2,307.5],[352.8,318.3],[335,328.4],[317.2,338.5],[299.3,348.5],[281.4,358.5],[263.6,368.5],[245.7,378.5],[227.8,388.5],[209.9,398.5],[192.1,408.5],[174.2,418.5],[156.3,428.5],[138.5,438.5],[120.6,448.6],[102.7,458.6],[84.9,468.6],[67,478.6],[49.1,488.6],[31.3,498.6],[13.4,508.6],[-4.5,518.6],[-22.3,528.6],[-40.2,538.6],[-58.1,548.6],[-76,558.6],[-93.8,568.6],[-111.7,578.7],[-129.6,588.7]]},a1={length:4309,points:[[-241.5,185.8],[-236.8,205.8],[-231.9,225.8],[-227.1,245.8],[-222.1,265.8],[-217.1,285.7],[-212,305.7],[-206.9,325.6],[-201.8,345.5],[-196.6,365.4],[-191.5,385.4],[-186.3,405.3],[-181.2,425.2],[-176,445.1],[-170.9,465.1],[-165.7,485],[-160.5,504.9],[-155,524.7],[-148.2,544.2],[-138.6,562.3],[-124.5,577],[-105.5,583.6],[-85.8,579.3],[-68.6,568.2],[-52.5,555.4],[-34.7,545.6],[-14.6,543.7],[4.9,549.6],[23.6,558.1],[42.6,565.9],[62.4,571.4],[82.8,573.9],[103.4,573.5],[123.7,570.2],[143.3,564],[161.7,554.9],[178.7,543.3],[193.9,529.5],[207.1,513.7],[218.2,496.4],[227.2,477.9],[234.5,458.7],[240.8,439.1],[246.8,419.4],[252.7,399.7],[258.5,379.9],[263.9,360.1],[269.1,340.2],[274.2,320.2],[279.3,300.3],[284.4,280.4],[289.5,260.4],[294.5,240.5],[299.5,220.5],[304.4,200.5],[309.3,180.5],[314.2,160.6],[319.3,140.6],[324.5,120.7],[329.7,100.8],[334.9,80.9],[340.2,61],[345.4,41.1],[350.6,21.2],[355.9,1.3],[361.1,-18.6],[366.4,-38.5],[371.6,-58.4],[376.8,-78.3],[382.1,-98.2],[387.2,-118.2],[391.6,-138.3],[392.6,-158.7],[386.3,-178.1],[372.2,-192.6],[353.8,-201.5],[334,-207],[313.8,-211.2],[293.5,-214.7],[273.1,-217.1],[252.6,-217.1],[232.3,-214.1],[212.8,-207.6],[194.7,-198.1],[178.1,-185.9],[163.3,-171.7],[149.8,-156.2],[137.1,-140],[124.7,-123.5],[112.5,-107],[100.2,-90.5],[88.1,-73.9],[76,-57.2],[64.1,-40.4],[52.2,-23.6],[40.3,-6.8],[28.4,10],[16.3,26.6],[4,43.2],[-8.3,59.6],[-20.6,76.1],[-33.2,92.4],[-47.1,107.5],[-63.8,119.3],[-83,126.3],[-103.3,128.4],[-123.7,126.6],[-143.6,121.4],[-162.2,112.8],[-178.6,100.5],[-191.3,84.5],[-200,65.9],[-205.9,46.2],[-210.5,26.1],[-214.3,5.9],[-217.4,-14.4],[-219,-34.9],[-217.2,-55.4],[-207,-72.7],[-187.9,-78.1],[-168.3,-72.7],[-149.8,-63.7],[-130.4,-57.4],[-110.3,-58.5],[-93,-68.9],[-82.7,-86.4],[-81.6,-106.8],[-89.2,-125.8],[-101.3,-142.5],[-115.2,-157.6],[-129.4,-172.5],[-142.9,-188],[-154.7,-204.9],[-163.9,-223.2],[-170.6,-242.6],[-175.2,-262.7],[-177.1,-283.1],[-173.1,-302.9],[-158.2,-315],[-139,-310.2],[-123.5,-296.7],[-109.6,-281.5],[-95.9,-266.1],[-81.9,-251.1],[-66.7,-237.2],[-49.6,-225.9],[-30.4,-218.4],[-10.2,-215],[10.4,-215.5],[30.4,-219.9],[49.1,-228.4],[65.7,-240.4],[80,-255.2],[92.5,-271.5],[103.9,-288.6],[114.9,-306],[125.6,-323.6],[136.3,-341.2],[146.9,-358.8],[157.6,-376.4],[167.4,-394.5],[173.4,-413.9],[170,-433.4],[156.4,-448.2],[138.5,-458.1],[119.4,-465.9],[100.1,-473],[80.5,-479.3],[60.4,-483.3],[39.9,-483.9],[19.4,-481.9],[-.9,-478.5],[-21,-474.2],[-40.9,-469],[-60.5,-462.7],[-79.7,-455.2],[-98.5,-446.9],[-116.9,-437.8],[-134.9,-427.8],[-152.2,-416.6],[-168.3,-403.8],[-183,-389.5],[-195.8,-373.4],[-206.3,-355.7],[-214.6,-336.9],[-221.3,-317.4],[-227,-297.7],[-232.1,-277.7],[-236.8,-257.7],[-241.1,-237.6],[-245,-217.4],[-248.8,-197.2],[-253.1,-177],[-257.9,-157],[-262.8,-137],[-267.7,-117],[-272.5,-97],[-277,-76.9],[-280.4,-56.7],[-282.2,-36.1],[-282.3,-15.6],[-281.1,5],[-278.6,25.4],[-274.9,45.6],[-270.5,65.7],[-265.6,85.7],[-260.7,105.7],[-255.8,125.7],[-251.1,145.7],[-246.3,165.7]]},r1={length:4927,points:[[-469,334.2],[-473,354.4],[-476.9,374.6],[-480.9,394.8],[-484.8,415],[-489.2,435.2],[-495.8,454.6],[-508.9,469.9],[-528.5,469.8],[-544.6,457.5],[-557.3,441.3],[-569.9,425],[-584,410.2],[-599.5,396.6],[-615.2,383.3],[-630.6,369.6],[-645.1,355],[-657.5,338.7],[-665.9,320],[-669.4,299.8],[-670.6,279.3],[-678.5,260.7],[-695,248.6],[-712.8,238.3],[-729.9,226.7],[-745.1,213],[-756.4,196],[-761.2,176.3],[-759,156.1],[-751.6,137],[-742,118.8],[-732,100.8],[-721.9,82.8],[-711.9,64.9],[-701.9,46.9],[-691.8,28.9],[-681.8,10.9],[-671.8,-7.1],[-661.7,-25],[-651.7,-43],[-641.7,-61],[-631.7,-79],[-621.7,-97],[-611.7,-115],[-601.7,-133],[-591.6,-150.9],[-580.9,-168.6],[-568.5,-184.9],[-552.6,-197.7],[-532.9,-202.2],[-513.3,-196.2],[-496.3,-184.7],[-480.8,-171.1],[-466.1,-156.7],[-451.9,-141.8],[-437.6,-126.9],[-423.4,-112.1],[-408.4,-98],[-390.2,-90],[-373,-98.7],[-361.6,-115.7],[-352,-133.9],[-342.5,-152.1],[-332.7,-170.2],[-322.5,-188.1],[-312.1,-205.9],[-301.5,-223.6],[-290.2,-240.8],[-275.3,-254.8],[-255.1,-256.1],[-235.9,-248.8],[-217.9,-239],[-200,-228.7],[-182.2,-218.4],[-164.4,-208],[-146.6,-197.7],[-128.7,-187.4],[-110.9,-177.1],[-93.1,-166.8],[-75.3,-156.5],[-57.4,-146.2],[-39.6,-135.9],[-21.8,-125.6],[-3.9,-115.4],[14.3,-105.7],[32.9,-97],[52.1,-89.6],[71.9,-83.9],[92.1,-80],[112.5,-77.7],[133.1,-76.1],[153.6,-74.8],[174.2,-73.6],[194.7,-72.4],[215.3,-71.2],[235.8,-70],[256.4,-68.8],[276.9,-67.6],[297.5,-66.3],[318,-65.1],[338.6,-63.9],[359.1,-62.7],[379.7,-61.5],[400.2,-60.3],[420.8,-59.1],[441.4,-58.3],[461.9,-58.9],[482,-62.8],[500.5,-71.4],[515.3,-85.4],[524.3,-103.6],[527.5,-123.8],[527,-144.3],[524.6,-164.8],[521,-185],[516.5,-205.1],[510.8,-224.9],[504.2,-244.4],[497.3,-263.8],[490.1,-283.1],[482.8,-302.3],[475.8,-321.7],[470.4,-341.6],[467.6,-361.9],[467.2,-382.5],[468.6,-403],[471.7,-423.3],[478,-442.9],[490.2,-459.3],[509.7,-462.3],[527.4,-452.3],[543.5,-439.4],[560.7,-428.3],[579.7,-420.8],[599.8,-416.1],[619.1,-409.3],[633.1,-394.8],[639.3,-375.3],[641.9,-354.9],[643.6,-334.4],[645.3,-313.9],[647,-293.3],[649,-272.9],[651.3,-252.4],[653.9,-232],[656.7,-211.6],[659.6,-191.2],[662.4,-170.8],[665.2,-150.4],[668,-130],[670.8,-109.6],[673.5,-89.2],[676.2,-68.8],[678.9,-48.3],[681.5,-27.9],[684.2,-7.5],[686.9,12.9],[689.5,33.3],[692.2,53.7],[694.9,74.1],[697.5,94.6],[699.7,115],[700,135.6],[696.2,155.8],[687.9,174.6],[677.2,192.2],[665.4,209.1],[651.3,224],[633.3,233.3],[613,236.1],[592.4,235.8],[571.9,234.7],[551.3,233.5],[530.8,232.1],[510.2,230.5],[489.7,228.5],[469.3,226.3],[448.8,224.1],[428.3,221.9],[407.9,219.5],[387.6,216],[368.2,209.5],[351.7,197.7],[340.7,180.7],[333,161.6],[321.1,145],[301.7,138.9],[281.1,137.1],[260.6,136.1],[240,134.9],[219.5,133.8],[198.9,132.6],[178.3,131.5],[157.8,130.4],[137.2,129.3],[116.7,128.2],[96.1,127.1],[75.5,126],[55,124.9],[34.4,123.8],[13.9,122.7],[-6.7,121.6],[-27.3,120.5],[-47.8,119.4],[-68.4,118.3],[-88.9,117],[-109.4,115.4],[-129.9,112.8],[-150,108.6],[-169.5,102],[-187.8,92.7],[-204.7,81],[-220.7,68],[-236.2,54.5],[-251.7,40.9],[-267.1,27.3],[-282.6,13.7],[-298.2,.2],[-313.8,-13.1],[-330.1,-25.8],[-348.1,-35.3],[-368,-36],[-384.6,-25],[-395.1,-7.5],[-402.3,11.7],[-408.1,31.5],[-413.2,51.4],[-417.7,71.5],[-421.9,91.7],[-425.8,111.9],[-429.7,132.1],[-433.6,152.3],[-437.4,172.6],[-441.3,192.8],[-445.3,213],[-449.2,233.2],[-453.2,253.4],[-457.1,273.6],[-461.1,293.8],[-465,314]]},o1={monza:Qg,silverstone:t1,spafrancorchamps:e1,suzuka:n1,monaco:i1,bahrain:s1,interlagos:a1,singapore:r1};function Vr(s,t,e=96){const n=[];for(let i=0;i<e;i++){const a=i/e*Math.PI*2;let r=1;for(const[o,l,c]of t)r+=o*Math.sin(l*a+c);n.push({x:Math.cos(a)*r*s,z:Math.sin(a)*r*s})}return n}function oi(s,t){const e=o1[s];return{id:t.id,name:t.name,builtin:!0,width:t.width,elevation:t.elevation,elevationProfile:t.elevationProfile,points:e.points.map(([n,i])=>({x:n,z:i}))}}const Pi=[{id:"builtin-harbor",name:"Harbor Point",builtin:!0,elevation:.7,points:Vr(182,[[.16,2,.4],[.07,3,1.1],[.03,5,.2]])},{id:"builtin-dune",name:"Dune Ridge",builtin:!0,elevation:1.4,points:Vr(196,[[.24,3,.5],[.08,5,2],[.025,8,.7]])},{id:"builtin-neon",name:"Neon Street",builtin:!0,elevation:.35,points:Vr(176,[[.13,2,1],[.12,4,.3],[.045,7,1.7]])},oi("monza",{id:"builtin-monza",name:"Monza",width:13,elevation:1.5,elevationProfile:[2,1.2,.4,.1,.4,1,2.2,3,2.4,1.4,.6,1,2,2.6,2.2,1.4]}),oi("silverstone",{id:"builtin-silverstone",name:"Silverstone",width:15,elevation:2.5,elevationProfile:[1,2.5,4,5.5,4.5,3,2,1.5,2.5,4,5,4,2.5,1.5,1,1]}),oi("spafrancorchamps",{id:"builtin-spa",name:"Spa-Francorchamps",width:14,elevation:18,elevationProfile:[0,1,3,8,18,30,38,40,36,28,18,10,4,0,-2,-1]}),oi("suzuka",{id:"builtin-suzuka",name:"Suzuka",width:13,elevation:16,elevationProfile:[2,6,12,20,30,38,40,36,28,20,14,10,6,4,2,1]}),oi("monaco",{id:"builtin-monaco",name:"Monaco",width:10,elevation:4,elevationProfile:[1,2,4,7,9,10,8,6,4,3,2,1.5,1,.5,.5,1]}),oi("bahrain",{id:"builtin-bahrain",name:"Bahrain",width:14,elevation:7,elevationProfile:[2,4,7,10,12,13,11,8,5,3,1,.5,1,2,2.5,2]}),oi("interlagos",{id:"builtin-interlagos",name:"Interlagos",width:13,elevation:14,elevationProfile:[12,8,4,0,-4,-8,-12,-16,-19,-20,-18,-15,-12,-9,-6,-2]}),oi("singapore",{id:"builtin-singapore",name:"Singapore",width:12,elevation:2,elevationProfile:[1,2,3,4,5,4,3,2,1,1.5,2,2.5,2,1.5,1,1]})],be={tracks:"apexf1.tracks.v1",livery:"apexf1.livery.v1",bests:"apexf1.bests.v1",ghosts:"apexf1.ghosts.v1",champ:"apexf1.champ.v1",settings:"apexf1.settings.v1",difficulty:"apexf1.difficulty.v1",keys:"apexf1.keys.v1",graphics:"apexf1.graphics.v1",rules:"apexf1.rules.v1",audio:"apexf1.audio.v1",controller:"apexf1.controller.v1"},nd=["redwhite","bluewhite","yellowblack"],id=["daylight","sunset","night","wet"],l1=["rookie","pro","ace"],c1=ks,h1=["stripes","swoop","twotone","block"],d1=["soft","medium","hard","inter","wet"];let sd=null,Uc=0;function u1(s){sd=s}function f1(){const s=Date.now();s-Uc<1500||(Uc=s,sd?.("SAVE FAILED · STORAGE UNAVAILABLE OR FULL"))}function mn(s,t){try{const e=localStorage.getItem(s);return e?JSON.parse(e):t}catch{return t}}function gn(s,t){try{return localStorage.setItem(s,JSON.stringify(t)),!0}catch{return f1(),!1}}function wn(s){return!!s&&typeof s=="object"&&!Array.isArray(s)}function un(s,t,e,n){const i=typeof s=="number"&&Number.isFinite(s)?s:t;return Math.min(n,Math.max(e,i))}function Ii(s,t,e){return typeof s=="string"&&t.includes(s)?s:e}function Wr(s,t){return typeof s=="string"&&/^#[0-9a-fA-F]{3,8}$/.test(s)?s:t}function qo(s,t,e){return typeof s!="string"?t:s.trim().slice(0,e)||t}function p1(s,t=3){if(!Array.isArray(s))return null;const e=[];for(const n of s){if(!wn(n))continue;const i=n.x,a=n.z;typeof i!="number"||typeof a!="number"||!Number.isFinite(i)||!Number.isFinite(a)||e.push({x:i,z:a})}return e.length>=t?e:null}function ad(s){if(!wn(s))return null;const t=p1(s.points,3);if(!t)return null;const n={id:typeof s.id=="string"&&s.id.trim()?s.id.trim().slice(0,80):`custom-${Date.now().toString(36)}`,name:qo(s.name,"Custom Circuit",28),points:t,width:un(s.width,Hn.width,10,30),kerb:Ii(s.kerb,nd,Hn.kerb),updated:un(s.updated,Date.now(),0,Number.MAX_SAFE_INTEGER)};if(Array.isArray(s.banking)){const i=s.banking.filter(a=>typeof a=="number"&&Number.isFinite(a)).slice(0,64).map(a=>Math.min(12,Math.max(0,a)));i.length&&(n.banking=i)}return typeof s.elevation=="number"&&Number.isFinite(s.elevation)&&(n.elevation=Math.min(4,Math.max(0,s.elevation))),id.includes(s.theme)&&(n.theme=s.theme),n}function m1(){const s=mn(be.tracks,[]);if(!Array.isArray(s))return[];const t=new Set,e=[];for(const n of s){const i=ad(n);!i||t.has(i.id)||(t.add(i.id),e.push(i))}return e}function wa(s){return gn(be.tracks,s)}function g1(){const s=mn(be.livery,{});if(!wn(s))return{...ti};const e=(typeof s.number=="string"?s.number:String(s.number??"")).replace(/[^0-9]/g,"").slice(0,2);return{teamName:qo(s.teamName,ti.teamName,22),driverName:qo(s.driverName,ti.driverName,16).toUpperCase(),number:e||ti.number,primary:Wr(s.primary,ti.primary),secondary:Wr(s.secondary,ti.secondary),accent:Wr(s.accent,ti.accent),pattern:Ii(s.pattern,h1,ti.pattern)}}function v1(s){return gn(be.livery,s)}function x1(){const s=mn(be.settings,{});return wn(s)?{width:un(s.width,Hn.width,10,30),kerb:Ii(s.kerb,nd,Hn.kerb),laps:Math.round(un(s.laps,Hn.laps,1,10)),theme:Ii(s.theme,id,Hn.theme),tyre:Ii(s.tyre,d1,Hn.tyre),grid:Math.round(un(s.grid,Hn.grid,1,10))}:{...Hn}}function Oc(s){return gn(be.settings,s)}function _1(){return Ii(mn(be.difficulty,"pro"),l1,"pro")}function M1(s){return gn(be.difficulty,s)}function y1(){return ed(mn(be.keys,null))}function S1(s){return gn(be.keys,ed(s))}function E1(){const s=mn(be.graphics,{});return wn(s)?{res:Ii(s.res,c1,ta.res),crt:typeof s.crt=="boolean"?s.crt:ta.crt,steer:un(s.steer,ta.steer,.3,2)}:{...ta}}function Aa(s){return gn(be.graphics,s)}function b1(){const s=mn(be.rules,{});return wn(s)?{penalties:typeof s.penalties=="boolean"?s.penalties:lr.penalties,collisions:typeof s.collisions=="boolean"?s.collisions:lr.collisions}:{...lr}}function qr(s){return gn(be.rules,s)}function rd(){const s=mn(be.audio,null);if(wn(s))return{master:un(s.master,vi.master,0,1),engine:un(s.engine,vi.engine,0,1),environment:un(s.environment,vi.environment,0,1),effects:un(s.effects,vi.effects,0,1),muted:typeof s.muted=="boolean"?s.muted:vi.muted};let t=vi.muted;try{t=localStorage.getItem("apexf1.sound")==="off"}catch{}return{...vi,muted:t}}function T1(s){return gn(be.audio,s)}function w1(){const s=mn(be.controller,{});return wn(s)?{enabled:typeof s.enabled=="boolean"?s.enabled:Ds.enabled,deadzone:un(s.deadzone,Ds.deadzone,0,.5),sensitivity:un(s.sensitivity,Ds.sensitivity,.3,2)}:{...Ds}}function A1(s){return gn(be.controller,s)}function yl(s){return typeof s=="number"&&Number.isFinite(s)&&s>.5&&s<3600*1e3}function Sl(){const s=mn(be.bests,{});if(!wn(s))return{};const t={};for(const[e,n]of Object.entries(s))yl(n)&&(t[e]=n);return t}function od(s){return gn(be.bests,s)}function Fc(s){const e=Sl()[s];return yl(e)?e:null}function R1(s,t){if(!s||!yl(t))return!1;const e=Sl(),n=e[s];return n&&n<=t?!1:(e[s]=t,od(e))}function C1(s){if(!Array.isArray(s))return null;const t=[];for(const e of s){if(!wn(e))continue;const{t:n,x:i,y:a,z:r,yaw:o}=e;if(!(typeof n!="number"||typeof i!="number"||typeof a!="number"||typeof r!="number"||typeof o!="number"||!Number.isFinite(n)||!Number.isFinite(i)||!Number.isFinite(a)||!Number.isFinite(r)||!Number.isFinite(o))&&(t.push({t:n,x:i,y:a,z:r,yaw:o}),t.length>=1e4))break}return t.length?t:null}function El(){const s=mn(be.ghosts,{});if(!wn(s))return{};const t={};for(const[e,n]of Object.entries(s)){const i=C1(n);i&&(t[e]=i)}return t}function ld(s){return gn(be.ghosts,s)}function P1(s,t){if(!s)return!1;const e=El();return e[s]=t,ld(e)}function L1(s){const e=El()[s];return Array.isArray(e)&&e.length?e:null}function I1(s){const t=new Map;for(const h of Pi)t.set(h.name.toLowerCase(),h.id),t.set(Xr(h.name),h.id);const e=new Map;for(const h of s)for(const u of new Set([h.name.toLowerCase(),Xr(h.name)])){if(t.has(u))continue;const f=e.get(u)??new Set;f.add(h.id),e.set(u,f)}const n=new Map(t);for(const[h,u]of e)u.size===1&&n.set(h,u.values().next().value);const i=h=>Pi.some(u=>u.id===h)||s.some(u=>u.id===h)?null:n.get(h.toLowerCase())??n.get(Xr(h))??null;let a=0;const r=Sl();let o=!1;for(const[h,u]of Object.entries(r)){const f=i(h);f&&((!(f in r)||u<r[f])&&(r[f]=u),delete r[h],o=!0,a++)}o&&od(r);let l=0;const c=El();let d=!1;for(const[h,u]of Object.entries(c)){const f=i(h);f&&(f in c||(c[f]=u),delete c[h],d=!0,l++)}return d&&ld(c),{bestsMigrated:a,ghostsMigrated:l}}function Xr(s){return s.trim().toLowerCase().replace(/\s+/g,"-")}const Xo=be;function D1(s,t){return gn(s,t)}function N1(s,t){return mn(s,t)}const U1=8;class O1{ctx=null;master=null;effectsBus=null;oscA=null;oscB=null;oscSub=null;engineFilter=null;engineGain=null;windGain=null;tyreGain=null;rumbleGain=null;boostOsc=null;boostGain=null;noiseBuffer=null;settings=rd();paused=!1;active=!1;constructor(){if(typeof window>"u")return;const t=()=>{this.ensure(),this.ctx?.resume()};window.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("keydown",t)}get isMuted(){return this.settings.muted}get volumeSettings(){return{...this.settings}}masterLevel(){return this.settings.muted||this.paused||!this.active?0:.6*this.settings.master}applyVolumes(){if(!this.master)return;const t=this.now();this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(this.masterLevel(),t,.03),this.effectsBus&&this.effectsBus.gain.setTargetAtTime(this.settings.effects,t,.03)}ensure(){if(this.ctx||typeof window>"u")return;const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=4,n.connect(e.destination);const i=e.createGain();i.gain.value=this.masterLevel(),i.connect(n),this.master=i;const a=e.createGain();a.gain.value=this.settings.effects,a.connect(i),this.effectsBus=a;const r=Math.floor(e.sampleRate),o=e.createBuffer(1,r,e.sampleRate),l=o.getChannelData(0);for(let v=0;v<r;v++)l[v]=Math.random()*2-1;this.noiseBuffer=o;const c=()=>{const v=e.createBufferSource();return v.buffer=o,v.loop=!0,v.start(),v},d=e.createGain();d.gain.value=0,d.connect(i);const h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=600,h.Q.value=1.2,h.connect(d);const u=e.createGain();u.gain.value=.34,u.connect(h),this.engineFilter=h,this.engineGain=d,this.oscA=e.createOscillator(),this.oscA.type="sawtooth",this.oscB=e.createOscillator(),this.oscB.type="sawtooth",this.oscB.detune.value=14,this.oscSub=e.createOscillator(),this.oscSub.type="square";for(const v of[this.oscA,this.oscB,this.oscSub])v.frequency.value=60,v.connect(u),v.start();const f=(v,g,p)=>{const m=c(),_=e.createBiquadFilter();_.type=v,_.frequency.value=g,_.Q.value=p;const x=e.createGain();return x.gain.value=0,m.connect(_),_.connect(x),x.connect(i),x};this.windGain=f("lowpass",700,.7),this.tyreGain=f("bandpass",1400,5.5),this.rumbleGain=f("lowpass",260,.9),this.boostGain=e.createGain(),this.boostGain.gain.value=0,this.boostGain.connect(i),this.boostOsc=e.createOscillator(),this.boostOsc.type="triangle",this.boostOsc.frequency.value=520,this.boostOsc.connect(this.boostGain),this.boostOsc.start()}now(){return this.ctx?this.ctx.currentTime:0}glide(t,e,n=.04){t&&t.setTargetAtTime(e,this.now(),n)}setActive(t){this.active=t,t?this.applyVolumes():(this.glide(this.engineGain?.gain??null,0,.12),this.glide(this.windGain?.gain??null,0,.12),this.glide(this.tyreGain?.gain??null,0,.1),this.glide(this.rumbleGain?.gain??null,0,.1),this.glide(this.boostGain?.gain??null,0,.1),this.glide(this.master?.gain??null,0,.12))}setPaused(t){this.paused=t,this.applyVolumes()}setVolumes(t){const e={...this.settings};typeof t.master=="number"&&(e.master=Math.min(1,Math.max(0,t.master))),typeof t.engine=="number"&&(e.engine=Math.min(1,Math.max(0,t.engine))),typeof t.environment=="number"&&(e.environment=Math.min(1,Math.max(0,t.environment))),typeof t.effects=="number"&&(e.effects=Math.min(1,Math.max(0,t.effects))),typeof t.muted=="boolean"&&(e.muted=t.muted),this.settings=e,T1(e),this.applyVolumes()}toggleMute(){return this.setVolumes({muted:!this.settings.muted}),this.settings.muted}update(t){if(!this.ctx||!this.active||this.paused)return;const e=t.maxSpeed/U1,n=Math.min(1,Math.max(0,(t.speed-(t.gear-1)*e)/e)),i=44+t.gear*6+n*58;this.glide(this.oscA?.frequency??null,i,.03),this.glide(this.oscB?.frequency??null,i*1.004,.03),this.glide(this.oscSub?.frequency??null,i*.5,.03),this.glide(this.engineFilter?.frequency??null,380+n*900+t.throttle*620,.05);const a=(.045+t.throttle*.15+n*.045)*this.settings.engine;this.glide(this.engineGain?.gain??null,a,.05);const r=Math.min(1,t.speed/Math.max(1,t.maxSpeed)),o=this.settings.environment,l=this.settings.effects;this.glide(this.windGain?.gain??null,(.012+r*r*.075)*o,.08),this.glide(this.tyreGain?.gain??null,Math.min(.12,t.slip*.11)*l,.05),this.glide(this.rumbleGain?.gain??null,t.offTrack?(.09+r*.05)*o:0,.06),this.glide(this.boostGain?.gain??null,t.boost?.035*this.settings.engine:0,.06),t.boost&&this.glide(this.boostOsc?.frequency??null,620+r*500,.2)}shift(t){this.noiseBurst(t?2100:1500,6,.09,.1);const e=this.engineGain?.gain??null;if(e){const n=this.now();e.cancelScheduledValues(n),e.setValueAtTime(Math.max(.01,e.value*.4),n),e.setTargetAtTime(.16*this.settings.engine,n+.02,.06)}}impact(t){const e=Math.min(1,Math.max(.15,t));this.noiseBurst(220,.8,.22+.18*e,.12+.4*e),this.tone(70,55,.22,"sine",.12+.35*e)}countdown(t){this.tone(t?880:520,t?660:520,t?.4:.1,"square",.12)}limiter(t){this.tone(t?700:480,t?700:480,.09,"square",.06)}pitStop(){this.noiseBurst(1800,3,.12,.14),this.tone(320,220,.18,"square",.07)}pitDone(){this.tone(660,990,.16,"square",.09)}tone(t,e,n,i,a){const r=this.ctx;if(!r||!this.master||!this.effectsBus||this.settings.muted||!this.active)return;const o=this.now(),l=r.createOscillator();l.type=i,l.frequency.setValueAtTime(t,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n);const c=r.createGain();c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(a,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c),c.connect(this.effectsBus),l.start(o),l.stop(o+n+.02)}noiseBurst(t,e,n,i){const a=this.ctx;if(!a||!this.master||!this.effectsBus||!this.noiseBuffer||this.settings.muted||!this.active)return;const r=this.now(),o=a.createBufferSource();o.buffer=this.noiseBuffer;const l=a.createBiquadFilter();l.type="bandpass",l.frequency.value=t,l.Q.value=e;const c=a.createGain();c.gain.setValueAtTime(i,r),c.gain.exponentialRampToValueAtTime(1e-4,r+n),o.connect(l),l.connect(c),c.connect(this.effectsBus),o.start(r),o.stop(r+n+.02)}}let $r=null;function We(){return $r||($r=new O1),$r}const F1=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"]),Yr={left:!1,right:!1,throttle:!1,brake:!1,handbrake:!1,ers:!1};class k1{down=new Set;pressed=new Set;binds={...nl};controller={...Ds};touch={...Yr};padThrottle=0;padBrake=0;padSteer=0;padHandbrake=!1;padErs=!1;lastPoll=0;isTextTarget(t){const e=t.target;return e?e.isContentEditable?!0:e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT":!1}isGameKey(t){return F1.has(t)?!0:Object.values(this.binds).includes(t)}onKeyDown=t=>{this.isTextTarget(t)||(this.isGameKey(t.code)&&t.preventDefault(),this.down.has(t.code)||this.pressed.add(t.code),this.down.add(t.code))};onKeyUp=t=>{this.isTextTarget(t)||this.down.delete(t.code)};onBlur=()=>{this.down.clear(),this.clearGamepad(),this.touch={...Yr}};clearGamepad(){this.padThrottle=0,this.padBrake=0,this.padSteer=0,this.padHandbrake=!1,this.padErs=!1}pollGamepad(t=!1){if(!this.controller.enabled){this.clearGamepad();return}if(typeof navigator>"u"||typeof navigator.getGamepads!="function"){this.clearGamepad();return}const e=typeof performance<"u"?performance.now():Date.now();if(!t&&e-this.lastPoll<16)return;this.lastPoll=e;let n=[];try{n=navigator.getGamepads?Array.from(navigator.getGamepads()):[]}catch{n=[]}const i=n.find(f=>!!f&&f.connected);if(!i){this.clearGamepad();return}const a=i.axes??[],r=i.buttons??[],o=f=>{const v=r[f];return v?typeof v=="number"?v:v.value:0},l=Math.abs(a[0]??0)>this.controller.deadzone?a[0]:0,c=Math.sign(l),d=l===0?0:c*Math.min(1,(Math.abs(l)-this.controller.deadzone)/(1-this.controller.deadzone));this.padSteer=Math.max(-1,Math.min(1,d*this.controller.sensitivity));const h=Math.max(o(7),a[5]!=null?(a[5]+1)/2:0),u=Math.max(o(6),a[4]!=null?(a[4]+1)/2:0);this.padThrottle=Math.max(0,Math.min(1,h)),this.padBrake=Math.max(0,Math.min(1,u)),this.padHandbrake=o(0)>.5||o(2)>.5,this.padErs=o(1)>.5||o(3)>.5}setKeybinds(t){this.binds={...t}}setControllerSettings(t){this.controller={...t},this.pollGamepad(!0)}setTouch(t){this.touch={...this.touch,...t}}attach(){window.addEventListener("keydown",this.onKeyDown,!0),window.addEventListener("keyup",this.onKeyUp,!0),window.addEventListener("blur",this.onBlur),document.addEventListener("visibilitychange",this.onBlur),window.addEventListener("gamepaddisconnected",()=>this.clearGamepad()),window.addEventListener("gamepadconnected",()=>this.pollGamepad(!0))}isDown(...t){return t.some(e=>this.down.has(e))}consume(t){return this.pollGamepad(),this.pressed.has(t)?(this.pressed.delete(t),!0):!1}endFrame(){this.pressed.clear()}clear(){this.down.clear(),this.pressed.clear(),this.clearGamepad(),this.touch={...Yr}}held(t,...e){if(this.isDown(this.binds[t]))return!0;for(const n of e)if(!ls.some(a=>this.binds[a]===n)&&this.isDown(n))return!0;return!1}get throttle(){this.pollGamepad();const t=this.held("throttle","ArrowUp")||this.touch.throttle?1:0;return Math.max(t,this.padThrottle)}get brake(){this.pollGamepad();const t=this.held("brake","ArrowDown")||this.touch.brake?1:0;return Math.max(t,this.padBrake)}get steer(){this.pollGamepad();let t=0;return(this.held("left","ArrowLeft")||this.touch.left)&&(t+=1),(this.held("right","ArrowRight")||this.touch.right)&&(t-=1),t!==0?t:-this.padSteer}get handbrake(){return this.pollGamepad(),this.held("handbrake")||this.touch.handbrake||this.padHandbrake}get ers(){return this.pollGamepad(),this.held("ers")||this.touch.ers||this.padErs}get gamepadActive(){return this.pollGamepad(),this.padThrottle>.05||this.padBrake>.05||Math.abs(this.padSteer)>.05||this.padHandbrake||this.padErs}}function Ya(s){const t={id:s.id,name:s.name,points:s.points.map(e=>({x:e.x,z:e.z})),elevation:typeof s.elevation=="number"?s.elevation:.55,builtin:!1};return Array.isArray(s.banking)&&(t.banking=s.banking.slice()),Array.isArray(s.elevationProfile)&&(t.elevationProfile=s.elevationProfile.slice()),typeof s.width=="number"&&(t.width=s.width),s.kerb&&(t.kerb=s.kerb),t}function B1(s,t,e){const n={id:s.id,name:s.name.trim().slice(0,28)||"My Circuit",points:s.points.map(i=>({x:i.x,z:i.z})),width:s.width??e?.width??t.width,kerb:s.kerb??e?.kerb??t.kerb,updated:Date.now(),elevation:typeof s.elevation=="number"?s.elevation:e?.elevation??.55};return Array.isArray(s.banking)&&(n.banking=s.banking.slice()),Array.isArray(s.elevationProfile)&&(n.elevationProfile=s.elevationProfile.slice()),e?.theme&&(n.theme=e.theme),n}function kc(s,t){return{...t,width:s.width??t.width,kerb:s.kerb??t.kerb}}function z1(s,t,e,n,i,a,r,o,l=1e-9){const c=e-s,d=n-t,h=r-i,u=o-a,f=c*u-d*h,v=Math.max(1e-12,Math.hypot(c,d)*Math.hypot(h,u));if(Math.abs(f)<=l*v)return null;const g=i-s,p=a-t,m=(g*u-p*h)/f,_=(g*d-p*c)/f,x=1e-7;return m<-x||m>1+x||_<-x||_>1+x?null:{t:Math.max(0,Math.min(1,m)),u:Math.max(0,Math.min(1,_)),x:s+c*m,z:t+d*m}}function cd(s,t,e={}){const n=s.length;if(n<4)return[];const i=Math.max(2,Math.ceil((e.minGapMetres??24)/Math.max(.5,t))),a=e.mergeRadius??4,r=a*a,o=e.maxCrossings??64,l=[];for(let h=0;h<n;h++){const u=s[h],f=s[(h+1)%n],v=Math.min(u.x,f.x),g=Math.max(u.x,f.x),p=Math.min(u.z,f.z),m=Math.max(u.z,f.z);for(let _=h+i;_<n;_++){if(n-(_-h)<i)continue;const x=s[_],y=s[(_+1)%n];if(Math.max(x.x,y.x)<v||Math.min(x.x,y.x)>g||Math.max(x.z,y.z)<p||Math.min(x.z,y.z)>m)continue;const C=z1(u.x,u.z,f.x,f.z,x.x,x.z,y.x,y.z);C&&l.push({i:h,j:_,t:C.t,u:C.u,x:C.x,z:C.z})}}l.sort((h,u)=>h.i-u.i||h.j-u.j);const c=[],d=(h,u)=>{const f=Math.abs(u-h);return Math.min(f,n-f)};for(const h of l){let u=!1;for(const f of c){const v=Math.min(Math.abs(f.j-h.j),n-Math.abs(f.j-h.j))<=3&&Math.min(Math.abs(f.i-h.i),n-Math.abs(f.i-h.i))<=3,g=f.x-h.x,p=f.z-h.z;if(v||g*g+p*p<=r){const m=d(h.i,h.j);m>f.separation&&(f.i=h.i,f.j=h.j,f.x=h.x,f.z=h.z,f.separation=m),u=!0;break}}if(!u&&(c.push({i:h.i,j:h.j,x:h.x,z:h.z,separation:d(h.i,h.j)}),c.length>=o))break}return c.map(h=>({index:h.j,lower:h.i,x:h.x,z:h.z}))}function G1(s,t,e=2){if(s.length<8)return{ok:!1,reason:"Draw a longer loop before building.",crossings:[]};for(let i=0;i<s.length;i++){const a=s[i];if(!Number.isFinite(a.x)||!Number.isFinite(a.z))return{ok:!1,reason:"The sketch contains an invalid point. Draw it again.",crossings:[]};const r=s[(i+1)%s.length];if(Math.hypot(r.x-a.x,r.z-a.z)<.05)return{ok:!1,reason:"The sketch has overlapping points. Smooth or redraw it.",crossings:[]}}const n=cd(s,t);return n.length>e?{ok:!1,reason:`This drawing creates ${n.length} overlaps. Keep a maximum of ${e} bridge crossings.`,crossings:n}:{ok:!0,crossings:n}}const H1=2,$o=1e3,Yo=8e3,fn=(s,t,e)=>Math.max(t,Math.min(e,s)),gs=(s,t)=>Math.hypot(t.x-s.x,t.z-s.z);function hd(s,t=1.25){const e=[];for(const n of s){if(!Number.isFinite(n.x)||!Number.isFinite(n.z))continue;const i=e[e.length-1];(!i||gs(i,n)>=t)&&e.push({x:n.x,z:n.z})}return e.length>1&&gs(e[0],e[e.length-1])<t&&e.pop(),e}function V1(s,t,e){const n=e.x-t.x,i=e.z-t.z,a=n*n+i*i;if(a<1e-12){const c=s.x-t.x,d=s.z-t.z;return c*c+d*d}const r=fn(((s.x-t.x)*n+(s.z-t.z)*i)/a,0,1),o=t.x+n*r-s.x,l=t.z+i*r-s.z;return o*o+l*l}function Bc(s,t){if(s.length<=2)return s.slice();const e=new Uint8Array(s.length);e[0]=1,e[s.length-1]=1;const n=[[0,s.length-1]],i=t*t;for(;n.length;){const[a,r]=n.pop();let o=-1,l=i;for(let c=a+1;c<r;c++){const d=V1(s[c],s[a],s[r]);d>l&&(l=d,o=c)}o>=0&&(e[o]=1,n.push([a,o],[o,r]))}return s.filter((a,r)=>e[r]===1)}function W1(s,t=2){if(s.length<8)return s.slice();let e=1,n=-1;for(let o=1;o<s.length;o++){const l=gs(s[0],s[o]);l>n&&(n=l,e=o)}const i=[...s,s[0]],a=Bc(i.slice(0,e+1),t),r=Bc(i.slice(e),t);return hd([...a,...r.slice(1,-1)],.01)}function zc(s,t=4,e=.58){const n=fn(e,0,1);if(s.length<5||n<=0||t<=0)return s.slice();let i=s.slice();const a=i.length;for(let r=0;r<t;r++){const o=new Array(a);for(let l=0;l<a;l++){const c=i[(l-1+a)%a],d=i[l],h=i[(l+1)%a],u=d.x-c.x,f=d.z-c.z,v=h.x-d.x,g=h.z-d.z,p=Math.hypot(u,f),m=Math.hypot(v,g);if(p<1e-6||m<1e-6){o[l]=d;continue}const _=fn((u*v+f*g)/(p*m),-1,1),x=Math.acos(_),y=fn((x-.38)/.95,0,1),C=n*.28*(.72+.28*y),A=(c.x+h.x)*.5,T=(c.z+h.z)*.5;o[l]={x:d.x+(A-d.x)*C,z:d.z+(T-d.z)*C}}i=o}return i}function q1(s,t){if(s.length<3)return{points:s.slice(),gap:0};const e=s[0],n=s[s.length-1],i=gs(e,n);if(i<1e-4)return{points:s.slice(0,-1),gap:i};const a=vs(s,!1)/Math.max(1,s.length-1),r=fn(a,2,8),o=Math.max(1,Math.min(240,Math.ceil(i/Math.max(1,r)))),l=s.slice();for(let c=1;c<o;c++){const d=c/o;l.push({x:n.x+(e.x-n.x)*d,z:n.z+(e.z-n.z)*d})}return{points:l,gap:i}}function vs(s,t=!0){if(s.length<2)return 0;let e=0;const n=t?s.length:s.length-1;for(let i=0;i<n;i++)e+=gs(s[i],s[(i+1)%s.length]);return e}function X1(s,t=H1){if(!s.length)return[];let e=1/0,n=-1/0,i=1/0,a=-1/0;for(const c of s)e=Math.min(e,c.x),n=Math.max(n,c.x),i=Math.min(i,c.z),a=Math.max(a,c.z);const r=(e+n)*.5,o=(i+a)*.5,l=fn(t,.1,10);return s.map(c=>({x:(c.x-r)*l,z:(c.z-o)*l}))}function Gc(s,t){const e=s.length;if(e<3)return s.slice();const n=vs(s,!0);if(n<1e-6)return s.slice();const i=fn(Math.round(n/Math.max(.5,t)),64,900),a=n/i,r=new Float64Array(e+1);for(let c=0;c<e;c++)r[c+1]=r[c]+gs(s[c],s[(c+1)%e]);const o=[];let l=0;for(let c=0;c<i;c++){const d=c*a;for(;l<e-1&&r[l+1]<d;)l++;const h=s[l],u=s[(l+1)%e],f=Math.max(1e-9,r[l+1]-r[l]),v=fn((d-r[l])/f,0,1);o.push({x:h.x+(u.x-h.x)*v,z:h.z+(u.z-h.z)*v})}return o}const dd=2;function $1(s){return!Number.isFinite(s)||s<0?{ok:!1,reason:"Could not validate the circuit overlaps. Draw it again."}:s>dd?{ok:!1,reason:"This drawing creates more than 2 overlaps. Keep a maximum of 2 bridge crossings."}:{ok:!0}}function Y1(s){if(s.length<12)return{ok:!1,reason:"Draw a longer loop before building."};let t=0;for(let n=0;n<s.length;n++){const i=s[n],a=s[(n+1)%s.length];if(!Number.isFinite(i.x)||!Number.isFinite(i.z))return{ok:!1,reason:"The sketch contains an invalid point. Draw it again."};t+=i.x*a.z-a.x*i.z}if(Math.abs(t*.5)<2500)return{ok:!1,reason:"The loop is too thin. Draw a wider circuit."};const e=vs(s,!0);return e<$o||e>Yo+1?{ok:!1,reason:"That circuit is outside the supported 1–8 km length."}:{ok:!0}}function Kr(s,t,e=0,n,i={}){const a=hd(s,1.25);if(a.length<8)return{error:"Draw a longer loop before building."};const r=fn(i.smoothness??.58,0,1),o=fn(i.width??14,8,24),l=q1(a);let c=W1(l.points,2.1);if(c.length<8)return{error:"Draw a wider loop with more shape."};c=zc(c,r>0?2+Math.round(r*4):0,r),c=X1(c),c=Gc(c,4.25),c=zc(c,1,r*.22),c=Gc(c,3.75);const d=vs(c,!0);if(d<1e-6)return{error:"Could not measure that circuit. Draw it again."};const u=(e>0?fn(e,$o,Yo):fn(d,$o,Yo))/d;Math.abs(u-1)>1e-4&&(c=c.map(g=>({x:g.x*u,z:g.z*u})));const f=Y1(c);if(!f.ok)return{error:f.reason};const v=G1(c,c.length>1?vs(c,!0)/c.length:1,dd);return v.ok?{def:{id:n||"custom-"+Date.now().toString(36),name:t.trim().slice(0,28)||"My Circuit",points:c,elevation:.55,width:o,builtin:!1}}:{error:v.reason}}function Ko(s){return s<45?0:s<90?3:s<160?4.5:s<260?6:7.5}const K1=new I(0,1,0),Hc=6.4,Z1=-.45;class Zo{curve;samples=[];count;length;halfWidth;spacing;bridges=[];corners;drsZones;bankSlopes;constructor(t,e,n=0,i=2,a=[],r=[]){const o=t.length,l=[],c=r.length>=2?r:null;for(let x=0;x<o;x++){const y=t[x],C=x/o,A=c?Vc(c,C):n*Math.sin(C*Math.PI*2*i);l.push(new I(y.x,A,y.z))}this.curve=new $g(l,!0,"catmullrom",.5);const d=this.curve.getLength();this.length=d,this.halfWidth=e;const h=Math.max(240,Math.min(1600,Math.round(d/2.6)));this.count=h,this.spacing=d/h;const f=this.curve.getSpacedPoints(h).slice(0,h),v=new Float32Array(h);for(let x=0;x<h;x++){const y=x/h;v[x]=c?Vc(c,y):n*Math.sin(y*Math.PI*2*i)}const g=Math.max(10,Math.min(70,Math.round(80/this.spacing))),p=cd(f,this.spacing,{minGapMetres:24,maxCrossings:8});for(const x of p){const y={index:this.wrap(x.index),lower:this.wrap(x.lower),ramp:g,height:Hc};this.bridges.push(y);for(let C=-g;C<=g;C++){const A=Math.min(1,Math.abs(C)/g),T=.5+.5*Math.cos(Math.PI*A);v[this.wrap(y.index+C)]+=Hc*T}}let m=1/0;for(let x=0;x<h;x++)m=Math.min(m,v[x]);const _=Math.max(0,Z1-m);if(_>0)for(let x=0;x<h;x++)v[x]+=_;for(let x=0;x<h;x++){const y=f[x].clone();y.y=v[x];const C=(x-1+h)%h,A=(x+1)%h,T=f[C],R=f[A],W=new I(R.x-T.x,v[A]-v[C],R.z-T.z).normalize(),M=new I().crossVectors(W,K1).normalize();this.samples.push({pos:y,tangent:W,right:M,curvature:0,dist:x*this.spacing})}for(let x=0;x<h;x++){const y=this.samples[(x-3+h)%h].tangent,C=this.samples[(x+3)%h].tangent,A=y.x*C.z-y.z*C.x,T=Math.max(-1,Math.min(1,y.dot(C))),R=Math.atan2(A,T);this.samples[x].curvature=R/(this.spacing*6)}this.corners=Q1(this.samples,this.spacing),this.bankSlopes=new Float32Array(h);for(let x=0;x<this.corners.length;x++){const y=this.corners[x],C=Math.max(0,Math.min(12,a[x]??Ko(y.radius)));if(C<.25)continue;const A=y.dir>0?-1:1,T=Math.tan(C*Math.PI/180)*A,R=(y.end-y.start+h)%h,W=Math.max(2,Math.min(Math.round(30/this.spacing),Math.floor(Math.max(6,R)/2)));for(let M=-W;M<=R+W;M++){const E=Math.max(0,Math.min(1,(M+W)/W,(R+W-M)/W)),H=E*E*(3-2*E),D=this.wrap(y.start+M),z=T*H;Math.abs(z)>Math.abs(this.bankSlopes[D])&&(this.bankSlopes[D]=z)}}this.drsZones=tv(this.samples,this.corners,this.spacing)}wrap(t){return(t%this.count+this.count)%this.count}bankHeight(t,e){return this.bankSlopes[this.wrap(t)]*pe.clamp(e,-this.halfWidth,this.halfWidth)}bankAngleAt(t){return Math.atan(this.bankSlopes[this.wrap(t)])}sample(t){return this.samples[this.wrap(t)]}offsetPoint(t,e,n=0){const i=this.sample(t);return new I(i.pos.x+i.right.x*e,i.pos.y+n,i.pos.z+i.right.z*e)}yawAt(t){const e=this.sample(t).tangent;return Math.atan2(e.x,e.z)}nearest(t,e=-1){let n=-1,i=1/0,a=1/0;const r=c=>{const d=this.wrap(c),h=this.samples[d].pos,u=t.x-h.x,f=t.y-h.y,v=t.z-h.z,g=u*u+f*f+v*v;g<i&&(i=g,a=Math.abs(f),n=d)};if(e>=0){for(let c=-30;c<=30;c++)r(e+c);(i>3600||this.bridges.length>0&&a>2.5)&&(n=-1,i=1/0,a=1/0)}if(n<0)for(let c=0;c<this.count;c++)r(c);const o=this.samples[n],l=(t.x-o.pos.x)*o.right.x+(t.z-o.pos.z)*o.right.z;return{index:n,lateral:l,distSq:i}}distTo(t,e){let n=e-t;return n>this.count/2&&(n-=this.count),n<-this.count/2&&(n+=this.count),n*this.spacing}pointAtDist(t){const n=(t%this.length+this.length)%this.length/this.spacing,i=Math.floor(n)%this.count,a=(i+1)%this.count,r=n-Math.floor(n);return new I().lerpVectors(this.samples[i].pos,this.samples[a].pos,r)}bounds(){let t=1/0,e=-1/0,n=1/0,i=-1/0;for(const a of this.samples)t=Math.min(t,a.pos.x),e=Math.max(e,a.pos.x),n=Math.min(n,a.pos.z),i=Math.max(i,a.pos.z);return{minX:t,maxX:e,minZ:n,maxZ:i}}}function Vc(s,t){const e=s.length;if(e===0)return 0;if(e===1)return s[0];const i=(t%1+1)%1*e,a=Math.floor(i)%e,r=(a+1)%e,o=i-Math.floor(i),l=o*o*(3-2*o);return s[a]+(s[r]-s[a])*l}const Wc=new WeakMap;function qs(s,t=26){const e=Wc.get(s),n=e?.get(t);if(n)return n;const i=s.count,a=Math.max(10,Math.round(t/s.spacing)),r=new Float32Array(i);for(let l=0;l<i;l++){const c=s.samples[l].pos;let d=1/0;for(let h=0;h<i;h++){const u=Math.abs(l-h);if(Math.min(u,i-u)<a)continue;const f=s.samples[h].pos,v=Math.hypot(c.x-f.x,c.z-f.z);v<d&&(d=v)}r[l]=d}const o=e??new Map;return o.set(t,r),e||Wc.set(s,o),r}function j1(s,t){const e=s.length,n=new Float32Array(e),i=Math.max(3,Math.min(22,Math.round(20/Math.max(.5,t)))),a=(i+1)*(i+1);for(let r=0;r<e;r++){let o=0;for(let l=-i;l<=i;l++){const c=i+1-Math.abs(l);o+=s[(r+l+e)%e].curvature*c}n[r]=o/a}return n}function J1(s,t){const e=t.length;let n=s[0],i=-1;for(let a=s[0];a<=s[1];a++){const r=Math.abs(t[(a%e+e)%e]);r>i&&(i=r,n=a)}return(n%e+e)%e}function Q1(s,t){const e=s.length,n=j1(s,t),i=.0042,a=.002,r=Math.max(8,Math.round(48/t)),o=Math.max(8,Math.round(38/t)),l=.22,c=[];let d=-1,h=0;for(let v=0;v<e;v++){const g=n[v],p=Math.abs(g),m=Math.sign(g);if(d<0){p>=i&&(d=v,h=m);continue}(p<a||m!==h&&p>=i)&&(c.push([d,v-1]),p>=i?(d=v,h=m):(d=-1,h=0))}if(d>=0&&c.push([d,e-1]),c.length>1&&c[0][0]===0&&c[c.length-1][1]===e-1){const v=c.shift(),g=c[c.length-1];c[c.length-1]=[g[0],v[1]+e]}const u=[];for(const v of c){const g=u[u.length-1];if(g&&v[0]-g[1]<=r){g[1]=v[1];continue}u.push([...v])}const f=[];for(const[v,g]of u){if(g-v+1<o)continue;const m=J1([v,g],n),_=Math.abs(n[m]);if(_<i)continue;let x=0;for(let T=v;T<=g;T++)x+=Math.abs(n[(T%e+e)%e])*t;if(x<l)continue;const y=Math.sign(n[m])||1;let C=v,A=g;for(let T=0;T<e;T++){const R=n[((C-1)%e+e)%e];if(Math.sign(R)!==y||Math.abs(R)<_*.28)break;C--}for(let T=0;T<e;T++){const R=n[(A+1)%e];if(Math.sign(R)!==y||Math.abs(R)<_*.28)break;A++}if(f.push({apex:m,start:(C%e+e)%e,end:(A%e+e)%e,dir:y,radius:1/_}),f.length>=18)break}return f}function tv(s,t,e){const n=s.length;if(!t.length)return[];const i=[];for(let r=0;r<t.length;r++){const o=t[r].end,l=t[(r+1)%t.length],c=(l.start-o+n)%n;if(c*e<170)continue;let h=0;for(let f=0;f<c;f++)h+=Math.abs(s[(o+f)%n].curvature);if(h/c>.0026)continue;const u=Math.round(14/e);c<=u*2+4||i.push({start:(o+u)%n,end:(l.start-u+n)%n,from:r+1,to:(r+1)%t.length+1})}const a=r=>(r.end-r.start+n)%n;return i.sort((r,o)=>a(o)-a(r)).slice(0,3).sort((r,o)=>r.start-o.start)}function jo(s){for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s}function Jo(s,t=10){const e=[],n=new Set;for(let i=0;i<t;i++){const a=Math.floor(i/2),r=i%2,o=11+a*11+r*3,l=r===0?-3.2:3.2,c=((s.length-o)%s.length+s.length)%s.length;let d=s.wrap(Math.round(c/s.spacing));for(;n.has(d);)d=s.wrap(d-1);n.add(d);const h=s.sample(d);e.push({pos:new I(h.pos.x+h.right.x*l,h.pos.y,h.pos.z+h.right.z*l),yaw:Math.atan2(h.tangent.x,h.tangent.z),index:d})}return e}const hi=80/3.6,qc=2.1,Ka=34,Za=14,ev=Ka+4,Zr=1.15,Xc=.55,nv=5,$c=10,Yc=4;function dn(s,t,e){return(t-s.entry+e)%e<s.span}function ud(s,t,e){const n=(t-s.entry+e)%e;return n>=Ka&&n<=s.span-Za}function Qo(s,t,e){return(s.boxIndex+nv*t)%e}function Us(s,t,e){const n=(s-e+t)%t;return n>t/2?n-t:n}function iv(s,t,e){const n=e.x-t.x,i=e.z-t.z,a=n*n+i*i;if(a<=1e-9){const h=s.x-t.x,u=s.z-t.z;return h*h+u*u}const r=Math.max(0,Math.min(1,((s.x-t.x)*n+(s.z-t.z)*i)/a)),o=t.x+n*r,l=t.z+i*r,c=s.x-o,d=s.z-l;return c*c+d*d}function sv(s,t,e,n=0){if(t.length<2)return!1;const i=Math.max(0,e+n),a=i*i;for(let r=0;r<t.length-1;r++)if(iv(s,t[r],t[r+1])<=a)return!0;return!1}function Ze(s,t=s){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function tn(s){const t=s.getContext("2d");if(!t)throw new Error("2D canvas unavailable");return t.imageSmoothingEnabled=!1,t}function Es(s){let t=s>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function je(s,t=!0){const e=new er(s);return e.magFilter=Se,e.minFilter=Se,e.generateMipmaps=!1,e.colorSpace=hn,t&&(e.wrapS=Hs,e.wrapT=Hs),e.needsUpdate=!0,e}function av(s){const t=Ze(64),e=tn(t),n=Es(s?991:17);e.fillStyle=s?"#23262f":"#3d3d47",e.fillRect(0,0,64,64);for(let i=0;i<2200;i++){const a=Math.floor(n()*64),r=Math.floor(n()*64);n()<.5?e.fillStyle=s?"rgba(10,12,18,0.55)":"rgba(20,20,26,0.5)":e.fillStyle=s?"rgba(90,110,140,0.22)":"rgba(150,150,164,0.28)",e.fillRect(a,r,1,1)}for(let i=0;i<14;i++){const a=Math.floor(n()*64),r=Math.floor(n()*64),o=2+Math.floor(n()*4),l=2+Math.floor(n()*4);e.fillStyle=s?"rgba(70,86,112,0.20)":"rgba(120,120,132,0.18)",e.fillRect(a,r,o,l)}if(s)for(let i=0;i<10;i++){const a=Math.floor(n()*64);e.fillStyle="rgba(140,180,220,0.18)",e.fillRect(0,a,64,1)}return e.fillStyle=s?"rgba(6,8,12,0.6)":"rgba(22,22,28,0.5)",e.fillRect(0,31,64,1),e.fillRect(31,0,1,64),je(t)}function Kc(s){const t=Ze(32),e=tn(t),n=Es(s?733:29);e.fillStyle=s?"#b08a50":"#35682f",e.fillRect(0,0,32,32);for(let i=0;i<620;i++){const a=Math.floor(n()*32),r=Math.floor(n()*32);if(s){const o=n();e.fillStyle=o<.4?"#c09a5c":o<.75?"#9c7843":"#cba869"}else{const o=n();e.fillStyle=o<.35?"#3f7b37":o<.7?"#2b5727":"#4b8d40"}e.fillRect(a,r,1,1)}for(let i=0;i<6;i++)e.fillStyle=s?"rgba(215,190,140,0.35)":"rgba(120,170,90,0.25)",e.fillRect(Math.floor(n()*30),Math.floor(n()*30),2,1);return je(t)}const rv={redwhite:["#e02020","#f4f4f4","#3c1010"],bluewhite:["#1b52e0","#f4f4f4","#101d3c"],yellowblack:["#e8c11a","#1a1a1a","#3c3210"]};function ov(s){const t=Ze(32,32),e=tn(t),[n,i,a]=rv[s];e.fillStyle=n,e.fillRect(0,0,32,16),e.fillStyle=i,e.fillRect(0,16,32,16),e.fillStyle=a,e.fillRect(0,15,32,1),e.fillRect(0,31,32,1);const r=Es(51);for(let o=0;o<120;o++)e.fillStyle=r()<.5?"rgba(0,0,0,0.14)":"rgba(255,255,255,0.14)",e.fillRect(Math.floor(r()*32),Math.floor(r()*32),1,1);return je(t)}function lv(){const s=Ze(32,32),t=tn(s);for(let e=0;e<8;e++)for(let n=0;n<8;n++)t.fillStyle=(e+n)%2===0?"#f2f2f2":"#15151b",t.fillRect(e*4,n*4,4,4);return je(s)}function cv(){const s=Ze(64,24),t=tn(s),e=Es(404);t.fillStyle="#1a1f2a",t.fillRect(0,0,64,24),t.fillStyle="#2a3242";for(let i=0;i<64;i+=8)t.fillRect(i,0,1,24);const n=["#ff5f6d","#ffd166","#5ee0c0","#6ea8ff","#ffffff","#ff9f43","#c084fc"];for(let i=0;i<260;i++)t.fillStyle=n[Math.floor(e()*n.length)],t.globalAlpha=.65+e()*.35,t.fillRect(Math.floor(e()*64),Math.floor(e()*22),1+Math.floor(e()*2),2);return t.globalAlpha=1,je(s)}const Zc=["PIXEL","TURBO","APEX","NITRO","OCTANE","GRID","VOLT","DRIFT"];function jc(s=1){const t=Ze(64,32),e=tn(t),n=Es(s*977+13),i=["#ff3355","#1e6bff","#ffd23f","#22d3a5","#f97316","#f5f5fa"],a=i[Math.floor(n()*i.length)];e.fillStyle=a,e.fillRect(0,0,64,32),e.fillStyle="rgba(0,0,0,0.25)",e.fillRect(0,28,64,4);const r=a==="#ffd23f"||a==="#f5f5fa"?"#101018":"#ffffff";return e.fillStyle=r,e.font="bold 14px monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(Zc[Math.floor(n()*Zc.length)],32,15),e.fillStyle="rgba(255,255,255,0.55)",e.fillRect(3,3,6,2),je(t)}function hv(){const s=Ze(64,28),t=tn(s);return t.fillStyle="#0b1220",t.fillRect(0,0,64,28),t.fillStyle="#22d47a",t.fillRect(0,0,64,4),t.fillRect(0,24,64,4),t.font="bold 16px monospace",t.textAlign="center",t.textBaseline="middle",t.fillText("DRS",32,14),je(s)}function dv(){const s=Ze(32,32),t=tn(s);t.fillStyle="#e6ecf5",t.fillRect(0,0,32,32),t.fillStyle="#2159c9";for(let e=-32;e<64;e+=16)t.beginPath(),t.moveTo(e,32),t.lineTo(e+8,32),t.lineTo(e+24,0),t.lineTo(e+16,0),t.closePath(),t.fill();return t.fillStyle="#c33",t.fillRect(0,0,32,3),t.fillRect(0,29,32,3),je(s)}function Jc(){const s=Ze(32),t=tn(s),e=Es(88);t.fillStyle="#9a9aa6",t.fillRect(0,0,32,32);for(let n=0;n<500;n++)t.fillStyle=e()<.5?"rgba(70,70,80,0.25)":"rgba(210,210,220,0.25)",t.fillRect(Math.floor(e()*32),Math.floor(e()*32),1,1);return t.fillStyle="rgba(60,60,70,0.5)",t.fillRect(0,15,32,1),t.fillRect(15,0,1,32),je(s)}function uv(){const s=Ze(64,64),t=tn(s);t.clearRect(0,0,64,64),t.fillStyle="rgba(255,255,255,0.10)",t.fillRect(0,0,64,64),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=4,t.strokeRect(5,5,54,54),t.fillStyle="rgba(255,255,255,0.9)",t.fillRect(28,8,8,8);const e=je(s,!1);return e.wrapS=e.wrapT=Vn,e}function Qc(s){const t=Ze(64),e=tn(t);e.fillStyle=s.primary,e.fillRect(0,0,64,64);const n=s.secondary,i=s.accent;if(s.pattern==="stripes")e.fillStyle=n,e.fillRect(0,0,14,64),e.fillRect(50,0,14,64),e.fillStyle=i,e.fillRect(16,0,4,64),e.fillRect(44,0,4,64),e.fillStyle="rgba(255,255,255,0.55)",e.fillRect(30,0,2,64);else if(s.pattern==="swoop")e.fillStyle=n,e.beginPath(),e.moveTo(0,36),e.quadraticCurveTo(26,6,64,22),e.lineTo(64,64),e.lineTo(0,64),e.closePath(),e.fill(),e.strokeStyle=i,e.lineWidth=3,e.beginPath(),e.moveTo(0,32),e.quadraticCurveTo(26,3,64,18),e.stroke(),e.fillStyle=i,e.fillRect(0,46,64,3);else if(s.pattern==="twotone")e.fillStyle=n,e.beginPath(),e.moveTo(0,0),e.lineTo(64,0),e.lineTo(64,30),e.lineTo(0,52),e.closePath(),e.fill(),e.fillStyle=i,e.beginPath(),e.moveTo(0,52),e.lineTo(64,30),e.lineTo(64,36),e.lineTo(0,58),e.closePath(),e.fill();else{e.fillStyle=n;for(let r=8;r<64;r+=16)for(let o=4;o<64;o+=16)e.fillRect(o,r,10,8);e.fillStyle=i,e.fillRect(4,0,56,4),e.fillRect(30,4,4,58)}e.fillStyle="rgba(0,0,0,0.35)";for(let r=12;r<60;r+=10)e.fillRect(4,r,2,4);return e.fillStyle="rgba(255,255,255,0.18)",e.fillRect(0,3,64,1),e.fillRect(0,60,64,1),je(t)}function th(s,t="#ffffff"){const e=Ze(32),n=tn(e);return n.clearRect(0,0,32,32),n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(2,6,28,20),n.fillStyle=t,n.font="bold 19px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(s.slice(0,2),16,17),je(e,!1)}function fv(s,t){const e=Ze(32,64),n=tn(e);n.clearRect(0,0,32,64),n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(0,0,32,64),n.strokeStyle="rgba(245,245,250,0.95)",n.lineWidth=3,n.strokeRect(3,3,26,58),n.fillStyle=s,n.fillRect(6,6,20,12),n.fillStyle="#0a0d14",n.font="bold 11px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(t,16,12.5),n.fillStyle="rgba(10,12,18,0.22)",n.fillRect(9,40,4,18),n.fillRect(19,40,4,18);const i=je(e,!1);return i.wrapS=i.wrapT=Vn,i}function pv(){const s=Ze(4,16),t=tn(s);return t.clearRect(0,0,4,16),t.fillStyle="rgba(200,225,255,0.85)",t.fillRect(1,0,2,16),je(s,!1)}const ye=-.9;function yn(s,t){const e=[],n=[],i=[];let a=0;for(let l=0;l<s.length;l++){const c=s[l];l>0&&(a+=c.pos.distanceTo(s[l-1].pos));const d=t.sampleIndexAt?t.sampleIndexAt(l):l,h=typeof t.aOff=="function"?t.aOff(d):t.aOff,u=typeof t.bOff=="function"?t.bOff(d):t.bOff,f=c.pos.x+c.right.x*h,v=c.pos.z+c.right.z*h,g=c.pos.x+c.right.x*u,p=c.pos.z+c.right.z*u,m=t.lift?t.lift(d,h):0,_=t.lift?t.lift(d,u):0;e.push(f,t.aY(c.pos,l)+m,v),e.push(g,t.bY(c.pos,l)+_,p),t.along==="v"?(n.push(t.acrossMin,a*t.alongScale),n.push(t.acrossMax,a*t.alongScale)):(n.push(a*t.alongScale,t.acrossMin),n.push(a*t.alongScale,t.acrossMax))}const r=t.closed?s.length:s.length-1;for(let l=0;l<r;l++){const c=(l+1)%s.length,d=l*2,h=l*2+1,u=c*2,f=c*2+1;i.push(d,h,u,h,f,u)}const o=new Qe;return o.setAttribute("position",new Ae(e,3)),o.setAttribute("uv",new Ae(n,2)),o.setIndex(i),o.computeVertexNormals(),o}function Ra(s,t,e){const n=[];for(let i=t;i<e;i++)n.push(s.sample(i));return n}function eh(s){const t=s.count,e=s.samples.map(a=>Math.abs(a.curvature)>.0072),n=[];let i=-1;for(let a=0;a<t;a++)e[a]&&i<0&&(i=a),!e[a]&&i>=0&&(n.push([i,a-1]),i=-1);if(i>=0&&n.push([i,t-1]),e[0]&&e[t-1]&&n.length>1){const a=n.shift(),r=n[n.length-1];r[1]=a[1]+t}return n.map(([a,r])=>[a-5,r+5]).filter(([a,r])=>r-a>6)}function mv(s,t,e){const n=new _e,i=e.step,a=e.roof,r=e.crowd;for(let d=0;d<t;d++){const h=new ht(new Ft(s,.95,1.7),i);h.position.set(0,.48+d*.95,-d*1.7),n.add(h);const u=new ht(new Ie(s*.96,.85),r);u.position.set(0,.5+d*.95,-d*1.7+.86),n.add(u)}const o=t*.95,l=new ht(new Ft(s+1,.18,t*1.7+1.5),a);l.position.set(0,o+2.4,-(t*1.7)/2+.4),n.add(l);const c=new Ft(.22,2.5,.22);for(const d of[-s/2+.6,s/2-.6]){const h=new ht(c,a);h.position.set(d,o+1.2,.4),n.add(h)}return n}function gv(s,t){const e=new _e,n=["#e63b2e","#1e6bff","#22d3a5","#ffd23f","#c084fc","#f97316"],i=new It({color:14212582,flatShading:!0}),a=new It({color:2831170,flatShading:!0}),r=new It({color:1711914,flatShading:!0}),o=new ht(new Ft(s,4,t),i);o.position.y=2,e.add(o);const l=new ht(new Ie(s*.36,3.2),r);l.position.set(0,1.7,t/2+.02),e.add(l);const c=new ht(new Ft(s,.5,.2),new It({color:n[Math.floor(Math.random()*n.length)],flatShading:!0}));c.position.set(0,4.1,t/2),e.add(c);const d=new ht(new Ft(s+.8,.3,t+.8),a);return d.position.y=4.3,e.add(d),e}function bi(s,t,e,n,i,a){const r=s.count,o=Math.max(1,Math.floor(r/180)),l=n*n;for(let c=0;c<r;c+=o){if(Math.min(Math.abs(c-i),r-Math.abs(c-i))<a)continue;const h=s.samples[c].pos,u=h.x-t,f=h.z-e;if(u*u+f*f<l)return!1}return!0}function Is(s,t,e){let n=1/0;for(let i=0;i<s.count;i+=4){const a=s.samples[i].pos,r=a.x-t,o=a.z-e,l=r*r+o*o;l<n&&(n=l)}return Math.sqrt(n)}function vv(s){const t=new _e,e=new ht(new Ft(2.4,2.1,2.4),new It({color:14278376,flatShading:!0}));e.position.y=1.05,t.add(e);const n=new ht(new Ft(3.1,.3,3.1),new It({color:2831170,flatShading:!0}));n.position.y=2.24,t.add(n);const i=new ht(new Tn(.07,.09,5.2,4),new It({color:12174032,flatShading:!0}));i.position.set(1.6,2.6,.5),t.add(i);const a=new ht(new Ie(2.1,1.1),new Le({color:s,side:Ce}));return a.position.set(2.7,4.6,.5),a.rotation.y=Math.PI/2,t.add(a),t}function xv(s,t,e){const n=new _e,i=new Zo(s.points,t.width/2,s.elevation,2,s.banking,s.elevationProfile),a=i.halfWidth,r=i.count,o=qs(i),l=(N,j,F=1)=>Math.max(a+2,Math.min(j,o[i.wrap(N)]-a-F)),c=qs(i,90),d=i.bounds(),h=Math.max(300,Math.abs(d.minX),Math.abs(d.maxX),Math.abs(d.minZ),Math.abs(d.maxZ)),u=Math.max(1250,h*2.6),f=(N,j)=>i.bankHeight(N,j),v=[],g=N=>(v.push(N),N),p=g(Kc(e.ground==="sand"));p.repeat.set(180,180);const m=g(new It({map:p,color:e.id==="night"?5922928:16777215,flatShading:!1,shininess:e.wet?20:2})),_=new ht(new Ie(Math.max(2400,u*1.8),Math.max(2400,u*1.8)),m);_.rotation.x=-Math.PI/2,_.position.y=ye-.03,n.add(_);const x=g(av(e.wet)),y=g(new It({map:x,flatShading:!0,side:Ce,shininess:e.wet?110:14,specular:e.wet?10470632:2763312})),C=new ht(yn(i.samples,{aOff:-a,bOff:a,aY:N=>N.y,bY:N=>N.y,along:"v",alongScale:1/6,acrossMin:0,acrossMax:t.width/6,closed:!0,lift:f}),y);n.add(C);const A=g(new It({color:15921906,flatShading:!0})),T=[];for(const N of[-1,1]){const j=yn(i.samples,{aOff:N*(a-.55),bOff:N*(a-.2),aY:F=>F.y+.02,bY:F=>F.y+.02,along:"v",alongScale:.25,acrossMin:0,acrossMax:1,closed:!0,lift:f});T.push(j),n.add(new ht(j,A))}v.push(...T);const R=g(Kc(e.ground==="sand")),W=g(new It({map:R,color:e.ground==="sand"?16777215:14279887,flatShading:!0,side:Ce}));for(const N of[-1,1]){const j=yn(i.samples,{aOff:N*a,bOff:N*(a+13),aY:F=>F.y-.02,bY:F=>F.y>ye+1.2?F.y-.45:ye,along:"v",alongScale:.125,acrossMin:0,acrossMax:2,closed:!0,lift:f});v.push(j),n.add(new ht(j,W))}const M=g(ov(t.kerb)),E=g(new It({map:M,flatShading:!0,side:Ce,emissive:new $t(0).setScalar(e.kerbGlow),shininess:e.wet?90:30})),H=g(Jc()),D=g(new It({map:H,color:13154197,flatShading:!0,side:Ce}));for(const[N,j]of eh(i)){const F=[];for(let it=N;it<=j;it++)F.push(i.sample(it));if(!(F.length<3))for(const it of[-1,1]){const mt=new ht(yn(F,{aOff:it*(a-.05),bOff:ct=>it*l(ct,a+1.65,.6),aY:ct=>ct.y+.05,bY:ct=>ct.y+.03,along:"v",alongScale:.5,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:ct=>i.wrap(N+ct),lift:f}),E);n.add(mt);const At=new ht(yn(F,{aOff:it*(a+1.65),bOff:ct=>it*l(ct,a+8.5,.8),aY:ct=>ct.y+.01,bY:ct=>ct.y+.005,along:"v",alongScale:1/7,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:ct=>i.wrap(N+ct),lift:f}),D);n.add(At)}}const z=r-78,K=24,V=r-z+K;let J=1/0;for(let N=z;N<=z+V;N++)J=Math.min(J,c[i.wrap(N)]);const q=Math.max(a+5.5,Math.min(a+22,J-a-2)),dt=a+2.2,rt=q-dt,xt=dt+Math.min(3.6,rt*.24),Yt=Math.max(xt+3.6,q-3),ft={entry:z,span:V,boxIndex:(z+ev)%r,inner:dt,outer:q,fastLane:xt,serviceLane:Yt},Q=Ra(i,z,z+ft.span+1),tt=Q.map(N=>({x:N.pos.x,z:N.pos.z})),bt=(N,j,F)=>sv({x:N,z:j},tt,ft.outer,F),yt=g(dv()),Bt=g(new It({map:yt,flatShading:!0,side:Ce})),Dt=N=>dn(ft,N,r)?Math.max(a+2,Math.min(ft.outer+2.4,c[i.wrap(N)]-a-.8)):l(N,a+9.2,.8),Vt=(N,j)=>({aOff:F=>N*Dt(F),bOff:F=>N*Dt(F),aY:F=>Math.max(ye+.05,F.y-1.45),bY:F=>F.y+1.15,along:"u",alongScale:1/9,acrossMin:0,acrossMax:1,closed:!0,sampleIndexAt:j,lift:f});n.add(new ht(yn(i.samples,Vt(-1)),Bt)),n.add(new ht(yn(Ra(i,K,z+1),Vt(1,N=>i.wrap(K+N))),Bt));const Kt=new Ft(8,2.2,.25);for(let N=0;N<20;N++){const j=Math.floor(N/20*r)+20;if(o[i.wrap(j)]-a<11.5)continue;const F=i.sample(j),it=N%2===0?1:-1,mt=g(new It({map:jc(N+3),flatShading:!0})),At=new ht(Kt,mt);At.position.set(F.pos.x+F.right.x*it*(a+10.6),F.pos.y+1.6,F.pos.z+F.right.z*it*(a+10.6)),At.rotation.y=Math.atan2(-F.right.x*it,-F.right.z*it),n.add(At)}const ee=g(new Le({color:2872442})),L=g(new It({map:g(hv()),flatShading:!0}));for(const N of i.drsZones){const j=(N.end-N.start+r)%r;if(j<6)continue;const F=[];for(let ct=0;ct<=j;ct++)F.push(i.sample(N.start+ct));for(const ct of[-1,1])n.add(new ht(yn(F,{aOff:ct*(a-.72),bOff:ct*(a-.28),aY:Ct=>Ct.y+.035,bY:Ct=>Ct.y+.035,along:"u",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:Ct=>i.wrap(N.start+Ct),lift:f}),ee));const it=i.sample(N.start+Math.min(j,Math.round(8/i.spacing))),mt=i.sample(N.start).curvature>0?-1:1;if(o[i.wrap(N.start+Math.min(j,Math.round(8/i.spacing)))]-a<12.5)continue;const At=new ht(new Ft(4.2,1.5,.22),L);At.position.set(it.pos.x+it.right.x*mt*(a+11.5),it.pos.y+2.4,it.pos.z+it.right.z*mt*(a+11.5)),At.rotation.y=Math.atan2(-it.right.x*mt,-it.right.z*mt),n.add(At)}const de=i.sample(0),Wt=new _e;Wt.position.set(de.pos.x,de.pos.y+.035,de.pos.z),Wt.rotation.y=Math.atan2(de.tangent.x,de.tangent.z);const Jt=g(lv());Jt.repeat.set(t.width/4,1);const Nt=new ht(new Ie(t.width,3.2),g(new It({map:Jt,flatShading:!0})));Nt.rotation.x=-Math.PI/2,Wt.add(Nt),n.add(Wt);const Tt=g(uv()),lt=g(new Le({map:Tt,transparent:!0,depthWrite:!1}));for(const N of Jo(i,10)){const j=new _e;j.position.set(N.pos.x,N.pos.y+.04,N.pos.z),j.rotation.y=N.yaw;const F=new ht(new Ie(3.2,6),lt);F.rotation.x=-Math.PI/2,j.add(F),n.add(j)}const w=new _e;w.position.set(de.pos.x,de.pos.y,de.pos.z),w.rotation.y=Math.atan2(de.tangent.x,de.tangent.z);const S=g(new It({color:2896964,flatShading:!0})),P=t.width+6;for(const N of[-P/2,P/2]){const j=new ht(new Ft(.55,7.6,.55),S);j.position.set(N,3.8,0),w.add(j)}const G=new ht(new Ft(P+.6,.75,.75),S);G.position.set(0,7.6,0),w.add(G);const Y=new Li(.3,6,4),k=[];for(let N=0;N<5;N++){const j=g(new Le({color:3804434})),F=new ht(Y,j);F.position.set((N-2)*.95,6.95,.45),w.add(F),k.push({mat:j})}n.add(w);const at=g(Jc()),et=g(new It({map:at,flatShading:!0,side:Ce})),ut=new ht(yn(Q,{aOff:ft.inner+.2,bOff:ft.outer+.4,aY:N=>N.y+.015,bY:N=>N.y+.015,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1.3,closed:!1}),et);at.repeat.set(2,1),n.add(ut);for(const[N,j]of[[z,z+Ka],[z+ft.span-Za,z+ft.span]])n.add(new ht(yn(Ra(i,N,j+1),{aOff:a-.4,bOff:ft.inner+.3,aY:F=>F.y+.012,bY:F=>F.y+.012,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:F=>i.wrap(N+F)}),et));const qt=g(new Le({color:16054010}));for(const N of[ft.inner+.55,ft.fastLane+(ft.serviceLane-ft.fastLane)*.5,ft.outer-1.15])n.add(new ht(yn(Q,{aOff:N,bOff:N+.3,aY:j=>j.y+.03,bY:j=>j.y+.03,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1}),qt));for(let N=4;N<Q.length-4;N+=6){const j=Q[N],F=new ht(new Ie(.28,3.2),qt);F.position.set(j.pos.x+j.right.x*(ft.inner+ft.outer)*.5,j.pos.y+.03,j.pos.z+j.right.z*(ft.inner+ft.outer)*.5),F.rotation.x=-Math.PI/2,F.rotation.z=-Math.atan2(j.tangent.x,j.tangent.z),n.add(F)}const st=g(new It({color:14169131,flatShading:!0})),St=(N,j,F)=>{const it=new _e,mt=Math.max(1,N.length-1),At=new Rn(g(new Ft(Xc,Zr,1)),F,mt),ct=new Rn(g(new Ft(Xc+.16,.14,1)),st,mt),Ct=new we;for(let Ht=0;Ht<mt;Ht++){const Ut=N[Ht],he=N[Ht+1],oe=Ut.pos.x+Ut.right.x*j,ke=Ut.pos.z+Ut.right.z*j,Nn=he.pos.x+he.right.x*j,rn=he.pos.z+he.right.z*j,Qn=(Ut.pos.y+he.pos.y)*.5;Ct.position.set((oe+Nn)/2,Qn+Zr/2,(ke+rn)/2),Ct.rotation.set(0,Math.atan2(Nn-oe,rn-ke),0),Ct.scale.set(1,1,Math.hypot(Nn-oe,rn-ke)+.08),Ct.updateMatrix(),At.setMatrixAt(Ht,Ct.matrix),Ct.position.y=Qn+Zr+.07,Ct.updateMatrix(),ct.setMatrixAt(Ht,Ct.matrix)}return it.add(At,ct),it},Ot=g(new It({color:15002098,flatShading:!0}));n.add(St(Ra(i,z+Ka,z+ft.span-Za+1),ft.inner,Ot));const zt=ft.outer+8.5;for(let N=0;N<$c;N++){const j=Qo(ft,N,r),F=i.sample(j),it=gv(11.5,8);it.position.set(F.pos.x+F.right.x*zt,ye,F.pos.z+F.right.z*zt),it.rotation.y=Math.atan2(-F.right.x,-F.right.z),n.add(it)}const vt=new _e;{const N=i.sample(ft.boxIndex),j=g(new It({color:16763176,emissive:9063680,emissiveIntensity:.8,shininess:90})),F=g(new Le({color:16726832,side:Ce})),it=new _e,mt=new ht(new Tn(.12,.55,2.1,8,1,!0),g(new Le({color:16763176,transparent:!0,opacity:.3,side:Ce,depthWrite:!1})));mt.position.y=1.25,it.add(mt);const At=new ht(new ms(2.25,.24,8,24),j);At.rotation.x=Math.PI/2,At.position.y=.28,it.add(At);const ct=new ht(new ms(1.55,.1,6,24),F);ct.rotation.x=Math.PI/2,ct.position.y=.32,it.add(ct);const Ct=new ht(new ci(.9,1.9,6),j);Ct.rotation.x=Math.PI,Ct.position.y=3.25,it.add(Ct),vt.add(it);const Ht=document.createElement("canvas");Ht.width=256,Ht.height=64;const Ut=Ht.getContext("2d");Ut.fillStyle="#17100a",Ut.fillRect(0,0,256,64),Ut.strokeStyle="#ffc928",Ut.lineWidth=5,Ut.strokeRect(3,3,250,58),Ut.fillStyle="#fff4c2",Ut.font="bold 30px monospace",Ut.textAlign="center",Ut.textBaseline="middle",Ut.fillText("YOUR BOX",128,33);const he=g(new er(Ht));he.magFilter=Se,he.minFilter=Se,he.generateMipmaps=!1;const oe=new ht(new Ie(6.4,1.6),g(new Le({map:he,side:Ce,transparent:!0,depthWrite:!1})));oe.position.y=4.65,vt.add(oe),vt.position.set(N.pos.x+N.right.x*ft.serviceLane,N.pos.y+.15,N.pos.z+N.right.z*ft.serviceLane),vt.userData.baseY=N.pos.y+.15,vt.userData.spinner=it,vt.rotation.y=Math.atan2(-N.right.x,-N.right.z),vt.visible=!1,n.add(vt)}const ie={step:g(new It({color:10134450,flatShading:!0})),roof:g(new It({color:3818324,flatShading:!0})),crowd:g(new It({map:g(cv()),flatShading:!0,side:Ce}))};[.02,.07,.12,.17,.225,.28,.335,.39,.445,.5,.555,.61,.665,.72,.775,.83,.885,.94,.975].forEach((N,j)=>{const F=Math.floor(N*r),it=i.sample(F),mt=j===0,At=mt?76:40+j%3*7,ct=mt?6:4,Ct=a+(mt?23:27),Ht=j%2===0?[-1,1]:[1,-1];for(const Ut of Ht){const he=it.pos.x+it.right.x*Ut*Ct,oe=it.pos.z+it.right.z*Ut*Ct;let ke=!0;const Nn=Math.max(7,Math.ceil(At/5)),rn=ct*1.7+1.5,Qn=Math.max(3,Math.ceil(rn/3));for(let rr=0;rr<=Nn&&ke;rr++){const Al=(rr/Nn-.5)*At;for(let or=0;or<=Qn;or++){const Rl=-1.2+or/Qn*(rn+1.2),Sd=he+it.tangent.x*Al-it.right.x*Ut*Rl,Ed=oe+it.tangent.z*Al-it.right.z*Ut*Rl;if(Is(i,Sd,Ed)<a+9){ke=!1;break}}}if(!ke||!bi(i,he,oe,21,F,30))continue;const ar=mv(At,ct,ie);ar.position.set(he,ye,oe),ar.rotation.y=Math.atan2(-it.right.x*Ut,-it.right.z*Ut),n.add(ar);break}});const Zt=g(new Ft(1,1,1)),U=g(new It({color:11055293,flatShading:!0})),wt=g(new It({color:9081503,flatShading:!0}));for(const N of i.bridges){const j=Math.max(5,Math.round(17/i.spacing)),F=Math.round(N.ramp*.62);for(let it=-F;it<=F;it+=j){const mt=i.wrap(N.index+it),At=i.sample(mt),ct=At.pos,Ct=ct.y-ye;if(Ct<2.6||o[mt]-a<5)continue;const Ht=l(mt,a+9.5,1.4);for(const he of[-1,1]){const oe=new ht(Zt,U);oe.scale.set(1.6,Ct,1.6),oe.position.set(ct.x+At.right.x*he*Ht,ye+Ct/2,ct.z+At.right.z*he*Ht),oe.rotation.y=Math.atan2(At.tangent.x,At.tangent.z),n.add(oe)}const Ut=new ht(Zt,wt);Ut.scale.set(a*2+21,.75,1.5),Ut.position.set(ct.x,ct.y-.62,ct.z),Ut.rotation.y=Math.atan2(At.tangent.x,At.tangent.z),n.add(Ut)}}const Z=[16766023,16727425,3532799,11992893];for(let N=0;N<12;N++){const j=Math.floor((N+.5)/12*r),F=i.sample(j),it=a+12.4;for(const mt of N%2===0?[1,-1]:[-1,1]){const At=F.pos.x+F.right.x*mt*it,ct=F.pos.z+F.right.z*mt*it;if(!bi(i,At,ct,12,j,16))continue;const Ct=vv(Z[N%Z.length]);Ct.position.set(At,ye,ct),Ct.rotation.y=Math.atan2(-F.right.x*mt,-F.right.z*mt),n.add(Ct);break}}const nt=g(new Ft(.14,1.1,.14)),_t=g(new Ft(.09,.13,1)),Et=g(new It({color:10003636,flatShading:!0})),ne=Math.max(3,Math.round(7/i.spacing)),ve=[],Ue=[],jt=new we;for(let N=0;N<r;N+=ne){if(dn(ft,N,r)||o[N]-a<22)continue;const j=i.sample(N),F=i.sample(N+ne);for(const it of[-1,1]){const mt=l(N,a+13.5,2.2)*it,At=l(N+ne,a+13.5,2.2)*it,ct=j.pos.x+j.right.x*mt,Ct=j.pos.z+j.right.z*mt,Ht=F.pos.x+F.right.x*At,Ut=F.pos.z+F.right.z*At,he=Math.hypot(Ht-ct,Ut-Ct);if(!(he<2)){jt.position.set(ct,ye+.55,Ct),jt.rotation.set(0,Math.atan2(j.tangent.x,j.tangent.z),0),jt.scale.setScalar(1),jt.updateMatrix(),ve.push(jt.matrix.clone());for(const oe of[.42,.84])jt.position.set((ct+Ht)/2,ye+oe,(Ct+Ut)/2),jt.rotation.set(0,Math.atan2(Ht-ct,Ut-Ct),0),jt.scale.set(1,1,he+.12),jt.updateMatrix(),Ue.push(jt.matrix.clone())}}}if(ve.length){const N=new Rn(nt,Et,ve.length);ve.forEach((F,it)=>N.setMatrixAt(it,F)),n.add(N);const j=new Rn(_t,Et,Ue.length);Ue.forEach((F,it)=>j.setMatrixAt(it,F)),n.add(j)}const ze=g(new Tn(.62,.62,.42,8)),vn=g(new It({color:1776418,flatShading:!0})),Kn=[],an=new we,Dn=[...eh(i)].sort((N,j)=>j[1]-j[0]-(N[1]-N[0])).slice(0,12);for(const[N,j]of Dn){const F=Math.round((N+j)/2),it=i.sample(F).curvature>0?-1:1;for(let mt=0;mt<6;mt++){const At=i.wrap(N+Math.round((mt+.5)/5*(j-N))),ct=i.sample(At);if(o[At]-a<3)continue;const Ct=l(At,a+10.4,1.4);for(let Ht=0;Ht<3;Ht++)an.position.set(ct.pos.x+ct.right.x*it*Ct,ye+.21+Ht*.42,ct.pos.z+ct.right.z*it*Ct),an.rotation.set(0,0,0),an.scale.setScalar(1),an.updateMatrix(),Kn.push(an.matrix.clone())}}const Oi=["#e63b2e","#1e6bff","#22d3a5","#ffd23f","#c084fc","#f97316","#35e7ff"],Ys=g(new Ie(4.6,7)),Ks=g(new Ft(.46,.95,.34)),Fi=g(new Li(.22,6,4)),Zs=g(new Ft(.9,.55,.55)),ki=g(new It({color:14262379,flatShading:!0}));for(let N=0;N<$c;N++){const j=Qo(ft,N,r),F=i.sample(j),it=Oi[N%Oi.length],mt=Math.atan2(F.tangent.x,F.tangent.z),At=g(fv(it,`P${N+1}`)),ct=new _e;ct.position.set(F.pos.x+F.right.x*ft.serviceLane,F.pos.y+.04,F.pos.z+F.right.z*ft.serviceLane),ct.rotation.y=mt;const Ct=new ht(Ys,g(new Le({map:At,transparent:!0,depthWrite:!1})));Ct.rotation.x=-Math.PI/2,ct.add(Ct),n.add(ct);const Ht=g(new It({color:it,flatShading:!0})),Ut=g(new It({color:2765378,flatShading:!0}));for(let oe=0;oe<3;oe++){const ke=(oe-1)*1.9,Nn=ft.outer-2.6,rn=new ht(Ks,Ht);rn.position.set(F.pos.x+F.right.x*Nn+F.tangent.x*ke,F.pos.y+.48,F.pos.z+F.right.z*Nn+F.tangent.z*ke),rn.rotation.y=mt;const Qn=new ht(Fi,ki);Qn.position.set(rn.position.x,F.pos.y+1.16,rn.position.z),n.add(rn,Qn)}const he=new ht(Zs,Ut);he.position.set(F.pos.x+F.right.x*(ft.outer-3.2)-F.tangent.x*3.2,F.pos.y+.28,F.pos.z+F.right.z*(ft.outer-3.2)-F.tangent.z*3.2),he.rotation.y=mt,n.add(he);for(let oe=0;oe<3;oe++)an.position.set(F.pos.x+F.right.x*(ft.outer-3.2)+F.tangent.x*3.2,F.pos.y+.2+oe*.42,F.pos.z+F.right.z*(ft.outer-3.2)+F.tangent.z*3.2),an.rotation.set(0,0,0),an.updateMatrix(),Kn.push(an.matrix.clone())}if(Kn.length){const N=new Rn(ze,vn,Kn.length);Kn.forEach((j,F)=>N.setMatrixAt(F,j)),n.add(N)}const Bi=g(new It({color:5989751,flatShading:!0})),Zn=g(new It({color:2831170,flatShading:!0})),sr=g(new Le({color:1778736}));for(let N=0;N<7;N++){const j=Math.floor((N+.5)/7*r),F=i.sample(j),it=N%2===0?1:-1,mt=a+15.5,At=F.pos.x+F.right.x*it*mt,ct=F.pos.z+F.right.z*it*mt;if(!bi(i,At,ct,8,j,10))continue;const Ct=new _e;for(const he of[-1,1])for(const oe of[-1,1]){const ke=new ht(Zt,Bi);ke.scale.set(.34,9,.34),ke.position.set(he*1.05,4.5,oe*1.05),Ct.add(ke)}const Ht=new ht(Zt,Zn);Ht.scale.set(3.4,2.1,3.4),Ht.position.y=10,Ct.add(Ht);const Ut=new ht(Zt,sr);Ut.scale.set(.8,.8,.8),Ut.position.set(0,10,2.05),Ct.add(Ut),Ct.position.set(At,ye,ct),Ct.rotation.y=Math.atan2(-F.right.x*it,-F.right.z*it),n.add(Ct)}for(let N=0;N<5;N++){const j=i.wrap(Math.floor((.18+N*.15)*r));if(o[j]-a<3.5)continue;const F=i.sample(j);let it=!0;for(const Ht of[-1,1]){const Ut=F.pos.x+F.right.x*Ht*(a+1.4),he=F.pos.z+F.right.z*Ht*(a+1.4);bi(i,Ut,he,a+1.4,j,8)||(it=!1)}if(!it)continue;const mt=new _e;mt.position.set(F.pos.x,F.pos.y,F.pos.z),mt.rotation.y=Math.atan2(F.tangent.x,F.tangent.z);for(const Ht of[-(a+1.4),a+1.4]){const Ut=new ht(Zt,Zn);Ut.scale.set(.5,7.2,.5),Ut.position.set(Ht,3.6,0),mt.add(Ut)}const At=new ht(Zt,Zn);At.scale.set(a*2+3.2,.62,.62),At.position.y=7.2,mt.add(At);const ct=g(new It({map:jc(N+1),flatShading:!0})),Ct=new ht(new Ie(a*2+1.6,1.9),ct);Ct.position.set(0,6.15,.42),mt.add(Ct),n.add(mt)}const js=g(new It({color:15001839,flatShading:!0})),Js=g(new It({color:4882344,flatShading:!0,shininess:80}));for(let N=0;N<4;N++){const j=z+8+N*10,F=i.sample(j),it=F.pos.x+F.right.x*(ft.outer+22),mt=F.pos.z+F.right.z*(ft.outer+22);if(!bi(i,it,mt,13,j,30))continue;const At=new _e,ct=new ht(Zt,js);ct.scale.set(16,4.6,7),ct.position.y=2.3;const Ct=new ht(Zt,Js);Ct.scale.set(16.2,1.5,7.2),Ct.position.y=3.3;const Ht=new ht(Zt,Zn);Ht.scale.set(17,.5,8),Ht.position.y=5.05;const Ut=new ht(Zt,Bi);Ut.scale.set(17,.35,.3),Ut.position.set(0,5.6,4),At.add(ct,Ct,Ht,Ut),At.position.set(it,ye,mt),At.rotation.y=Math.atan2(-F.right.x,-F.right.z),n.add(At)}for(let N=0;N<6;N++){const j=z+6+N*11,F=i.sample(j),it=F.pos.x+F.right.x*(ft.outer+16),mt=F.pos.z+F.right.z*(ft.outer+16);if(!bi(i,it,mt,10,j,20))continue;const At=new _e,ct=new ht(Zt,js);ct.scale.set(7.5,2.6,2.6),ct.position.y=1.7;const Ct=new ht(Zt,Js);Ct.scale.set(2.2,2.1,2.5),Ct.position.set(4.4,1.3,0),At.add(ct,Ct),At.position.set(it,ye,mt),At.rotation.y=Math.atan2(-F.right.x,-F.right.z),n.add(At)}const b=[15088430,1993727,2282405,16765503].map(N=>g(new It({color:N,flatShading:!0,side:Ce})));let O=0,X=0;for(;O<10&&X<500;){X++;const N=Math.floor(Math.random()*r),j=i.sample(N),F=Math.random()<.5?1:-1,it=a+24+Math.random()*24,mt=j.pos.x+j.right.x*F*it,At=j.pos.z+j.right.z*F*it;if(!bi(i,mt,At,13,N,20)||Is(i,mt,At)<a+15)continue;const ct=new _e,Ct=new ht(new ci(4.4,2.6,4),b[O%b.length]);Ct.position.y=2.9,Ct.rotation.y=Math.PI/4,ct.add(Ct);for(const Ut of[-1,1])for(const he of[-1,1]){const oe=new ht(Zt,Bi);oe.scale.set(.16,2.4,.16),oe.position.set(Ut*2.6,1.2,he*2.6),ct.add(oe)}const Ht=new ht(Zt,Zn);Ht.scale.set(3.4,.9,1.6),Ht.position.set(0,.45,0),ct.add(Ht),ct.position.set(mt,ye,At),ct.rotation.y=Math.random()*Math.PI,n.add(ct),O++}const $=g(new Tn(.34,.48,3,5)),B=g(new ci(2.3,5.4,6)),ot=g(new It({color:5256479,flatShading:!0})),Mt=g(new It({color:e.id==="night"?1849898:e.ground==="sand"?5077562:3107636,flatShading:!0})),Rt=Math.max(1,Math.min(2.4,(u/1250)**2)),Pt=Math.round(340*Rt),kt=new Rn($,ot,Pt),Gt=new Rn(B,Mt,Pt),pt=new we;let se=0,ue=0;for(;se<Pt&&ue<7e3;){ue++;const N=(Math.random()-.5)*u,j=(Math.random()-.5)*u;if(Is(i,N,j)<26||bt(N,j,8))continue;const F=.7+Math.random()*1.3;pt.position.set(N,ye+1.5*F,j),pt.scale.setScalar(F),pt.rotation.y=Math.random()*Math.PI,pt.updateMatrix(),kt.setMatrixAt(se,pt.matrix),pt.position.y=ye+5.2*F,pt.updateMatrix(),Gt.setMatrixAt(se,pt.matrix),se++}kt.count=se,Gt.count=se,n.add(kt,Gt);const Me=g(new $a(2.6,0)),Xe=g(new It({color:e.id==="night"?2048048:e.ground==="sand"?6589502:3963452,flatShading:!0})),le=Math.round(170*Rt),Lt=new Rn(Me,Xe,le);let Re=0,ce=0;for(;Re<le&&ce<8e3;){ce++;const N=(Math.random()-.5)*u,j=(Math.random()-.5)*u;if(Is(i,N,j)<22||bt(N,j,8))continue;const F=.7+Math.random()*1.2;pt.position.set(N,ye+3.1*F,j),pt.scale.set(F*1.12,F*.92,F*1.12),pt.rotation.y=Math.random()*Math.PI,pt.updateMatrix(),Lt.setMatrixAt(Re++,pt.matrix)}Lt.count=Re,n.add(Lt);const en=g(new $a(1,0)),jn=g(new It({color:e.id==="night"?1585695:e.ground==="sand"?6060602:2908721,flatShading:!0})),Fe=Math.round(250*Rt),mi=new Rn(en,jn,Fe),Ee=g(new Ml(1,0)),An=g(new It({color:e.id==="night"?2765378:e.ground==="sand"?10123861:7304056,flatShading:!0})),gi=Math.round(110*Rt),Ge=new Rn(Ee,An,gi);let Jn=0,zi=0;for(ue=0;(Jn<Fe||zi<gi)&&ue<16e3;){ue++;const N=(Math.random()-.5)*u*.75,j=(Math.random()-.5)*u*.75;if(Is(i,N,j)<20||bt(N,j,6))continue;const F=.6+Math.random()*1.5,it=zi<gi&&Math.random()<.25;pt.position.set(N,ye+(it?.4:.5)*F,j),pt.scale.setScalar(it?F*1.5:F),pt.rotation.set(0,Math.random()*Math.PI,0),pt.updateMatrix(),it?Ge.setMatrixAt(zi++,pt.matrix):Jn<Fe&&mi.setMatrixAt(Jn++,pt.matrix)}mi.count=Jn,Ge.count=zi,n.add(mi,Ge);const Qs=g(new It({color:e.ground==="sand"?10254924:e.id==="night"?1320477:4158272,flatShading:!0}));for(let N=0;N<9;N++){const j=N/9*Math.PI*2+.4,F=Math.max(520,h+220)+N%3*80,it=32+N*17%42,mt=new ht(new ci(110+N*23%60,it,6),Qs);mt.position.set(Math.cos(j)*F,ye+it/2-6,Math.sin(j)*F),mt.rotation.y=j,n.add(mt)}const yd=g(new It({color:e.ground==="sand"?9068348:e.id==="night"?1055276:4874059,flatShading:!0,fog:!0}));for(let N=0;N<12;N++){const j=N/12*Math.PI*2+Math.random()*.3,F=Math.max(720,h+420)+Math.random()*260,it=110+Math.random()*180,mt=new ht(new ci(90+Math.random()*80,it,5),yd);mt.position.set(Math.cos(j)*F,ye+it/2-20,Math.sin(j)*F),mt.rotation.y=Math.random()*Math.PI,n.add(mt)}if(e.lights){const N=g(new It({color:2765378,flatShading:!0})),j=g(new Le({color:16770728})),F=g(new Tn(.16,.22,8.5,5)),it=g(new Li(.42,6,4));for(let mt=0;mt<32;mt++){const At=Math.floor(mt/32*r);if(dn(ft,At,r)||o[i.wrap(At)]-a<12.5)continue;const ct=i.sample(At),Ct=mt%2===0?1:-1,Ht=a+11.5,Ut=ct.pos.x+ct.right.x*Ct*Ht,he=ct.pos.z+ct.right.z*Ct*Ht,oe=new ht(F,N);oe.position.set(Ut,ye+4.25,he),n.add(oe);const ke=new ht(it,j);ke.position.set(Ut,ye+8.5,he),n.add(ke)}for(let mt=0;mt<5;mt++){const At=i.sample(Math.floor(mt/5*r)),ct=new Kg(16768168,55,90,2);ct.position.set(At.pos.x,At.pos.y+7,At.pos.z),n.add(ct)}}return{group:n,path:i,startLights:k,pitLane:ft,pitMarker:vt,dispose(){n.traverse(N=>{const j=N;j.geometry&&j.geometry.dispose();const F=j.material;Array.isArray(F)?F.forEach(it=>it.dispose()):F?.dispose()});for(const N of v)N.dispose()}}}function _v(s){const t=qs(s,90),e=s.count,n=e-78,i=e-n+24;let a=1/0;for(let r=0;r<=i;r++)a=Math.min(a,t[s.wrap(n+r)]);return a<s.halfWidth*2+8?{ok:!1,reason:"Another section of the circuit is too close to the start/finish straight for a pit lane. Redraw the loop with more room there."}:{ok:!0}}const Te={soft:{id:"soft",label:"SOFT",short:"S",color:"#ff3b3b",grip:1.12,wearRate:2.7,wetMul:.84,note:"QUICKEST · WEARS FASTEST"},medium:{id:"medium",label:"MEDIUM",short:"M",color:"#ffd447",grip:1,wearRate:1.2,wetMul:.86,note:"BALANCED PACE AND LIFE"},hard:{id:"hard",label:"HARD",short:"H",color:"#e8e8ee",grip:.935,wearRate:.6,wetMul:.86,note:"SLOWER · LASTS LONGEST"},inter:{id:"inter",label:"INTERMEDIATE",short:"I",color:"#39d353",grip:.93,wearRate:1.5,wetMul:1.02,note:"DAMP · THE RAIN COMPOUND"},wet:{id:"wet",label:"FULL WET",short:"W",color:"#3b7bff",grip:.86,wearRate:1.8,wetMul:1.14,note:"HEAVY RAIN · SLOW WHEN DRY"}},za=["soft","medium","hard","inter","wet"];function Mv(s,t){return t?s.wetMul:1}function yv(s,t){const e=Math.min(1,Math.max(0,t));return s.grip*(1-.3*e*e)}function Sv(s,t){const e=Math.min(1,Math.max(0,t));return 1-.04*s.wearRate*e}function cn(s){if(s==null||!isFinite(s)||s<=0)return"--:--.---";const t=Math.floor(s*1e3),e=t%1e3,n=Math.floor(t/1e3)%60;return`${Math.floor(t/6e4)}:${String(n).padStart(2,"0")}.${String(e).padStart(3,"0")}`}function zn(s,t,e,n,i,a,r){return{teamName:s,driverName:t,number:e,primary:n,secondary:i,accent:a,pattern:r}}const zs=[{name:"V. ROSSI",personality:"aggressive",number:"16",team:"Scuderia Rosso",livery:zn("Scuderia Rosso","V. ROSSI","16","#e0362c","#1a1012","#ffd447","stripes")},{name:"K. TANAKA",personality:"smooth",number:"23",team:"Scuderia Rosso",livery:zn("Scuderia Rosso","K. TANAKA","23","#f0f0f5","#c22a22","#1a1a22","twotone")},{name:"L. MOREAU",personality:"balanced",number:"4",team:"Azure GP",livery:zn("Azure GP","L. MOREAU","4","#2158e0","#0a1226","#7be0ff","swoop")},{name:"M. SILVA",personality:"defensive",number:"31",team:"Azure GP",livery:zn("Azure GP","M. SILVA","31","#0f1a3c","#2f7dff","#ffffff","block")},{name:"J. OKAFOR",personality:"aggressive",number:"11",team:"Verdant Racing",livery:zn("Verdant Racing","J. OKAFOR","11","#1fa564","#0a2418","#d9ff7a","swoop")},{name:"A. PETROV",personality:"smooth",number:"77",team:"Verdant Racing",livery:zn("Verdant Racing","A. PETROV","77","#b7e86b","#175c3a","#12200f","twotone")},{name:"S. NIELSEN",personality:"defensive",number:"3",team:"Solaris Motorsport",livery:zn("Solaris Motorsport","S. NIELSEN","3","#ffc02e","#26200f","#ff5c33","stripes")},{name:"D. HADDAD",personality:"opportunistic",number:"44",team:"Solaris Motorsport",livery:zn("Solaris Motorsport","D. HADDAD","44","#f2762c","#20222c","#ffe9b0","block")},{name:"T. BRANDT",personality:"balanced",number:"5",team:"Nightfall Racing",livery:zn("Nightfall Racing","T. BRANDT","5","#7a4ddb","#14101f","#ff5ce1","twotone")}],bl=[25,18,15,12,10,8,6,4,2,1],Xn="player";function Ni(s,t){return`ai:${s}|${t}`}function Ev(s){return bl[s-1]??0}function fd(s){const t=new Set,e=[];for(const n of s)!n||!n.id||t.has(n.id)||(t.add(n.id),e.push(n));return e}function tl(s){const t=fd([...Pi,...s]),e=t.filter(i=>i.builtin),n=t.filter(i=>!i.builtin).slice(0,4);return[...e,...n]}function bv(s,t,e){const n=e?fd(e):tl(s),i=n.length?n:tl([]),a=new Set,r=[];for(const l of zs){const c=Ni(l.name,l.team);a.has(c)||(a.add(c),r.push({key:c,name:l.name,team:l.team,number:l.number,points:0,isPlayer:!1,wins:0}))}r.push({key:Xn,name:t.driverName,team:t.teamName,number:t.number,points:0,isPlayer:!0,wins:0});const o={};for(const l of r)o[l.team]=0;return{season:i,round:0,drivers:r,constructors:o,complete:!1}}function Tl(s){const t={};for(const e of s)t[e.team]=(t[e.team]??0)+e.points;return t}function Tv(s){return s.retired||s.disqualified||s.finished===!1?!1:s.position>=1&&s.position<=bl.length}function wv(s,t){const e={...s,drivers:s.drivers.map(n=>({...n,wins:n.wins??0})),constructors:{...s.constructors}};for(const n of t){const i=n.isPlayer?e.drivers.find(r=>r.isPlayer):e.drivers.find(r=>r.key===Ni(n.name,n.team));if(!i||!Tv(n))continue;const a=Ev(n.position);i.points+=a,n.position===1&&(i.wins=(i.wins??0)+1)}return e.constructors=Tl(e.drivers),e.round=Math.min(e.season.length,e.round+1),e.complete=e.round>=e.season.length,e}function Ca(s,t){const e=s.drivers.map(a=>({...a,wins:a.wins??0})),n=e.find(a=>a.isPlayer||a.key===Xn);return!n||n.name!==t.driverName||n.team!==t.teamName||n.number!==t.number?(n?(n.key=Xn,n.name=t.driverName,n.team=t.teamName,n.number=t.number):e.push({key:Xn,name:t.driverName,team:t.teamName,number:t.number,points:0,isPlayer:!0,wins:0}),{...s,drivers:e,constructors:Tl(e)}):s}function nh(s){return[...s.drivers].sort((t,e)=>e.points-t.points||(e.wins??0)-(t.wins??0)||t.name.localeCompare(e.name))}function Av(s){return Object.entries(s.constructors).map(([t,e])=>({team:t,points:e})).sort((t,e)=>e.points-t.points||t.team.localeCompare(e.team))}function Rv(s){if(!Array.isArray(s))return null;const t=[];for(const e of s){if(!e||typeof e!="object")continue;const n=e.x,i=e.z;typeof n=="number"&&typeof i=="number"&&Number.isFinite(n)&&Number.isFinite(i)&&t.push({x:n,z:i})}return t.length>=3?t:null}function Cv(s,t){if(!s||typeof s!="object")return null;const e=s,n=Rv(e.points);if(!n)return null;const i={id:typeof e.id=="string"&&e.id?e.id:`season-round-${t+1}`,name:typeof e.name=="string"&&e.name?e.name.slice(0,28):`Round ${t+1}`,points:n,elevation:typeof e.elevation=="number"&&Number.isFinite(e.elevation)?e.elevation:.55,builtin:e.builtin===!0};return Array.isArray(e.banking)&&(i.banking=e.banking.filter(a=>typeof a=="number"&&Number.isFinite(a)).slice(0,64)),typeof e.width=="number"&&Number.isFinite(e.width)&&(i.width=e.width),(e.kerb==="redwhite"||e.kerb==="bluewhite"||e.kerb==="yellowblack")&&(i.kerb=e.kerb),i}function Pv(s){if(!s||typeof s!="object")return null;const t=s;if(!Array.isArray(t.season)||!Array.isArray(t.drivers))return null;const e=[];if(t.season.forEach((l,c)=>{const d=Cv(l,c);d&&e.push(d)}),!e.length)return null;const n=[],i=new Set;let a=!1;for(const l of t.drivers){if(!l||typeof l!="object")continue;const c=l,d=typeof c.name=="string"?c.name.slice(0,28):"",h=typeof c.team=="string"?c.team.slice(0,28):"";if(!d||!h)continue;const u=c.isPlayer===!0,f=u?Xn:typeof c.key=="string"&&c.key.startsWith("ai:")?c.key:Ni(d,h);i.has(f)||u&&a||(i.add(f),u&&(a=!0),n.push({key:f,name:d,team:h,number:typeof c.number=="string"?c.number.slice(0,2):"",points:typeof c.points=="number"&&Number.isFinite(c.points)&&c.points>=0?c.points:0,isPlayer:u,wins:typeof c.wins=="number"&&Number.isFinite(c.wins)&&c.wins>=0?Math.floor(c.wins):0}))}if(!n.length)return null;const r=typeof t.round=="number"&&Number.isFinite(t.round)?Math.floor(t.round):0,o=Math.max(0,Math.min(e.length,r));return{season:e,round:o,drivers:n,constructors:Tl(n),complete:o>=e.length}}function Lv(){const s=N1(Xo.champ,null);return Pv(s)}function Pa(s){try{return s?D1(Xo.champ,s):(localStorage.removeItem(Xo.champ),!0)}catch{return!1}}const Gs={arcade:{label:"ARCADE",rules:{penalties:!1,collisions:!1}},clean:{label:"CLEAN",rules:{penalties:!0,collisions:!1}},full:{label:"FULL",rules:{penalties:!0,collisions:!0}}};function Iv(s){for(const t of Object.keys(Gs)){const e=Gs[t].rules;if(e.penalties===s.penalties&&e.collisions===s.collisions)return t}return null}function Dv(s,t){const e=[],n=new Set;for(const r of s)n.has(r)||(n.add(r),e.push(r));const i=[],a=new Set;for(const r of t??[])!n.has(r)||a.has(r)||(a.add(r),i.push(r));for(const r of e)a.has(r)||(a.add(r),i.push(r));return i}function Nv(s,t,e){const n=e,i=(0-s+n)%n,a=(t-s+n)%n,r=a>n/2?a-n:a,o=a>0&&a<n/2&&i>0&&i<=a,l=[!1,!1];for(let c=0;c<2;c++){const h=(Math.floor((c+1)*n/3)-s+n)%n,u=(t-s+n)%n;l[c]=u>0&&u<n/2&&h>0&&h<=u}return{signed:r,crossedLine:o,crossedSectors:l}}function Uv(s,t){return s>t}function Ov(s,t){if(t)return{playerSlot:0,playerGrid:1,aiSlots:[]};const e=Math.max(0,Math.min(9,Math.round(s)-1)),n=[];for(let i=0;i<10;i++)i!==e&&n.push({slot:i,grid:i+1});return{playerSlot:e,playerGrid:e+1,aiSlots:n}}function Fv(s,t){const n=.82/(.0035*t*1.4*Math.max(10,s));return Math.max(1,Math.floor(n))}function kv(s,t,e,n,i){const a=Math.max(10,t/48),r=Fv(a,i),o=Math.max(1,s),l=r>=o?0:Math.ceil(o/r)-1;if(l===0)return{stintLaps:r,stops:0,pitLap:null,text:n&&(e==="soft"||e==="medium"||e==="hard")?"WRONG TYRES FOR THE WET · PIT FOR WETS EARLY":`NO STOP NEEDED · TYRES LAST ~${r} LAPS`};const c=Math.min(o-1,r);return{stintLaps:r,stops:l,pitLap:c,text:l===1?`1 STOP · PIT AFTER LAP ${c} · 1-5 PICKS NEW SET`:`${l} STOPS · PIT AFTER LAP ${c} · 1-5 PICKS NEW SET`}}function Bv(s,t,e,n,i,a,r,o){if(!t||!e)return s.offTimer=0,s.offProgress=null,s.wasOffTrack=!1,s.limitsCooldown=0,!1;if(s.limitsCooldown=Math.max(0,s.limitsCooldown-o),n)return s.wasOffTrack=!0,i>6&&(s.offTimer+=o,s.offProgress||(s.offProgress={progress:a,place:r})),!1;let l=!1;if(s.wasOffTrack&&s.offProgress&&s.offTimer>1.2){const c=s.offProgress.place-r,d=a-s.offProgress.progress;c>0&&d>4e-4&&s.limitsCooldown<=0&&(l=!0)}return s.offTimer=0,s.offProgress=null,s.wasOffTrack=!1,l}function ae(s){return s.replace(/[&<>"']/g,t=>{switch(t){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";default:return"&#39;"}})}function La(s){switch(s){case"time":return"TIME TRIAL";case"championship":return"CHAMPIONSHIP";case"practice":return"PRACTICE";case"qualifying":return"QUALIFYING";default:return"QUICK RACE"}}const zv={redwhite:"repeating-linear-gradient(90deg,#e02020 0 8px,#f4f4f4 8px 16px)",bluewhite:"repeating-linear-gradient(90deg,#1b52e0 0 8px,#f4f4f4 8px 16px)",yellowblack:"repeating-linear-gradient(90deg,#e8c11a 0 8px,#1a1a1a 8px 16px)"};class ss{root;toastEl;toastTimer;finishRunning=0;constructor(t){this.root=t,this.toastEl=document.createElement("div"),this.toastEl.className="ui-toast hidden"}clear(){this.root.innerHTML="",this.root.appendChild(this.toastEl),this.root.classList.remove("ui-active")}mount(t){this.root.innerHTML=t,this.root.appendChild(this.toastEl),this.root.classList.add("ui-active")}toast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.add("hidden"),1800)}home(t){this.mount(`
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
    `);const e={race:t.onRace,circuits:t.onCircuits,time:t.onTime,practice:t.onPractice,qualify:t.onQualify,champ:t.onChamp,garage:t.onGarage,draw:t.onDraw,settings:t.onSettings};this.root.querySelectorAll("[data-act]").forEach(n=>{const i=n.dataset.act;i&&e[i]&&n.addEventListener("click",e[i])})}tracks(t){const e=t.customs.map(a=>Ya(a)),n=(a,r)=>{const o=r?` · ${r.width}M · ${Cl[r.kerb]}`:"";return`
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
            <span class="mode-tag">${La(t.mode)}</span>
          </div>
          <div class="track-grid">
            ${t.presets.map(a=>n(a)).join("")}
            ${t.customs.map(a=>n(Ya(a),a)).join("")}
          </div>
          <div class="screen-actions">
            <button class="btn small" data-act="back">BACK</button>
            <button class="btn small primary" data-act="draw">DRAW NEW</button>
            <button class="btn small" data-act="export">EXPORT JSON</button>
            <label class="btn small filebtn">IMPORT JSON<input type="file" accept=".json,application/json" data-act="import" /></label>
          </div>
        </div>
      </div>
    `);const i=[...t.presets,...e];for(const a of Array.from(this.root.querySelectorAll("[data-thumb]"))){const r=a.dataset.thumb,o=i.find(l=>l.id===r);o&&this.renderThumb(a,o)}this.root.querySelectorAll("[data-pick]").forEach(a=>{a.addEventListener("click",r=>{if(r.target.closest("[data-del]"))return;const o=i.find(l=>l.id===a.dataset.pick);o&&t.onPick(o)})}),this.root.querySelectorAll("[data-del]").forEach(a=>{a.addEventListener("click",r=>{r.stopPropagation();const o=a.dataset.del;o&&t.onDelete(o)})}),this.root.querySelectorAll("[data-act]").forEach(a=>{const r=a.dataset.act;if(r==="back"&&a.addEventListener("click",t.onBack),r==="draw"&&a.addEventListener("click",t.onDraw),r==="export"&&a.addEventListener("click",t.onExport),r==="import"){const o=a;o.addEventListener("change",()=>{const l=o.files?.[0];l&&t.onImport(l)})}})}renderThumb(t,e){const n=t.getContext("2d");if(!n)return;const i=t.width,a=t.height;n.clearRect(0,0,i,a),n.fillStyle="#0a1220",n.fillRect(0,0,i,a),n.strokeStyle="rgba(53,231,255,0.07)",n.lineWidth=1;for(let p=0;p<i;p+=24)n.beginPath(),n.moveTo(p,0),n.lineTo(p,a),n.stroke();for(let p=0;p<a;p+=24)n.beginPath(),n.moveTo(0,p),n.lineTo(i,p),n.stroke();let r=1/0,o=-1/0,l=1/0,c=-1/0;for(const p of e.points)r=Math.min(r,p.x),o=Math.max(o,p.x),l=Math.min(l,p.z),c=Math.max(c,p.z);const d=18,h=Math.min((i-d*2)/(o-r||1),(a-d*2)/(c-l||1)),u=i/2-(r+o)/2*h,f=a/2-(l+c)/2*h,v=()=>{n.beginPath(),e.points.forEach((p,m)=>{const _=p.x*h+u,x=p.z*h+f;m===0?n.moveTo(_,x):n.lineTo(_,x)}),n.closePath()};v(),n.lineJoin="round",n.strokeStyle="rgba(0,0,0,0.7)",n.lineWidth=10,n.stroke(),v(),n.strokeStyle="#35e7ff",n.lineWidth=5,n.stroke(),v(),n.strokeStyle="#0a1220",n.lineWidth=2,n.stroke();const g=e.points[0];n.fillStyle="#ff3d81",n.fillRect(g.x*h+u-3,g.z*h+f-3,6,6)}briefing(t){let e=t.tyre;const n=t.weather==="wet",i=d=>kv(t.laps,t.trackLength,d,n,Te[d].wearRate).text;this.mount(`
      <div class="ui-screen briefing-screen">
        <div class="panel-wide briefing-panel">
          <div class="briefing-head">
            <div>
              <span class="mode-tag">${La(t.mode)}</span>
              <h2>${ae(t.track.name)}</h2>
              <div class="card-sub">${t.track.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"} · ${eo[t.difficulty]}</div>
            </div>
            <button class="btn primary brief-go" data-act="go">${t.mode==="qualifying"?"START QUALIFYING":t.mode==="practice"?"START PRACTICE":"LIGHTS OUT"}</button>
          </div>
          <div class="briefing-body">
            <canvas class="briefing-map" width="420" height="250" id="brief-map"></canvas>
            <div class="briefing-facts">
              <div class="fact"><span>LENGTH</span><b>${(t.trackLength/1e3).toFixed(2)} KM</b></div>
              <div class="fact"><span>LAPS</span><b>${t.laps}</b></div>
              <div class="fact"><span>WEATHER</span><b>${no[t.weather]}</b></div>
              <div class="fact"><span>TRACK</span><b>${n?"WET":"DRY"}</b></div>
              <div class="fact"><span>STRATEGY</span><b id="brief-strategy">${i(e)}</b></div>
            </div>
          </div>
          <div class="field-label">AVAILABLE TYRES · PICK YOUR STARTING SET</div>
          <div class="brief-tyres">
            ${za.map(d=>`<button class="brief-tyre${e===d?" active":""}" data-brief-tyre="${d}" style="--tyre:${Te[d].color}"><b>${Te[d].short}</b><span>${Te[d].label}</span><em>${Te[d].note}</em></button>`).join("")}
          </div>
          <div class="briefing-foot">
            <span class="card-sub">${t.mode==="qualifying"?"ENTER TO START · YOUR BEST LAP SETS THE STARTING GRID":"ENTER / LIGHTS OUT TO START · 1-5 CHANGES PIT TYRES DURING THE RACE"}</span>
            <button class="btn small" data-act="quit">BACK TO MENU</button>
          </div>
        </div>
      </div>
    `);const a=this.root.querySelector("#brief-map");a&&this.renderThumb(a,t.track);const r=d=>{e=d,this.root.querySelectorAll("[data-brief-tyre]").forEach(u=>{u.classList.toggle("active",u.dataset.briefTyre===d)});const h=this.root.querySelector("#brief-strategy");h&&(h.textContent=i(d)),t.onTyre(d)},o=d=>{if(d.code==="Enter"){d.preventDefault(),c();return}const h=["Digit1","Digit2","Digit3","Digit4","Digit5"].indexOf(d.code);h>=0&&r(za[h])},l=()=>window.removeEventListener("keydown",o),c=()=>{l(),t.onStart()};window.addEventListener("keydown",o),this.root.querySelectorAll("[data-brief-tyre]").forEach(d=>{d.addEventListener("click",()=>r(d.dataset.briefTyre))}),this.root.querySelector('[data-act="go"]')?.addEventListener("click",c),this.root.querySelector('[data-act="quit"]')?.addEventListener("click",()=>{l(),t.onQuit()})}setup(t){const e={...t.settings};let n=t.difficulty;const i=t.mode==="time"||t.mode==="qualifying",a=t.mode==="qualifying"?"START QUALIFYING":t.mode==="practice"?"START PRACTICE":"START RACE",r=["daylight","sunset","night","wet"],o=["redwhite","bluewhite","yellowblack"];this.mount(`
      <div class="ui-screen">
        <div class="panel-wide setup-panel">
          <div class="screen-head">
            <h2>RACE SETUP</h2>
            <span class="mode-tag">${La(t.mode)}</span>
          </div>
          <div class="setup-grid">
            <div class="setup-col">
              <div class="track-summary">
                <canvas class="thumb small-thumb" width="240" height="120" id="setup-thumb"></canvas>
                <div>
                  <div class="card-name">${ae(t.track.name)}</div>
                  <div class="card-sub">${t.track.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"}</div>
                  <div class="card-sub">BEST LAP ${cn(t.bestLap==null?null:t.bestLap/1e3)}</div>
                  <div class="card-sub teamline">${ae(t.livery.teamName)} · ${ae(t.livery.driverName)} · #${ae(t.livery.number)}</div>
                </div>
              </div>

              <div class="field-label">ENVIRONMENT / WEATHER</div>
              <div class="theme-grid">
                ${r.map(h=>`<button class="theme-card theme-${h}${h===e.theme?" active":""}" data-theme="${h}"><span>${no[h]}</span></button>`).join("")}
              </div>

              <div class="field-label">KERB STYLE</div>
              <div class="seg">
                ${o.map(h=>`<button class="segbtn${h===e.kerb?" active":""}" data-kerb="${h}"><i style="background:${zv[h]}"></i>${Cl[h]}</button>`).join("")}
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
                ${za.map(h=>`<button class="segbtn${e.tyre===h?" active":""}" data-tyre="${h}"><i class="tyredot" style="background:${Te[h].color}"></i>${Te[h].label}</button>`).join("")}
              </div>
              <div class="card-sub" id="tyre-note">${Te[e.tyre].note} · 1-5 IN RACE PICKS THE NEXT SET</div>

              <div class="field-label">DIFFICULTY</div>
              <div class="diff-row">
                ${["rookie","pro","ace"].map(h=>`<button class="diffbtn${h===n?" active":""}" data-diff="${h}">${eo[h]}</button>`).join("")}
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
    `);const l=this.root.querySelector("#setup-thumb");l&&this.renderThumb(l,t.track);const c=()=>t.onChange({...e},n);this.root.querySelectorAll("[data-theme]").forEach(h=>{h.addEventListener("click",()=>{e.theme=h.dataset.theme,this.root.querySelectorAll("[data-theme]").forEach(u=>u.classList.toggle("active",u===h)),c()})}),this.root.querySelectorAll("[data-kerb]").forEach(h=>{h.addEventListener("click",()=>{e.kerb=h.dataset.kerb,this.root.querySelectorAll("[data-kerb]").forEach(u=>u.classList.toggle("active",u===h)),c()})}),this.root.querySelectorAll("[data-range]").forEach(h=>{h.addEventListener("input",()=>{if(h.dataset.range==="width"){e.width=Number(h.value);const u=this.root.querySelector("#val-width");u&&(u.textContent=`${e.width} M`)}else if(h.dataset.range==="grid"){e.grid=Number(h.value);const u=this.root.querySelector("#val-grid");u&&(u.textContent=`P${e.grid} OF 10`)}else{e.laps=Number(h.value);const u=this.root.querySelector("#val-laps");u&&(u.textContent=`${e.laps} LAPS`)}c()})}),this.root.querySelectorAll("[data-tyre]").forEach(h=>{h.addEventListener("click",()=>{e.tyre=h.dataset.tyre,this.root.querySelectorAll("[data-tyre]").forEach(f=>f.classList.toggle("active",f===h));const u=this.root.querySelector("#tyre-note");u&&(u.textContent=`${Te[e.tyre].note} · 1·2·3 IN RACE PICKS THE NEXT SET`),c()})}),this.root.querySelectorAll("[data-diff]").forEach(h=>{h.addEventListener("click",()=>{n=h.dataset.diff,this.root.querySelectorAll("[data-diff]").forEach(f=>f.classList.toggle("active",f===h));const u=this.root.querySelector("#diff-note");u&&(u.textContent=this.diffNote(n)),c()})});const d={start:t.onStart,garage:t.onGarage,controls:t.onControls,back:t.onBack,qualify:()=>t.onQualify?.()};this.root.querySelectorAll("[data-act]").forEach(h=>{const u=h.dataset.act;u&&d[u]&&h.addEventListener("click",d[u])})}diffNote(t){return t==="rookie"?"AI eases off. Corner brake + grip assist enabled for you.":t==="ace"?"Maximum AI pace, sharper braking, no assist.":"Balanced AI pace with no driving assists."}garage(t){const e=t.livery;this.mount(`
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
                ${["stripes","swoop","twotone","block"].map(u=>`<button class="patternbtn${u===e.pattern?" active":""}" data-pattern="${u}">${bd[u]}</button>`).join("")}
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
    `);const n=this.root.querySelector("#g-team"),i=this.root.querySelector("#g-driver"),a=this.root.querySelector("#g-number"),r=this.root.querySelector("#g-primary"),o=this.root.querySelector("#g-secondary"),l=this.root.querySelector("#g-accent");let c=e.pattern;const d=()=>{const u=a.value.replace(/[^0-9]/g,"").slice(0,2)||"7";a.value=u,t.onChange({teamName:n.value.trim()||"Pixel Racing",driverName:(i.value.trim()||"YOU").toUpperCase(),number:u,primary:r.value,secondary:o.value,accent:l.value,pattern:c})};[n,i,a,r,o,l].forEach(u=>{u.addEventListener("input",d)}),this.root.querySelectorAll("[data-pattern]").forEach(u=>{u.addEventListener("click",()=>{c=u.dataset.pattern,this.root.querySelectorAll("[data-pattern]").forEach(f=>f.classList.toggle("active",f===u)),d()})});let h=t.autoRotate;this.root.querySelector('[data-act="zoom-in"]')?.addEventListener("click",()=>t.onZoom(-.15)),this.root.querySelector('[data-act="zoom-out"]')?.addEventListener("click",()=>t.onZoom(.15)),this.root.querySelector('[data-act="auto"]')?.addEventListener("click",u=>{h=!h;const f=u.currentTarget;f.classList.toggle("active",h),f.textContent=`TURNTABLE ${h?"ON":"OFF"}`,t.onAutoRotate(h)}),this.root.querySelectorAll('[data-act="back"]').forEach(u=>{u.addEventListener("click",t.onBack)})}draw(t){this.mount('<div class="ui-screen"><div class="panel-wide draw-panel"><div class="screen-head"><h2>DRAW A CIRCUIT</h2><span class="mode-tag">TRACK DESIGNER</span></div><div class="draw-wrap"><canvas id="draw-canvas" class="draw-canvas" width="900" height="520"></canvas><div class="draw-hint" id="draw-hint">DRAW A CLOSED LOOP · BRING THE END NEAR THE PINK START MARKER</div><div class="draw-error hidden" id="draw-error"></div></div><div class="draw-controls"><div class="draw-metric"><span class="field-label">AUTO LAP PREDICTION</span><b id="draw-len-val">— KM</b><small id="draw-len-note">ESTIMATED FROM THE DRAWN LINE</small></div><label class="field draw-control"><span class="field-label">TARGET LENGTH <b id="draw-length-val">AUTO</b></span><input class="range" type="range" min="1" max="8" step="0.05" value="3" id="draw-length" /><small id="draw-length-note">AUTO TARGET · MOVE THE SLIDER TO OVERRIDE</small></label><label class="field draw-control"><span class="field-label">SMOOTHNESS <b id="draw-smooth-val">58%</b></span><input class="range" type="range" min="0" max="100" step="1" value="58" id="draw-smooth" /><small>LOW PRESERVES SHARP TURNS · HIGH CLEANS POINTER WOBBLE</small></label><label class="field draw-control"><span class="field-label">TRACK WIDTH <b id="draw-width-val">14 M</b></span><input class="range" type="range" min="8" max="24" step="1" value="14" id="draw-width" /><small>SET THE TARMAC WIDTH BEFORE BUILDING</small></label></div><div class="draw-layout hidden" id="draw-layout"><div class="layout-head"><span class="field-label">CORNERS & DRS · DETECTED FROM THE BUILT LINE</span><b id="layout-len">0.00 KM</b></div><div class="corner-bank hidden" id="corner-bank-panel"><span class="field-label" id="corner-name">PICK A CORNER</span><input class="range" type="range" min="0" max="12" step="1" value="0" id="corner-bank" /><b id="corner-bank-val">0°</b></div><div class="drs-list" id="drs-list"></div></div><div class="draw-bar"><label class="field inline"><span class="field-label">CIRCUIT NAME</span><input class="textin" id="draw-name" maxlength="26" value="MY CIRCUIT" /></label><button class="btn small" data-act="clear">CLEAR</button><button class="btn small" data-act="cancel">BACK</button><button class="btn small primary" data-act="build">BUILD 3D CIRCUIT</button><button class="btn small primary hidden" data-act="save">SAVE CIRCUIT</button></div></div></div>');const e=this.root.querySelector("#draw-canvas"),n=e.getContext("2d"),i=this.root.querySelector("#draw-hint"),a=this.root.querySelector("#draw-error"),r=this.root.querySelector("#draw-len-val"),o=this.root.querySelector("#draw-len-note"),l=this.root.querySelector("#draw-length"),c=this.root.querySelector("#draw-length-val"),d=this.root.querySelector("#draw-length-note"),h=this.root.querySelector("#draw-smooth"),u=this.root.querySelector("#draw-smooth-val"),f=this.root.querySelector("#draw-width"),v=this.root.querySelector("#draw-width-val"),g=this.root.querySelector("#draw-layout"),p=this.root.querySelector("#corner-bank-panel"),m=this.root.querySelector("#corner-name"),_=this.root.querySelector("#corner-bank"),x=this.root.querySelector("#corner-bank-val"),y=this.root.querySelector("#drs-list"),C=this.root.querySelector("#layout-len"),A=this.root.querySelector('[data-act="build"]'),T=this.root.querySelector('[data-act="save"]');let R=[],W=[],M=!1,E=.58,H=14,D=0,z=3e3,K=!1,V=null,J=[],q=[],dt=[],rt=-1,xt=null,Yt=!1;const ft="custom-"+Date.now().toString(36)+"-"+Math.floor(Math.random()*1e6).toString(36),Q=P=>{let G=1/0,Y=-1/0,k=1/0,at=-1/0;for(const et of P)G=Math.min(G,et.x),Y=Math.max(Y,et.x),k=Math.min(k,et.z),at=Math.max(at,et.z);return{minX:G,maxX:Y,minZ:k,maxZ:at}};let tt=14;const bt=(P,G,Y)=>{const k=Math.max(1e-6,G.maxX-G.minX),at=Math.max(1e-6,G.maxZ-G.minZ),et=Math.max(1e-6,Y.maxX-Y.minX),ut=Math.max(1e-6,Y.maxZ-Y.minZ),qt=Math.min(et/k,ut/at),st=(G.minX+G.maxX)*.5,St=(G.minZ+G.maxZ)*.5,Ot=(Y.minX+Y.maxX)*.5,zt=(Y.minZ+Y.maxZ)*.5;return{x:Ot+(P.x-st)*qt,z:zt+(P.z-St)*qt}},yt=P=>{if(!R.length||!P.length){W=[];return}const G=Q(R),Y=Q(P),k=Math.max(1e-6,Y.maxX-Y.minX),at=Math.max(1e-6,Y.maxZ-Y.minZ),et=Math.min((G.maxX-G.minX)/k,(G.maxZ-G.minZ)/at);tt=Math.max(6,Math.min(40,H*et)),W=P.map(ut=>bt(ut,Y,G))},Bt=P=>{if(!R.length||!q.length){dt=[];return}const G=Q(R),Y=P.bounds();dt=q.map(k=>bt(P.samples[k.apex].pos,Y,G))},Dt=(P=!1)=>{V=null,P||(J=[],rt=-1),q=[],dt=[],xt=null,p.classList.add("hidden"),g.classList.add("hidden"),T.classList.add("hidden"),A.classList.remove("hidden"),A.textContent=P?"REBUILD 3D CIRCUIT":"BUILD 3D CIRCUIT",T.textContent="SAVE CIRCUIT"},Vt=(P,G,Y,k=!1,at=[])=>{P.length<2||(n.beginPath(),P.forEach((et,ut)=>{ut===0?n.moveTo(et.x,et.z):n.lineTo(et.x,et.z)}),k&&n.closePath(),n.strokeStyle=G,n.lineWidth=Y,n.lineJoin="round",n.lineCap="round",n.setLineDash(at),n.stroke(),n.setLineDash([]))},Kt=()=>{const P=e.width,G=e.height;n.fillStyle="#080d16",n.fillRect(0,0,P,G),n.strokeStyle="rgba(53,231,255,0.075)",n.lineWidth=1;for(let k=0;k<=P;k+=40)n.beginPath(),n.moveTo(k,0),n.lineTo(k,G),n.stroke();for(let k=0;k<=G;k+=40)n.beginPath(),n.moveTo(0,k),n.lineTo(P,k),n.stroke();n.strokeStyle="rgba(255,61,129,0.18)",n.setLineDash([5,7]),n.strokeRect(10,10,P-20,G-20),n.setLineDash([]);const Y=!M&&R.length>=8&&W.length>2;if(e.dataset.loopClosed=String(Y),R.length>1&&Vt(R,"rgba(155,184,206,0.42)",2.2,!1),Y?(Vt(W,"rgba(53,231,255,0.12)",tt+18,!0),Vt(W,"#152b3b",tt+8,!0),Vt(W,"rgba(73,172,204,0.9)",tt,!0),Vt(W,"rgba(230,251,255,0.92)",2,!0,[9,12])):R.length>1&&Vt(R,"#35e7ff",4,!1),R.length){const k=R[0];if(n.fillStyle="#ff3d81",n.beginPath(),n.arc(k.x,k.z,7,0,Math.PI*2),n.fill(),n.strokeStyle="#fff",n.lineWidth=2,n.stroke(),R.length>1&&!M){const at=R[R.length-1];n.setLineDash([6,6]),n.strokeStyle="rgba(255,61,129,0.9)",n.lineWidth=2,n.beginPath(),n.moveTo(at.x,at.z),n.lineTo(k.x,k.z),n.stroke(),n.setLineDash([])}}!M&&dt.length&&dt.forEach((k,at)=>{n.beginPath(),n.arc(k.x,k.z,14,0,Math.PI*2),n.fillStyle=at===rt?"#ff3d81":"#101a2c",n.fill(),n.lineWidth=2,n.strokeStyle="#ffffff",n.stroke(),n.fillStyle="#ffffff",n.font="bold 13px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(String(at+1),k.x,k.z+.5)})},ee=P=>{const G=P.count;if(y.innerHTML="",!P.drsZones.length){y.innerHTML='<div class="drs-item"><span>NO DRS · LENGTHEN A STRAIGHT</span></div>';return}for(const[Y,k]of P.drsZones.entries()){const at=(k.end-k.start+G)%G,et=Math.round(at*P.spacing/10)*10;y.insertAdjacentHTML("beforeend",'<div class="drs-item"><b>DRS '+(Y+1)+"</b> <span>T"+k.from+" → T"+k.to+"</span> <em>"+et+" M</em></div>")}},L=P=>{xt=P,C.textContent=(P.length/1e3).toFixed(2)+" KM · "+q.length+" CORNERS",ee(P),q[rt]?(p.classList.remove("hidden"),m.textContent="T"+(rt+1)+"  R "+Math.round(q[rt].radius)+"M  "+ss.bankDeg(J[rt]??0)+"° BANK",_.value=String(J[rt]??0),x.textContent=ss.bankDeg(J[rt]??0)+"°"):(p.classList.add("hidden"),m.textContent=q.length?"TAP A NUMBERED CORNER ON THE MAP":"NO CORNERS DETECTED",_.value="",x.textContent="—"),Kt()},de=()=>{const P=z/1e3;l.value=String(P),c.textContent=P.toFixed(2)+" KM",d.textContent=K?"MANUAL TARGET · AUTO PREDICTION REMAINS ABOVE":"AUTO TARGET · MOVE THE SLIDER TO OVERRIDE"},Wt=P=>{D=P,r.textContent=(P/1e3).toFixed(2)+" KM",o.textContent="ESTIMATED FROM YOUR SKETCH · ASPECT RATIO PRESERVED",K||(z=P),de()};let Jt=0;const Nt=(P=!1)=>{const G=performance.now();if(!P&&G-Jt<120){Kt();return}Jt=G;const Y={smoothness:E,width:H},k=Kr(R,"PREVIEW",0,ft,Y);if(!k.def){W=[],D=0,r.textContent="— KM",o.textContent=k.error??"KEEP DRAWING TO ESTIMATE THE LAP",K||(z=3e3,de()),P&&Kt();return}const at=vs(k.def.points,!0);Wt(at);const et=K?Kr(R,"PREVIEW",z,ft,Y):k;if(!et.def){W=[],P&&Kt();return}if(yt(et.def.points),P){const ut=new Zo(et.def.points,H/2,et.def.elevation,2,[],et.def.elevationProfile);q=ut.corners,Bt(ut),J.length!==q.length&&(J=q.map(qt=>Ko(qt.radius))),L(ut)}else Kt()},Tt=P=>{const G=e.getBoundingClientRect(),Y={x:(P.clientX-G.left)/G.width*e.width,z:(P.clientY-G.top)/G.height*e.height},k={x:Math.max(12,Math.min(e.width-12,Y.x)),z:Math.max(12,Math.min(e.height-12,Y.z))},at=R[R.length-1];at&&Math.hypot(at.x-k.x,at.z-k.z)<1.25||(R.push(k),Nt())};e.addEventListener("pointerdown",P=>{if(!M&&xt&&dt.length){const G=e.getBoundingClientRect(),Y=(P.clientX-G.left)/G.width*e.width,k=(P.clientY-G.top)/G.height*e.height;let at=-1,et=484;if(dt.forEach((ut,qt)=>{const st=ut.x-Y,St=ut.z-k,Ot=st*st+St*St;Ot<=et&&(et=Ot,at=qt)}),at>=0){Yt=!0,rt=at,L(xt),P.preventDefault();return}}M=!0,e.dataset.loopClosed="false",R=[],W=[],Dt(),a.classList.add("hidden");try{e.setPointerCapture(P.pointerId)}catch{}Tt(P)}),e.addEventListener("pointermove",P=>{M&&Tt(P)});const lt=()=>{if(Yt){Yt=!1;return}M&&(M=!1,R.length&&(Nt(!0),g.classList.remove("hidden"),i.textContent="SMOOTH THE LINE OR CHANGE WIDTH · TAP A NUMBERED CORNER TO BANK IT"))};e.addEventListener("pointerup",lt),e.addEventListener("pointercancel",lt),e.addEventListener("lostpointercapture",lt);const w=(P=!0)=>{(V||q.length)&&Dt(P),R.length>=8?Nt(!0):Kt()};h.addEventListener("input",()=>{E=Number(h.value)/100,u.textContent=h.value+"%",w(!0)}),l.addEventListener("input",()=>{K=!0,z=Math.max(1e3,Math.min(8e3,Number(l.value)*1e3)),de(),w(!0)}),f.addEventListener("input",()=>{H=Number(f.value),v.textContent=H+" M",w(!0)}),this.root.querySelector('[data-act="clear"]')?.addEventListener("click",()=>{R=[],W=[],J=[],a.classList.add("hidden"),Dt(),g.classList.add("hidden"),D=0,z=3e3,K=!1,r.textContent="— KM",o.textContent="ESTIMATED FROM THE DRAWN LINE",de(),e.dataset.loopClosed="false",i.textContent="DRAW A CLOSED LOOP · BRING THE END NEAR THE PINK START MARKER",Kt()}),this.root.querySelector('[data-act="cancel"]')?.addEventListener("click",t.onCancel);const S=()=>{const P=this.root.querySelector("#draw-name")?.value??"My Circuit",G=Kr(R,P,K?z:0,ft,{smoothness:E,width:H});if(G.error||!G.def)return a.textContent=G.error??"Could not build that loop.",a.classList.remove("hidden"),!1;a.classList.add("hidden");const Y=G.def,k=new Zo(Y.points,H/2,Y.elevation,2,[],Y.elevationProfile),at=_v(k);if(!at.ok)return V=null,a.textContent=at.reason??"Not enough room for a pit lane.",a.classList.remove("hidden"),!1;const et=$1(k.bridges.length);return et.ok?(q=k.corners,Bt(k),J=q.map((ut,qt)=>J[qt]??Ko(ut.radius)),Y.banking=J.slice(),V=Y,rt>=q.length&&(rt=-1),D<=0?Wt(k.length):de(),yt(Y.points),L(k),i.textContent="CIRCUIT BUILT · REVIEW THE SHAPE AND SAVE WHEN READY",!0):(V=null,a.textContent=et.reason??"A maximum of 2 overlaps is allowed.",a.classList.remove("hidden"),i.textContent="SIMPLIFY THE SKETCH · MAXIMUM 2 BRIDGE CROSSINGS",!1)};A.addEventListener("click",()=>{S()&&(A.classList.add("hidden"),T.classList.remove("hidden"),T.textContent="SAVE CIRCUIT")}),T.addEventListener("click",()=>{if(!V)return;const P=this.root.querySelector("#draw-name")?.value??"";V.name=P.trim().slice(0,28)||V.name,V.banking=J.slice(),t.onSave(V)}),_.addEventListener("input",()=>{q[rt]&&(J[rt]=Number(_.value),x.textContent=ss.bankDeg(J[rt])+"°",m.textContent="T"+(rt+1)+"  R "+Math.round(q[rt].radius)+"M  "+ss.bankDeg(J[rt])+"° BANK",V&&(V.banking=J.slice()))}),Kt()}results(t){const e=t.result,n=e.standings.find(u=>u.isPlayer),i=e.mode==="qualifying",a=i?"QUALIFYING CLASSIFICATION · BEST LAP SETS THE GRID":e.earlyFinalized?"EARLY FINALIZED · PROJECTED CLASSIFICATION · NO POINTS":e.provisional?"PROVISIONAL CLASSIFICATION · NO POINTS AWARDED":"FINAL CLASSIFICATION",r=e.standings[0]?.bestLap??null,o=e.standings.map(u=>`
        <tr class="${u.isPlayer?"me":""}">
          <td class="pos">P${u.position}${!i&&u.penalty>0&&u.positionBeforePenalty!==void 0&&u.positionBeforePenalty!==u.position?`<small class="pos-change">WAS P${u.positionBeforePenalty}</small>`:""}</td>
          <td><span class="dot" style="background:${this.teamColor(e,u)}"></span>${ae(u.name)}</td>
          <td class="team">${ae(u.team)}</td>
          ${i?`<td class="total">${u.bestLap!=null?cn(u.bestLap):"NO TIME"}</td>
          <td>${u.bestLap==null?"—":r!=null&&u.bestLap>r?`+${(u.bestLap-r).toFixed(3)}`:"POLE"}</td>`:`<td>${u.laps}</td>
          <td class="total">${u.totalTime!=null?`${u.finished?"":"~"}${cn(u.totalTime)}`:"DNF"}${u.penalty>0?`<em class="pen">+${u.penalty}S</em>`:""}</td>
          <td>${u.bestLap?cn(u.bestLap):"—"}</td>`}
          ${t.championship?`<td class="pts">${e.provisional?"—":`+${bl[u.position-1]??0}`}</td>`:""}
        </tr>`).join("");this.mount(`
      <div class="ui-screen">
        <div class="panel-wide results-panel">
          <div class="screen-head">
            <h2>${i?"QUALIFYING RESULT":e.mode==="practice"?"PRACTICE RESULT":"RACE RESULT"}</h2>
            <span class="mode-tag${e.provisional?" provisional":""}">${a} · ${La(e.mode)} · ${e.laps} LAPS</span>
          </div>
          <div class="result-hero">
            <div class="hero-pos">P${n?.position??1}</div>
            <div class="hero-meta">
              <div class="hero-title">${ae(e.trackName).toUpperCase()}</div>
              <div class="hero-sub">${ae(n?.team??"")} · FASTEST LAP ${e.fastestLap?`${ae(e.fastestLap.name)} ${cn(e.fastestLap.time)}`:"—"}</div>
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
                ${e.standings.map(u=>`<option value="${u.position}">${u.isPlayer?"YOU · ":""}${ae(u.name)}</option>`).join("")}
              </select>
            </div>
            <div id="stats-body"></div>
          </div>`}
          ${t.championship&&t.drivers&&!e.provisional?`<div class="champ-mini"><span>DRIVERS' STANDINGS</span>${t.drivers.slice(0,5).map((u,f)=>`<b>${f+1}. ${ae(u.name)} ${u.points}</b>`).join("")}</div>`:""}
          <div class="screen-actions">
            <button class="btn small" data-act="menu">MENU</button>
            ${i?"":'<button class="btn small" data-act="stats">RACE STATS</button>'}
            <button class="btn small" data-act="restart">${i?"RETRY QUALIFYING":"RESTART"}</button>
            <button class="btn primary" data-act="continue">${i?"START RACE":t.championship?"STANDINGS / NEXT ROUND":"CONTINUE"}</button>
          </div>
        </div>
      </div>
    `);const l=this.root.querySelector("#race-stats"),c=this.root.querySelector("#stats-body"),d=this.root.querySelector("#stats-driver"),h=()=>{const u=Number(d?.value??n?.position??1),f=e.standings.find(y=>y.position===u)??n??e.standings[0];if(!c||!f)return;const v=f.lapTimes.length?f.lapTimes.map((y,C)=>`<div class="stat-lap"><span>LAP ${C+1}</span><b>${cn(y)}</b></div>`).join(""):'<div class="card-sub">NO COMPLETED LAPS</div>',g=y=>y.map((C,A)=>`<span>S${A+1} ${C==null?"—":C.toFixed(3)}</span>`).join(""),p=f.pitStops.length?f.pitStops.map(y=>`<span>L${y.lap} ${Te[y.from].short}→${Te[y.to].short}</span>`).join(""):"<span>NO STOPS</span>",m=f.stints.map(y=>`<span>${Te[y.tyre].label} L${y.fromLap}–${y.toLap}</span>`).join(""),_=f.penalties.length?f.penalties.map(y=>`<span>+${y.seconds}S ${ae(y.reason)}</span>`).join(""):"<span>NONE</span>",x=f.positionsGained>0?`+${f.positionsGained}`:String(f.positionsGained);c.innerHTML=`
        <div class="stats-grid">
          <div class="stat-block"><h4>${ae(f.name)} · P${f.position}</h4>
            <div class="stat-line"><span>GRID</span><b>P${f.gridPosition}</b></div>
            <div class="stat-line"><span>POSITIONS GAINED</span><b>${x}</b></div>
            <div class="stat-line"><span>BEST LAP</span><b>${f.bestLap?cn(f.bestLap):"—"}</b></div>
            <div class="stat-line"><span>FASTEST LAP OF RACE</span><b>${e.fastestLap?`${ae(e.fastestLap.name)} ${cn(e.fastestLap.time)}`:"—"}</b></div>
            <div class="stat-line"><span>BEST SECTORS</span><b class="stat-sectors">${g(f.bestSectors)}</b></div>
            <div class="stat-line"><span>WORST SECTORS</span><b class="stat-sectors">${g(f.worstSectors)}</b></div>
          </div>
          <div class="stat-block"><h4>PIT STOPS</h4><div class="stat-tags">${p}</div>
            <h4>TYRE USAGE</h4><div class="stat-tags">${m}</div>
            <h4>PENALTIES</h4><div class="stat-tags">${_}</div>
          </div>
          <div class="stat-block"><h4>LAP BY LAP</h4><div class="stat-laps">${v}</div></div>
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
            ${t.drivers.map(a=>`<option value="${a.id}" ${a.id===t.selectedDriverId?"selected":""}>P${a.position} · ${a.isPlayer?"YOU · ":""}${ae(a.name)}${a.finished?" · FINISHED":""}</option>`).join("")}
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
    `);const e=this.root.querySelector("#spectate-confirm"),n=this.root.querySelector('[data-act="results"]'),i=this.root.querySelector("#spectate-driver");i?.addEventListener("change",()=>{const a=Number(i.value);Number.isFinite(a)&&t.onSelectDriver(a)}),this.root.querySelector('[data-act="driver-prev"]')?.addEventListener("click",t.onPreviousDriver),this.root.querySelector('[data-act="driver-next]')?.addEventListener("click",t.onNextDriver),n?.addEventListener("click",()=>{this.finishRunning>0?(e?.classList.remove("hidden"),n.classList.add("hidden")):t.onResults()}),this.root.querySelector('[data-act="wait"]')?.addEventListener("click",()=>{e?.classList.add("hidden"),n?.classList.remove("hidden")}),this.root.querySelector('[data-act="confirm-early"]')?.addEventListener("click",t.onFinalizeEarly)}setSpectateDrivers(t,e){const n=this.root.querySelector("#spectate-driver");if(!n||document.activeElement===n)return;const i=t.map(a=>[a.id,a.position,a.finished?1:0].join(":")).join("|");n.dataset.signature!==i&&(n.innerHTML=t.map(a=>`<option value="${a.id}">P${a.position} · ${a.isPlayer?"YOU · ":""}${ae(a.name)}${a.finished?" · FINISHED":""}</option>`).join(""),n.dataset.signature=i),e!==null&&n.value!==String(e)&&(n.value=String(e))}setFinishLive(t,e){typeof e=="number"&&(this.finishRunning=e);const n=this.root.querySelector("#finish-live");n&&n.textContent!==t&&(n.textContent=t)}teamColor(t,e){if(e.isPlayer)return"#ff3d81";const n=t.standings.findIndex(a=>a.name===e.name),i=["#ff5a3c","#f0f0f5","#2158e0","#2f7dff","#1fa564","#b7e86b","#ffc02e","#f2762c","#7a4ddb","#35e7ff"];return i[n%i.length]}championship(t){const e=t.drivers.map((a,r)=>`<tr class="${a.isPlayer?"me":""}"><td class="pos">${r+1}</td><td>${ae(a.name)}</td><td class="team">${ae(a.team)}</td><td class="pts">${a.points}</td><td>${a.wins??0}</td></tr>`).join(""),n=t.constructors.map((a,r)=>`<tr><td class="pos">${r+1}</td><td>${ae(a.team)}</td><td class="pts">${a.points}</td></tr>`).join(""),i=t.state.season.map((a,r)=>{const o=r<t.state.round?"done":r===t.state.round?"next":"upcoming";return`<div class="cal-row ${o}">
          <span class="cal-round">R${r+1}</span>
          <span class="cal-name">${ae(a.name)}</span>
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
    `),this.root.querySelector('[data-act="start"]')?.addEventListener("click",t.onStart),this.root.querySelector('[data-act="reset"]')?.addEventListener("click",t.onReset),this.root.querySelector('[data-act="back"]')?.addEventListener("click",t.onBack)}seasonBuilder(t){const e=[...t.presets,...t.customs],n=new Map(e.map(r=>[r.id,r]));let i=t.initial.map(r=>r.id).filter(r=>n.has(r));i.length||(i=e.map(r=>r.id));const a=()=>{const r=e.map(o=>{const l=i.indexOf(o.id),c=l>=0;return`<div class="cal-pick${c?" on":""}">
            <button class="btn small${c?" primary":""}" data-toggle="${ae(o.id)}">${c?`R${l+1}`:"+"}</button>
            <span class="cal-name">${ae(o.name)}</span>
            <span class="cal-tag">${o.builtin?"OFFICIAL":"CUSTOM"}</span>
            <button class="btn small" data-up="${ae(o.id)}" ${!c||l===0?"disabled":""}>↑</button>
            <button class="btn small" data-down="${ae(o.id)}" ${!c||l===i.length-1?"disabled":""}>↓</button>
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
      `),this.root.querySelectorAll("[data-toggle]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.toggle,c=i.indexOf(l);c>=0?i.splice(c,1):i.push(l),a()})}),this.root.querySelectorAll("[data-up]").forEach(o=>{o.addEventListener("click",()=>{const l=i.indexOf(o.dataset.up);l>0&&([i[l-1],i[l]]=[i[l],i[l-1]]),a()})}),this.root.querySelectorAll("[data-down]").forEach(o=>{o.addEventListener("click",()=>{const l=i.indexOf(o.dataset.down);l>=0&&l<i.length-1&&([i[l+1],i[l]]=[i[l],i[l+1]]),a()})}),this.root.querySelector('[data-act="cancel"]')?.addEventListener("click",t.onCancel),this.root.querySelector('[data-act="confirm"]')?.addEventListener("click",()=>{t.onConfirm(i.map(o=>n.get(o)).filter(Boolean))})};a()}settings(t){const e={...t.graphics},n={...t.audio},i={...t.controller},a=ks,r=Math.round(e.steer*100);this.mount(`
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
    `);const o=this.root.querySelector("[data-steer]"),l=this.root.querySelector("#val-steer");o?.addEventListener("input",()=>{const f=Number(o.value)/100;e.steer=f,l&&(l.textContent=`${Math.round(f*100)}%`),t.onSteer(f),t.onChange({...e})}),this.root.querySelectorAll("[data-res]").forEach(f=>{f.addEventListener("click",()=>{e.res=f.dataset.res,this.root.querySelectorAll("[data-res]").forEach(v=>{v.classList.toggle("active",v===f)}),t.onChange({...e})})}),this.bindOpt("crt",(f,v)=>{e.crt=v,t.onChange({...e})}),this.root.querySelectorAll("[data-audio]").forEach(f=>{f.addEventListener("input",()=>{const v=f.dataset.audio,g=Number(f.value)/100;n[v]=g;const p=this.root.querySelector(`#val-audio-${v}`);p&&(p.textContent=`${Math.round(g*100)}%`),t.onAudio({[v]:g})})});const c=this.root.querySelector("[data-mute]");c?.addEventListener("click",()=>{n.muted=!n.muted,c.classList.toggle("active",!n.muted);const f=c.querySelector("span");f&&(f.textContent=n.muted?"ON":"OFF"),t.onAudio({muted:n.muted})});const d=this.root.querySelector("[data-pad]");d?.addEventListener("click",()=>{i.enabled=!i.enabled,d.classList.toggle("active",i.enabled);const f=d.querySelector("span");f&&(f.textContent=i.enabled?"ON":"OFF"),t.onController({...i})});const h=this.root.querySelector("[data-pad-dead]");h?.addEventListener("input",()=>{i.deadzone=Number(h.value)/100;const f=this.root.querySelector("#val-pad-dead");f&&(f.textContent=`${Math.round(i.deadzone*100)}%`),t.onController({...i})});const u=this.root.querySelector("[data-pad-sens]");u?.addEventListener("input",()=>{i.sensitivity=Number(u.value)/100;const f=this.root.querySelector("#val-pad-sens");f&&(f.textContent=`${Math.round(i.sensitivity*100)}%`),t.onController({...i})}),this.root.querySelector('[data-act="back"]')?.addEventListener("click",t.onBack)}bindOpt(t,e){this.root.querySelectorAll(`[data-${t}]`).forEach(n=>{n.addEventListener("click",()=>{const i=!n.classList.contains("active");n.classList.toggle("active",i);const a=n.querySelector("span");a&&(a.textContent=i?"ON":"OFF"),e(n.dataset[t]??"",i)})})}pause(t){const e=Math.round(t.steer*100),n=Iv({penalties:t.penalties,collisions:t.collisions}),i=Object.keys(Gs);this.mount(`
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
            ${i.map(o=>`<button class="segbtn${n===o?" active":""}" data-rule-preset="${o}">${Gs[o].label}</button>`).join("")}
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
    `);const a=this.root.querySelector("[data-steer]"),r=this.root.querySelector("#val-steer");a?.addEventListener("input",()=>{const o=Number(a.value)/100;r&&(r.textContent=`${Math.round(o*100)}%`),t.onSteer(o)}),this.bindOpt("opt",(o,l)=>{o==="penalties"?t.onPenalties(l):o==="collisions"&&t.onCollisions(l)}),this.root.querySelectorAll("[data-rule-preset]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.rulePreset,c=Gs[l];c&&t.onRules({...c.rules})})}),this.root.querySelector('[data-act="resume"]')?.addEventListener("click",t.onResume),this.root.querySelector('[data-act="controls"]')?.addEventListener("click",t.onControls),this.root.querySelector('[data-act="restart"]')?.addEventListener("click",t.onRestart),this.root.querySelector('[data-act="quit"]')?.addEventListener("click",t.onQuit)}controls(t){const e={...t.keybinds};let n=null,i="",a=!1;const r=()=>{this.mount(`
        <div class="ui-screen">
          <div class="panel-narrow controls-panel">
            <div class="screen-head">
              <h2>CONTROLS</h2>
              <span class="mode-tag">KEYBOARD</span>
            </div>
            <div class="ctrl-grid">
              ${ls.map(l=>`
                <div class="ctrl-row">
                  <span class="ctrl-name">${Wo[l]}</span>
                  <button class="keybtn${n===l?" listening":""}" data-bind="${l}">
                    ${n===l?"PRESS A KEY":Pn(e[l])}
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
      `),this.root.querySelectorAll("[data-bind]").forEach(l=>{l.addEventListener("click",()=>{n=l.dataset.bind,i="",a=!1,r()})}),this.root.querySelector('[data-act="reset"]')?.addEventListener("click",()=>{Object.assign(e,nl),n=null,i="DEFAULTS RESTORED",a=!1,t.onChange({...e}),r()}),this.root.querySelector('[data-act="back"]')?.addEventListener("click",()=>{window.removeEventListener("keydown",o,!0),t.onBack()})},o=l=>{if(!n)return;if(l.preventDefault(),l.stopPropagation(),l.code==="Escape"){n=null,i="REBIND CANCELLED",a=!1,r();return}const c=n,d=Jg(c,l.code,e);if(!d.ok){i=d.reason??"KEY UNAVAILABLE",a=!0,r();return}e[c]=l.code,t.onChange({...e}),n=null,i=`${Wo[c]} → ${Pn(l.code)}`,a=!1,r()};window.addEventListener("keydown",o,!0),r()}static fmtKm(t){return`${t/1e3}`.padStart(4,"0").slice(0,4)+" KM"}static meterTag(t){return`${Math.round(t)} M`}static bankDeg(t){return t.toFixed(t%1?1:0)}static zoneTag(t,e){return`<span>T${t} → T${e}</span>`}}class Gv{constructor(t){this.canvas=t;const e=t.getContext("2d");if(!e)throw new Error("minimap 2d context unavailable");this.ctx=e,this.base=document.createElement("canvas"),this.base.width=t.width,this.base.height=t.height}canvas;ctx;base;scale=1;ox=0;oy=0;setPath(t){const e=this.canvas.width,n=this.canvas.height,i=t.bounds(),a=14,r=Math.max(1,i.maxX-i.minX),o=Math.max(1,i.maxZ-i.minZ);this.scale=Math.min((e-a*2)/r,(n-a*2)/o),this.ox=e/2-(i.minX+i.maxX)/2*this.scale,this.oy=n/2-(i.minZ+i.maxZ)/2*this.scale,this.base.width=e,this.base.height=n;const l=this.base.getContext("2d");l.clearRect(0,0,e,n),l.lineJoin="round",l.lineCap="round";const c=(f,v)=>{l.beginPath();for(let g=0;g<=t.count;g+=2){const p=t.sample(g),m=p.pos.x*this.scale+this.ox,_=p.pos.z*this.scale+this.oy;g===0?l.moveTo(m,_):l.lineTo(m,_)}l.closePath(),l.strokeStyle=v,l.lineWidth=f,l.stroke()};c(8,"rgba(0,0,0,0.55)"),c(5.5,"#33415a"),c(2.4,"#88a2c2");const d=t.sample(0),h=d.pos.x*this.scale+this.ox,u=d.pos.z*this.scale+this.oy;l.strokeStyle="#ffffff",l.lineWidth=2.5,l.beginPath(),l.moveTo(h-d.right.x*7,u-d.right.z*7),l.lineTo(h+d.right.x*7,u+d.right.z*7),l.stroke(),l.fillStyle="rgba(255,255,255,0.5)",l.fillRect(h-2,u-2,4,4)}draw(t){const e=this.canvas.width,n=this.canvas.height;this.ctx.clearRect(0,0,e,n),this.ctx.drawImage(this.base,0,0);for(const i of t){const a=i.x*this.scale+this.ox,r=i.z*this.scale+this.oy;i.isPlayer?(this.ctx.save(),this.ctx.translate(a,r),this.ctx.rotate(Math.atan2(Math.sin(i.yaw),Math.cos(i.yaw))),this.ctx.fillStyle="#ffffff",this.ctx.beginPath(),this.ctx.moveTo(0,-6),this.ctx.lineTo(4.5,5),this.ctx.lineTo(-4.5,5),this.ctx.closePath(),this.ctx.fill(),this.ctx.fillStyle="#ff3d81",this.ctx.beginPath(),this.ctx.moveTo(0,-3.5),this.ctx.lineTo(2.8,3),this.ctx.lineTo(-2.8,3),this.ctx.closePath(),this.ctx.fill(),this.ctx.restore()):(this.ctx.fillStyle=i.color,this.ctx.beginPath(),this.ctx.arc(a,r,2.6,0,Math.PI*2),this.ctx.fill(),this.ctx.strokeStyle="rgba(0,0,0,0.6)",this.ctx.lineWidth=1,this.ctx.stroke())}}}function Hv(s){return s.replace(/[&<>"']/g,t=>t==="&"?"&amp;":t==="<"?"&lt;":t===">"?"&gt;":t==='"'?"&quot;":"&#39;")}const Vv=5;function Wv(s){if(s<60)return s.toFixed(1);const t=Math.floor(s/60),e=s-t*60;return`${t}:${e.toFixed(1).padStart(4,"0")}`}class qv{root;els={};minimap;lights=[];lightsHost=null;tyreChips=new Map;lastTiming=null;lastCount="";toastTimer=0;extraBase="";constructor(t){this.root=t,this.root.classList.add("hud-root"),this.root.innerHTML=`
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
    `;const e=["h-pos","h-total","h-lap","h-time","h-best","h-sectors","h-mode","h-track","h-extra","h-warning","h-limits","h-flag","h-race-msg","h-countdown","h-gear","h-speed","h-ers","h-boost","h-tyre","h-tyrewear","h-tyrenext","h-pit","h-toast","h-help","h-pitbox","h-pit-box","h-pit-dist","h-pit-tyres","h-pit-hint","h-tower","h-tower-rows","h-air","h-air-label","h-air-tow","h-air-dirty"];for(const r of e){const o=this.root.querySelector(`#${r}`);o&&(this.els[r]=o)}const n=this.root.querySelector("#h-minimap");if(!n)throw new Error("minimap canvas missing");this.minimap=new Gv(n);const i=this.root.querySelector("#h-pit-tyres");i&&za.forEach((r,o)=>{const l=document.createElement("div");l.className="pchip",l.style.setProperty("--tyre",Te[r].color),l.innerHTML=`<b>${o+1}</b><span>${Te[r].short}</span><em>${Te[r].label}</em>`,i.appendChild(l),this.tyreChips.set(r,l)});const a=this.root.querySelector("#h-lights");if(this.lightsHost=a,a)for(let r=0;r<Vv;r++){const o=document.createElement("span");o.className="startlight",a.appendChild(o),this.lights.push(o)}this.root.classList.add("hidden")}setControls(t){const e=this.els["h-help"];e&&(e.textContent=`${Pn(t.throttle)} / ${Pn(t.brake)} DRIVE · ${Pn(t.left)} / ${Pn(t.right)} STEER · ${Pn(t.handbrake)} HANDBRAKE · ${Pn(t.ers)} ERS · 1-5 PIT TYRES · T TIMING · C CAMERA · M SOUND · R RESET · ESC PAUSE`)}setTrack(t,e,n,i){this.minimap.setPath(t),this.els["h-track"]&&(this.els["h-track"].textContent=e.toUpperCase()),this.els["h-mode"]&&(this.els["h-mode"].textContent=n),this.extraBase=i,this.els["h-extra"]&&(this.els["h-extra"].textContent=i)}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}toast(t){const e=this.els["h-toast"];e&&(e.textContent=t,e.classList.remove("hidden"),this.toastTimer=2)}tickToast(t){this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&this.els["h-toast"]?.classList.add("hidden"))}update(t){const e=(m,_)=>{const x=this.els[m];x&&x.textContent!==_&&(x.textContent=_)};e("h-pos",`P${t.position}`),e("h-total",`/ ${t.total}`),e("h-lap",`${Math.min(t.totalLaps,Math.max(1,t.lap))}/${t.totalLaps}`),e("h-time",cn(t.lapTime)),e("h-best",cn(t.bestLap)),e("h-speed",String(Math.round(t.speed))),e("h-gear",t.speed<1?"N":String(t.gear));const n=this.els["h-ers"];n&&(n.style.width=`${Math.round(t.ers*100)}%`,n.classList.toggle("active",t.boostActive),n.classList.toggle("low",t.ers<.2));const i=this.els["h-tyre"];i&&(i.textContent!==t.tyre.short&&(i.textContent=t.tyre.short),i.style.color=t.tyre.color);const a=this.els["h-tyrewear"];a&&(a.style.width=`${Math.round((1-t.tyreWear)*100)}%`,a.style.background=t.tyre.color,a.classList.toggle("worn",t.tyreWear>.72)),e("h-tyrenext",`NEXT ${t.nextTyre.short} · ${Math.round((1-t.tyreWear)*100)}% LIFE${t.stops?` · ${t.stops} STOP${t.stops>1?"S":""}`:""}`);const r=this.els["h-pit"];r&&(r.classList.toggle("hidden",!t.pitMessage),r.textContent!==t.pitMessage&&(r.textContent=t.pitMessage));const o=this.els["h-pitbox"];if(o&&(o.classList.toggle("hidden",!t.pit.inLane),t.pit.inLane)){e("h-pit-box",`BOX ${t.pit.box}`),e("h-pit-dist",t.pit.serving?"CREW":t.pit.atBox?"STOP":`${Math.round(t.pit.toBox)} M`);for(const[m,_]of this.tyreChips)_.classList.toggle("sel",m===t.nextTyre.id);e("h-pit-hint",t.pit.serving?"1-5 CHANGES TYRES":"AUTO STOP · 1-5 TYRES")}const l=this.els["h-sectors"];if(l){const m=l.querySelectorAll("span"),_=t.sectorSplits??t.sectors;for(let x=0;x<3;x++){const y=_[x],C=m[x];if(!C)continue;const A=`S${x+1} ${y==null?"--":y.toFixed(2)}`;C.textContent!==A&&(C.textContent=A);const T=t.sectorSplits?.[x]??null,R=t.sectorBest?.[x]??null,W=t.sessionSectorBest?.[x]??null,M=T!=null&&W!=null&&Math.abs(T-W)<5e-4,E=T!=null&&R!=null&&Math.abs(T-R)<5e-4;C.classList.toggle("sb",M),C.classList.toggle("pb",E&&!M),C.title=M?"SESSION BEST SECTOR":E?"PERSONAL BEST SECTOR":R!=null?`PERSONAL BEST ${R.toFixed(2)}`:""}}const c=this.els["h-tower"];if(c&&(c.classList.toggle("hidden",!t.showTiming),t.timing!==this.lastTiming)){this.lastTiming=t.timing;const m=this.els["h-tower-rows"];m&&(m.innerHTML=t.timing.map(_=>{const x=Te[_.tyre],y=_.finishTime!=null?cn(_.finishTime):_.position===1?"LEADER":_.lapped?`+${_.lapped}L`:_.gap!=null?`+${Wv(_.gap)}`:"—",C=_.penalty>0?`<em class="tower-pen">+${_.penalty}</em>`:"";return`<div class="tower-row${_.isPlayer?" me":""}"><span class="tower-pos">P${_.position}</span><span class="tower-name">${Hv(_.name)}${C}</span><span class="tower-gap">${y}</span><span class="tower-tyre" style="color:${x.color}">${x.short}</span></div>`}).join(""))}const d=this.els["h-warning"];d&&d.classList.toggle("hidden",!t.wrongWay);const h=this.els["h-limits"];h&&h.classList.toggle("hidden",!t.limitsWarning);const u=this.els["h-race-msg"];if(u){const m=t.raceMessage||"";u.classList.toggle("hidden",!m),u.textContent!==m&&(u.textContent=m)}const f=this.els["h-flag"];if(f){const m=t.flag==="red",_=t.flag==="yellow"||t.flag==="double-yellow",x=t.flag==="vsc",y=t.scPhase==="ending",C=m||_||x||y||t.blueFlag;f.classList.toggle("hidden",!C),f.classList.toggle("yellow",!m&&_),f.classList.toggle("red",m),f.classList.toggle("blue",!m&&!_&&t.blueFlag),f.classList.toggle("sc",!m&&(t.scActive||x||y)&&!t.blueFlag);const A=m?t.phase==="suspended"?"RED FLAG · RACE SUSPENDED":"RED FLAG":y?"SAFETY CAR IN · NO OVERTAKING UNTIL THE LINE":t.scActive?t.scPhase==="in-lap"?"SAFETY CAR · IN THIS LAP":"SAFETY CAR · NO OVERTAKING":x?"VIRTUAL SAFETY CAR · STAY UNDER THE LIMIT":t.blueFlag&&!_?"BLUE FLAG · LET LEADER THROUGH":t.flag==="double-yellow"?`DOUBLE YELLOW · SECTOR ${t.flagSector}`:t.flag==="yellow"?`YELLOW · SECTOR ${t.flagSector}`:"";f.textContent!==A&&(f.textContent=A)}const v=this.els["h-air"];if(v){const m=Math.max(0,Math.min(1,t.tow)),_=Math.max(0,Math.min(1,t.dirtyAir)),x=this.els["h-air-tow"],y=this.els["h-air-dirty"];x&&(x.style.width=`${Math.round(m*50)}%`),y&&(y.style.width=`${Math.round(_*50)}%`),v.classList.toggle("active",Math.max(m,_)>.06),v.classList.toggle("tow",m>_+.06),v.classList.toggle("dirty",_>m+.06);const C=this.els["h-air-label"];if(C){const A=_>m+.06?`DIRTY AIR ${Math.round(_*100)}%`:m>_+.06?`SLIPSTREAM ${Math.round(m*100)}%`:m>.06?"IN THE WAKE":"CLEAN AIR";C.textContent!==A&&(C.textContent=A)}}const g=this.els["h-countdown"];if(g){const m=t.phase==="countdown";if(g.classList.toggle("hidden",!m),m){const _=t.countdown>0?String(Math.ceil(t.countdown)):"GO";_!==this.lastCount&&(g.textContent=_,this.lastCount=_,g.classList.remove("pop"),g.offsetWidth,g.classList.add("pop"))}else this.lastCount=""}this.lightsHost?.classList.toggle("hidden",t.phase!=="countdown"),this.lights.forEach((m,_)=>{m.classList.toggle("on",t.phase==="countdown"&&_<t.lightsOn)});const p=this.els["h-extra"];p&&(p.textContent=t.offTrack?"OFF TRACK":t.penalty>0?`PENALTY +${t.penalty}S`:t.message||this.extraBase),this.minimap.draw(t.cars)}}const jr=.35,ih=.41;function Ga(s){const t=new _e,e=new _e;t.add(e);let n=Qc(s);const i=new It({map:n,flatShading:!0,shininess:60,specular:5592422}),a=new It({color:s.secondary,flatShading:!0}),r=new It({color:s.accent,flatShading:!0,emissive:new $t(s.accent).multiplyScalar(.18)}),o=new It({color:1315866,flatShading:!0}),l=new It({color:2302764,flatShading:!0,shininess:40}),c=new It({color:1315864,flatShading:!0,shininess:8}),d=new It({color:s.accent,flatShading:!0,emissive:new $t(s.accent).multiplyScalar(.25)}),h=new It({color:15790325,flatShading:!0}),u=new It({color:1778736,flatShading:!0,shininess:100}),f=[i,a,r,o,l,c,d,h,u],v=[],g=(D,z,K,V)=>{v.push(D);const J=new ht(D,z);return J.position.set(...K),V&&J.rotation.set(...V),e.add(J),J};g(new Ft(1.55,.1,4.4),l,[0,.3,-.1]),g(new Ft(.95,.42,2.4),i,[0,.57,.2]),g(new Ft(.5,.28,1.55),i,[0,.55,1.85]),g(new ci(.24,.62,4),a,[0,.52,2.72],[Math.PI/2,Math.PI/4,0]),g(new Ft(2,.06,.52),l,[0,.24,2.3]),g(new Ft(1.78,.05,.28),r,[0,.33,2.52]),g(new Ft(.06,.32,.66),r,[.97,.28,2.4]),g(new Ft(.06,.32,.66),r,[-.97,.28,2.4]),g(new Ft(.46,.4,1.6),i,[.63,.55,-.1]),g(new Ft(.46,.4,1.6),i,[-.63,.55,-.1]),g(new Ft(.4,.28,.16),o,[.63,.6,.72]),g(new Ft(.4,.28,.16),o,[-.63,.6,.72]),g(new Ft(.56,.5,1.6),i,[0,.74,-.95]),g(new Ft(.4,.3,.44),o,[0,1.02,-.36]),g(new Ft(.06,.34,1.05),r,[0,1.06,-1.35]);const p=new ms(.38,.05,4,10,Math.PI*1.4);g(p,l,[0,1.02,.12],[-Math.PI/2,0,.5]),g(new Ft(.07,.34,.07),l,[0,.86,.58]),g(new Ft(.6,.18,.55),o,[0,.82,.28]),g(new Li(.235,8,5),h,[0,.94,.3]),g(new Ft(.28,.08,.14),u,[0,.96,.49]),g(new Ft(1.42,.06,.44),a,[0,1.18,-2]),g(new Ft(1.3,.05,.26),r,[0,1.3,-1.98]),g(new Ft(.05,.52,.56),i,[.72,1.05,-2]),g(new Ft(.05,.52,.56),i,[-.72,1.05,-2]),g(new Ft(1.05,.05,.24),l,[0,.66,-2.06]),g(new Ft(1.15,.18,.4),o,[0,.32,-2.24]),g(new Ft(.12,.06,.06),r,[.34,.94,.62]),g(new Ft(.12,.06,.06),r,[-.34,.94,.62]);let m=th(s.number);const _=new Le({map:m,transparent:!0,depthWrite:!1});f.push(_);const x=new Ie(.34,.34);v.push(x);for(const D of[1,-1]){const z=new ht(x,_);z.position.set(D*.285,.82,-.9),z.rotation.y=D*Math.PI*.5,e.add(z)}const y=[],C=[],A=(D,z,K,V,J)=>{const q=new _e;q.position.set(D,K,z),t.add(q);const dt=new _e;q.add(dt);const rt=new Tn(K,K,V,10);v.push(rt);const xt=new ht(rt,c);xt.rotation.z=Math.PI/2,dt.add(xt);const Yt=new Tn(K*.56,K*.56,V+.02,8);v.push(Yt);const ft=new ht(Yt,d);ft.rotation.z=Math.PI/2,dt.add(ft),J&&y.push(q),C.push(dt)};A(.88,1.55,jr,.32,!0),A(-.88,1.55,jr,.32,!0),A(.9,-1.6,ih,.44,!1),A(-.9,-1.6,ih,.44,!1);for(const D of[1,-1])g(new Ft(.4,.04,.04),l,[D*.66,.42,1.55],[0,0,D*.2]),g(new Ft(.4,.04,.04),l,[D*.66,.42,-1.6],[0,0,D*.2]);const T=(()=>{const D=document.createElement("canvas");D.width=D.height=32;const z=D.getContext("2d"),K=z.createRadialGradient(16,16,2,16,16,16);K.addColorStop(0,"rgba(0,0,0,0.55)"),K.addColorStop(1,"rgba(0,0,0,0)"),z.fillStyle=K,z.fillRect(0,0,32,32);const V=new er(D);return V.magFilter=Se,V.minFilter=Se,V.generateMipmaps=!1,V})(),R=new Le({map:T,transparent:!0,depthWrite:!1}),W=new Ie(3.2,6.2);v.push(W);const M=new ht(W,R);return M.rotation.x=-Math.PI/2,M.position.y=.03,t.add(M),{group:t,frontSteer:y,wheelSpins:C,setLivery:D=>{n.dispose(),n=Qc(D),i.map=n,i.needsUpdate=!0,a.color.set(D.secondary),r.color.set(D.accent),r.emissive.set(D.accent).multiplyScalar(.18),d.color.set(D.accent),d.emissive.set(D.accent).multiplyScalar(.25),m.dispose(),m=th(D.number),_.map=m,_.needsUpdate=!0},setGhost:D=>{for(const z of f)z.transparent=D,z.opacity=D?.35:1,z.depthWrite=!D,z.needsUpdate=!0;M.visible=!D},wheelRadius:jr,dispose(){for(const D of v)D.dispose();for(const D of f)D.dispose();i.map?.dispose(),_.map?.dispose(),_.dispose(),R.dispose(),T.dispose()}}}class Xv{scene=new xl;camera;car;turntable=new _e;time=0;autoRotate=!0;zoom=1;dragging=!1;lastPointerX=0;basePos=new I(4.6,2.9,7.6);lookTarget=new I(0,.85,0);constructor(t){this.scene.background=new $t(461588),this.camera=new Je(48,16/9,.1,120),this.camera.position.copy(this.basePos),this.camera.lookAt(this.lookTarget);const e=new Jh(8300799,658968,1.1);this.scene.add(e),this.scene.add(new td(3359846,.9));const n=new Ba(16770760,2.2);n.position.set(6,9,5),this.scene.add(n);const i=new Ba(3532799,1.6);i.position.set(-7,4,-6),this.scene.add(i);const a=new Ba(16727425,1.2);a.position.set(3,2,-8),this.scene.add(a);const r=Ze(64),o=r.getContext("2d");o.fillStyle="#0b1220",o.fillRect(0,0,64,64),o.strokeStyle="rgba(53,231,255,0.35)",o.lineWidth=1,o.strokeRect(.5,.5,63,63),o.strokeStyle="rgba(53,231,255,0.1)";for(let m=16;m<64;m+=16)o.beginPath(),o.moveTo(m,0),o.lineTo(m,64),o.stroke(),o.beginPath(),o.moveTo(0,m),o.lineTo(64,m),o.stroke();const l=je(r);l.repeat.set(24,24);const c=new ht(new Ie(60,60),new It({map:l,color:8366280}));c.rotation.x=-Math.PI/2,c.position.y=-.02,this.scene.add(c);const d=new ht(new Tn(4.6,5,.36,24),new It({color:1252396,flatShading:!0,shininess:60}));d.position.y=.05,this.scene.add(d);const h=new ht(new ms(4.7,.07,4,28),new Le({color:3532799}));h.rotation.x=-Math.PI/2,h.position.y=.25,this.scene.add(h),[3532799,16727425,10354524].forEach((m,_)=>{const x=new ht(new Ft(.16,9,.16),new Le({color:m}));x.position.set(-9+_*9,4.2,-10),this.scene.add(x)}),this.car=Ga(t),this.car.group.scale.setScalar(1.75),this.car.group.position.y=.15,this.turntable.add(this.car.group),this.scene.add(this.turntable),this.turntable.rotation.y=-.6;const f=document.createElement("canvas");f.width=256,f.height=64;const v=f.getContext("2d");v.fillStyle="#070b14",v.fillRect(0,0,256,64),v.fillStyle="#35e7ff",v.font="bold 30px monospace",v.textAlign="center",v.textBaseline="middle",v.fillText("APEX PIXELS F1",128,34);const g=new er(f);g.magFilter=Se,g.minFilter=Se,g.generateMipmaps=!1;const p=new ht(new Ie(11,2.75),new Le({map:g}));p.position.set(0,3.3,-11),this.scene.add(p)}setLivery(t){this.car.setLivery(t)}setAutoRotate(t){this.autoRotate=t}get isAutoRotating(){return this.autoRotate}setZoom(t){this.zoom=Math.max(.55,Math.min(1.8,t));const e=this.basePos.clone().sub(this.lookTarget).multiplyScalar(this.zoom);this.camera.position.copy(this.lookTarget).add(e),this.camera.lookAt(this.lookTarget)}zoomBy(t){this.setZoom(this.zoom+t)}rotateBy(t){this.turntable.rotation.y+=t}attachControls(t,e){t.addEventListener("pointerdown",i=>{if(!(!e()||i.button>0)){this.dragging=!0,this.lastPointerX=i.clientX;try{t.setPointerCapture(i.pointerId)}catch{}}}),t.addEventListener("pointermove",i=>{if(!this.dragging||!e())return;const a=i.clientX-this.lastPointerX;this.lastPointerX=i.clientX,this.rotateBy(a*.012)});const n=()=>{this.dragging=!1};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",i=>{e()&&(i.preventDefault(),this.zoomBy(i.deltaY>0?.12:-.12))},{passive:!1})}update(t){this.time+=t,this.autoRotate&&!this.dragging&&(this.turntable.rotation.y+=t*.4),this.turntable.position.y=Math.sin(this.time*.8)*.015}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}}const $v=2.8,Yv=8.5,Kv=24,sh=55,Zv=.86;function jv(s,t){const e=s.count;if(e<2||s.length<=0||s.spacing<=0)return[];const n=new Float64Array(e);for(let d=0;d<e;d++){const h=Math.abs(s.sample(d).curvature),u=h>1e-5?Math.sqrt(9.81*$v/h):sh;n[d]=Math.max(Kv,Math.min(sh,u))*Zv}for(let d=0;d<2;d++)for(let h=e-1;h>=0;h--){const u=(h+1)%e,f=Math.sqrt(n[u]*n[u]+2*Yv*s.spacing);n[h]=Math.min(n[h],f)}const i=new Float64Array(e+1);for(let d=0;d<e;d++){const h=(d+1)%e,u=Math.max(1,(n[d]+n[h])*.5);i[d+1]=i[d]+s.spacing/u}const a=i[e],r=typeof t=="number"&&Number.isFinite(t)&&t>0?t/a:1,o=Math.max(1,Math.floor(e/1600)),l=[];for(let d=0;d<e;d+=o){const h=s.sample(d);l.push({t:i[d]*r,x:h.pos.x,y:h.pos.y,z:h.pos.z,yaw:s.yawAt(d)})}const c=s.sample(0);return l.push({t:a*r,x:c.pos.x,y:c.pos.y,z:c.pos.z,yaw:s.yawAt(0)}),l}const Jv={daylight:{id:"daylight",name:"Daylight GP",sky:7976680,fog:10472426,fogDensity:.0016,hemiSky:12575999,hemiGround:4872762,hemiIntensity:1.05,sunColor:16774102,sunIntensity:2.1,sunPos:[180,260,120],ambient:8425640,ambientIntensity:.5,ground:"grass",wet:!1,grip:1,lights:!1,rain:!1,kerbGlow:0,sunDisc:16774084},sunset:{id:"sunset",name:"Sunset Desert",sky:15764043,fog:14252626,fogDensity:.0021,hemiSky:16757370,hemiGround:6964006,hemiIntensity:.9,sunColor:16761466,sunIntensity:2.3,sunPos:[-260,110,-160],ambient:11037258,ambientIntensity:.55,ground:"sand",wet:!1,grip:1,lights:!1,rain:!1,kerbGlow:.05,sunDisc:16767392},night:{id:"night",name:"Night Street",sky:593182,fog:857128,fogDensity:.0032,hemiSky:3361402,hemiGround:658968,hemiIntensity:.7,sunColor:10467583,sunIntensity:.7,sunPos:[-120,220,90],ambient:2767462,ambientIntensity:.6,ground:"grass",wet:!1,grip:1,lights:!0,rain:!1,kerbGlow:.55,sunDisc:14674175},wet:{id:"wet",name:"Wet Rain",sky:5925500,fog:6583434,fogDensity:.0042,hemiSky:11058383,hemiGround:3358794,hemiIntensity:1,sunColor:14082798,sunIntensity:.85,sunPos:[60,180,40],ambient:8031908,ambientIntensity:.7,ground:"grass",wet:!0,grip:.78,lights:!1,rain:!0,kerbGlow:.08,sunDisc:13622246}};function Qv(){const t=new Float32Array(4200),e=new Float32Array(1400);for(let o=0;o<1400;o++)t[o*3]=(Math.random()-.5)*90,t[o*3+1]=Math.random()*45,t[o*3+2]=(Math.random()-.5)*90,e[o]=26+Math.random()*22;const n=new Qe;n.setAttribute("position",new pn(t,3));const i=new jh({map:pv(),color:13624575,size:.55,sizeAttenuation:!0,transparent:!0,opacity:.6,depthWrite:!1,alphaTest:.02}),a=new qg(n,i);a.frustumCulled=!1;const r=new I;return{object:a,update(o,l){r.copy(l.position);for(let c=0;c<1400;c++)t[c*3+1]-=e[c]*o,t[c*3]+=o*5,t[c*3+1]<-2&&(t[c*3+1]=42+Math.random()*12,t[c*3]=(Math.random()-.5)*90,t[c*3+2]=(Math.random()-.5)*90);n.attributes.position.needsUpdate=!0,a.position.set(r.x,r.y-12,r.z)},dispose(){n.dispose(),i.map?.dispose(),i.dispose()}}}function tx(s){const t=new Li(1200,16,10),e=[],n=new $t(s.sky),i=new $t(s.fog),a=t.attributes.position,r=new $t;for(let c=0;c<a.count;c++){const d=a.getY(c)/1200,h=pe.clamp(d*.5+.55,0,1);r.copy(i).lerp(n,h),e.push(r.r,r.g,r.b)}t.setAttribute("color",new Ae(e,3));const o=new Le({vertexColors:!0,side:Ke,fog:!1,depthWrite:!1}),l=new ht(t,o);return l.frustumCulled=!1,l.renderOrder=-10,l}const ex=7,pd=18,nx=6,ah={phase:"none",offset:null,cap:null,hold:!1};function ix(s){return s*s/(2*pd)}function sx(s){const{pit:t,count:e,spacing:n,state:i}=s;if(i.pitPhase==="service")return{phase:"service",offset:t.serviceLane,cap:0,hold:!0};const a=((s.index-t.entry)%e+e)%e;if(!(a<t.span)){i.pitPhase="none";const c=((t.entry-s.index)%e+e)%e*n;return!i.pitRequest||c>ix(s.speed)+40?ah:(i.pitPhase="approach",{phase:"approach",offset:c<45?t.fastLane:null,cap:Math.max(hi,Math.sqrt(2*pd*c)),hold:!1})}if(i.pitPhase==="out")return{phase:"out",offset:a>t.span-Za?0:t.fastLane,cap:hi,hold:!1};if(!i.pitRequest)return i.pitPhase="none",ah;const o=-Us(s.index,e,s.box)*n;return o<-Math.max(nx,s.bayMetres)?(i.pitRequest=!1,i.pitPhase="out",{phase:"out",offset:t.fastLane,cap:hi,hold:!1}):(i.pitPhase="stopping",o<=.7?{phase:"stopping",offset:t.serviceLane,cap:0,hold:!0}:{phase:"stopping",offset:t.serviceLane,cap:Math.min(hi,Math.sqrt(2*ex*o)+.5),hold:!1})}const ln=780,ax=3.55,wl=9.81,md=28;function ja(s){return Math.min(md,Math.max(.1,s*wl*.9))}function gd(s,t=0){const e=1-.1*pe.clamp(t,0,1);return Math.max(0,s*wl*5.2*e)}function rx(s){return .72/(1+Math.max(0,s)*.015)}class ox{pos=new I;vel=new I;yaw=0;speed=0;steerSmooth=0;boost=1;gear=1;wheelDistance=0;wallImpact=0;boostActive=!1;draft=0;dirtyAir=0;maxSpeed;power;yawRate=0;slipAngle=0;damage=0;vLong=0;vLat=0;lastAx=0;constructor(t=88,e=27){this.maxSpeed=t,this.power=e}reset(t,e){this.pos.copy(t),this.yaw=e,this.vel.set(0,0,0),this.speed=0,this.vLong=0,this.vLat=0,this.yawRate=0,this.slipAngle=0,this.lastAx=0,this.steerSmooth=0,this.gear=1,this.wallImpact=0,this.draft=0,this.dirtyAir=0}syncBodyVelocity(){const t=Math.sin(this.yaw),e=Math.cos(this.yaw),n=Math.cos(this.yaw),i=-Math.sin(this.yaw);this.vLong=this.vel.x*t+this.vel.z*e,this.vLat=this.vel.x*n+this.vel.z*i,this.speed=Math.hypot(this.vel.x,this.vel.z)}applyImpulse(t,e,n=0,i=0){this.vel.x+=t,this.vel.z+=e,this.yawRate+=(i*t*ln-n*e*ln)/1180,this.yawRate=pe.clamp(this.yawRate,-3,3),this.syncBodyVelocity()}addDamage(t){this.damage=pe.clamp(this.damage+t,0,1)}limitSpeed(t){const e=Math.hypot(this.vel.x,this.vel.z);if(e<=t||e<1e-4)return;const n=Math.max(0,t)/e;this.vel.x*=n,this.vel.z*=n,this.syncBodyVelocity()}halt(){this.vel.set(0,0,0),this.yawRate=0,this.syncBodyVelocity()}step(t,e,n){this.syncBodyVelocity();const i={wall:!1,kerb:e.onKerb,offTrack:!e.onTrack,boostActive:!1,slide:0};this.steerSmooth+=(t.steer-this.steerSmooth)*Math.min(1,n*14);const a=this.speed,r=!e.onTrack,o=t.ers&&this.boost>.02&&t.throttle>.1;if(i.boostActive=o,this.boostActive=o,o)this.boost=Math.max(0,this.boost-.34*n);else{const K=t.brake>0&&a>6?.13:t.throttle<.2?.06:.012;this.boost=Math.min(1,this.boost+K*n)}const l=Math.max(.3,e.grip*(1-.16*this.damage)*(r?.85:1)),c=this.steerSmooth*rx(a),d=this.topSpeed,h=Math.max(0,1-Math.pow(Math.min(1,Math.abs(this.vLong)/Math.max(8,d)),2));let u=t.throttle*ln*this.power*h*(o?1.5:1);const f=l*ln*wl*1;u=Math.min(u,f);let v=0;t.brake>0&&(v=Math.min(t.brake*ln*md,ln*ja(l))),t.throttle<.05&&t.brake>.5&&a<2&&(u=0,v=-t.brake*ln*6);const g=Math.abs(this.vLong)<.15?0:Math.sign(this.vLong),p=.4*this.vLong*Math.abs(this.vLong)+2*this.vLong,m=t.throttle<.1&&t.brake<.1?g*ln*1.2:g*ln*.3,_=r?g*ln*(e.onGravel?1.6:1):0;let y=(u-Math.sign(this.vLong||1)*Math.abs(v)-p-m-_)/ln;t.brake>0&&a>.5&&(y=Math.min(y,-ja(l)*t.brake)),t.brake>0&&a<.5&&t.throttle<.05&&(y=v/ln),t.handbrake&&a>3&&(this.vLong*=.995,y-=.5);const C=this.vLong/ax*Math.tan(c),A=Math.abs(this.vLong*C),T=gd(l,this.damage);let R=C;A>T&&Math.abs(this.vLong)>.5&&(R=Math.sign(C)*(T/Math.abs(this.vLong))),this.yawRate+=(R-this.yawRate)*Math.min(1,n*8),this.yawRate-=this.yawRate*.5*n,this.yawRate=pe.clamp(this.yawRate,-2.6,2.6),this.vLong+=y*n,this.vLong=pe.clamp(this.vLong,-12,d),this.vLat*=Math.max(0,1-1.8*n),this.vLat=pe.clamp(this.vLat,-6,6),this.yaw+=this.yawRate*n,this.slipAngle=Math.atan2(this.vLat,Math.abs(this.vLong)+.6);const W=Math.sin(this.yaw),M=Math.cos(this.yaw),E=Math.cos(this.yaw),H=-Math.sin(this.yaw);this.vel.set(W*this.vLong+E*this.vLat,0,M*this.vLong+H*this.vLat),this.speed=Math.hypot(this.vel.x,this.vel.z),this.pos.x+=this.vel.x*n,this.pos.z+=this.vel.z*n,this.wheelDistance+=this.speed*n,this.wallImpact=Math.max(0,this.wallImpact-n*3);const D=this.maxSpeed/8;this.gear=this.speed<.8?1:Math.min(8,Math.floor(this.speed/D)+1);const z=Math.min(1,Math.abs(this.yawRate)/2.6+Math.abs(this.vLat)/6);return i.slide=z,i}get topSpeed(){return this.maxSpeed*(this.boostActive?1.13:1)*(1+.055*this.draft)*(1-.02*this.dirtyAir)*(1-.12*this.damage)}get forward(){return rh.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),rh}}const rh=new I;function lx(s,t,e=null){const n=t==="wet"?.8:1,i=qs(s),a=e?qs(s,90):i;return{barrierOffsetAt(r){const o=s.halfWidth,l=s.wrap(r);return e&&dn(e,l,s.count)?Math.max(o+2,Math.min(e.outer+2.4,a[l]-o-.8)):Math.max(o+2,Math.min(o+9.2,i[l]-o-1))},resolve(r,o){const l=s.nearest(r,o),c=s.halfWidth,d=s.sample(l.index).right,h=e&&ud(e,l.index,s.count)?e.inner:c+.3;if(!!e&&dn(e,l.index,s.count)&&l.lateral>h&&l.lateral<=e.outer+1.2)return{index:l.index,lateral:l.lateral,bankAngle:s.bankAngleAt(l.index),rightX:d.x,rightZ:d.z,onTrack:!0,onKerb:!1,onGravel:!1,onPitLane:!0,grip:n*.98};const f=Math.abs(l.lateral),v=f<=c,g=f>c&&f<=c+1.7,p=f>c+1.7&&f<=c+7;let m=n;return v||(m*=g?.92:.64),{index:l.index,lateral:l.lateral,bankAngle:s.bankAngleAt(l.index),rightX:d.x,rightZ:d.z,onTrack:v,onKerb:g,onGravel:p,onPitLane:!1,grip:m}}}}class cx{camera;mode=0;smoothed=new I;look=new I;fov=70;init=!1;constructor(t){this.camera=new Je(70,t,.3,1600),this.camera.position.set(0,6,-12)}cycle(){return this.mode=(this.mode+1)%4,this.mode}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}snap(t,e){this.init=!1,this.update(.016,t,e,0,0,null)}update(t,e,n,i,a,r){const o=Math.sin(n),l=Math.cos(n);let c=a;r?.kerb&&(c=Math.max(c,.22)),r?.offTrack&&(c=Math.max(c,.4));let d=0,h=0,u=0,f=0,v=0,g=0,p=70,m=7;if(this.mode===0){const x=8.6+i*.026,y=3.3+i*.008;d=e.x-o*x,h=e.y+y,u=e.z-l*x,f=e.x+o*(6+i*.06),v=e.y+1.1,g=e.z+l*(6+i*.06),p=68+Math.min(12,i*.2),m=6.5}else if(this.mode===1)d=e.x+o*.35+Math.cos(n)*0,h=e.y+1.16,u=e.z+l*.35,f=e.x+o*30,v=e.y+1.35,g=e.z+l*30,p=78,m=22;else if(this.mode===2){const x=16+i*.05;d=e.x-o*x,h=e.y+8.2,u=e.z-l*x,f=e.x+o*4,v=e.y+.7,g=e.z+l*4,p=64+Math.min(8,i*.1),m=4.2}else{const x=10+i*.03;d=e.x-o*x,h=e.y+26,u=e.z-l*x,f=e.x+o*10,v=e.y+.5,g=e.z+l*10,p=52,m=4}if(!this.init)this.smoothed.set(d,h,u),this.look.set(f,v,g),this.init=!0;else{const x=1-Math.exp(-t*m);this.smoothed.x+=(d-this.smoothed.x)*x,this.smoothed.y+=(h-this.smoothed.y)*x,this.smoothed.z+=(u-this.smoothed.z)*x;const y=this.mode===1?1:1-Math.exp(-t*9);this.look.x+=(f-this.look.x)*y,this.look.y+=(v-this.look.y)*y,this.look.z+=(g-this.look.z)*y}const _=c*.28;this.camera.position.set(this.smoothed.x+(Math.random()-.5)*_,Math.max(e.y+.55,this.smoothed.y+(Math.random()-.5)*_),this.smoothed.z+(Math.random()-.5)*_),this.camera.lookAt(this.look),this.mode===1&&(this.camera.rotation.z+=(Math.random()-.5)*c*.03),this.fov+=(p-this.fov)*Math.min(1,t*3),Math.abs(this.camera.fov-this.fov)>.05&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}}const hx={aggressive:{aggression:1,defense:.65,consistency:.72,tyreCare:1.12,braking:.045,lineBias:.15},defensive:{aggression:.5,defense:1,consistency:.86,tyreCare:.97,braking:-.02,lineBias:-.15},balanced:{aggression:.7,defense:.7,consistency:.85,tyreCare:1,braking:0,lineBias:0},smooth:{aggression:.55,defense:.6,consistency:.95,tyreCare:.82,braking:-.025,lineBias:.1},opportunistic:{aggression:.85,defense:.6,consistency:.78,tyreCare:.98,braking:.015,lineBias:-.1}},oh=["aggressive","defensive","balanced","smooth","opportunistic"];function dx(s){const t=Math.abs(Math.trunc(s));return oh[(t*7+3)%oh.length]}const vd=.86,ux=11.5,Jr=108,el=new WeakMap;function xd(s){const t=el.get(s);if(t)return t;const e=s.count,n=s.spacing,i=s.halfWidth,a=new Float32Array(e);for(let _=0;_<e;_++)a[_]=s.samples[_].curvature;const r=Math.max(1,Math.min(9,Math.round(8/n))),o=new Float32Array(e);let l=0;for(let _=-r;_<=r;_++)l+=r+1-Math.abs(_);for(let _=0;_<e;_++){let x=0;for(let y=-r;y<=r;y++)x+=a[((_+y)%e+e)%e]*(r+1-Math.abs(y));o[_]=x/l}const c=Math.max(.6,i-(i<=6?2.35:i<=8?2.3:2.4)),d=new Float32Array(e);for(let _=0;_<e;_++){const x=Math.max(-1,Math.min(1,o[_]*145));d[_]=x*c}const h=Math.max(18,Math.min(70,Math.round(2600/Math.max(1,n))));for(let _=0;_<h;_++){const x=d.slice();for(let y=0;y<e;y++){const C=x[(y-1+e)%e],A=x[y],T=x[(y+1)%e];d[y]=A+(C+T-2*A)*.28}}for(let _=0;_<e;_++)d[_]=Math.max(-c,Math.min(c,d[_]));const u=new Float32Array(e),f=gd(1,0)*vd;for(let _=0;_<e;_++){const x=Math.abs(o[_]);u[_]=x>1e-5?Math.sqrt(f/x):Jr,u[_]=Math.min(u[_],Jr)}const g=2*ja(1)*n,p=2*ux*n;for(let _=0;_<2;_++){for(let x=e-1;x>=0;x--){const y=u[(x+1)%e];u[x]=Math.min(u[x],Math.sqrt(y*y+g))}for(let x=0;x<e;x++){const y=u[(x-1+e)%e];u[x]=Math.min(u[x],Math.min(Jr,Math.sqrt(y*y+p)))}}const m={offset:d,curvature:o,speed:u};return el.set(s,m),m}function fx(s){return el.get(s)??xd(s)}function px(s,t,e,n){const i=Math.max(.2,s),a=1-.1*Math.max(0,Math.min(1,t)),r=Math.max(.52,Math.min(1.01,.66+.18*Math.max(0,Math.min(1,e))+n.braking));return Math.sqrt(i*a*r/vd)}const mx={rookie:.55,pro:1,ace:1.3};function _d(s){return s==="rookie"?93.5:s==="pro"?96:s==="ace"?98:96}function gx(s,t,e=.5){const n=pe.clamp(s,0,1),i=Math.abs(Math.trunc(t))%7*.0012,a=pe.clamp(e,0,1)*.004;return 1+n*.032+i+a}function Md(s){return s==="rookie"?.35:s==="pro"?.68:.96}function vx(s){let t=null;for(const e of s)!Number.isFinite(e.gap)||e.gap<=.05||(!t||e.gap<t.gap)&&(t=e);return t}function xx(s,t,e,n){const i=Math.max(0,s),r=4+Math.max(0,e)*.36,o=Math.max(0,t-r);return Math.sqrt(i*i+2*Math.max(.1,n)*o)}class _x{offset;phase=Math.random()*Math.PI*2;formPhase=Math.random()*Math.PI*2;formRate=.05+Math.random()*.08;clock=0;skill;pace;seed;reliability;personality;traits;tyreWearFactor;mistakeRisk=0;mistake=null;constructor(t,e=0,n=0,i){this.skill=t,this.seed=e,this.personality=i??dx(e),this.traits=hx[this.personality],this.tyreWearFactor=this.traits.tyreCare,this.reliability=.993+Math.random()*.006,this.offset=n,this.pace=gx(t,e,Math.random())}update(t,e,n){const{path:i,phys:a}=t,r=i.halfWidth,o=i.spacing,l=i.count,c=Tt=>(Tt%l+l)%l,d=a.speed,h=c(t.index),u=fx(i),f=this.traits;this.phase+=n*(1.3+this.skill),this.clock+=n;const v=t.launch===!0,g=t.pit??null,p=Math.max(.2,(t.grip??1)*(1-.1*Math.min(1,a.dirtyAir))),m=px(p,a.damage,this.skill,f),_=Math.round((4+d*.16)/o);let x=u.offset[c(h+_)]*(.96+Math.abs(this.seed)%5*.012)+f.lineBias;v&&(x=pe.clamp(t.lateral,-r+1.8,r-1.8));const y=Math.abs(t.lateral),C=y>r-.25;!g&&C&&(x=Math.sign(t.lateral||1)*Math.max(0,r-2.1));const A=[];for(const Tt of t.cars){const lt=(Tt.progress-t.progress)*i.length;lt>-28&&lt<170&&A.push({gap:lt,lat:Tt.lateral,speed:Tt.speed})}const T=vx(A),R=pe.clamp(f.aggression*(.75+.35*mx[e]),.2,1.3);let W=!1;const M=r<6.3;let E=0;if(M){const Tt=Math.max(6,Math.round(75/o));for(let lt=1;lt<=Tt;lt++)E=Math.max(E,Math.abs(i.sample(h+lt).curvature))}if(!v&&!g&&!t.noOvertake&&T&&!(M&&E>.0035)){const Tt=d-T.speed,lt=24+R*30+this.skill*8,w=Math.abs(T.lat-x)<4||Math.abs(T.lat-t.lateral)<3.8,S=Tt>.4||T.speed<22||T.gap<Math.max(8,d*.32);if(T.gap<lt&&w&&S){const P=Math.abs(T.lat)>.5?T.lat>0?-1:1:this.seed%2===0?-1:1,G=3.05;for(const Y of[P,-P]){const k=pe.clamp(T.lat+Y*G,-r+1.55,r-1.55);if(!(Math.abs(k-T.lat)<2.55||Math.abs(k)>r-1.25||A.some(et=>Math.abs(et.lat-k)<2.6&&et.gap>-9&&et.gap<T.gap+18))){x=k,W=!0;break}}}}if(!v&&!g&&!W&&f.defense>.62){let Tt=null;for(const lt of A)lt.gap>=-.5||lt.gap<-20||lt.speed<d+.4||Math.abs(lt.lat-x)>3.4||(!Tt||lt.gap>Tt.gap)&&(Tt=lt);if(Tt){const lt=Math.sign(u.curvature[c(h+_)])||0;lt!==0&&(x=pe.clamp(x+lt*f.defense*.9,-r+1.55,r-1.55))}}let H=!1,D=!1;const z=3.25,K=-r+1.55,V=r-1.55;if(!g)for(const Tt of A){if(Math.abs(Tt.gap)>7||Math.abs(Tt.lat-t.lateral)>6.6)continue;D=!0;const lt=t.lateral>=Tt.lat?1:-1;if(lt>0){const w=Math.min(V,Tt.lat+z);x<w&&(w<=V?x=w:x=V)}else{const w=Math.max(K,Tt.lat-z);x>w&&(w>=K?x=w:x=K)}if(Math.abs(Tt.lat-t.lateral)<2.2&&Math.abs(Tt.gap)<5){const w=lt*1.4;x=pe.clamp(x+w,K,V),(x===K||x===V)&&(H=!0)}}g?.offset!==void 0&&(x=g.offset);const J=g?3.4:C?4.2:H?4:v?4.5:D?1.35:2.6;this.offset+=(x-this.offset)*Math.min(1,n*J),this.offset=pe.clamp(this.offset,-r+1.35,r-1.35);let q=0;const dt=Math.max(8,Math.round(60/o));for(let Tt=1;Tt<=dt;Tt++)q=Math.max(q,Math.abs(i.sample(h+Tt).curvature));const rt=Math.min(1,q*160),xt=T&&T.gap>-1&&T.gap<12?1:0,Yt=Math.max(0,1-(t.grip??1)),ft=(.0045+.032*(1-this.skill))*(.55+(1-f.consistency)*.6+.18*f.aggression)*(rt*.7+Yt*1.6+xt*.25);if(this.mistake)this.mistake.timer-=n,this.mistake.timer<=0&&(this.mistake=null);else if(!t.cruise&&!v&&(this.mistakeRisk+=ft*n,this.mistakeRisk>=1)){this.mistakeRisk=0;const Tt=Math.random(),lt=Tt<.2&&d>12?"spin":Tt<.58?"wide":"lift";this.mistake={kind:lt,timer:lt==="lift"?1:2},lt==="spin"&&(a.yawRate+=(Math.random()<.5?-1:1)*(.12+.18*(1-this.skill)))}if(this.mistake?.kind==="wide"){const Tt=this.offset>=0?1:-1;x=pe.clamp(x+Tt*3,-r+1.3,r-1.3)}let tt=u.speed[h]*m;tt*=Math.min(1,.86+r*.0225);const bt=a.topSpeed*(.965+.03*this.skill);tt=Math.min(tt,bt);const Bt=1+(.006+(1-this.skill)*.008)*Math.sin(this.formPhase+this.clock*this.formRate);if(tt*=this.pace*Bt,t.leaderProgress!==void 0){const Tt=t.leaderProgress-t.progress;Tt>.02&&(tt*=1+Math.min(.018,(Tt-.02)*.22))}const Dt=t.playerProgress-t.progress;if(tt*=1+pe.clamp(Dt*.45,-.012,.012),tt*=1+.038*a.draft,this.mistake&&(tt*=.92),C){const Tt=Math.max(0,y-(r-.25));tt*=Math.max(.62,1-Tt*.08)}if(g&&(tt=Math.min(tt,g.targetSpeed)),t.speedLimit!==void 0&&(tt=Math.min(tt,t.speedLimit)),t.cruise&&(tt=Math.min(tt,16)),tt=Math.max(g||t.cruise?0:15,tt),!g){const Tt=ja(p);for(const lt of A){if(lt.gap<=.05||lt.gap>Math.max(45,d*3.2))continue;const w=Math.abs(lt.lat-t.lateral)<2.75,S=Math.abs(lt.lat-this.offset)<2.7,P=Math.abs(lt.lat-x)<2.55;if(!w&&!S&&!(P&&!W)||W&&!w&&!S)continue;const G=v?3.5:0,Y=xx(lt.speed,Math.max(0,lt.gap-G),d,Tt);tt=Math.min(tt,Y)}H&&T&&T.gap>0&&T.gap<12&&(tt=Math.min(tt,Math.max(0,T.speed-1)))}const Vt=g?.offset!==void 0?6+d*.16:5.5+d*.24,Kt=i.offsetPoint(c(h+Math.round(Vt/o)),this.offset),ee=Math.atan2(Kt.x-a.pos.x,Kt.z-a.pos.z),L=jo(ee-a.yaw),de=pe.clamp(L*2.2-a.yawRate*.68,-1,1);let Wt=d<tt?1:0;this.mistake?.kind==="lift"&&(Wt*=.25);const Jt=d>tt*1.02?pe.clamp((d-tt)/7,0,1):0,Nt=!g&&d<tt-4&&d>28&&a.boost>.45&&Math.abs(u.curvature[h])<.004;return{throttle:Wt,brake:Jt,steer:de,ers:Nt,handbrake:!1}}}const lh=1.8,Mx=6,ch=9,yx=45,Sx=60,hh=32,Ex=3,bx=20,Tx=40,wx=12,Ax=3.5,Rx=6,dh=190,Cx=45,uh=7,Px=.62,Lx=.55,Ix=.3,Dx=.72,Nx=.5,Ux=.17,fh=.16,Qr=40,Ox=2;class Fx{flag="none";zones=[];scPhase="none";scTimer=0;suspended=!1;redPhase="none";redTimer=0;vscPhase="none";vscTimer=0;incidents=[];spacing=5;blue=new Set;hazard=new Map;scCount=0;redCount=0;deployCooldown=0;redCooldown=0;clearTime=0;pending=[];sinceUpdate=0;setBlue(t,e){e?this.blue.add(t):this.blue.delete(t)}isBlue(t){return this.blue.has(t)}notifyCollision(t,e){if(t<9||this.suspended||this.redPhase!=="none")return;const n=this.incidents.find(a=>Math.abs(a.index-e)*this.spacing<60),i=t>15;n?(n.life=uh,n.double=n.double||i):this.incidents.push({index:e,life:uh,double:i})}forget(t){this.hazard.delete(t),this.blue.delete(t)}takeEvents(){const t=this.pending;return this.pending=[],t}update(t,e,n){this.sinceUpdate+=t,this.spacing=n.spacing,this.deployCooldown=Math.max(0,this.deployCooldown-t),this.redCooldown=Math.max(0,this.redCooldown-t);for(const p of this.incidents)p.life-=t;if(this.incidents=this.incidents.filter(p=>p.life>0),this.redPhase==="slowing"&&(this.redTimer+=t),!n.racing||this.suspended||this.sinceUpdate<.12)return;const i=this.sinceUpdate;this.sinceUpdate=0;const a=new Set;let r=0,o=0,l=0,c=null;for(const p of e){if(a.add(p.id),p.retired||p.finished){this.hazard.delete(p.id);continue}if(p.inPit){const y=this.hazard.get(p.id);y&&(y.time=Math.max(0,y.time-i*2));continue}const _=n.raceTime>6&&(p.speed<1.2||p.offTrack&&p.speed<3.5||p.damage>.9&&p.speed<8);let x=this.hazard.get(p.id);_?(x||(x={time:0,sector:ph(p.index,n.count),index:p.index,onTrack:p.onTrack&&!p.offTrack},this.hazard.set(p.id,x)),x.index=p.index,x.time+=i,x.time>lh&&(r++,x.onTrack&&o++,x.time>l&&(l=x.time,c=p))):x&&(x.time=Math.max(0,x.time-i*1.8),x.time<=0&&this.hazard.delete(p.id))}for(const p of[...this.hazard.keys()])a.has(p)||this.hazard.delete(p);const d=Math.ceil(dh/n.spacing),h=Math.ceil(Cx/n.spacing),u=[];for(const p of this.hazard.values()){if(p.time<=lh)continue;const m=p.time>Mx||p.onTrack?"double-yellow":"yellow";u.push({sector:p.sector,level:m,index:p.index,behind:d,ahead:h})}for(const p of this.incidents)u.push({sector:ph(p.index,n.count),level:p.double?"double-yellow":"yellow",index:p.index,behind:d,ahead:h});this.zones=u,r>0?this.clearTime=0:this.clearTime+=i,this.redPhase!=="none"?this.flag="red":this.scPhase!=="none"&&this.scPhase!=="ending"?this.flag="yellow":this.vscPhase!=="none"?this.flag="vsc":u.some(p=>p.level==="double-yellow")?this.flag="double-yellow":u.length?this.flag="yellow":this.scPhase==="none"&&(this.flag="green");const f=this.redPhase!=="none",v=this.scPhase!=="none",g=this.scCount<Ex&&n.lapsLeft>2;if(!v&&!f&&g&&this.deployCooldown<=0){const p=c!==null&&c.onTrack&&l>ch,m=o>=2||r>=3;(p||m)&&(this.scPhase="deploying",this.scTimer=0,this.scCount++,this.deployCooldown=Sx,this.vscPhase="none",this.pending.push({kind:"sc-deploy",reason:p?"STRANDED CAR":"MULTIPLE INCIDENTS"}))}if(!this.scLiveNow()&&!f)if(this.vscPhase==="none"){const p=c!==null&&l>wx,m=c!==null&&c.onTrack&&l>ch&&!g;(p||m)&&(this.vscPhase="active",this.vscTimer=0,this.pending.push({kind:"vsc",on:!0}))}else this.vscPhase==="active"?(this.vscTimer+=i,r===0&&this.clearTime>4&&this.vscTimer>6&&(this.vscPhase="ending",this.vscTimer=0)):(this.vscTimer+=i,r>0?this.vscPhase="active":this.vscTimer>Ax&&(this.vscPhase="none",this.flag="green",this.pending.push({kind:"vsc",on:!1})));if(this.scPhase==="deploying"||this.scPhase==="leading"){this.scTimer+=i;const p=n.queueFormed||this.scTimer>Tx;this.scTimer>bx&&r===0&&this.clearTime>5&&p&&(this.scPhase="in-lap",this.pending.push({kind:"sc-in"}))}else(this.scPhase==="in-lap"||this.scPhase==="ending")&&(this.scTimer+=i);if(!this.suspended&&this.redPhase==="none"&&this.redCount<Ox&&this.redCooldown<=0&&n.lapsLeft>0&&n.raceTime>20){const p=c!==null&&c.onTrack&&l>yx,m=o>=4&&l>10;(p||m)&&(this.redCount++,this.redCooldown=hh,this.redPhase="slowing",this.redTimer=0,this.flag="red",this.scPhase="none",this.vscPhase="none",this.pending.push({kind:"red-flag",reason:"CIRCUIT BLOCKED"}))}}scLiveNow(){return this.scPhase!=="none"}get redSlowDone(){return this.redPhase==="slowing"&&this.redTimer>=Rx}onRedStopped(){this.redPhase="stopped",this.suspended=!0,this.zones=[],this.incidents=[],this.hazard.clear(),this.flag="red"}onRestarted(){this.suspended=!1,this.redPhase="none",this.redTimer=0,this.hazard.clear(),this.zones=[],this.incidents=[],this.flag="green",this.clearTime=0,this.redCooldown=hh}finish(){this.flag="chequered",this.zones=[],this.scPhase="none",this.vscPhase="none",this.redPhase="none",this.suspended=!1}markLeading(){this.scPhase==="deploying"&&(this.scPhase="leading")}scPulledIn(){this.scPhase==="in-lap"&&(this.scPhase="ending",this.scTimer=0)}scEnded(){this.scPhase!=="none"&&(this.scPhase="none",this.scTimer=0,this.deployCooldown=Math.max(this.deployCooldown,18),this.flag="green",this.pending.push("green"),this.pending.push("sc-ended"))}speedFactorAt(t,e){if(this.suspended)return 0;if(this.redPhase==="slowing")return Math.max(Ix,1-Ux*this.redTimer);if(this.scPhase==="ending")return 1;if(this.scPhase!=="none")return Math.max(Px,1-fh*this.scTimer);if(this.vscPhase!=="none")return Math.max(Lx,1-fh*(this.vscPhase==="active"?this.vscTimer:9));const n=this.zoneAt(t,e);if(!n)return 1;const i=n.level==="double-yellow"?Nx:Dx;let a=(t-n.index+e)%e;a>e/2&&(a-=e);const r=-a*this.spacing;if(r<=Qr)return i;const o=Math.min(1,(r-Qr)/(dh-Qr));return i+(1-i)*o}zoneAt(t,e){let n=null;for(const i of this.zones){let a=(t-i.index+e)%e;a>e/2&&(a-=e),!(a<-i.behind||a>i.ahead)&&(!n||i.level==="double-yellow")&&(n=i)}return n}overtakingAllowed(t,e){return this.suspended||this.redPhase!=="none"||this.scPhase!=="none"||this.vscPhase!=="none"?!1:!this.zoneAt(t,e)}get neutralised(){return this.scPhase!=="none"||this.vscPhase!=="none"||this.redPhase!=="none"}get busy(){return this.neutralised||this.suspended||this.zones.length>0}}function ph(s,t){return Math.max(1,Math.min(3,Math.floor(s/Math.max(1,t)*3)+1))}function kx(s,t,e){const n=Math.min(1.05,Md(t)*(.93+e*13%9*.018)),a=_d(t)*(.994+e*7%10*9e-4)*(.7+.06*n);return Math.max(5,s/Math.max(15,a))*(.985+e*17%11*.003)}function Bx(s,t){return zs.map((e,n)=>({key:Ni(e.name,e.team),name:e.name,team:e.team,number:e.number,isPlayer:!1,bestLap:kx(s,t,n)}))}function zx(s,t,e){return[{key:Xn,name:s.name,team:s.team,number:s.number,isPlayer:!0,bestLap:s.bestLap},...Bx(t,e)].sort((i,a)=>i.bestLap==null&&a.bestLap==null?i.isPlayer!==a.isPlayer?i.isPlayer?-1:1:i.name.localeCompare(a.name):i.bestLap==null?1:a.bestLap==null?-1:i.bestLap-a.bestLap||i.name.localeCompare(a.name))}function mh(s){const t={x:Math.sin(s.yaw),z:Math.cos(s.yaw)};return{forward:t,right:{x:t.z,z:-t.x}}}function gh(s,t,e,n,i){return n*Math.abs(s.x*t.x+s.z*t.z)+i*Math.abs(s.x*e.x+s.z*e.z)}function vh(s,t,e,n,i,a){const r=n.x*t.x+n.z*t.z,o=n.x*e.x+n.z*e.z,l=Math.abs(r)<1e-6?0:Math.sign(r),c=Math.abs(o)<1e-6?0:Math.sign(o);return{x:s.pos.x+t.x*l*i+e.x*c*a,z:s.pos.z+t.z*l*i+e.z*c*a}}function Gx(s,t,e,n){const i=mh(s),a=mh(t),r=t.pos.x-s.pos.x,o=t.pos.z-s.pos.z;let l=Number.POSITIVE_INFINITY,c=null;for(const u of[i.forward,i.right,a.forward,a.right]){const f=r*u.x+o*u.z,v=gh(u,i.forward,i.right,e,n),g=gh(u,a.forward,a.right,e,n),p=v+g-Math.abs(f);if(p<=0)return null;if(p<l){const m=f===0?1:Math.sign(f);l=p,c={x:u.x*m,z:u.z*m}}}if(!c)return null;const d=vh(s,i.forward,i.right,c,e,n),h=vh(t,a.forward,a.right,{x:-c.x,z:-c.z},e,n);return{normal:c,penetration:l,pointX:(d.x+h.x)*.5,pointZ:(d.z+h.z)*.5}}function Hx(s,t,e=2.1,n=.95){const i=Gx(s,t,e,n);if(!i)return{collided:!1,penetration:0,closingSpeed:0};const{normal:a,penetration:r}=i,o=Math.max(0,r-.025)*.52;s.pos.x-=a.x*o,s.pos.z-=a.z*o,t.pos.x+=a.x*o,t.pos.z+=a.z*o;const l=t.vel.x-s.vel.x,c=t.vel.z-s.vel.z,d=l*a.x+c*a.z,h=Math.max(0,-d);if(d>=0)return{collided:!0,penetration:r,closingSpeed:0};const f=(1+(h<5?.025:.07))*h/2,v=l-a.x*d,g=c-a.z*d,p=Math.hypot(v,g),m=p>1e-6?{x:v/p,z:g/p}:{x:-a.z,z:a.x},_=p>1e-6?Math.max(-f*.18,Math.min(f*.18,-p/2)):0,x=a.x*f+m.x*_,y=a.z*f+m.z*_,C=(i.pointX-s.pos.x)*.24,A=(i.pointZ-s.pos.z)*.24,T=(i.pointX-t.pos.x)*.24,R=(i.pointZ-t.pos.z)*.24;s.applyImpulse(-x,-y,C,A),t.applyImpulse(x,y,T,R);const W=Math.max(0,h-6)**2/5200;return s.addDamage(W),t.addDamage(W),{collided:!0,penetration:r,closingSpeed:h}}function Vx(s,t){return s.map(e=>({car:e,totalTime:e.retired?null:e.finished?e.finishTime:t(e)+e.penalty})).sort((e,n)=>{if(e.car.retired!==n.car.retired)return e.car.retired?1:-1;const i=e.totalTime??Number.POSITIVE_INFINITY,a=n.totalTime??Number.POSITIVE_INFINITY;return i!==a?i-a:n.car.progress-e.car.progress})}function Wx(s){return s.filter(t=>!t.retired).slice().sort((t,e)=>t.position-e.position)}function qx(s){return s.filter(t=>!t.finished&&!t.retired).slice().sort((t,e)=>t.position-e.position)[0]??null}function Xx(s,t,e){const n=Wx(s);if(!n.length)return null;const i=n.findIndex(r=>r.id===t);if(i<0)return e<0?n[n.length-1]:n[0];const a=e<0?-1:1;return n[(i+a+n.length)%n.length]}const $x=95,to=.95,xh=24,_h=18,Mh=8,Yx=2,Kx=120;class Zx{scene=new xl;cameraRig;path;circuit;theme;trackId;trackName;mode;difficulty;totalLaps;cars=[];player;phase="countdown";countdown=4.2;lightsOn=0;time=0;finishTimer=0;spectating=!1;resultSent=!1;finishNoticeSent=!1;spectateTarget=null;lastViewCar=null;acc=0;resolver;rain=null;sky;ghostVisual=null;ghostTimeMs;storedGhostFrames=null;referenceGhost=!1;onPlayerFinished;camPos=new I;playerInPit=!1;playerAtBox=!1;lastGear=1;wasInPit=!1;briefing=!0;showTiming=!0;timing=[];sessionSectorBest=[null,null,null];timingClock=0;historyClock=0;penaltiesEnabled=!0;collisionsEnabled=!0;steerSensitivity=1;control=new Fx;scVisual=null;scIndex=0;scIndexF=0;scSpeed=0;scActive=!1;scLaneTimer=0;message="";messageTimer=0;suspendedFor=0;resuming=!1;endingPrev=-1;restartLeader=null;queueHeld=new Map;constructor(t){this.trackId=t.trackDef.id,this.trackName=t.trackDef.name,this.mode=t.mode,this.difficulty=t.difficulty,this.totalLaps=Math.max(1,Math.min(10,t.settings.laps)),this.theme=Jv[t.settings.theme],this.onPlayerFinished=t.onPlayerFinished,this.penaltiesEnabled=t.penalties??!0,this.collisionsEnabled=t.collisions??!0,We().setActive(!0),this.ghostTimeMs=t.ghostTimeMs;const e=this.theme.wet,n=t.settings.tyre??"medium",i=e&&n!=="inter"&&n!=="wet"?"inter":n,a=this.theme;this.scene.background=new $t(a.sky),this.scene.fog=new vl(a.fog,a.fogDensity),this.sky=tx(a),this.scene.add(this.sky),this.scene.add(new Jh(a.hemiSky,a.hemiGround,a.hemiIntensity)),this.scene.add(new td(a.ambient,a.ambientIntensity));const r=new Ba(a.sunColor,a.sunIntensity);r.position.set(...a.sunPos),this.scene.add(r),this.circuit=xv(t.trackDef,t.settings,a),this.path=this.circuit.path,xd(this.path),this.scene.add(this.circuit.group),this.resolver=lx(this.path,t.settings.theme,this.circuit.pitLane),a.rain&&(this.rain=Qv(),this.scene.add(this.rain.object));const o=Jo(this.path,10),l=t.mode==="time"||t.mode==="qualifying";let c=0,d=1,h=[];if(!l&&t.gridOrder&&t.gridOrder.length){const f=[Xn,...zs.map(p=>Ni(p.name,p.team))],v=Dv(f,t.gridOrder),g=new Map(v.map((p,m)=>[p,m]));c=g.get(Xn)??0,d=c+1,h=zs.map((p,m)=>{const _=g.get(Ni(p.name,p.team))??m;return{slot:_,grid:_+1}})}else{const f=Ov(l?1:t.settings.grid??10,l);c=f.playerSlot,d=f.playerGrid,h=f.aiSlots}const u=o[c];if(this.player=this.makeCar({isPlayer:!0,name:t.livery.driverName.toUpperCase()||"YOU",team:t.livery.teamName,number:t.livery.number,livery:t.livery,maxSpeed:$x,power:38,skill:1,slot:u,tyre:i,pitLap:1/0,pitBox:this.circuit.pitLane.boxIndex,pitSlot:0,gridPosition:d}),this.cars.push(this.player),l||zs.forEach((f,v)=>{const g=Md(t.difficulty),p=Math.min(1.05,g*(.93+v*13%9*.018)),m=h[v]??{slot:v,grid:v+1};this.cars.push(this.makeCar({isPlayer:!1,name:f.name,team:f.team,number:f.number,livery:f.livery,maxSpeed:_d(t.difficulty)*(.994+v*7%10*9e-4),power:33,skill:p,slot:o[m.slot],tyre:this.theme.wet?"inter":v%3===0?"soft":v%3===1?"medium":"hard",pitLap:1/0,pitBox:Qo(this.circuit.pitLane,v+1,this.path.count),pitSlot:v+1,gridPosition:m.grid,personality:f.personality}))}),t.mode==="time"){const f=t.ghostFrames&&t.ghostFrames.length>1?t.ghostFrames:null;if(this.referenceGhost=!f,this.storedGhostFrames=f??jv(this.path,this.ghostTimeMs==null?null:this.ghostTimeMs/1e3),this.ghostTimeMs==null){const v=this.storedGhostFrames[this.storedGhostFrames.length-1];this.ghostTimeMs=v?v.t*1e3:null}this.storedGhostFrames.length>1&&(this.ghostVisual=Ga(t.livery),this.ghostVisual.setGhost(!0),this.ghostVisual.group.visible=!1,this.scene.add(this.ghostVisual.group))}this.scVisual=Ga({number:"SC",primary:"#e8ebf1",secondary:"#161a22",accent:"#ff8a00",pattern:"twotone"}),this.scVisual.group.visible=!1,this.scene.add(this.scVisual.group),this.cameraRig=new cx(16/9),this.cameraRig.snap(this.camPosOf(this.player),this.player.phys.yaw),this.updatePositions(),this.refreshTiming(),this.applyStartLights(),this.refreshCamPos(),this.cameraRig.snap(this.camPos,this.player.phys.yaw)}camPosOf(t){return new I(t.phys.pos.x,t.visY,t.phys.pos.z)}refreshCamPos(){const t=this.viewCar;this.camPos.set(t.phys.pos.x,t.visY,t.phys.pos.z),this.spectating&&t!==this.lastViewCar&&(this.lastViewCar=t,this.cameraRig.snap(this.camPos,t.phys.yaw))}get viewCar(){return this.spectating?((!this.spectateTarget||this.spectateTarget.retired)&&(this.spectateTarget=this.pickSpectate()),this.spectateTarget??this.player):this.player}getSpectateOptions(){return this.cars.filter(t=>!t.retired).slice().sort((t,e)=>t.position-e.position).map(t=>({id:t.id,name:t.name,position:t.position,isPlayer:t.isPlayer,finished:t.finished}))}get spectateDriverId(){return this.spectateTarget?.id??null}selectSpectateDriver(t){if(!this.spectating)return!1;const e=this.cars.find(n=>n.id===t&&!n.retired);return e?(this.spectateTarget=e,this.refreshCamPos(),this.cameraRig.snap(this.camPosOf(e),e.phys.yaw),!0):!1}cycleSpectateDriver(t){if(!this.spectating)return!1;const e=Xx(this.cars,this.spectateTarget?.id??null,t);return e?this.selectSpectateDriver(e.id):!1}startSpectate(){this.spectating=!0,this.spectateTarget=this.pickSpectate(),this.cameraRig.mode=3,this.lastViewCar=null;const t=this.spectateTarget??this.player;this.refreshCamPos(),this.cameraRig.snap(this.camPosOf(t),t.phys.yaw)}pickSpectate(){return qx(this.cars)}get fieldDone(){return this.finishTimer>Kx?!0:this.cars.every(t=>t.finished||t.retired)}liveSummary(){return{running:this.cars.filter(t=>!t.finished&&!t.retired).length,total:this.cars.length}}takeResult(t=!1){this.resultSent=!0,this.spectating=!1;const e=this.cars.some(i=>!i.finished&&!i.retired),n=!e;return this.buildResult(n,t&&e)}cruiseFinished(t,e){if(t.retired)return;const n=this.resolver.resolve(t.phys.pos,t.hint);t.hint=n.index,t.lateral=n.lateral;const i=Math.round((8+t.phys.speed*.4)/this.path.spacing),a=this.path.offsetPoint(this.path.wrap(n.index+i),0),r=Math.atan2(a.x-t.phys.pos.x,a.z-t.phys.pos.z),o=jo(r-t.phys.yaw),l=pe.clamp(o*2-t.phys.yawRate*.6,-1,1),c=13,d={throttle:t.phys.speed<c-1?.45:0,brake:t.phys.speed>c+3?.4:0,steer:l,ers:!1,handbrake:!1};t.phys.step(d,n,e),t.phys.limitSpeed(c+4),this.handleWalls(t,e),t.index=n.index,t.visX=t.phys.pos.x,t.visZ=t.phys.pos.z;const h=this.path.nearest(t.phys.pos,n.index),u=this.path.sample(h.index).pos.y+this.path.bankHeight(h.index,h.lateral);t.visY+=(u-t.visY)*Math.min(1,e*12),t.visual.group.position.set(t.visX,t.visY,t.visZ),t.visual.group.rotation.order="YXZ",t.visual.group.rotation.set(0,t.phys.yaw,-this.path.bankAngleAt(h.index));const f=t.phys.wheelDistance/.37;for(const v of t.visual.wheelSpins)v.rotation.x=f;for(const v of t.visual.frontSteer)v.rotation.y=t.phys.steerSmooth*.42}makeCar(t){const e=Ga(t.livery);e.group.position.set(t.slot.pos.x,t.slot.pos.y,t.slot.pos.z),e.group.rotation.y=t.slot.yaw,this.scene.add(e.group);const n=new ox(t.maxSpeed,t.power);n.reset(t.slot.pos,t.slot.yaw);const i=this.path.nearest(t.slot.pos,t.slot.index).lateral;return{id:this.cars.length,isPlayer:t.isPlayer,name:t.name,team:t.team,number:t.number,color:t.livery.primary,visual:e,phys:n,ai:t.isPlayer?null:new _x(t.skill,this.cars.length,i,t.personality),hint:t.slot.index,index:t.slot.index,lateral:0,crossings:0,lapStart:0,lastLap:null,bestLap:null,sectors:[null,null,null],finished:!1,finishTime:0,position:this.cars.length+1,progress:-1+t.slot.index/this.path.count,history:[{t:0,progress:-1+t.slot.index/this.path.count}],offTrack:!1,wrongWay:0,shake:0,stuck:0,startDelay:0,visX:t.slot.pos.x,visY:t.slot.pos.y,visZ:t.slot.pos.z,lapTrace:[],traceClock:0,lapTimes:[],sectorBest:[null,null,null],sectorWorst:[null,null,null],gridPosition:t.gridPosition,pitHistory:[],stints:[{tyre:t.tyre,fromLap:1,toLap:null}],penaltyLog:[],tyre:t.tyre,nextTyre:this.theme.wet?"inter":t.tyre==="medium"?"soft":"medium",pitBox:t.pitBox,pitSlot:t.pitSlot,tyreWear:0,stops:0,pitService:0,pitPhase:"none",pitRequest:!1,pitExit:!1,pitLap:t.pitLap,penalty:0,offTimer:0,limitsCooldown:0,incident:0,recoveries:0,retired:!1,damage:0,restartPending:!1,offProgress:null,yellowTime:0,yellowPenalised:!1,giveBack:null,lastPlace:0}}applyStartLights(){this.circuit.startLights.forEach((t,e)=>{t.mat.color.setHex(e<this.lightsOn?16720944:3804434)})}update(t,e){if(this.briefing){this.refreshCamPos(),this.cameraRig.update(Math.min(t,.05),this.camPos,this.player.phys.yaw,0,0,null);return}e.consume("KeyC")&&this.cameraRig.cycle(),this.phase==="racing"&&e.consume("KeyR")&&this.resetPlayer(),e.consume("KeyT")&&(this.showTiming=!this.showTiming),(this.phase==="racing"||this.phase==="suspended")&&(e.consume("Digit1")?this.player.nextTyre="soft":e.consume("Digit2")?this.player.nextTyre="medium":e.consume("Digit3")?this.player.nextTyre="hard":e.consume("Digit4")?this.player.nextTyre="inter":e.consume("Digit5")&&(this.player.nextTyre="wet"));const n=Math.min(t,.05);this.acc+=n;const i=1/120;let a=0;for(;this.acc>=i&&a<8;)this.step(i,e),this.acc-=i,a++;this.refreshCamPos();const r=this.viewCar;this.cameraRig.update(n,this.camPos,r.phys.yaw,r.phys.speed,this.spectating?0:r.shake,null),this.updateGhost(),this.updatePitMarker(),this.updateAudio(e),this.rain&&this.rain.update(n,this.cameraRig.camera)}updatePitMarker(){const t=this.circuit.pitMarker,e=Math.abs(Us(this.player.index,this.path.count,this.player.pitBox))*this.path.spacing,n=this.phase==="racing"&&!this.player.pitExit&&this.player.pitService<=0&&(this.playerInPit||e<=220);if(t.visible=n,!n)return;const i=t.userData.spinner;i&&(i.rotation.y=this.time*.85);const a=Number(t.userData.baseY??-.75);t.position.y=a+Math.sin(this.time*3.2)*.22,t.scale.setScalar(1+.045*Math.sin(this.time*5.5))}updateAudio(t){const e=We(),n=this.player;n.phys.gear!==this.lastGear&&(e.shift(n.phys.gear>this.lastGear),this.lastGear=n.phys.gear);const i=Math.min(1,n.phys.speed/n.phys.maxSpeed),a=t.handbrake&&n.phys.speed>4?.65:0;e.update({speed:n.phys.speed,maxSpeed:n.phys.maxSpeed,gear:n.phys.gear,throttle:this.phase==="racing"?t.throttle:0,brake:t.brake,boost:n.phys.boostActive,slip:Math.min(1,Math.abs(n.phys.steerSmooth)*i*1.7+a),offTrack:n.offTrack}),this.playerInPit!==this.wasInPit&&(e.limiter(this.playerInPit),this.wasInPit=this.playerInPit)}step(t,e){if(this.phase==="countdown"){this.countdown=Math.max(0,this.countdown-t);const i=4.2-this.countdown,a=this.lightsOn;if(this.lightsOn=Math.min(5,Math.floor(i/.7)),this.applyStartLights(),this.lightsOn>a&&We().countdown(!1),this.countdown<=0){const r=this.resuming;this.resuming=!1,this.phase="racing",this.lightsOn=0,this.applyStartLights(),We().countdown(!0);for(const o of this.cars)o.startDelay=0,o.stuck=0,o.lapStart=r?this.time:0;r?(this.control.onRestarted(),this.message="GREEN FLAG · RACE RESUMED",this.messageTimer=4):this.time=0}return}if(this.phase==="finished"&&(this.finishTimer+=t,!this.finishNoticeSent&&this.finishTimer>=Yx&&(this.finishNoticeSent=!0,this.onPlayerFinished(this.buildResult(!1)))),this.resultSent)return;if(this.phase==="suspended"){this.tickSuspension(t);return}if(this.time+=t,this.messageTimer=Math.max(0,this.messageTimer-t),this.messageTimer<=0&&(this.message=""),this.updateSafetyCar(t),this.updateProgresses(),this.historyClock+=t,this.historyClock>=.4){this.historyClock=0;for(const i of this.cars)i.history.push({t:this.time,progress:i.progress}),i.history.length>900&&i.history.shift()}let n=-1/0;for(const i of this.cars)i.retired||(n=Math.max(n,i.progress));Number.isFinite(n)||(n=0);for(const i of this.cars){if(i.shake=Math.max(0,i.shake-t*2.2),i.startDelay>0){i.startDelay=Math.max(0,i.startDelay-t);continue}if(i.finished){this.phase==="finished"&&!i.retired&&this.cruiseFinished(i,t);continue}const a=this.resolver.resolve(i.phys.pos,i.hint);i.hint=a.index,i.lateral=a.lateral,i.phys.pos.y=this.path.sample(a.index).pos.y;const r=this.airFor(i);i.phys.draft=r.tow,i.phys.dirtyAir=r.dirty,!this.theme.wet&&!this.control.neutralised&&this.inDrsZone(a.index)&&this.cars.some(c=>{if(c===i||c.finished)return!1;const d=this.path.distTo(i.index,c.index);return d>0&&d<Math.max(8,i.phys.speed*1.1)})&&(i.phys.draft=Math.max(i.phys.draft,1));const o=this.controlCapFor(i,a.index);if(i.pitService>0)this.tickPitService(i,t);else{!i.isPlayer&&i.pitRequest===!1&&i.stops===0&&this.aiWantsPit(i)&&(i.pitRequest=!0,i.nextTyre=this.aiNextTyre(i)),i.isPlayer&&!i.pitRequest&&i.pitPhase==="none"&&!i.pitExit&&a.onPitLane&&a.lateral>this.circuit.pitLane.inner+.6&&-Us(a.index,this.path.count,i.pitBox)*this.path.spacing>-Yc&&(i.pitRequest=!0);const l=sx({pit:this.circuit.pitLane,count:this.path.count,spacing:this.path.spacing,index:a.index,speed:i.phys.speed,onLane:a.onPitLane,box:i.pitBox,bayMetres:this.bayHalf*this.path.spacing,state:i});let c;i.isPlayer?(c={throttle:e.throttle,brake:e.brake,steer:Math.max(-1,Math.min(1,e.steer*this.steerSensitivity)),ers:e.ers,handbrake:e.handbrake},this.difficulty==="rookie"&&this.applyRookieAssist(i,a.index,c),l.offset!==null&&this.pitSteerAssist(i,a,l.offset,c)):c=i.ai.update({path:this.path,phys:i.phys,index:i.index,lateral:a.lateral,progress:i.progress,playerProgress:this.player.progress,grip:a.grip*this.tyreGripOf(i)*(this.theme.wet?.8:1),pit:this.aiPitTarget(l),speedLimit:o,noOvertake:!this.control.overtakingAllowed(a.index,this.path.count),launch:this.time<3,leaderProgress:n,cars:this.cars.filter(m=>m.id!==i.id).map(m=>({progress:m.progress,lateral:m.lateral,speed:m.phys.speed}))},this.difficulty,t),this.time<1.2&&(c.throttle*=Math.min(1,.42+this.time*.55));const d=this.control.busy&&i.phys.speed>o,h=i.isPlayer&&this.penaltiesEnabled&&!this.control.neutralised;d&&!h&&(c.throttle=0,c.brake=Math.max(c.brake,Math.min(1,(i.phys.speed-o)/7+.2))),i.isPlayer&&this.policeYellow(i,d&&h,t),this.control.isBlue(i.id)&&i.phys.speed>14&&(c.throttle=Math.min(c.throttle,.7));const u=this.control.scPhase;(this.scActive&&u!=="in-lap"||u==="ending"&&i!==this.restartLeader)&&this.holdBehindSafetyCar(i,c);const f=i.isPlayer&&this.difficulty==="rookie"?1.06:1,v=this.tyreGripOf(i),g=i.phys.step(c,{...a,grip:Math.min(1.12,a.grip*f*v)},t),p=i.phys.topSpeed*Sv(Te[i.tyre],i.tyreWear);i.phys.speed>p&&i.phys.limitSpeed(p),this.applyPitLimit(i,a),l.cap!==null&&i.phys.limitSpeed(l.cap),this.wearTyres(i,t),l.hold&&this.beginPitService(i,a),i.isPlayer&&(this.playerInPit=a.onPitLane,this.playerAtBox=a.onPitLane&&i.pitRequest&&this.atPitBox(i,a.index),i.pitExit&&!dn(this.circuit.pitLane,a.index,this.path.count)&&(i.pitExit=!1)),this.handleWalls(i,t),this.trackCar(i,a.index,g),i.offTrack=g.offTrack,i.isPlayer&&this.applyTrackLimits(i,t),i.shake=Math.max(i.shake,g.wall?1:0,g.offTrack?.5:g.kerb?.28:0),i.phys.damage>=1&&this.retire(i),i.isPlayer||(this.tickReliability(i,t),i.phys.speed<1.2&&!i.finished&&!a.onPitLane&&this.time>4?i.stuck+=t*(this.queueHeld.get(i.id)??1):i.stuck=0,i.stuck>4&&(i.recoveries++,i.stuck=0,i.recoveries>=3||i.phys.damage>.85?this.retire(i):this.recoverCar(i)))}}this.resolveCarCollisions(),this.updateControl(t);for(const i of this.cars){if(i.retired)continue;const a=this.path.sample(i.index);i.phys.vel.x*a.tangent.x+i.phys.vel.z*a.tangent.z<-2&&i.phys.speed>3?i.wrongWay+=t:i.wrongWay=Math.max(0,i.wrongWay-t*3),i.visX=i.phys.pos.x,i.visZ=i.phys.pos.z;const o=this.path.nearest(i.phys.pos,i.index),c=this.path.sample(o.index).pos.y+this.path.bankHeight(o.index,o.lateral);i.visY+=(c-i.visY)*Math.min(1,t*20),i.visual.group.position.set(i.visX,i.visY,i.visZ),i.visual.group.rotation.order="YXZ",i.visual.group.rotation.set(0,i.phys.yaw,-this.path.bankAngleAt(o.index));const d=i.phys.wheelDistance/.37;for(const h of i.visual.wheelSpins)h.rotation.x=d;for(const h of i.visual.frontSteer)h.rotation.y=i.phys.steerSmooth*.42}this.timingClock+=t,this.timingClock>=2&&(this.timingClock=0,this.refreshTiming()),this.recordGhostTrace(t)}inDrsZone(t){const e=this.path.count;for(const n of this.path.drsZones){const i=(n.end-n.start+e)%e;if((t-n.start+e)%e<=i)return!0}return!1}airFor(t){if(t.phys.speed<_h)return{tow:0,dirty:0};let e=0,n=0;for(const i of this.cars){if(i===t||i.finished||i.phys.speed<_h)continue;const a=this.path.distTo(t.index,i.index);if(a<1||a>xh)continue;const r=Math.abs(i.lateral-t.lateral);if(!(r>5)){if(a>=2.5){const o=(1-(a-2.5)/(xh-2.5))*Math.max(.25,1-r/5);e=Math.max(e,o)}if(a<9&&r<3.4){const o=(1-a/9)*(1-r/3.4)*1.15;n=Math.max(n,o)}}}return{tow:Math.min(1,e),dirty:Math.min(1,n)}}wearTyres(t,e){const n=Te[t.tyre],i=Math.min(1,t.phys.speed/t.phys.maxSpeed),a=Math.abs(t.phys.steerSmooth)*i,r=t.ai?t.ai.tyreWearFactor:1,o=.0035*n.wearRate*r*(.6+a*2.2+i*.5);t.tyreWear=Math.min(1,t.tyreWear+o*e)}aiWantsPit(t){if(t.isPlayer||t.stops>0||dn(this.circuit.pitLane,t.index,this.path.count))return!1;const e=Math.max(0,t.crossings-1);if(e>=this.totalLaps-1)return!1;const n=this.totalLaps-e;return e+1>=t.pitLap||t.tyreWear>.82&&n>=3}aiPitTarget(t){return t.cap===null&&t.offset===null?null:{offset:t.offset??void 0,targetSpeed:t.cap??hi}}pitApproach(){const t=this.player;if(t.finished||t.retired)return"";const e=this.path.count,a=((this.circuit.pitLane.entry-t.index)%e+e)%e*this.path.spacing,r=t.tyreWear>.72;return a>150?r&&!t.pitExit&&this.totalLaps>1?`PIT WINDOW OPEN · TYRES ${Math.round(t.tyreWear*100)}% WORN · 1-5 SELECTS TYRE`:"":r?`PIT ENTRY IN ${Math.round(a)} M · KEEP RIGHT · PIT WINDOW OPEN`:`PIT ENTRY IN ${Math.round(a)} M · KEEP RIGHT`}applyPitLimit(t,e){e.onPitLane&&(e.lateral<this.circuit.pitLane.inner-.1||t.phys.speed>hi&&t.phys.limitSpeed(hi))}get bayHalf(){return Math.max(3,Math.round(Yc/this.path.spacing))}atPitBox(t,e){return Math.abs(Us(e,this.path.count,t.pitBox))<=this.bayHalf}pitSteerAssist(t,e,n,i){const a=Math.round((6+t.phys.speed*.3)/this.path.spacing),r=this.path.offsetPoint(this.path.wrap(e.index+a),n),o=Math.atan2(r.x-t.phys.pos.x,r.z-t.phys.pos.z),l=jo(o-t.phys.yaw),c=pe.clamp(l*2.2-t.phys.yawRate*.5,-1,1);i.steer=pe.clamp(i.steer*.28+c*.72,-1,1)}beginPitService(t,e){t.pitService>0||!this.atPitBox(t,e.index)||t.phys.speed>2.2||(t.phys.halt(),t.pitService=qc,t.pitPhase="service",t.pitRequest=!1,t.isPlayer&&We().pitStop())}tickPitService(t,e){if(t.phys.halt(),t.pitService=Math.max(0,t.pitService-e),t.pitService>0)return;const n=t.tyre,i=t.nextTyre,a=Math.min(this.totalLaps,Math.max(1,t.crossings));t.tyre=i,t.tyreWear=0,t.stops++,t.pitHistory.push({lap:a,from:n,to:i,serviceTime:qc,raceTime:this.time});const r=t.stints[t.stints.length-1];r&&(r.toLap=a),t.stints.push({tyre:i,fromLap:a,toLap:null}),t.pitExit=!0,t.pitPhase="out",t.isPlayer?We().pitDone():t.nextTyre=this.aiNextTyre(t)}aiNextTyre(t){if(this.theme.wet)return"inter";const e=this.totalLaps-Math.max(0,t.crossings-1);return e>=4?"hard":e>=2?"medium":"soft"}tyreGripOf(t){const e=Te[t.tyre];return yv(e,t.tyreWear)*Mv(e,this.theme.wet)}applyRookieAssist(t,e,n){let i=0;for(let a=1;a<=10;a++){const r=this.path.sample(e+Math.round(a*12/this.path.spacing));i=Math.max(i,Math.abs(r.curvature))}if(i>.004){const a=Math.sqrt(22/i);t.phys.speed>a*1.08&&(n.brake=Math.max(n.brake,.22),n.throttle=0)}t.offTrack&&(n.throttle=Math.min(n.throttle,.75))}handleWalls(t,e){const n=this.path.nearest(t.phys.pos,t.hint),i=this.resolver.barrierOffsetAt(n.index)-to,a=Math.abs(n.lateral),r=this.path.sample(n.index),o=Math.sign(n.lateral)||1,l=a-i;if(l>0){t.phys.pos.x-=r.right.x*o*l,t.phys.pos.z-=r.right.z*o*l;const c=t.phys.vel.x*r.right.x+t.phys.vel.z*r.right.z;if(c*o>0){t.phys.vel.x-=r.right.x*c*1.25,t.phys.vel.z-=r.right.z*c*1.25;const d=Math.max(.45,1-(.3+Math.abs(c)*1.2)*e);t.phys.vel.multiplyScalar(d);const h=Math.abs(c);if(h>6){t.phys.addDamage(Math.max(0,h-6)/240);const u=r.right.x+r.right.z>=0?1:-1;t.phys.yawRate=pe.clamp(t.phys.yawRate+u*Math.min(.5,h*.02),-2.4,2.4)}t.shake=Math.min(1,t.shake+(t.isPlayer?Math.min(1,.35+Math.abs(c)*.14):.35)),t.isPlayer&&We().impact(.35+Math.abs(c)*.14),h>9&&this.control.notifyCollision(h,n.index)}}this.handlePitWall(t,n,e)}handlePitWall(t,e,n){const i=this.circuit.pitLane;if(!ud(i,e.index,this.path.count))return;const a=e.lateral-i.inner;if(Math.abs(a)>=to)return;const r=this.path.sample(e.index),o=a>=0?1:-1,l=i.inner+o*to-e.lateral;t.phys.pos.x+=r.right.x*l,t.phys.pos.z+=r.right.z*l;const c=t.phys.vel.x*r.right.x+t.phys.vel.z*r.right.z;if(c*o<0){t.phys.vel.x-=r.right.x*c*1.15,t.phys.vel.z-=r.right.z*c*1.15;const d=Math.max(.5,1-(.25+Math.abs(c)*1.1)*n);t.phys.vel.multiplyScalar(d),t.shake=Math.min(1,t.shake+(t.isPlayer?.35:.25)),t.isPlayer&&We().impact(.3+Math.abs(c)*.12)}}applyTrackLimits(t,e){Bv(t,this.penaltiesEnabled,this.phase==="racing",t.offTrack,t.phys.speed,t.progress,t.position,e)&&(t.penalty+=5,t.penaltyLog.push({reason:"TRACK LIMITS · GAINED ADVANTAGE",seconds:5}),t.limitsCooldown=3,this.message=`${t.name} · 5s PENALTY · GAINED ADVANTAGE`,this.messageTimer=4)}gapAhead(t,e){const n=this.path.count;let i=(e-t+n)%n;return i>n/2&&(i-=n),i*this.path.spacing}leader(){let t=this.player;for(const e of this.cars)e.finished||e.progress>t.progress&&(t=e);return t}updateControl(t){for(const e of this.cars){if(e.finished){this.control.setBlue(e.id,!1);continue}let n=!1;for(const i of this.cars){if(i===e||i.finished||i.progress-e.progress<.9)continue;const a=this.gapAhead(e.index,i.index);if(a>-320&&a<-2){n=!0;break}}this.control.setBlue(e.id,n)}this.control.update(t,this.cars.map(e=>({id:e.id,index:e.index,speed:e.phys.speed,progress:e.progress,offTrack:e.offTrack,onTrack:!e.offTrack,inPit:e.isPlayer?this.playerInPit:dn(this.circuit.pitLane,e.index,this.path.count),retired:e.retired,finished:e.finished,damage:e.phys.damage})),{count:this.path.count,lapsLeft:this.totalLaps-Math.max(0,this.player.crossings-1),racing:this.phase==="racing",raceTime:this.time,spacing:this.path.spacing,queueFormed:this.queueFormed()});for(const e of this.control.takeEvents())e==="green"||e==="sc-ended"||(e.kind==="red-flag"?(this.message="RED FLAG · SLOW DOWN · RETURN TO PIT LANE",this.messageTimer=6,We().impact(.4)):e.kind==="vsc"&&(this.message=e.on?"VIRTUAL SAFETY CAR · STAY UNDER THE LIMIT":"VSC ENDED · GREEN",this.messageTimer=4));this.control.redSlowDone&&this.suspendRace(),!this.control.neutralised&&this.queueHeld.size&&this.queueHeld.clear(),this.policeOvertake(t)}controlCapFor(t,e){const n=t.phys.maxSpeed;return this.control.scPhase==="ending"&&t===this.restartLeader?(this.path.count-e)*this.path.spacing>260?n*.5:n:this.control.speedFactorAt(e,this.path.count)*n}queueFormed(){if(!this.scActive)return!1;const t=this.leader(),e=this.cars.filter(r=>!r.retired&&!r.finished&&r.progress>t.progress-.9&&!dn(this.circuit.pitLane,r.index,this.path.count)).sort((r,o)=>o.progress-r.progress);let n=this.scIndex,i=95,a=0;for(const r of e){if(r.offTrack||r.phys.speed<2)continue;const o=this.gapAhead(r.index,n);if(o>i||o<-12){a++;continue}n=r.index,i=70}return a<=1}policeYellow(t,e,n){if(!e||this.phase!=="racing"){t.yellowTime=0,this.control.zoneAt(t.index,this.path.count)||(t.yellowPenalised=!1);return}t.yellowTime+=n,t.yellowTime>.4&&this.messageTimer<1&&(this.message="YELLOW FLAG · LIFT",this.messageTimer=1.2),t.yellowTime>1.6&&!t.yellowPenalised&&(t.yellowPenalised=!0,t.penalty+=5,t.penaltyLog.push({reason:"YELLOW FLAG · SPEEDING",seconds:5}),this.message=`${t.name} · 5s PENALTY · IGNORED YELLOW FLAG`,this.messageTimer=4)}policeOvertake(t){const e=this.player;if(!this.penaltiesEnabled||this.phase!=="racing"||e.finished){e.giveBack=null,e.lastPlace=e.position;return}if(e.giveBack)e.giveBack.timer-=t,e.position>=e.giveBack.place?(e.giveBack=null,this.message="POSITION RETURNED",this.messageTimer=2.5):e.giveBack.timer<=0&&(e.giveBack=null,e.penalty+=5,e.penaltyLog.push({reason:"OVERTAKING UNDER FLAG",seconds:5}),this.message=`${e.name} · 5s PENALTY · OVERTAKING UNDER FLAG`,this.messageTimer=4);else if(e.lastPlace>0&&e.position<e.lastPlace&&!this.control.overtakingAllowed(e.index,this.path.count)){const n=this.cars.find(a=>a.position===e.position+1);!n||n.retired||n.finished||n.phys.speed<6||dn(this.circuit.pitLane,n.index,this.path.count)||this.playerInPit||(e.giveBack={place:e.lastPlace,timer:8},this.message="NO OVERTAKING · GIVE THE POSITION BACK",this.messageTimer=5)}e.lastPlace=e.position}updateSafetyCar(t){const e=this.control;if(!this.scActive&&e.scPhase==="deploying"){const l=this.leader();this.scIndexF=l.index+Math.round(55/this.path.spacing),this.scIndex=this.path.wrap(Math.round(this.scIndexF)),this.scSpeed=Math.max(10,l.phys.speed*.45),this.scActive=!0,this.scLaneTimer=0,this.scVisual&&(this.scVisual.group.visible=!0),this.message="SAFETY CAR DEPLOYED · NO OVERTAKING",this.messageTimer=5}if(e.scPhase==="ending"){const l=this.leader();this.restartLeader=l;const c=this.path.count,d=this.endingPrev>=0&&this.endingPrev-l.index>c/2;this.endingPrev=l.index,(d||e.scTimer>45)&&(this.endSafetyCar(),this.message="GREEN FLAG · RACING",this.messageTimer=3);return}if(!this.scActive)return;let n=0;for(let l=1;l<=12;l++){const c=this.path.sample(this.scIndex+Math.round(l*8/this.path.spacing));n=Math.max(n,Math.abs(c.curvature))}const i=n>.002?Math.sqrt(15/n):99,a=e.scPhase==="in-lap"?pe.clamp(i,14,42):pe.clamp(i,12,28);this.scSpeed=Math.max(0,this.scSpeed+Math.max(-7*t,Math.min(3*t,a-this.scSpeed))),this.scIndexF+=this.scSpeed*t/this.path.spacing;const r=this.path.count;this.scIndexF=(this.scIndexF%r+r)%r,this.scIndex=this.path.wrap(Math.round(this.scIndexF));const o=this.path.sample(this.scIndex);if(this.scVisual){const l=this.scVisual.group;l.position.set(o.pos.x,o.pos.y+.02,o.pos.z),l.rotation.order="YXZ",l.rotation.set(0,Math.atan2(o.tangent.x,o.tangent.z),-this.path.bankAngleAt(this.scIndex));for(const c of this.scVisual.wheelSpins)c.rotation.x+=this.scSpeed*t/.37}if(e.scPhase==="deploying"&&e.scTimer>2.5&&e.markLeading(),e.scPhase==="in-lap"){this.scLaneTimer+=t;const l=this.gapAhead(this.scIndex,this.circuit.pitLane.entry);(this.scLaneTimer>.5&&l<=0&&l>-90||this.scLaneTimer>70)&&(this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1),this.endingPrev=-1,e.scPulledIn(),this.message="SAFETY CAR IN · GREEN AT THE LINE",this.messageTimer=5)}}endSafetyCar(){this.scActive=!1,this.scIndexF=0,this.endingPrev=-1,this.restartLeader=null,this.scVisual&&(this.scVisual.group.visible=!1),this.control.scEnded()}holdBehindSafetyCar(t,e){const n=this.control.scPhase==="ending";if(t.offTrack){this.queueHeld.delete(t.id);return}let i=1/0,a=99;if(this.scActive){const l=this.gapAhead(t.index,this.scIndex);l>-8&&l<160&&(i=l)}for(const l of this.cars){if(l===t||l.finished||l.retired||l.offTrack||Math.abs(l.lateral-t.lateral)>5.5)continue;const c=this.gapAhead(t.index,l.index);c>1.5&&c<i&&(i=c,a=l.phys.speed)}if(!Number.isFinite(i))return;const r=t.phys.speed;i<22&&r<4?this.queueHeld.set(t.id,a>1.5?0:.35):this.queueHeld.delete(t.id);const o=n?7+r*.28:10+r*.5;if(i<o){const l=1-Math.max(0,i)/o;i<o*.55&&r>3?(e.throttle=0,e.brake=Math.max(e.brake,Math.min(1,.1+l*.95))):e.throttle=Math.min(e.throttle,.5)}i<3&&r>this.scSpeed+2&&!n&&t.phys.limitSpeed(Math.max(this.scSpeed,r-.07))}suspendRace(){if(this.phase==="racing"){this.phase="suspended",this.suspendedFor=0,this.resuming=!1,this.scActive=!1,this.restartLeader=null,this.scVisual&&(this.scVisual.group.visible=!1),this.control.scPhase="none",this.control.onRedStopped();for(const t of this.cars)if(!t.finished){if(!t.isPlayer&&t.phys.damage>.7){this.retire(t);continue}t.phys.halt(),t.phys.steerSmooth=0,t.stuck=0,t.incident=0,t.pitService=0,t.pitPhase="none",t.pitRequest=!1,t.giveBack=null,t.phys.damage*=.25}this.playerInPit=!1,this.playerAtBox=!1,this.message="RED FLAG · RACE SUSPENDED · PICK YOUR TYRES (1-5)",this.messageTimer=8,We().impact(.6)}}tickSuspension(t){this.suspendedFor+=t;for(const e of this.cars)e.finished||e.phys.halt();this.suspendedFor>Mh&&!this.resuming&&this.gridRestart()}gridRestart(){const t=this.cars.filter(n=>!n.retired&&!n.finished).sort((n,i)=>i.progress-n.progress),e=Jo(this.path,10);t.forEach((n,i)=>{const a=e[Math.min(i,e.length-1)];n.phys.reset(a.pos,a.yaw),n.hint=a.index,n.index=a.index,n.lateral=0,n.crossings=Math.max(1,n.crossings),n.restartPending=!0,n.lapStart=this.time,n.sectors=[null,null,null],n.lapTrace=[],n.history=[{t:this.time,progress:n.progress}],n.pitService=0,n.pitExit=!1,n.pitPhase="none",n.pitRequest=!1,n.stuck=0,n.incident=0,n.offTimer=0,n.offProgress=null,n.giveBack=null,n.lastPlace=0,n.yellowTime=0,n.yellowPenalised=!1,n.tyre=n.isPlayer?n.nextTyre:this.aiNextTyre(n),n.tyreWear=0,n.isPlayer||(n.nextTyre=this.aiNextTyre(n),n.pitLap=1/0),n.visual.group.position.copy(a.pos),n.visual.group.rotation.set(0,a.yaw,0)}),this.playerInPit=!1,this.playerAtBox=!1,this.updatePositions(),this.refreshTiming(),this.refreshCamPos(),this.cameraRig.snap(this.camPosOf(this.player),this.player.phys.yaw),this.phase="countdown",this.resuming=!0,this.suspendedFor=0,this.countdown=4.2,this.lightsOn=0,this.applyStartLights(),this.message="RESTART · GRID FORMATION",this.messageTimer=4}tickReliability(t,e){if(this.phase!=="racing"||t.retired||!t.ai)return;const n=(1-t.ai.reliability)*.02*(1+t.phys.damage*6)*e;Math.random()<n&&(t.phys.addDamage(1),this.message=`${t.name} · MECHANICAL FAILURE`,this.messageTimer=4,this.control.forget(t.id))}retire(t){if(t.retired)return;t.retired=!0,t.finished=!0,t.finishTime=Number.POSITIVE_INFINITY,t.phys.vel.set(0,0,0),t.phys.speed=0,t.phys.yawRate=0;const e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=e.lateral>=0?1:-1,a=this.path.halfWidth+3.4;t.phys.pos.set(n.pos.x+n.right.x*i*a,n.pos.y,n.pos.z+n.right.z*i*a),t.visual.group.position.set(t.phys.pos.x,t.visY,t.phys.pos.z),this.control.forget(t.id),this.message=t.isPlayer?"RETIRED · DNF":`${t.name} · RETIRED`,this.messageTimer=4,t.isPlayer&&(this.phase="finished",this.finishTimer=0,this.resultSent=!1,this.control.finish(),this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1))}setPenalties(t){this.penaltiesEnabled=t,t||(this.player.offTimer=0)}setCollisions(t){this.collisionsEnabled=t}setSteerSensitivity(t){this.steerSensitivity=Math.max(.3,Math.min(2,t))}resolveCarCollisions(){if(this.collisionsEnabled)for(let t=0;t<this.cars.length;t++){const e=this.cars[t];if(e.finished)continue;const n=dn(this.circuit.pitLane,e.index,this.path.count);for(let i=t+1;i<this.cars.length;i++){const a=this.cars[i];if(a.finished)continue;const r=dn(this.circuit.pitLane,a.index,this.path.count);if((n||r)&&(Math.abs(e.lateral-a.lateral)>2.2||e.pitService>0||a.pitService>0))continue;const o=a.phys.pos.x-e.phys.pos.x,l=a.phys.pos.z-e.phys.pos.z;if(o*o+l*l>7.2*7.2)continue;const c=Hx(e.phys,a.phys);if(c.collided&&c.closingSpeed>6){const d=c.closingSpeed,h=Math.min(1,d/22);e.shake=Math.max(e.shake,h),a.shake=Math.max(a.shake,h),(e.isPlayer||a.isPlayer)&&(this.player.shake=Math.max(this.player.shake,Math.min(1,.3+d/18)),We().impact(Math.min(1,.2+d/20))),this.control.notifyCollision(d,e.index)}}}}trackCar(t,e,n){const i=this.path.count,a=t.index,r=e,o=Nv(a,r,i);if(t.progress+=o.signed*this.path.spacing/this.path.length,o.crossedLine){if(t.restartPending)t.restartPending=!1,t.lapStart=this.time;else{if(t.crossings++,t.crossings>1){const c=this.time-t.lapStart;t.lastLap=c,t.lapTimes.push(c),(!t.bestLap||c<t.bestLap)&&(t.bestLap=c);const d=t.sectors[1]!=null?Math.max(0,c-t.sectors[1]):c;this.recordSector(t,2,d),t.isPlayer&&this.onPlayerLap(c,t)}t.lapStart=this.time,Uv(t.crossings,this.totalLaps)&&(t.finished=!0,t.finishTime=this.time+t.penalty,t.isPlayer&&(this.phase="finished",this.finishTimer=0,t.visual.group.visible=!0,this.control.finish(),this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1),this.message="CHEQUERED FLAG",this.messageTimer=6))}t.sectors=[null,null,null],t.lapTrace=[],t.traceClock=0}for(let c=0;c<2;c++)if(o.crossedSectors[c]){const d=this.time-t.lapStart,h=d-(c>0?t.sectors[c-1]??0:0);t.sectors[c]=d,h>0&&this.recordSector(t,c,h)}t.index=r,this.updatePositions()}recordSector(t,e,n){if(!Number.isFinite(n)||n<=0)return;const i=t.sectorBest[e];(i==null||n<i)&&(t.sectorBest[e]=n);const a=t.sectorWorst[e];(a==null||n>a)&&(t.sectorWorst[e]=n);const r=this.sessionSectorBest[e];(r==null||n<r)&&(this.sessionSectorBest[e]=n)}onPlayerLap(t,e){if(this.mode==="time"){const n=this.ghostTimeMs;(!n||t*1e3<n)&&e.lapTrace.length>8&&(P1(this.trackId,e.lapTrace),this.ghostTimeMs=t*1e3,this.storedGhostFrames=e.lapTrace,this.referenceGhost=!1)}e.sectors[2]=t}recordGhostTrace(t){if(this.mode!=="time"||this.phase!=="racing")return;const e=this.player;if(e.finished||(e.traceClock+=t,e.traceClock<.04))return;e.traceClock=0;const n=this.path.sample(e.index);e.lapTrace.push({t:this.time-e.lapStart,x:e.phys.pos.x,y:n.pos.y,z:e.phys.pos.z,yaw:e.phys.yaw}),e.lapTrace.length>4e3&&e.lapTrace.shift()}updateGhost(){if(!this.ghostVisual)return;const t=this.storedGhostFrames;if(!t||t.length<2||this.phase!=="racing"){this.ghostVisual.group.visible=!1;return}const e=this.time-this.player.lapStart;if(e>t[t.length-1].t+.1){this.ghostVisual.group.visible=!1;return}let n=0,i=t.length-1;for(;n<i-1;){const c=n+i>>1;t[c].t<=e?n=c:i=c}const a=t[n],r=t[i],o=Math.max(0,Math.min(1,(e-a.t)/Math.max(.001,r.t-a.t)));let l=r.yaw-a.yaw;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;this.ghostVisual.group.position.set(a.x+(r.x-a.x)*o,a.y+(r.y-a.y)*o,a.z+(r.z-a.z)*o),this.ghostVisual.group.rotation.y=a.yaw+l*o,this.ghostVisual.group.visible=!0}updateProgresses(){this.updatePositions()}updatePositions(){[...this.cars].sort((e,n)=>e.retired&&n.retired?n.progress-e.progress:e.retired?1:n.retired?-1:e.finished&&n.finished?e.finishTime-n.finishTime:e.finished?-1:n.finished?1:n.progress-e.progress).forEach((e,n)=>{e.position=n+1})}resetPlayer(){const t=this.player,e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=pe.clamp(e.lateral,-this.path.halfWidth*.6,this.path.halfWidth*.6),a=new I(n.pos.x+n.right.x*i,n.pos.y,n.pos.z+n.right.z*i);t.phys.reset(a,Math.atan2(n.tangent.x,n.tangent.z)),t.hint=e.index,t.index=e.index,t.shake=0,this.cameraRig.snap(this.camPosOf(t),t.phys.yaw)}recoverCar(t){const e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=pe.clamp(e.lateral,-this.path.halfWidth*.5,this.path.halfWidth*.5);t.phys.reset(new I(n.pos.x+n.right.x*i,n.pos.y,n.pos.z+n.right.z*i),Math.atan2(n.tangent.x,n.tangent.z)),t.hint=e.index,t.index=e.index}hudFlagState(){const t=this.control,e=this.spectating?this.viewCar:this.player;if(t.flag!=="yellow"&&t.flag!=="double-yellow")return{flag:t.flag,sector:1};if(t.neutralised)return{flag:t.flag,sector:t.zones[0]?.sector??1};const n=Math.round(300/this.path.spacing),i=t.zoneAt(e.index,this.path.count)??t.zoneAt(e.index+n,this.path.count);return i?{flag:i.level,sector:i.sector}:{flag:"green",sector:1}}getHudState(){const t=this.player,e=this.spectating?this.viewCar:t,n=this.hudFlagState(),i=e.bestLap??(this.ghostTimeMs?this.ghostTimeMs/1e3:null);return{position:e.position,total:this.cars.length,lap:Math.min(this.totalLaps,Math.max(1,e.crossings)),totalLaps:this.totalLaps,lapTime:this.phase==="countdown"?0:this.time-e.lapStart,bestLap:i,lastLap:e.lastLap,speed:e.phys.speed*3.6,gear:e.phys.gear,ers:e.phys.boost,boostActive:e.phys.boostActive,countdown:this.countdown,lightsOn:this.lightsOn,phase:this.phase,offTrack:e.offTrack,penalty:e.penalty,flag:n.flag,flagSector:n.sector,redCountdown:this.phase==="suspended"?Math.max(0,Mh-this.suspendedFor):0,scActive:this.scActive,scPhase:this.control.scPhase,blueFlag:this.control.isBlue(e.id),raceMessage:this.message,limitsWarning:this.phase==="racing"&&e.offTrack&&e.offTimer>.9,tow:e.phys.draft,dirtyAir:e.phys.dirtyAir,wrongWay:e.wrongWay>.55,sectors:e.sectors,sectorSplits:[0,1,2].map(a=>{const r=e.sectors[a];if(r==null)return null;const o=a>0?e.sectors[a-1]:0;return o==null?null:Math.max(0,r-o)}),sectorBest:e.sectorBest.slice(),sessionSectorBest:this.sessionSectorBest.slice(),tyre:Te[e.tyre],nextTyre:Te[e.nextTyre],timing:this.timing,showTiming:this.showTiming,tyreWear:e.tyreWear,stops:e.stops,pitMessage:t.pitService>0?`FITTING ${Te[t.nextTyre].label} · ${t.pitService.toFixed(1)}`:this.playerAtBox?"STOP IN BOX":this.playerInPit?`PIT LANE · LIMITER ${Math.round(hi*3.6)}`:this.pitApproach(),pit:{inLane:this.playerInPit,atBox:this.playerAtBox,serving:t.pitService>0,box:t.pitSlot+1,toBox:this.playerInPit?Math.max(0,-Us(t.index,this.path.count,t.pitBox)*this.path.spacing):0},cars:this.cars.map(a=>({x:a.visX,z:a.visZ,yaw:a.phys.yaw,color:a.color,isPlayer:a.isPlayer||this.spectating&&a===e})),message:this.phase==="finished"?this.player.retired?"RETIRED · DNF":this.spectating?"SPECTATING · FIELD STILL RUNNING":"CHEQUERED FLAG":this.message||(this.mode==="time"?i?`${this.referenceGhost?"PACE GHOST":"GHOST"} ${cn(i)}`:"NO GHOST YET":this.mode==="qualifying"?"QUALIFYING · BEST LAP SETS THE GRID":"")}}buildQualifyingResult(){const t=this.player,e=zx({name:t.name,team:t.team,number:t.number,bestLap:t.bestLap},this.path.length,this.difficulty),n=t.lapTimes.slice(),i=e.map((r,o)=>({name:r.name,team:r.team,number:r.number,isPlayer:r.isPlayer,position:o+1,laps:r.isPlayer?n.length:this.totalLaps,bestLap:r.bestLap,totalTime:r.bestLap,finished:r.bestLap!=null,penalty:0,retired:!1,disqualified:!1,lapTimes:r.isPlayer?n:[],bestSectors:r.isPlayer?t.sectorBest.slice():[null,null,null],worstSectors:r.isPlayer?t.sectorWorst.slice():[null,null,null],gridPosition:o+1,positionsGained:0,pitStops:r.isPlayer?t.pitHistory.map(l=>({...l})):[],stints:r.isPlayer?t.stints.map(l=>({tyre:l.tyre,fromLap:l.fromLap,toLap:l.toLap??Math.max(1,n.length)})):[],penalties:r.isPlayer?t.penaltyLog.map(l=>({...l})):[]})),a=e[0]?.bestLap??null;return{trackId:this.trackId,trackName:this.trackName,mode:this.mode,difficulty:this.difficulty,laps:this.totalLaps,standings:i,bestLap:t.bestLap,fastestLap:a!=null?{name:e[0].name,time:a}:null,playerFinished:t.bestLap!=null,provisional:!1,earlyFinalized:!1}}buildResult(t=!0,e=!1){if(this.mode==="qualifying")return this.buildQualifyingResult();const n=Vx(this.cars,l=>this.projectFinish(l)),i=new Map([...n].sort((l,c)=>{if(l.car.retired!==c.car.retired)return l.car.retired?1:-1;const d=l.totalTime===null?Number.POSITIVE_INFINITY:l.totalTime-l.car.penalty,h=c.totalTime===null?Number.POSITIVE_INFINITY:c.totalTime-c.car.penalty;return d!==h?d-h:c.car.progress-l.car.progress}).map(({car:l},c)=>[l,c+1])),a=n.map(({car:l,totalTime:c},d)=>({name:l.name,team:l.team,number:l.number,isPlayer:l.isPlayer,position:d+1,positionBeforePenalty:i.get(l)??d+1,laps:Math.max(0,l.crossings-1),bestLap:l.bestLap,totalTime:l.retired?null:c,finished:l.finished&&!l.retired,penalty:l.penalty,retired:l.retired,disqualified:!1,lapTimes:l.lapTimes.slice(),bestSectors:l.sectorBest.slice(),worstSectors:l.sectorWorst.slice(),gridPosition:l.gridPosition,positionsGained:l.gridPosition-(d+1),pitStops:l.pitHistory.map(h=>({...h})),stints:l.stints.map(h=>({tyre:h.tyre,fromLap:h.fromLap,toLap:h.toLap??Math.max(1,l.lapTimes.length)})),penalties:l.penaltyLog.map(h=>({...h}))}));let r=null;for(const l of this.cars)l.bestLap&&(!r||l.bestLap<r.time)&&(r={name:l.name,time:l.bestLap});const o=this.player;return t&&o.bestLap&&R1(this.trackId,o.bestLap*1e3),{trackId:this.trackId,trackName:this.trackName,mode:this.mode,difficulty:this.difficulty,laps:this.totalLaps,standings:a,bestLap:o.bestLap,fastestLap:r,playerFinished:o.finished&&!o.retired,provisional:!t,earlyFinalized:e}}setPaused(t){We().setPaused(t)}setBriefing(t){this.briefing=t,this.acc=0,We().setPaused(t)}setStartTyre(t){this.phase==="countdown"&&(this.player.tyre=t,this.player.tyreWear=0,this.player.stints.length&&(this.player.stints[0].tyre=t))}projectFinish(t){const e=Math.max(0,this.totalLaps-t.progress)*this.path.length,n=t.lastLap?this.path.length/t.lastLap:Math.max(20,t.phys.speed);return this.time+e/Math.max(15,n)}gapTo(t,e){const n=(t.progress-e.progress)*this.path.length;if(n<=.5)return 0;const i=t.history;for(let r=i.length-1;r>0;r--){const o=i[r-1],l=i[r];if(o.progress<=e.progress&&e.progress<=l.progress){const c=(e.progress-o.progress)/Math.max(1e-9,l.progress-o.progress);return Math.max(0,this.time-(o.t+(l.t-o.t)*c))}}const a=t.lastLap?this.path.length/t.lastLap:Math.max(15,t.phys.speed);return n/Math.max(15,a)}refreshTiming(){const t=[...this.cars].sort((e,n)=>e.position-n.position);this.timing=t.map((e,n)=>{const i=n>0?t[n-1]:null;let a=null,r=0;if(i){const o=(i.progress-e.progress)*this.path.length;r=Math.max(0,Math.floor(o/this.path.length)),r||(a=this.gapTo(i,e))}return{position:e.position,name:e.name,number:e.number,isPlayer:e.isPlayer,gap:a,lapped:r,lastLap:e.lastLap,bestLap:e.bestLap,tyre:e.tyre,stops:e.stops,penalty:e.penalty,finishTime:e.finished&&!e.retired?e.finishTime:null}})}dispose(){We().setActive(!1),this.circuit.dispose();for(const t of this.cars)t.visual.dispose();this.ghostVisual?.dispose(),this.rain?.dispose(),this.sky.geometry.dispose(),this.sky.material.dispose(),this.scene.clear()}setAspect(t){this.cameraRig.setAspect(t)}}function jx(s){switch(s){case"time":return"TIME TRIAL";case"championship":return"CHAMPIONSHIP";case"practice":return"PRACTICE";case"qualifying":return"QUALIFYING";default:return"QUICK RACE"}}class Jx{renderer;input=new k1;ui;hud;garage;race=null;livery;settings;graphics;raceRules;difficulty;keybinds;audioSettings;controllerSettings;controlsOpen=!1;savedTracks;selectedTrack=Pi[0];setupTrack=Pi[0];setupMode="quick";champ=null;raceChampRound=null;paused=!1;resultsOpen=!1;briefingOpen=!1;finishOpen=!1;spectating=!1;liveClock=0;lastGridOrder=null;qualiTargetMode="quick";last=performance.now();constructor(){const t=document.querySelector("#game"),e=document.querySelector("#ui"),n=document.querySelector("#hud");if(!t||!e||!n)throw new Error("Missing DOM roots");if(this.graphics=E1(),this.renderer=new jg(t,this.graphics.res),this.applyCrt(),this.ui=new ss(e),this.hud=new qv(n),u1(i=>{this.race?this.hud.toast(i):this.ui.toast(i)}),this.input.attach(),this.livery=g1(),this.settings=x1(),this.raceRules=b1(),this.difficulty=_1(),this.keybinds=y1(),this.audioSettings=rd(),this.controllerSettings=w1(),this.input.setKeybinds(this.keybinds),this.input.setControllerSettings(this.controllerSettings),this.hud.setControls(this.keybinds),this.savedTracks=m1(),I1(this.savedTracks),this.champ=Lv(),this.champ){const i=Ca(this.champ,this.livery);i!==this.champ&&(this.champ=i,Pa(this.champ))}this.garage=new Xv(this.livery),this.garage.attachControls(t,()=>!this.race),this.setupTouchControls(n),this.updateAspect(),document.documentElement.dataset.res=this.graphics.res,window.addEventListener("resize",()=>{this.renderer.resize(),this.updateAspect()}),this.showHome(),requestAnimationFrame(this.tick)}tick=t=>{const e=Math.min(.06,Math.max(1e-4,(t-this.last)/1e3));if(this.last=t,this.input.consume("KeyP")&&this.cycleResolution(),this.input.consume("KeyM")){const n=We().toggleMute()?"SOUND OFF":"SOUND ON";this.race?this.hud.toast(n):this.ui.toast(n)}this.input.consume("Escape")&&!this.controlsOpen&&(this.finishOpen||this.spectating?this.race&&this.race.fieldDone?this.endRace(!1):this.race&&this.hud.toast("FIELD STILL RUNNING · USE RESULTS TO CONFIRM EARLY FINALIZE"):this.togglePause()),this.race?(this.paused||this.race.update(e,this.input),this.hud.update(this.race.getHudState()),this.hud.tickToast(e),this.updateRaceEnd(e),this.renderer.render(this.race.scene,this.race.cameraRig.camera)):(this.garage.update(e),this.renderer.render(this.garage.scene,this.garage.camera)),this.input.endFrame(),requestAnimationFrame(this.tick)};updateAspect(){const t=this.renderer.width/this.renderer.height;this.garage.setAspect(t),this.race?.setAspect(t)}applyCrt(){document.querySelector("#scanlines")?.classList.toggle("hidden",!this.graphics.crt)}showSettings(){this.disposeRace(),this.ui.settings({graphics:this.graphics,audio:this.audioSettings,controller:this.controllerSettings,onChange:t=>{const e=t.res!==this.graphics.res;this.graphics=t,Aa(t),e&&(this.renderer.setResolution(t.res),this.updateAspect()),this.applyCrt(),this.race?.setSteerSensitivity(t.steer)},onSteer:t=>{this.graphics={...this.graphics,steer:t},Aa(this.graphics),this.race?.setSteerSensitivity(t)},onAudio:t=>{this.audioSettings={...this.audioSettings,...t},We().setVolumes(t)},onController:t=>{this.controllerSettings={...t},this.input.setControllerSettings(t),A1(t)},onBack:()=>this.showHome()})}setupTouchControls(t){if(!(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches||typeof navigator<"u"&&navigator.maxTouchPoints>0))return;const n=document.createElement("div");n.className="touch-controls",n.innerHTML=`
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
    `,t.appendChild(n),n.querySelectorAll("[data-touch]").forEach(i=>{const a=i.dataset.touch,r=o=>l=>{l.preventDefault(),this.input.setTouch({[a]:o}),i.classList.toggle("active",o)};i.addEventListener("pointerdown",r(!0)),i.addEventListener("pointerup",r(!1)),i.addEventListener("pointercancel",r(!1)),i.addEventListener("pointerleave",r(!1))})}cycleResolution(){const t=this.renderer.cycleResolution();this.graphics={...this.graphics,res:t},document.documentElement.dataset.res=t,Aa(this.graphics),this.updateAspect();const e=`RENDER ${t} PX`;this.race?this.hud.toast(e):this.ui.toast(e)}disposeRace(){this.race&&(this.race.dispose(),this.race=null),this.hud.hide(),this.paused=!1,this.resultsOpen=!1,this.controlsOpen=!1,this.briefingOpen=!1,this.finishOpen=!1,this.spectating=!1}customDefs(){return this.savedTracks.map(t=>Ya(t))}showHome(){this.disposeRace(),this.ui.clear(),this.garage.setLivery(this.livery),this.ui.home({livery:this.livery,savedCount:this.savedTracks.length,onRace:()=>this.startRace(this.selectedTrack,"quick"),onCircuits:()=>this.showTracks("quick"),onTime:()=>this.showTracks("time"),onChamp:()=>this.openChampionship(),onPractice:()=>this.showTracks("practice"),onQualify:()=>this.showTracks("qualifying"),onGarage:()=>this.showGarage("home"),onDraw:()=>this.showDraw(),onSettings:()=>this.showSettings()})}showTracks(t){this.disposeRace(),this.ui.tracks({mode:t,presets:Pi,customs:this.savedTracks,onPick:e=>{this.selectedTrack=e,this.showSetup(e,t)},onBack:()=>this.showHome(),onDelete:e=>{const n=this.savedTracks.find(i=>i.id===e);n&&window.confirm(`Delete "${n.name}"?`)&&(this.savedTracks=this.savedTracks.filter(i=>i.id!==e),wa(this.savedTracks),this.showTracks(t))},onDraw:()=>this.showDraw(),onExport:()=>this.exportTracks(),onImport:e=>this.importTracks(e,t)})}showSetup(t,e){this.disposeRace(),this.setupTrack=t,this.setupMode=e,this.ui.setup({track:t,mode:e,settings:kc(t,this.settings),difficulty:this.difficulty,livery:this.livery,bestLap:Fc(t.id),onChange:(n,i)=>{this.difficulty=i,t.builtin?this.settings={...n}:(this.settings={...this.settings,laps:n.laps,theme:n.theme,tyre:n.tyre},t.width=n.width,t.kerb=n.kerb,this.savedTracks=this.savedTracks.map(a=>a.id===t.id?{...a,width:n.width,kerb:n.kerb,updated:Date.now()}:a),wa(this.savedTracks)),Oc(this.settings),M1(i)},onStart:()=>this.startRace(t,e),onBack:()=>{e==="championship"&&this.champ?this.showChampionship():this.showTracks(e)},onGarage:()=>this.showGarage("setup"),onControls:()=>this.showControls("setup"),onQualify:e==="quick"||e==="championship"?()=>this.startRace(t,"qualifying",{targetMode:e}):void 0})}startRace(t,e,n){this.ui.clear(),this.race?.dispose(),this.race=null,this.hud.hide(),this.paused=!1,this.resultsOpen=!1,this.finishOpen=!1,this.spectating=!1,this.liveClock=0,this.setupTrack=t,this.setupMode=e,this.selectedTrack=t,e==="qualifying"&&(this.qualiTargetMode=n?.targetMode??"quick");const i=e==="qualifying"?null:n?.gridOrder??null;this.lastGridOrder=i,this.raceChampRound=e==="championship"&&this.champ&&n?.scoring!==!1?this.champ.round:null;const a=kc(t,this.settings),r=e==="time"?L1(t.id):null;this.race=new Zx({trackDef:t,settings:a,livery:this.livery,mode:e,difficulty:this.difficulty,ghostFrames:r,ghostTimeMs:Fc(t.id),penalties:this.raceRules.penalties,collisions:this.raceRules.collisions,gridOrder:i,onPlayerFinished:l=>this.showFinishChoice(l)}),this.race.setAspect(this.renderer.width/this.renderer.height),this.race.setSteerSensitivity(this.graphics.steer),this.race.setPaused(!1),this.hud.setTrack(this.race.path,t.name,jx(e),`${eo[this.difficulty]} · ${no[a.theme]}`),this.hud.setControls(this.keybinds),this.hud.hide();const o=this.race;this.briefingOpen=!0,o.setBriefing(!0),this.ui.briefing({track:t,trackLength:o.path.length,mode:e,weather:a.theme,laps:a.laps,difficulty:this.difficulty,tyre:o.player.tyre,onTyre:l=>{this.settings={...this.settings,tyre:l},Oc(this.settings),o.setStartTyre(l)},onStart:()=>{this.briefingOpen=!1,o.setBriefing(!1),this.ui.clear(),this.hud.show()},onQuit:()=>{this.briefingOpen=!1,this.showHome()}})}showFinishChoice(t){if(this.resultsOpen||this.finishOpen)return;if(t.mode==="qualifying"){this.endRace(!1);return}const e=t.standings.find(i=>i.isPlayer),n=t.standings.filter(i=>!i.finished&&!i.retired).length;this.finishOpen=!0,this.liveClock=0,this.ui.finishChoice({position:e?.position??1,total:t.standings.length,running:n,retired:!!e?.retired,onSpectate:()=>{this.race&&(this.finishOpen=!1,this.spectating=!0,this.liveClock=0,this.race.startSpectate(),this.ui.spectateBar({running:this.race.liveSummary().running,drivers:this.race.getSpectateOptions(),selectedDriverId:this.race.spectateDriverId,onSelectDriver:i=>this.race?.selectSpectateDriver(i),onPreviousDriver:()=>this.race?.cycleSpectateDriver(-1),onNextDriver:()=>this.race?.cycleSpectateDriver(1),onResults:()=>this.endRace(!1),onFinalizeEarly:()=>this.endRace(!0)}))},onResults:()=>this.endRace(!1),onFinalizeEarly:()=>this.endRace(!0),onMenu:()=>this.showHome()})}updateRaceEnd(t){if(!this.race||this.resultsOpen||!this.finishOpen&&!this.spectating||(this.liveClock+=t,this.liveClock<.4))return;this.liveClock=0;const e=this.race.liveSummary().running;this.ui.setFinishLive(e>0?`${e} STILL RUNNING`:"ALL CARS FINISHED",e),this.spectating&&this.ui.setSpectateDrivers(this.race.getSpectateOptions(),this.race.spectateDriverId),this.spectating&&this.race.fieldDone&&this.endRace(!1)}endRace(t=!1){!this.race||this.resultsOpen||(this.finishOpen=!1,this.spectating=!1,this.liveClock=0,this.onRaceFinish(this.race.takeResult(t)))}onRaceFinish(t){this.paused=!0,this.finishOpen=!1,this.spectating=!1,this.race?.setPaused(!0),this.resultsOpen=!0;let e=!1,n=!1;t.mode==="championship"&&!t.provisional&&this.raceChampRound!==null&&this.champ&&this.champ.round===this.raceChampRound&&(this.champ=Ca(this.champ,this.livery),this.champ=wv(this.champ,t.standings.map(r=>({name:r.name,team:r.team,position:r.position,isPlayer:r.isPlayer,finished:r.finished,retired:r.retired,disqualified:r.disqualified}))),n=!0,Pa(this.champ)||(e=!0)),this.raceChampRound=null;const i=this.champ,a=t.mode==="qualifying"?t.standings.map(r=>r.isPlayer?Xn:Ni(r.name,r.team)):null;this.ui.results({result:t,championship:t.mode==="championship"&&n,roundInfo:n&&i?{round:Math.max(0,i.round-1),total:i.season.length}:void 0,drivers:n&&i?nh(i):void 0,onRestart:()=>{t.mode==="qualifying"?this.startRace(this.setupTrack,"qualifying",{targetMode:this.qualiTargetMode}):this.startRace(this.setupTrack,this.setupMode,{scoring:t.mode==="championship"?!1:void 0,gridOrder:this.lastGridOrder??void 0})},onMenu:()=>this.showHome(),onContinue:()=>{t.mode==="qualifying"?a?this.startRace(this.setupTrack,this.qualiTargetMode,{gridOrder:a}):this.showSetup(this.setupTrack,this.qualiTargetMode):t.mode==="championship"?this.showChampionship():this.showHome()}}),e&&this.ui.toast("SAVE FAILED · CHAMPIONSHIP NOT STORED")}togglePause(){!this.race||this.resultsOpen||this.briefingOpen||(this.paused=!this.paused,this.controlsOpen=!1,this.race.setPaused(this.paused),this.paused?this.showPause():this.ui.clear())}showPause(){this.race&&this.ui.pause({penalties:this.raceRules.penalties,collisions:this.raceRules.collisions,steer:this.graphics.steer,onSteer:t=>{this.graphics={...this.graphics,steer:t},Aa(this.graphics),this.race?.setSteerSensitivity(t)},onPenalties:t=>{this.raceRules={...this.raceRules,penalties:t},qr(this.raceRules),this.race?.setPenalties(t)},onCollisions:t=>{this.raceRules={...this.raceRules,collisions:t},qr(this.raceRules),this.race?.setCollisions(t)},onRules:t=>{this.raceRules={...t},qr(this.raceRules),this.race?.setPenalties(t.penalties),this.race?.setCollisions(t.collisions),this.showPause()},onResume:()=>this.togglePause(),onControls:()=>this.showControls("pause"),onRestart:()=>this.startRace(this.setupTrack,this.setupMode),onQuit:()=>this.showHome()})}showControls(t){this.controlsOpen=!0,this.ui.controls({keybinds:this.keybinds,onChange:e=>{this.keybinds=e,this.input.setKeybinds(e),this.hud.setControls(e),S1(e)},onBack:()=>{this.controlsOpen=!1,t==="setup"?this.showSetup(this.setupTrack,this.setupMode):this.paused?this.showPause():this.showHome()}})}showGarage(t){this.ui.garage({livery:this.livery,autoRotate:this.garage.isAutoRotating,onChange:e=>{if(this.livery=e,v1(e),this.garage.setLivery(e),this.champ){const n=Ca(this.champ,e);n!==this.champ&&(this.champ=n,Pa(this.champ))}},onZoom:e=>this.garage.zoomBy(e),onAutoRotate:e=>this.garage.setAutoRotate(e),onBack:()=>{t==="setup"?this.showSetup(this.setupTrack,this.setupMode):this.showHome()}})}showDraw(){this.disposeRace(),this.ui.draw({onSave:t=>{const e=this.savedTracks.find(a=>a.id===t.id)??null,n=B1(t,this.settings,e);this.savedTracks=[...this.savedTracks.filter(a=>a.id!==n.id),n];const i=wa(this.savedTracks);this.ui.toast(i?`Saved "${n.name}"`:"SAVE FAILED · CIRCUIT NOT STORED"),this.showSetup(Ya(n),"quick")},onCancel:()=>this.showTracks("quick")})}exportTracks(){const t=JSON.stringify(this.savedTracks,null,2),e=new Blob([t],{type:"application/json"}),n=URL.createObjectURL(e),i=document.createElement("a");i.href=n,i.download="apex-pixels-circuits.json",i.click(),URL.revokeObjectURL(n),this.ui.toast("Exported circuits JSON")}importTracks(t,e){const n=new FileReader;n.onload=()=>{try{const i=JSON.parse(String(n.result)),a=Array.isArray(i)?i:i.tracks;if(!Array.isArray(a))throw new Error("invalid");const r=[];for(const o of a){const l=ad(o);!l||l.points.length<12||(l.id=`import-${Date.now().toString(36)}-${r.length}`,l.name=l.name||"Imported Circuit",l.width=l.width||this.settings.width,l.kerb=l.kerb||this.settings.kerb,l.updated=Date.now(),r.push(l))}if(!r.length){this.ui.toast("No valid circuits found");return}this.savedTracks=[...r,...this.savedTracks],wa(this.savedTracks),this.ui.toast(`Imported ${r.length} circuit(s)`),this.showTracks(e)}catch{this.ui.toast("Invalid JSON file")}},n.readAsText(t)}openChampionship(){if(!this.champ){this.showSeasonBuilder();return}this.showChampionship()}showSeasonBuilder(){this.disposeRace(),this.ui.seasonBuilder({presets:Pi,customs:this.customDefs(),initial:this.champ?.season??tl(this.customDefs()),onConfirm:t=>{this.champ=Ca(bv(this.customDefs(),this.livery,t),this.livery),Pa(this.champ),this.showChampionship()},onCancel:()=>{this.champ?this.showChampionship():this.showHome()}})}showChampionship(){this.disposeRace();const t=this.champ;if(!t){this.showHome();return}this.garage.setLivery(this.livery);const e=t.complete?null:t.season[t.round]??null;this.ui.championship({state:t,drivers:nh(t),constructors:Av(t),nextTrack:e,complete:t.complete,onStart:()=>{e&&this.showSetup(e,"championship")},onReset:()=>{window.confirm("Start a brand new season? Current standings will be erased.")&&this.showSeasonBuilder()},onBack:()=>this.showHome()})}}new Jx;
