(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();const Oc="169",ks={ROTATE:0,DOLLY:1,PAN:2},Ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qf=0,bh=1,Jf=2,Pu=1,tp=2,hi=3,yi=0,mn=1,ce=2,Ui=0,Fs=1,_h=2,Mh=3,Sh=4,ep=5,ts=100,np=101,ip=102,sp=103,ap=104,op=200,rp=201,lp=202,cp=203,Il=204,Dl=205,hp=206,dp=207,up=208,fp=209,pp=210,mp=211,gp=212,xp=213,vp=214,Nl=0,Ol=1,Ul=2,Ws=3,kl=4,Fl=5,zl=6,Bl=7,Uc=0,yp=1,bp=2,xi=0,_p=1,Mp=2,Sp=3,Ep=4,wp=5,Tp=6,Ap=7,Cu=300,qs=301,$s=302,Gl=303,Hl=304,lr=306,ss=1e3,pi=1001,Vl=1002,Te=1003,Rp=1004,Za=1005,Wn=1006,Pr=1007,ns=1008,bi=1009,Lu=1010,Iu=1011,Ia=1012,kc=1013,as=1014,ei=1015,Fa=1016,Fc=1017,zc=1018,Xs=1020,Du=35902,Nu=1021,Ou=1022,Xn=1023,Uu=1024,ku=1025,zs=1026,Ys=1027,Bc=1028,Gc=1029,Fu=1030,Hc=1031,Vc=1033,Oo=33776,Uo=33777,ko=33778,Fo=33779,Wl=35840,ql=35841,$l=35842,Xl=35843,Yl=36196,jl=37492,Kl=37496,Zl=37808,Ql=37809,Jl=37810,tc=37811,ec=37812,nc=37813,ic=37814,sc=37815,ac=37816,oc=37817,rc=37818,lc=37819,cc=37820,hc=37821,zo=36492,dc=36494,uc=36495,zu=36283,fc=36284,pc=36285,mc=36286,Pp=3200,Cp=3201,Bu=0,Lp=1,Ni="",Tn="srgb",_i="srgb-linear",Wc="display-p3",cr="display-p3-linear",Yo="linear",Pe="srgb",jo="rec709",Ko="p3",ms=7680,Eh=519,Ip=512,Dp=513,Np=514,Gu=515,Op=516,Up=517,kp=518,Fp=519,wh=35044,Th="300 es",mi=2e3,Zo=2001;class rs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,o=i.length;a<o;a++)i[a].call(this,t);t.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ah=1234567;const wa=Math.PI/180,Da=180/Math.PI;function Zs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[s&255]+nn[s>>8&255]+nn[s>>16&255]+nn[s>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Je(s,t,e){return Math.max(t,Math.min(e,s))}function qc(s,t){return(s%t+t)%t}function zp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Bp(s,t,e){return s!==t?(e-s)/(t-s):0}function Ta(s,t,e){return(1-e)*s+e*t}function Gp(s,t,e,n){return Ta(s,t,1-Math.exp(-e*n))}function Hp(s,t=1){return t-Math.abs(qc(s,t*2)-t)}function Vp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Wp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function qp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function $p(s,t){return s+Math.random()*(t-s)}function Xp(s){return s*(.5-Math.random())}function Yp(s){s!==void 0&&(Ah=s);let t=Ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jp(s){return s*wa}function Kp(s){return s*Da}function Zp(s){return(s&s-1)===0&&s!==0}function Qp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Jp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function tm(s,t,e,n,i){const a=Math.cos,o=Math.sin,r=a(e/2),l=o(e/2),c=a((t+n)/2),d=o((t+n)/2),u=a((t-n)/2),f=o((t-n)/2),h=a((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(r*d,l*u,l*f,r*c);break;case"YZY":s.set(l*f,r*d,l*u,r*c);break;case"ZXZ":s.set(l*u,l*f,r*d,r*c);break;case"XZX":s.set(r*d,l*m,l*h,r*c);break;case"YXY":s.set(l*h,r*d,l*m,r*c);break;case"ZYZ":s.set(l*m,l*h,r*d,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Is(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function dn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const de={DEG2RAD:wa,RAD2DEG:Da,generateUUID:Zs,clamp:Je,euclideanModulo:qc,mapLinear:zp,inverseLerp:Bp,lerp:Ta,damp:Gp,pingpong:Hp,smoothstep:Vp,smootherstep:Wp,randInt:qp,randFloat:$p,randFloatSpread:Xp,seededRandom:Yp,degToRad:jp,radToDeg:Kp,isPowerOfTwo:Zp,ceilPowerOfTwo:Qp,floorPowerOfTwo:Jp,setQuaternionFromProperEuler:tm,normalize:dn,denormalize:Is};class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*n-o*i+t.x,this.y=a*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,i,a,o,r,l,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,o,r,l,c)}set(t,e,n,i,a,o,r,l,c){const d=this.elements;return d[0]=t,d[1]=i,d[2]=r,d[3]=e,d[4]=a,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,o=n[0],r=n[3],l=n[6],c=n[1],d=n[4],u=n[7],f=n[2],h=n[5],m=n[8],x=i[0],p=i[3],g=i[6],M=i[1],v=i[4],b=i[7],P=i[2],T=i[5],_=i[8];return a[0]=o*x+r*M+l*P,a[3]=o*p+r*v+l*T,a[6]=o*g+r*b+l*_,a[1]=c*x+d*M+u*P,a[4]=c*p+d*v+u*T,a[7]=c*g+d*b+u*_,a[2]=f*x+h*M+m*P,a[5]=f*p+h*v+m*T,a[8]=f*g+h*b+m*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*r*c-n*a*d+n*r*l+i*a*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],d=t[8],u=d*o-r*c,f=r*l-d*a,h=c*a-o*l,m=e*u+n*f+i*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=u*x,t[1]=(i*c-d*n)*x,t[2]=(r*n-i*o)*x,t[3]=f*x,t[4]=(d*e-i*l)*x,t[5]=(i*a-r*e)*x,t[6]=h*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*a)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*o+c*r)+o+t,-i*c,i*l,-i*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Cr.makeScale(t,e)),this}rotate(t){return this.premultiply(Cr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Cr=new Jt;function Hu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Qo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function em(){const s=Qo("canvas");return s.style.display="block",s}const Rh={};function Bo(s){s in Rh||(Rh[s]=!0,console.warn(s))}function nm(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function im(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sm(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ph=new Jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ch=new Jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),oa={[_i]:{transfer:Yo,primaries:jo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Tn]:{transfer:Pe,primaries:jo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[cr]:{transfer:Yo,primaries:Ko,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Ch),fromReference:s=>s.applyMatrix3(Ph)},[Wc]:{transfer:Pe,primaries:Ko,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Ch),fromReference:s=>s.applyMatrix3(Ph).convertLinearToSRGB()}},am=new Set([_i,cr]),ye={enabled:!0,_workingColorSpace:_i,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!am.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=oa[t].toReference,i=oa[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return oa[s].primaries},getTransfer:function(s){return s===Ni?Yo:oa[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(oa[t].luminanceCoefficients)}};function Bs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Lr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let gs;class om{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gs===void 0&&(gs=Qo("canvas")),gs.width=t.width,gs.height=t.height;const n=gs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=gs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let o=0;o<a.length;o++)a[o]=Bs(a[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bs(e[n]/255)*255):e[n]=Bs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let rm=0;class Vu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let o=0,r=i.length;o<r;o++)i[o].isDataTexture?a.push(Ir(i[o].image)):a.push(Ir(i[o]))}else a=Ir(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function Ir(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?om.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lm=0;class ln extends rs{constructor(t=ln.DEFAULT_IMAGE,e=ln.DEFAULT_MAPPING,n=pi,i=pi,a=Wn,o=ns,r=Xn,l=bi,c=ln.DEFAULT_ANISOTROPY,d=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Zs(),this.name="",this.source=new Vu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ss:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case Vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ss:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case Vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Cu;ln.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,i=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*a,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*a,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*a,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*a,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],d=l[4],u=l[8],f=l[1],h=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(d-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,b=(h+1)/2,P=(g+1)/2,T=(d+f)/4,_=(u+x)/4,A=(m+p)/4;return v>b&&v>P?v<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(v),i=T/n,a=_/n):b>P?b<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(b),n=T/i,a=A/i):P<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(P),n=_/a,i=A/a),this.set(n,i,a,e),this}let M=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-d)*(f-d));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(u-x)/M,this.z=(f-d)/M,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cm extends rs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new ln(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Vu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends cm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Wu extends ln{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Te,this.minFilter=Te,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hm extends ln{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Te,this.minFilter=Te,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,o,r){let l=n[i+0],c=n[i+1],d=n[i+2],u=n[i+3];const f=a[o+0],h=a[o+1],m=a[o+2],x=a[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u;return}if(r===1){t[e+0]=f,t[e+1]=h,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==h||d!==m){let p=1-r;const g=l*f+c*h+d*m+u*x,M=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){const P=Math.sqrt(v),T=Math.atan2(P,g*M);p=Math.sin(p*T)/P,r=Math.sin(r*T)/P}const b=r*M;if(l=l*p+f*b,c=c*p+h*b,d=d*p+m*b,u=u*p+x*b,p===1-r){const P=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=P,c*=P,d*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,a,o){const r=n[i],l=n[i+1],c=n[i+2],d=n[i+3],u=a[o],f=a[o+1],h=a[o+2],m=a[o+3];return t[e]=r*m+d*u+l*h-c*f,t[e+1]=l*m+d*f+c*u-r*h,t[e+2]=c*m+d*h+r*f-l*u,t[e+3]=d*m-r*u-l*f-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(n/2),d=r(i/2),u=r(a/2),f=l(n/2),h=l(i/2),m=l(a/2);switch(o){case"XYZ":this._x=f*d*u+c*h*m,this._y=c*h*u-f*d*m,this._z=c*d*m+f*h*u,this._w=c*d*u-f*h*m;break;case"YXZ":this._x=f*d*u+c*h*m,this._y=c*h*u-f*d*m,this._z=c*d*m-f*h*u,this._w=c*d*u+f*h*m;break;case"ZXY":this._x=f*d*u-c*h*m,this._y=c*h*u+f*d*m,this._z=c*d*m+f*h*u,this._w=c*d*u-f*h*m;break;case"ZYX":this._x=f*d*u-c*h*m,this._y=c*h*u+f*d*m,this._z=c*d*m-f*h*u,this._w=c*d*u+f*h*m;break;case"YZX":this._x=f*d*u+c*h*m,this._y=c*h*u+f*d*m,this._z=c*d*m-f*h*u,this._w=c*d*u-f*h*m;break;case"XZY":this._x=f*d*u-c*h*m,this._y=c*h*u-f*d*m,this._z=c*d*m+f*h*u,this._w=c*d*u+f*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],o=e[1],r=e[5],l=e[9],c=e[2],d=e[6],u=e[10],f=n+r+u;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(d-l)*h,this._y=(a-c)*h,this._z=(o-i)*h}else if(n>r&&n>u){const h=2*Math.sqrt(1+n-r-u);this._w=(d-l)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(a+c)/h}else if(r>u){const h=2*Math.sqrt(1+r-n-u);this._w=(a-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(l+d)/h}else{const h=2*Math.sqrt(1+u-n-r);this._w=(o-i)/h,this._x=(a+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,o=t._w,r=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*r+i*c-a*l,this._y=i*d+o*l+a*r-n*c,this._z=a*d+o*c+n*l-i*r,this._w=o*d-n*r-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,o=this._w;let r=o*t._w+n*t._x+i*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=n,this._y=i,this._z=a,this;const l=1-r*r;if(l<=Number.EPSILON){const h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*i+e*this._y,this._z=h*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,r),u=Math.sin((1-e)*d)/c,f=Math.sin(e*d)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,o=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*o,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*o,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*i-r*n),d=2*(r*e-a*i),u=2*(a*n-o*e);return this.x=e+l*c+o*u-r*d,this.y=n+l*d+r*c-a*u,this.z=i+l*u+a*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=i*l-a*r,this.y=a*o-n*l,this.z=n*r-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dr.copy(this).projectOnVector(t),this.sub(Dr)}reflect(t){return this.sub(Dr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dr=new C,Lh=new Qe;class Bi{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(a,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(t.matrixWorld),this.union(Qa)}const i=t.children;for(let a=0,o=i.length;a<o;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ra),Ja.subVectors(this.max,ra),xs.subVectors(t.a,ra),vs.subVectors(t.b,ra),ys.subVectors(t.c,ra),Si.subVectors(vs,xs),Ei.subVectors(ys,vs),Hi.subVectors(xs,ys);let e=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-Hi.z,Hi.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,Hi.z,0,-Hi.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-Hi.y,Hi.x,0];return!Nr(e,xs,vs,ys,Ja)||(e=[1,0,0,0,1,0,0,0,1],!Nr(e,xs,vs,ys,Ja))?!1:(to.crossVectors(Si,Ei),e=[to.x,to.y,to.z],Nr(e,xs,vs,ys,Ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const si=[new C,new C,new C,new C,new C,new C,new C,new C],zn=new C,Qa=new Bi,xs=new C,vs=new C,ys=new C,Si=new C,Ei=new C,Hi=new C,ra=new C,Ja=new C,to=new C,Vi=new C;function Nr(s,t,e,n,i){for(let a=0,o=s.length-3;a<=o;a+=3){Vi.fromArray(s,a);const r=i.x*Math.abs(Vi.x)+i.y*Math.abs(Vi.y)+i.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),d=n.dot(Vi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>r)return!1}return!0}const dm=new Bi,la=new C,Or=new C;class ls{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):dm.setFromPoints(t).getCenter(n);let i=0;for(let a=0,o=t.length;a<o;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;la.subVectors(t,this.center);const e=la.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(la,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Or.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(la.copy(t.center).add(Or)),this.expandByPoint(la.copy(t.center).sub(Or))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ai=new C,Ur=new C,eo=new C,wi=new C,kr=new C,no=new C,Fr=new C;class za{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ur.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),wi.copy(this.origin).sub(Ur);const a=t.distanceTo(e)*.5,o=-this.direction.dot(eo),r=wi.dot(this.direction),l=-wi.dot(eo),c=wi.lengthSq(),d=Math.abs(1-o*o);let u,f,h,m;if(d>0)if(u=o*l-r,f=o*r-l,m=a*d,u>=0)if(f>=-m)if(f<=m){const x=1/d;u*=x,f*=x,h=u*(u+o*f+2*r)+f*(o*u+f+2*l)+c}else f=a,u=Math.max(0,-(o*f+r)),h=-u*u+f*(f+2*l)+c;else f=-a,u=Math.max(0,-(o*f+r)),h=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*a+r)),f=u>0?-a:Math.min(Math.max(-a,-l),a),h=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-a,-l),a),h=f*(f+2*l)+c):(u=Math.max(0,-(o*a+r)),f=u>0?a:Math.min(Math.max(-a,-l),a),h=-u*u+f*(f+2*l)+c);else f=o>0?-a:a,u=Math.max(0,-(o*f+r)),h=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ur).addScaledVector(eo,f),h}intersectSphere(t,e){ai.subVectors(t.center,this.origin);const n=ai.dot(this.direction),i=ai.dot(ai)-n*n,a=t.radius*t.radius;if(i>a)return null;const o=Math.sqrt(a-i),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,o,r,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),d>=0?(a=(t.min.y-f.y)*d,o=(t.max.y-f.y)*d):(a=(t.max.y-f.y)*d,o=(t.min.y-f.y)*d),n>o||a>i||((a>n||isNaN(n))&&(n=a),(o<i||isNaN(i))&&(i=o),u>=0?(r=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(r=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,i,a){kr.subVectors(e,t),no.subVectors(n,t),Fr.crossVectors(kr,no);let o=this.direction.dot(Fr),r;if(o>0){if(i)return null;r=1}else if(o<0)r=-1,o=-o;else return null;wi.subVectors(this.origin,t);const l=r*this.direction.dot(no.crossVectors(wi,no));if(l<0)return null;const c=r*this.direction.dot(kr.cross(wi));if(c<0||l+c>o)return null;const d=-r*wi.dot(Fr);return d<0?null:this.at(d/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,i,a,o,r,l,c,d,u,f,h,m,x,p){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,o,r,l,c,d,u,f,h,m,x,p)}set(t,e,n,i,a,o,r,l,c,d,u,f,h,m,x,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=a,g[5]=o,g[9]=r,g[13]=l,g[2]=c,g[6]=d,g[10]=u,g[14]=f,g[3]=h,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/bs.setFromMatrixColumn(t,0).length(),a=1/bs.setFromMatrixColumn(t,1).length(),o=1/bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=o*d,h=o*u,m=r*d,x=r*u;e[0]=l*d,e[4]=-l*u,e[8]=c,e[1]=h+m*c,e[5]=f-x*c,e[9]=-r*l,e[2]=x-f*c,e[6]=m+h*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*d,h=l*u,m=c*d,x=c*u;e[0]=f+x*r,e[4]=m*r-h,e[8]=o*c,e[1]=o*u,e[5]=o*d,e[9]=-r,e[2]=h*r-m,e[6]=x+f*r,e[10]=o*l}else if(t.order==="ZXY"){const f=l*d,h=l*u,m=c*d,x=c*u;e[0]=f-x*r,e[4]=-o*u,e[8]=m+h*r,e[1]=h+m*r,e[5]=o*d,e[9]=x-f*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const f=o*d,h=o*u,m=r*d,x=r*u;e[0]=l*d,e[4]=m*c-h,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=h*c-m,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,h=o*c,m=r*l,x=r*c;e[0]=l*d,e[4]=x-f*u,e[8]=m*u+h,e[1]=u,e[5]=o*d,e[9]=-r*d,e[2]=-c*d,e[6]=h*u+m,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*l,h=o*c,m=r*l,x=r*c;e[0]=l*d,e[4]=-u,e[8]=c*d,e[1]=f*u+x,e[5]=o*d,e[9]=h*u-m,e[2]=m*u-h,e[6]=r*d,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(um,t,fm)}lookAt(t,e,n){const i=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ti.crossVectors(n,Mn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ti.crossVectors(n,Mn)),Ti.normalize(),io.crossVectors(Mn,Ti),i[0]=Ti.x,i[4]=io.x,i[8]=Mn.x,i[1]=Ti.y,i[5]=io.y,i[9]=Mn.y,i[2]=Ti.z,i[6]=io.z,i[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,o=n[0],r=n[4],l=n[8],c=n[12],d=n[1],u=n[5],f=n[9],h=n[13],m=n[2],x=n[6],p=n[10],g=n[14],M=n[3],v=n[7],b=n[11],P=n[15],T=i[0],_=i[4],A=i[8],I=i[12],y=i[1],E=i[5],B=i[9],N=i[13],V=i[2],$=i[6],W=i[10],J=i[14],X=i[3],ct=i[7],ut=i[11],ft=i[15];return a[0]=o*T+r*y+l*V+c*X,a[4]=o*_+r*E+l*$+c*ct,a[8]=o*A+r*B+l*W+c*ut,a[12]=o*I+r*N+l*J+c*ft,a[1]=d*T+u*y+f*V+h*X,a[5]=d*_+u*E+f*$+h*ct,a[9]=d*A+u*B+f*W+h*ut,a[13]=d*I+u*N+f*J+h*ft,a[2]=m*T+x*y+p*V+g*X,a[6]=m*_+x*E+p*$+g*ct,a[10]=m*A+x*B+p*W+g*ut,a[14]=m*I+x*N+p*J+g*ft,a[3]=M*T+v*y+b*V+P*X,a[7]=M*_+v*E+b*$+P*ct,a[11]=M*A+v*B+b*W+P*ut,a[15]=M*I+v*N+b*J+P*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],o=t[1],r=t[5],l=t[9],c=t[13],d=t[2],u=t[6],f=t[10],h=t[14],m=t[3],x=t[7],p=t[11],g=t[15];return m*(+a*l*u-i*c*u-a*r*f+n*c*f+i*r*h-n*l*h)+x*(+e*l*h-e*c*f+a*o*f-i*o*h+i*c*d-a*l*d)+p*(+e*c*u-e*r*h-a*o*u+n*o*h+a*r*d-n*c*d)+g*(-i*r*d-e*l*u+e*r*f+i*o*u-n*o*f+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],d=t[8],u=t[9],f=t[10],h=t[11],m=t[12],x=t[13],p=t[14],g=t[15],M=u*p*c-x*f*c+x*l*h-r*p*h-u*l*g+r*f*g,v=m*f*c-d*p*c-m*l*h+o*p*h+d*l*g-o*f*g,b=d*x*c-m*u*c+m*r*h-o*x*h-d*r*g+o*u*g,P=m*u*l-d*x*l-m*r*f+o*x*f+d*r*p-o*u*p,T=e*M+n*v+i*b+a*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const _=1/T;return t[0]=M*_,t[1]=(x*f*a-u*p*a-x*i*h+n*p*h+u*i*g-n*f*g)*_,t[2]=(r*p*a-x*l*a+x*i*c-n*p*c-r*i*g+n*l*g)*_,t[3]=(u*l*a-r*f*a-u*i*c+n*f*c+r*i*h-n*l*h)*_,t[4]=v*_,t[5]=(d*p*a-m*f*a+m*i*h-e*p*h-d*i*g+e*f*g)*_,t[6]=(m*l*a-o*p*a-m*i*c+e*p*c+o*i*g-e*l*g)*_,t[7]=(o*f*a-d*l*a+d*i*c-e*f*c-o*i*h+e*l*h)*_,t[8]=b*_,t[9]=(m*u*a-d*x*a-m*n*h+e*x*h+d*n*g-e*u*g)*_,t[10]=(o*x*a-m*r*a+m*n*c-e*x*c-o*n*g+e*r*g)*_,t[11]=(d*r*a-o*u*a-d*n*c+e*u*c+o*n*h-e*r*h)*_,t[12]=P*_,t[13]=(d*x*i-m*u*i+m*n*f-e*x*f-d*n*p+e*u*p)*_,t[14]=(m*r*i-o*x*i-m*n*l+e*x*l+o*n*p-e*r*p)*_,t[15]=(o*u*i-d*r*i+d*n*l-e*u*l-o*n*f+e*r*f)*_,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,o=t.x,r=t.y,l=t.z,c=a*o,d=a*r;return this.set(c*o+n,c*r-i*l,c*l+i*r,0,c*r+i*l,d*r+n,d*l-i*o,0,c*l-i*r,d*l+i*o,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,o){return this.set(1,n,a,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,c=a+a,d=o+o,u=r+r,f=a*c,h=a*d,m=a*u,x=o*d,p=o*u,g=r*u,M=l*c,v=l*d,b=l*u,P=n.x,T=n.y,_=n.z;return i[0]=(1-(x+g))*P,i[1]=(h+b)*P,i[2]=(m-v)*P,i[3]=0,i[4]=(h-b)*T,i[5]=(1-(f+g))*T,i[6]=(p+M)*T,i[7]=0,i[8]=(m+v)*_,i[9]=(p-M)*_,i[10]=(1-(f+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=bs.set(i[0],i[1],i[2]).length();const o=bs.set(i[4],i[5],i[6]).length(),r=bs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],Bn.copy(this);const c=1/a,d=1/o,u=1/r;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=d,Bn.elements[5]*=d,Bn.elements[6]*=d,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,e.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=r,this}makePerspective(t,e,n,i,a,o,r=mi){const l=this.elements,c=2*a/(e-t),d=2*a/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let h,m;if(r===mi)h=-(o+a)/(o-a),m=-2*o*a/(o-a);else if(r===Zo)h=-o/(o-a),m=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,a,o,r=mi){const l=this.elements,c=1/(e-t),d=1/(n-i),u=1/(o-a),f=(e+t)*c,h=(n+i)*d;let m,x;if(r===mi)m=(o+a)*u,x=-2*u;else if(r===Zo)m=a*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const bs=new C,Bn=new pe,um=new C(0,0,0),fm=new C(1,1,1),Ti=new C,io=new C,Mn=new C,Ih=new pe,Dh=new Qe;class Yn{constructor(t=0,e=0,n=0,i=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],o=i[4],r=i[8],l=i[1],c=i[5],d=i[9],u=i[2],f=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(Je(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(r,h));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class $c{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pm=0;const Nh=new C,_s=new Qe,oi=new pe,so=new C,ca=new C,mm=new C,gm=new Qe,Oh=new C(1,0,0),Uh=new C(0,1,0),kh=new C(0,0,1),Fh={type:"added"},xm={type:"removed"},Ms={type:"childadded",child:null},zr={type:"childremoved",child:null};class Ae extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new C,e=new Yn,n=new Qe,i=new C(1,1,1);function a(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new Jt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(Oh,t)}rotateY(t){return this.rotateOnAxis(Uh,t)}rotateZ(t){return this.rotateOnAxis(kh,t)}translateOnAxis(t,e){return Nh.copy(t).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oh,t)}translateY(t){return this.translateOnAxis(Uh,t)}translateZ(t){return this.translateOnAxis(kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?so.copy(t):so.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ca,so,this.up):oi.lookAt(so,ca,this.up),this.quaternion.setFromRotationMatrix(oi),i&&(oi.extractRotation(i.matrixWorld),_s.setFromRotationMatrix(oi),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xm),zr.child=t,this.dispatchEvent(zr),zr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,t,mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(t.materials,this.material[l]));i.material=r}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];i.animations.push(a(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),u=o(t.shapes),f=o(t.skeletons),h=o(t.animations),m=o(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(r){const l=[];for(const c in r){const d=r[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ae.DEFAULT_UP=new C(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new C,ri=new C,Br=new C,li=new C,Ss=new C,Es=new C,zh=new C,Gr=new C,Hr=new C,Vr=new C,Wr=new Se,qr=new Se,$r=new Se;class qn{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Gn.subVectors(t,e),i.cross(Gn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){Gn.subVectors(i,e),ri.subVectors(n,e),Br.subVectors(t,e);const o=Gn.dot(Gn),r=Gn.dot(ri),l=Gn.dot(Br),c=ri.dot(ri),d=ri.dot(Br),u=o*c-r*r;if(u===0)return a.set(0,0,0),null;const f=1/u,h=(c*l-r*d)*f,m=(o*d-r*l)*f;return a.set(1-h-m,m,h)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,i,a,o,r,l){return this.getBarycoord(t,e,n,i,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,li.x),l.addScaledVector(o,li.y),l.addScaledVector(r,li.z),l)}static getInterpolatedAttribute(t,e,n,i,a,o){return Wr.setScalar(0),qr.setScalar(0),$r.setScalar(0),Wr.fromBufferAttribute(t,e),qr.fromBufferAttribute(t,n),$r.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Wr,a.x),o.addScaledVector(qr,a.y),o.addScaledVector($r,a.z),o}static isFrontFacing(t,e,n,i){return Gn.subVectors(n,e),ri.subVectors(t,e),Gn.cross(ri).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Gn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return qn.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let o,r;Ss.subVectors(i,n),Es.subVectors(a,n),Gr.subVectors(t,n);const l=Ss.dot(Gr),c=Es.dot(Gr);if(l<=0&&c<=0)return e.copy(n);Hr.subVectors(t,i);const d=Ss.dot(Hr),u=Es.dot(Hr);if(d>=0&&u<=d)return e.copy(i);const f=l*u-d*c;if(f<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(Ss,o);Vr.subVectors(t,a);const h=Ss.dot(Vr),m=Es.dot(Vr);if(m>=0&&h<=m)return e.copy(a);const x=h*c-l*m;if(x<=0&&c>=0&&m<=0)return r=c/(c-m),e.copy(n).addScaledVector(Es,r);const p=d*m-h*u;if(p<=0&&u-d>=0&&h-m>=0)return zh.subVectors(a,i),r=(u-d)/(u-d+(h-m)),e.copy(i).addScaledVector(zh,r);const g=1/(p+x+f);return o=x*g,r=f*g,e.copy(n).addScaledVector(Ss,o).addScaledVector(Es,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},ao={h:0,s:0,l:0};function Xr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ye.workingColorSpace){if(t=qc(t,1),e=Je(e,0,1),n=Je(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,o=2*n-a;this.r=Xr(o,a,t+1/3),this.g=Xr(o,a,t),this.b=Xr(o,a,t-1/3)}return ye.toWorkingColorSpace(this,i),this}setStyle(t,e=Tn){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=i[1],r=i[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){const n=qu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return ye.fromWorkingColorSpace(sn.copy(this),t),Math.round(Je(sn.r*255,0,255))*65536+Math.round(Je(sn.g*255,0,255))*256+Math.round(Je(sn.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(sn.copy(this),e);const n=sn.r,i=sn.g,a=sn.b,o=Math.max(n,i,a),r=Math.min(n,i,a);let l,c;const d=(r+o)/2;if(r===o)l=0,c=0;else{const u=o-r;switch(c=d<=.5?u/(o+r):u/(2-o-r),o){case n:l=(i-a)/u+(i<a?6:0);break;case i:l=(a-n)/u+2;break;case a:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Tn){ye.fromWorkingColorSpace(sn.copy(this),t);const e=sn.r,n=sn.g,i=sn.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(ao);const n=Ta(Ai.h,ao.h,e),i=Ta(Ai.s,ao.s,e),a=Ta(Ai.l,ao.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new Wt;Wt.NAMES=qu;let vm=0;class cs extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Fs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Dl,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Il&&(n.blendSrc=this.blendSrc),this.blendDst!==Dl&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(e){const a=i(t.textures),o=i(t.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ve extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ge=new C,oo=new Bt;class yn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wh,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Is(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Is(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Is(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Is(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),i=dn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),i=dn(i,this.array),a=dn(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wh&&(t.usage=this.usage),t}}class $u extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Xu extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ym=0;const Pn=new pe,Yr=new Ae,ws=new C,Sn=new Bi,ha=new Bi,Ze=new C;class Ie extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?Xu:$u)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Jt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Yr.lookAt(t),Yr.updateMatrix(),this.applyMatrix4(Yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const a=t[n];e.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new te(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];Sn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];ha.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(Sn.min,ha.min),Sn.expandByPoint(Ze),Ze.addVectors(Sn.max,ha.max),Sn.expandByPoint(Ze)):(Sn.expandByPoint(ha.min),Sn.expandByPoint(ha.max))}Sn.getCenter(n);let i=0;for(let a=0,o=t.count;a<o;a++)Ze.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(Ze));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],l=this.morphTargetsRelative;for(let c=0,d=r.count;c<d;c++)Ze.fromBufferAttribute(r,c),l&&(ws.fromBufferAttribute(t,c),Ze.add(ws)),i=Math.max(i,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let A=0;A<n.count;A++)r[A]=new C,l[A]=new C;const c=new C,d=new C,u=new C,f=new Bt,h=new Bt,m=new Bt,x=new C,p=new C;function g(A,I,y){c.fromBufferAttribute(n,A),d.fromBufferAttribute(n,I),u.fromBufferAttribute(n,y),f.fromBufferAttribute(a,A),h.fromBufferAttribute(a,I),m.fromBufferAttribute(a,y),d.sub(c),u.sub(c),h.sub(f),m.sub(f);const E=1/(h.x*m.y-m.x*h.y);isFinite(E)&&(x.copy(d).multiplyScalar(m.y).addScaledVector(u,-h.y).multiplyScalar(E),p.copy(u).multiplyScalar(h.x).addScaledVector(d,-m.x).multiplyScalar(E),r[A].add(x),r[I].add(x),r[y].add(x),l[A].add(p),l[I].add(p),l[y].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,I=M.length;A<I;++A){const y=M[A],E=y.start,B=y.count;for(let N=E,V=E+B;N<V;N+=3)g(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const v=new C,b=new C,P=new C,T=new C;function _(A){P.fromBufferAttribute(i,A),T.copy(P);const I=r[A];v.copy(I),v.sub(P.multiplyScalar(P.dot(I))).normalize(),b.crossVectors(T,I);const E=b.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,E)}for(let A=0,I=M.length;A<I;++A){const y=M[A],E=y.start,B=y.count;for(let N=E,V=E+B;N<V;N+=3)_(t.getX(N+0)),_(t.getX(N+1)),_(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);const i=new C,a=new C,o=new C,r=new C,l=new C,c=new C,d=new C,u=new C;if(t)for(let f=0,h=t.count;f<h;f+=3){const m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,m),a.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),d.subVectors(o,a),u.subVectors(i,a),d.cross(u),r.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),r.add(d),l.add(d),c.add(d),n.setXYZ(m,r.x,r.y,r.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,h=e.count;f<h;f+=3)i.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),d.subVectors(o,a),u.subVectors(i,a),d.cross(u),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(r,l){const c=r.array,d=r.itemSize,u=r.normalized,f=new c.constructor(l.length*d);let h=0,m=0;for(let x=0,p=l.length;x<p;x++){r.isInterleavedBufferAttribute?h=l[x]*r.data.stride+r.offset:h=l[x]*d;for(let g=0;g<d;g++)f[m++]=c[h++]}return new yn(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,n=this.index.array,i=this.attributes;for(const r in i){const l=i[r],c=t(l,n);e.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let d=0,u=c.length;d<u;d++){const f=c[d],h=t(f,n);l.push(h)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,f=c.length;u<f;u++){const h=c[u];d.push(h.toJSON(t.data))}d.length>0&&(i[l]=d,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(e))}const a=t.morphAttributes;for(const c in a){const d=[],u=a[c];for(let f=0,h=u.length;f<h;f++)d.push(u[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bh=new pe,Wi=new za,ro=new ls,Gh=new C,lo=new C,co=new C,ho=new C,jr=new C,uo=new C,Hh=new C,fo=new C;class G extends Ae{constructor(t=new Ie,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=i.length;a<o;a++){const r=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const r=this.morphTargetInfluences;if(a&&r){uo.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=r[l],u=a[l];d!==0&&(jr.fromBufferAttribute(u,t),o?uo.addScaledVector(jr,d):uo.addScaledVector(jr.sub(e),d))}e.add(uo)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(a),Wi.copy(t.ray).recast(t.near),!(ro.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(ro,Gh)===null||Wi.origin.distanceToSquared(Gh)>(t.far-t.near)**2))&&(Bh.copy(a).invert(),Wi.copy(t.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let i;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,u=a.attributes.normal,f=a.groups,h=a.drawRange;if(r!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const p=f[m],g=o[p.materialIndex],M=Math.max(p.start,h.start),v=Math.min(r.count,Math.min(p.start+p.count,h.start+h.count));for(let b=M,P=v;b<P;b+=3){const T=r.getX(b),_=r.getX(b+1),A=r.getX(b+2);i=po(this,g,t,n,c,d,u,T,_,A),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const m=Math.max(0,h.start),x=Math.min(r.count,h.start+h.count);for(let p=m,g=x;p<g;p+=3){const M=r.getX(p),v=r.getX(p+1),b=r.getX(p+2);i=po(this,o,t,n,c,d,u,M,v,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const p=f[m],g=o[p.materialIndex],M=Math.max(p.start,h.start),v=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let b=M,P=v;b<P;b+=3){const T=b,_=b+1,A=b+2;i=po(this,g,t,n,c,d,u,T,_,A),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const m=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let p=m,g=x;p<g;p+=3){const M=p,v=p+1,b=p+2;i=po(this,o,t,n,c,d,u,M,v,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function bm(s,t,e,n,i,a,o,r){let l;if(t.side===mn?l=n.intersectTriangle(o,a,i,!0,r):l=n.intersectTriangle(i,a,o,t.side===yi,r),l===null)return null;fo.copy(r),fo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(fo);return c<e.near||c>e.far?null:{distance:c,point:fo.clone(),object:s}}function po(s,t,e,n,i,a,o,r,l,c){s.getVertexPosition(r,lo),s.getVertexPosition(l,co),s.getVertexPosition(c,ho);const d=bm(s,t,e,n,lo,co,ho,Hh);if(d){const u=new C;qn.getBarycoord(Hh,lo,co,ho,u),i&&(d.uv=qn.getInterpolatedAttribute(i,r,l,c,u,new Bt)),a&&(d.uv1=qn.getInterpolatedAttribute(a,r,l,c,u,new Bt)),o&&(d.normal=qn.getInterpolatedAttribute(o,r,l,c,u,new C),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a:r,b:l,c,normal:new C,materialIndex:0};qn.getNormal(lo,co,ho,f.normal),d.face=f,d.barycoord=u}return d}class _t extends Ie{constructor(t=1,e=1,n=1,i=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:o};const r=this;i=Math.floor(i),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],d=[],u=[];let f=0,h=0;m("z","y","x",-1,-1,n,e,t,o,a,0),m("z","y","x",1,-1,n,e,-t,o,a,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,a,4),m("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(u,2));function m(x,p,g,M,v,b,P,T,_,A,I){const y=b/_,E=P/A,B=b/2,N=P/2,V=T/2,$=_+1,W=A+1;let J=0,X=0;const ct=new C;for(let ut=0;ut<W;ut++){const ft=ut*E-N;for(let $t=0;$t<$;$t++){const Yt=$t*y-B;ct[x]=Yt*M,ct[p]=ft*v,ct[g]=V,c.push(ct.x,ct.y,ct.z),ct[x]=0,ct[p]=0,ct[g]=T>0?1:-1,d.push(ct.x,ct.y,ct.z),u.push($t/_),u.push(1-ut/A),J+=1}}for(let ut=0;ut<A;ut++)for(let ft=0;ft<_;ft++){const $t=f+ft+$*ut,Yt=f+ft+$*(ut+1),nt=f+(ft+1)+$*(ut+1),rt=f+(ft+1)+$*ut;l.push($t,Yt,rt),l.push(Yt,nt,rt),X+=6}r.addGroup(h,X,I),h+=X,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _t(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function js(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function un(s){const t={};for(let e=0;e<s.length;e++){const n=js(s[e]);for(const i in n)t[i]=n[i]}return t}function _m(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Yu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}const Mm={clone:js,merge:un};var Sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zi extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sm,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=_m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ju extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ri=new C,Vh=new Bt,Wh=new Bt;class pn extends ju{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,Vh,Wh),e.subVectors(Wh,Vh)}setViewOffset(t,e,n,i,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ts=-90,As=1;class wm extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new pn(Ts,As,t,e);i.layers=this.layers,this.add(i);const a=new pn(Ts,As,t,e);a.layers=this.layers,this.add(a);const o=new pn(Ts,As,t,e);o.layers=this.layers,this.add(o);const r=new pn(Ts,As,t,e);r.layers=this.layers,this.add(r);const l=new pn(Ts,As,t,e);l.layers=this.layers,this.add(l);const c=new pn(Ts,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,o,r,l]=e;for(const c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,d]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,r),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(u,f,h),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Ku extends ln{constructor(t,e,n,i,a,o,r,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:qs,super(t,e,n,i,a,o,r,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Tm extends Fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ku(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Wn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _t(5,5,5),a=new zi({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Ui});a.uniforms.tEquirect.value=e;const o=new G(i,a),r=e.minFilter;return e.minFilter===ns&&(e.minFilter=Wn),new wm(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(a)}}const Kr=new C,Am=new C,Rm=new Jt;class ui{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Kr.subVectors(n,e).cross(Am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Kr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rm.getNormalMatrix(t),i=this.coplanarPoint(Kr).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new ls,mo=new C;class Xc{constructor(t=new ui,e=new ui,n=new ui,i=new ui,a=new ui,o=new ui){this.planes=[t,e,n,i,a,o]}set(t,e,n,i,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi){const n=this.planes,i=t.elements,a=i[0],o=i[1],r=i[2],l=i[3],c=i[4],d=i[5],u=i[6],f=i[7],h=i[8],m=i[9],x=i[10],p=i[11],g=i[12],M=i[13],v=i[14],b=i[15];if(n[0].setComponents(l-a,f-c,p-h,b-g).normalize(),n[1].setComponents(l+a,f+c,p+h,b+g).normalize(),n[2].setComponents(l+o,f+d,p+m,b+M).normalize(),n[3].setComponents(l-o,f-d,p-m,b-M).normalize(),n[4].setComponents(l-r,f-u,p-x,b-v).normalize(),e===mi)n[5].setComponents(l+r,f+u,p+x,b+v).normalize();else if(e===Zo)n[5].setComponents(r,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(mo.x=i.normal.x>0?t.max.x:t.min.x,mo.y=i.normal.y>0?t.max.y:t.min.y,mo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Zu(){let s=null,t=!1,e=null,n=null;function i(a,o){e(a,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Pm(s){const t=new WeakMap;function e(r,l){const c=r.array,d=r.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,d),r.onUploadCallback();let h;if(c instanceof Float32Array)h=s.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?h=s.HALF_FLOAT:h=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=s.SHORT;else if(c instanceof Uint32Array)h=s.UNSIGNED_INT;else if(c instanceof Int32Array)h=s.INT;else if(c instanceof Int8Array)h=s.BYTE;else if(c instanceof Uint8Array)h=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function n(r,l,c){const d=l.array,u=l.updateRanges;if(s.bindBuffer(c,r),u.length===0)s.bufferSubData(c,0,d);else{u.sort((h,m)=>h.start-m.start);let f=0;for(let h=1;h<u.length;h++){const m=u[f],x=u[h];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let h=0,m=u.length;h<m;h++){const x=u[h];s.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(s.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const d=t.get(r);(!d||d.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:i,remove:a,update:o}}class Le extends Ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,o=e/2,r=Math.floor(n),l=Math.floor(i),c=r+1,d=l+1,u=t/r,f=e/l,h=[],m=[],x=[],p=[];for(let g=0;g<d;g++){const M=g*f-o;for(let v=0;v<c;v++){const b=v*u-a;m.push(b,-M,0),x.push(0,0,1),p.push(v/r),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<r;M++){const v=M+c*g,b=M+c*(g+1),P=M+1+c*(g+1),T=M+1+c*g;h.push(v,b,T),h.push(b,P,T)}this.setIndex(h),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.width,t.height,t.widthSegments,t.heightSegments)}}var Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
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
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
#endif`,zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Wm=`#ifdef USE_BUMPMAP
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jm=`#define PI 3.141592653589793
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
} // validated`,t0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,e0=`vec3 transformedNormal = objectNormal;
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
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`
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
}`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x0=`#ifdef USE_GRADIENTMAP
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
}`,v0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_0=`uniform bool receiveShadow;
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
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A0=`PhysicalMaterial material;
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
#endif`,R0=`struct PhysicalMaterial {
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
}`,P0=`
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z0=`#if defined( USE_POINTS_UV )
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
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,$0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q0=`#ifdef USE_NORMALMAP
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
#endif`,J0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pg=`float getShadowMask() {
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
}`,mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cg=`uniform sampler2D t2D;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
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
}`,Ug=`#if DEPTH_PACKING == 3200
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
}`,kg=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Wg=`uniform vec3 diffuse;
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
}`,qg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
}`,Xg=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,jg=`#define NORMAL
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
}`,Kg=`#define NORMAL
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
}`,Zg=`#define PHONG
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
}`,Qg=`#define PHONG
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
}`,Jg=`#define STANDARD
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
}`,t1=`#define STANDARD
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
}`,e1=`#define TOON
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
}`,n1=`#define TOON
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
}`,i1=`uniform float size;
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
}`,s1=`uniform vec3 diffuse;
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
}`,a1=`#include <common>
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
}`,o1=`uniform vec3 color;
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
}`,r1=`uniform float rotation;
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
}`,l1=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Cm,alphahash_pars_fragment:Lm,alphamap_fragment:Im,alphamap_pars_fragment:Dm,alphatest_fragment:Nm,alphatest_pars_fragment:Om,aomap_fragment:Um,aomap_pars_fragment:km,batching_pars_vertex:Fm,batching_vertex:zm,begin_vertex:Bm,beginnormal_vertex:Gm,bsdfs:Hm,iridescence_fragment:Vm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:qm,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Xm,clipping_planes_vertex:Ym,color_fragment:jm,color_pars_fragment:Km,color_pars_vertex:Zm,color_vertex:Qm,common:Jm,cube_uv_reflection_fragment:t0,defaultnormal_vertex:e0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:s0,emissivemap_pars_fragment:a0,colorspace_fragment:o0,colorspace_pars_fragment:r0,envmap_fragment:l0,envmap_common_pars_fragment:c0,envmap_pars_fragment:h0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:M0,envmap_vertex:u0,fog_vertex:f0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:x0,lightmap_pars_fragment:v0,lights_lambert_fragment:y0,lights_lambert_pars_fragment:b0,lights_pars_begin:_0,lights_toon_fragment:S0,lights_toon_pars_fragment:E0,lights_phong_fragment:w0,lights_phong_pars_fragment:T0,lights_physical_fragment:A0,lights_physical_pars_fragment:R0,lights_fragment_begin:P0,lights_fragment_maps:C0,lights_fragment_end:L0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:D0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:O0,map_fragment:U0,map_pars_fragment:k0,map_particle_fragment:F0,map_particle_pars_fragment:z0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:G0,morphinstance_vertex:H0,morphcolor_vertex:V0,morphnormal_vertex:W0,morphtarget_pars_vertex:q0,morphtarget_vertex:$0,normal_fragment_begin:X0,normal_fragment_maps:Y0,normal_pars_fragment:j0,normal_pars_vertex:K0,normal_vertex:Z0,normalmap_pars_fragment:Q0,clearcoat_normal_fragment_begin:J0,clearcoat_normal_fragment_maps:tg,clearcoat_pars_fragment:eg,iridescence_pars_fragment:ng,opaque_fragment:ig,packing:sg,premultiplied_alpha_fragment:ag,project_vertex:og,dithering_fragment:rg,dithering_pars_fragment:lg,roughnessmap_fragment:cg,roughnessmap_pars_fragment:hg,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:ug,shadowmap_vertex:fg,shadowmask_pars_fragment:pg,skinbase_vertex:mg,skinning_pars_vertex:gg,skinning_vertex:xg,skinnormal_vertex:vg,specularmap_fragment:yg,specularmap_pars_fragment:bg,tonemapping_fragment:_g,tonemapping_pars_fragment:Mg,transmission_fragment:Sg,transmission_pars_fragment:Eg,uv_pars_fragment:wg,uv_pars_vertex:Tg,uv_vertex:Ag,worldpos_vertex:Rg,background_vert:Pg,background_frag:Cg,backgroundCube_vert:Lg,backgroundCube_frag:Ig,cube_vert:Dg,cube_frag:Ng,depth_vert:Og,depth_frag:Ug,distanceRGBA_vert:kg,distanceRGBA_frag:Fg,equirect_vert:zg,equirect_frag:Bg,linedashed_vert:Gg,linedashed_frag:Hg,meshbasic_vert:Vg,meshbasic_frag:Wg,meshlambert_vert:qg,meshlambert_frag:$g,meshmatcap_vert:Xg,meshmatcap_frag:Yg,meshnormal_vert:jg,meshnormal_frag:Kg,meshphong_vert:Zg,meshphong_frag:Qg,meshphysical_vert:Jg,meshphysical_frag:t1,meshtoon_vert:e1,meshtoon_frag:n1,points_vert:i1,points_frag:s1,shadow_vert:a1,shadow_frag:o1,sprite_vert:r1,sprite_frag:l1},gt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Jn={basic:{uniforms:un([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:un([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:un([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:un([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:un([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:un([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:un([gt.points,gt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:un([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:un([gt.common,gt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:un([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:un([gt.sprite,gt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:un([gt.common,gt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:un([gt.lights,gt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Jn.physical={uniforms:un([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const go={r:0,b:0,g:0},$i=new Yn,c1=new pe;function h1(s,t,e,n,i,a,o){const r=new Wt(0);let l=a===!0?0:1,c,d,u=null,f=0,h=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1;const b=m(M);b===null?g(r,l):b&&b.isColor&&(g(b,1),v=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(M,v){const b=m(v);b&&(b.isCubeTexture||b.mapping===lr)?(d===void 0&&(d=new G(new _t(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:js(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(P,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),$i.copy(v.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(c1.makeRotationFromEuler($i)),d.material.toneMapped=ye.getTransfer(b.colorSpace)!==Pe,(u!==b||f!==b.version||h!==s.toneMapping)&&(d.material.needsUpdate=!0,u=b,f=b.version,h=s.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new G(new Le(2,2),new zi({name:"BackgroundMaterial",uniforms:js(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ye.getTransfer(b.colorSpace)!==Pe,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,h=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,v){M.getRGB(go,Yu(s)),n.buffers.color.setClear(go.r,go.g,go.b,v,o)}return{getClearColor:function(){return r},setClearColor:function(M,v=1){r.set(M),l=v,g(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(r,l)},render:x,addToRenderList:p}}function d1(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let a=i,o=!1;function r(y,E,B,N,V){let $=!1;const W=u(N,B,E);a!==W&&(a=W,c(a.object)),$=h(y,N,B,V),$&&m(y,N,B,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,b(y,E,B,N),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function d(y){return s.deleteVertexArray(y)}function u(y,E,B){const N=B.wireframe===!0;let V=n[y.id];V===void 0&&(V={},n[y.id]=V);let $=V[E.id];$===void 0&&($={},V[E.id]=$);let W=$[N];return W===void 0&&(W=f(l()),$[N]=W),W}function f(y){const E=[],B=[],N=[];for(let V=0;V<e;V++)E[V]=0,B[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:B,attributeDivisors:N,object:y,attributes:{},index:null}}function h(y,E,B,N){const V=a.attributes,$=E.attributes;let W=0;const J=B.getAttributes();for(const X in J)if(J[X].location>=0){const ut=V[X];let ft=$[X];if(ft===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor)),ut===void 0||ut.attribute!==ft||ft&&ut.data!==ft.data)return!0;W++}return a.attributesNum!==W||a.index!==N}function m(y,E,B,N){const V={},$=E.attributes;let W=0;const J=B.getAttributes();for(const X in J)if(J[X].location>=0){let ut=$[X];ut===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor));const ft={};ft.attribute=ut,ut&&ut.data&&(ft.data=ut.data),V[X]=ft,W++}a.attributes=V,a.attributesNum=W,a.index=N}function x(){const y=a.newAttributes;for(let E=0,B=y.length;E<B;E++)y[E]=0}function p(y){g(y,0)}function g(y,E){const B=a.newAttributes,N=a.enabledAttributes,V=a.attributeDivisors;B[y]=1,N[y]===0&&(s.enableVertexAttribArray(y),N[y]=1),V[y]!==E&&(s.vertexAttribDivisor(y,E),V[y]=E)}function M(){const y=a.newAttributes,E=a.enabledAttributes;for(let B=0,N=E.length;B<N;B++)E[B]!==y[B]&&(s.disableVertexAttribArray(B),E[B]=0)}function v(y,E,B,N,V,$,W){W===!0?s.vertexAttribIPointer(y,E,B,V,$):s.vertexAttribPointer(y,E,B,N,V,$)}function b(y,E,B,N){x();const V=N.attributes,$=B.getAttributes(),W=E.defaultAttributeValues;for(const J in $){const X=$[J];if(X.location>=0){let ct=V[J];if(ct===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),ct!==void 0){const ut=ct.normalized,ft=ct.itemSize,$t=t.get(ct);if($t===void 0)continue;const Yt=$t.buffer,nt=$t.type,rt=$t.bytesPerElement,At=nt===s.INT||nt===s.UNSIGNED_INT||ct.gpuType===kc;if(ct.isInterleavedBufferAttribute){const St=ct.data,zt=St.stride,Ot=ct.offset;if(St.isInstancedInterleavedBuffer){for(let Ut=0;Ut<X.locationSize;Ut++)g(X.location+Ut,St.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Ut=0;Ut<X.locationSize;Ut++)p(X.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let Ut=0;Ut<X.locationSize;Ut++)v(X.location+Ut,ft/X.locationSize,nt,ut,zt*rt,(Ot+ft/X.locationSize*Ut)*rt,At)}else{if(ct.isInstancedBufferAttribute){for(let St=0;St<X.locationSize;St++)g(X.location+St,ct.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let St=0;St<X.locationSize;St++)p(X.location+St);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let St=0;St<X.locationSize;St++)v(X.location+St,ft/X.locationSize,nt,ut,ft*rt,ft/X.locationSize*St*rt,At)}}else if(W!==void 0){const ut=W[J];if(ut!==void 0)switch(ut.length){case 2:s.vertexAttrib2fv(X.location,ut);break;case 3:s.vertexAttrib3fv(X.location,ut);break;case 4:s.vertexAttrib4fv(X.location,ut);break;default:s.vertexAttrib1fv(X.location,ut)}}}}M()}function P(){A();for(const y in n){const E=n[y];for(const B in E){const N=E[B];for(const V in N)d(N[V].object),delete N[V];delete E[B]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const E=n[y.id];for(const B in E){const N=E[B];for(const V in N)d(N[V].object),delete N[V];delete E[B]}delete n[y.id]}function _(y){for(const E in n){const B=n[E];if(B[y.id]===void 0)continue;const N=B[y.id];for(const V in N)d(N[V].object),delete N[V];delete B[y.id]}}function A(){I(),o=!0,a!==i&&(a=i,c(a.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:A,resetDefaultState:I,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function u1(s,t,e){let n;function i(c){n=c}function a(c,d){s.drawArrays(n,c,d),e.update(d,n,1)}function o(c,d,u){u!==0&&(s.drawArraysInstanced(n,c,d,u),e.update(d,n,u))}function r(c,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let h=0;for(let m=0;m<u;m++)h+=d[m];e.update(h,n,1)}function l(c,d,u,f){if(u===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<c.length;m++)o(c[m],d[m],f[m]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=d[x];for(let x=0;x<f.length;x++)e.update(m,n,f[x])}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function f1(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==Xn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(_){const A=_===Fa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==bi&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==ei&&!A)}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){const _=t.get("EXT_clip_control");_.clipControlEXT(_.LOWER_LEFT_EXT,_.ZERO_TO_ONE_EXT)}const h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:P,maxSamples:T}}function p1(s){const t=this;let e=null,n=0,i=!1,a=!1;const o=new ui,r=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const h=u.length!==0||f||n!==0||i;return i=f,n=u.length,h},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=d(u,f,0)},this.setState=function(u,f,h){const m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!i||m===null||m.length===0||a&&!p)a?d(null):c();else{const M=a?0:n,v=M*4;let b=g.clippingState||null;l.value=b,b=d(m,f,v,h);for(let P=0;P!==v;++P)b[P]=e[P];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,f,h,m){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=l.value,m!==!0||p===null){const g=h+x*4,M=f.matrixWorldInverse;r.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,b=h;v!==x;++v,b+=4)o.copy(u[v]).applyMatrix4(M,r),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function m1(s){let t=new WeakMap;function e(o,r){return r===Gl?o.mapping=qs:r===Hl&&(o.mapping=$s),o}function n(o){if(o&&o.isTexture){const r=o.mapping;if(r===Gl||r===Hl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Tm(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const r=o.target;r.removeEventListener("dispose",i);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class Yc extends ju{constructor(t=-1,e=1,n=1,i=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,o=n+t,r=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=d*this.view.offsetY,l=r-d*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Os=4,qh=[.125,.215,.35,.446,.526,.582],es=20,Zr=new Yc,$h=new Wt;let Qr=null,Jr=0,tl=0,el=!1;const Qi=(1+Math.sqrt(5))/2,Rs=1/Qi,Xh=[new C(-Qi,Rs,0),new C(Qi,Rs,0),new C(-Rs,0,Qi),new C(Rs,0,Qi),new C(0,Qi,-Rs),new C(0,Qi,Rs),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class Yh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Qr=this._renderer.getRenderTarget(),Jr=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qr,Jr,tl),this._renderer.xr.enabled=el,t.scissorTest=!1,xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qr=this._renderer.getRenderTarget(),Jr=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:Fa,format:Xn,colorSpace:_i,depthBuffer:!1},i=jh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jh(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=g1(a)),this._blurMaterial=x1(a,t,e)}return i}_compileMaterial(t){const e=new G(this._lodPlanes[0],t);this._renderer.compile(e,Zr)}_sceneToCubeUV(t,e,n,i){const r=new pn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor($h),d.toneMapping=xi,d.autoClear=!1;const h=new ve({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),m=new G(new _t,h);let x=!1;const p=t.background;p?p.isColor&&(h.color.copy(p),t.background=null,x=!0):(h.color.copy($h),x=!0);for(let g=0;g<6;g++){const M=g%3;M===0?(r.up.set(0,l[g],0),r.lookAt(c[g],0,0)):M===1?(r.up.set(0,0,l[g]),r.lookAt(0,c[g],0)):(r.up.set(0,l[g],0),r.lookAt(0,0,c[g]));const v=this._cubeSize;xo(i,M*v,g>2?v:0,v,v),d.setRenderTarget(i),x&&d.render(m,r),d.render(t,r)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===qs||t.mapping===$s;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kh());const a=i?this._cubemapMaterial:this._equirectMaterial,o=new G(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=t;const l=this._cubeSize;xo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Zr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=Xh[(i-a-1)%Xh.length];this._blur(t,a-1,a,o,r)}e.autoClear=n}_blur(t,e,n,i,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",a),this._halfBlur(o,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new G(this._lodPlanes[i],c),f=c.uniforms,h=this._sizeLods[n]-1,m=isFinite(a)?Math.PI/(2*h):2*Math.PI/(2*es-1),x=a/m,p=isFinite(a)?1+Math.floor(d*x):es;p>es&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${es}`);const g=[];let M=0;for(let _=0;_<es;++_){const A=_/x,I=Math.exp(-A*A/2);g.push(I),_===0?M+=I:_<p&&(M+=2*I)}for(let _=0;_<g.length;_++)g[_]=g[_]/M;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=g,f.latitudinal.value=o==="latitudinal",r&&(f.poleAxis.value=r);const{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;const b=this._sizeLods[i],P=3*b*(i>v-Os?i-v+Os:0),T=4*(this._cubeSize-b);xo(e,P,T,3*b,2*b),l.setRenderTarget(e),l.render(u,Zr)}}function g1(s){const t=[],e=[],n=[];let i=s;const a=s-Os+1+qh.length;for(let o=0;o<a;o++){const r=Math.pow(2,i);e.push(r);let l=1/r;o>s-Os?l=qh[o-s+Os-1]:o===0&&(l=0),n.push(l);const c=1/(r-2),d=-c,u=1+c,f=[d,d,u,d,u,u,d,d,u,u,d,u],h=6,m=6,x=3,p=2,g=1,M=new Float32Array(x*m*h),v=new Float32Array(p*m*h),b=new Float32Array(g*m*h);for(let T=0;T<h;T++){const _=T%3*2/3-1,A=T>2?0:-1,I=[_,A,0,_+2/3,A,0,_+2/3,A+1,0,_,A,0,_+2/3,A+1,0,_,A+1,0];M.set(I,x*m*T),v.set(f,p*m*T);const y=[T,T,T,T,T,T];b.set(y,g*m*T)}const P=new Ie;P.setAttribute("position",new yn(M,x)),P.setAttribute("uv",new yn(v,p)),P.setAttribute("faceIndex",new yn(b,g)),t.push(P),i>Os&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jh(s,t,e){const n=new Fi(s,t,e);return n.texture.mapping=lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function x1(s,t,e){const n=new Float32Array(es),i=new C(0,1,0);return new zi({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:jc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Kh(){return new zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Zh(){return new zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function v1(s){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===Gl||l===Hl,d=l===qs||l===$s;if(c||d){let u=t.get(r);const f=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==f)return e===null&&(e=new Yh(s)),u=c?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{const h=r.image;return c&&h&&h.height>0||d&&h&&i(h)?(e===null&&(e=new Yh(s)),u=c?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",a),u.texture):null}}}return r}function i(r){let l=0;const c=6;for(let d=0;d<c;d++)r[d]!==void 0&&l++;return l===c}function a(r){const l=r.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function y1(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Bo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function b1(s,t,e,n){const i={},a=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const x=f.morphAttributes[m];for(let p=0,g=x.length;p<g;p++)t.remove(x[p])}f.removeEventListener("dispose",o),delete i[f.id];const h=a.get(f);h&&(t.remove(h),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function r(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const m in f)t.update(f[m],s.ARRAY_BUFFER);const h=u.morphAttributes;for(const m in h){const x=h[m];for(let p=0,g=x.length;p<g;p++)t.update(x[p],s.ARRAY_BUFFER)}}function c(u){const f=[],h=u.index,m=u.attributes.position;let x=0;if(h!==null){const M=h.array;x=h.version;for(let v=0,b=M.length;v<b;v+=3){const P=M[v+0],T=M[v+1],_=M[v+2];f.push(P,T,T,_,_,P)}}else if(m!==void 0){const M=m.array;x=m.version;for(let v=0,b=M.length/3-1;v<b;v+=3){const P=v+0,T=v+1,_=v+2;f.push(P,T,T,_,_,P)}}else return;const p=new(Hu(f)?Xu:$u)(f,1);p.version=x;const g=a.get(u);g&&t.remove(g),a.set(u,p)}function d(u){const f=a.get(u);if(f){const h=u.index;h!==null&&f.version<h.version&&c(u)}else c(u);return a.get(u)}return{get:r,update:l,getWireframeAttribute:d}}function _1(s,t,e){let n;function i(f){n=f}let a,o;function r(f){a=f.type,o=f.bytesPerElement}function l(f,h){s.drawElements(n,h,a,f*o),e.update(h,n,1)}function c(f,h,m){m!==0&&(s.drawElementsInstanced(n,h,a,f*o,m),e.update(h,n,m))}function d(f,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,f,0,m);let p=0;for(let g=0;g<m;g++)p+=h[g];e.update(p,n,1)}function u(f,h,m,x){if(m===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f.length;g++)c(f[g]/o,h[g],x[g]);else{p.multiDrawElementsInstancedWEBGL(n,h,0,a,f,0,x,0,m);let g=0;for(let M=0;M<m;M++)g+=h[M];for(let M=0;M<x.length;M++)e.update(g,n,x[M])}}this.setMode=i,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function M1(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=r*(a/3);break;case s.LINES:e.lines+=r*(a/2);break;case s.LINE_STRIP:e.lines+=r*(a-1);break;case s.LINE_LOOP:e.lines+=r*a;break;case s.POINTS:e.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function S1(s,t,e){const n=new WeakMap,i=new Se;function a(o,r,l){const c=o.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=d!==void 0?d.length:0;let f=n.get(r);if(f===void 0||f.count!==u){let y=function(){A.dispose(),n.delete(r),r.removeEventListener("dispose",y)};var h=y;f!==void 0&&f.texture.dispose();const m=r.morphAttributes.position!==void 0,x=r.morphAttributes.normal!==void 0,p=r.morphAttributes.color!==void 0,g=r.morphAttributes.position||[],M=r.morphAttributes.normal||[],v=r.morphAttributes.color||[];let b=0;m===!0&&(b=1),x===!0&&(b=2),p===!0&&(b=3);let P=r.attributes.position.count*b,T=1;P>t.maxTextureSize&&(T=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const _=new Float32Array(P*T*4*u),A=new Wu(_,P,T,u);A.type=ei,A.needsUpdate=!0;const I=b*4;for(let E=0;E<u;E++){const B=g[E],N=M[E],V=v[E],$=P*T*4*E;for(let W=0;W<B.count;W++){const J=W*I;m===!0&&(i.fromBufferAttribute(B,W),_[$+J+0]=i.x,_[$+J+1]=i.y,_[$+J+2]=i.z,_[$+J+3]=0),x===!0&&(i.fromBufferAttribute(N,W),_[$+J+4]=i.x,_[$+J+5]=i.y,_[$+J+6]=i.z,_[$+J+7]=0),p===!0&&(i.fromBufferAttribute(V,W),_[$+J+8]=i.x,_[$+J+9]=i.y,_[$+J+10]=i.z,_[$+J+11]=V.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new Bt(P,T)},n.set(r,f),r.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let m=0;for(let p=0;p<c.length;p++)m+=c[p];const x=r.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:a}}function E1(s,t,e,n){let i=new WeakMap;function a(l){const c=n.render.frame,d=l.geometry,u=t.get(l,d);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}class Qu extends ln{constructor(t,e,n,i,a,o,r,l,c,d=zs){if(d!==zs&&d!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===zs&&(n=as),n===void 0&&d===Ys&&(n=Xs),super(null,i,a,o,r,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Te,this.minFilter=l!==void 0?l:Te,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ju=new ln,Qh=new Qu(1,1),tf=new Wu,ef=new hm,nf=new Ku,Jh=[],td=[],ed=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function Qs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=Jh[i];if(a===void 0&&(a=new Float32Array(i),Jh[i]=a),t!==0){n.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,s[o].toArray(a,r)}return a}function $e(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Xe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function hr(s,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function w1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function T1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;s.uniform2fv(this.addr,t),Xe(e,t)}}function A1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;s.uniform3fv(this.addr,t),Xe(e,t)}}function R1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;s.uniform4fv(this.addr,t),Xe(e,t)}}function P1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if($e(e,n))return;id.set(n),s.uniformMatrix2fv(this.addr,!1,id),Xe(e,n)}}function C1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if($e(e,n))return;nd.set(n),s.uniformMatrix3fv(this.addr,!1,nd),Xe(e,n)}}function L1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if($e(e,n))return;ed.set(n),s.uniformMatrix4fv(this.addr,!1,ed),Xe(e,n)}}function I1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function D1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;s.uniform2iv(this.addr,t),Xe(e,t)}}function N1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;s.uniform3iv(this.addr,t),Xe(e,t)}}function O1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;s.uniform4iv(this.addr,t),Xe(e,t)}}function U1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function k1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;s.uniform2uiv(this.addr,t),Xe(e,t)}}function F1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;s.uniform3uiv(this.addr,t),Xe(e,t)}}function z1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;s.uniform4uiv(this.addr,t),Xe(e,t)}}function B1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(Qh.compareFunction=Gu,a=Qh):a=Ju,e.setTexture2D(t||a,i)}function G1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ef,i)}function H1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||nf,i)}function V1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||tf,i)}function W1(s){switch(s){case 5126:return w1;case 35664:return T1;case 35665:return A1;case 35666:return R1;case 35674:return P1;case 35675:return C1;case 35676:return L1;case 5124:case 35670:return I1;case 35667:case 35671:return D1;case 35668:case 35672:return N1;case 35669:case 35673:return O1;case 5125:return U1;case 36294:return k1;case 36295:return F1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return B1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return V1}}function q1(s,t){s.uniform1fv(this.addr,t)}function $1(s,t){const e=Qs(t,this.size,2);s.uniform2fv(this.addr,e)}function X1(s,t){const e=Qs(t,this.size,3);s.uniform3fv(this.addr,e)}function Y1(s,t){const e=Qs(t,this.size,4);s.uniform4fv(this.addr,e)}function j1(s,t){const e=Qs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function K1(s,t){const e=Qs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Z1(s,t){const e=Qs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Q1(s,t){s.uniform1iv(this.addr,t)}function J1(s,t){s.uniform2iv(this.addr,t)}function t2(s,t){s.uniform3iv(this.addr,t)}function e2(s,t){s.uniform4iv(this.addr,t)}function n2(s,t){s.uniform1uiv(this.addr,t)}function i2(s,t){s.uniform2uiv(this.addr,t)}function s2(s,t){s.uniform3uiv(this.addr,t)}function a2(s,t){s.uniform4uiv(this.addr,t)}function o2(s,t,e){const n=this.cache,i=t.length,a=hr(e,i);$e(n,a)||(s.uniform1iv(this.addr,a),Xe(n,a));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Ju,a[o])}function r2(s,t,e){const n=this.cache,i=t.length,a=hr(e,i);$e(n,a)||(s.uniform1iv(this.addr,a),Xe(n,a));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ef,a[o])}function l2(s,t,e){const n=this.cache,i=t.length,a=hr(e,i);$e(n,a)||(s.uniform1iv(this.addr,a),Xe(n,a));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||nf,a[o])}function c2(s,t,e){const n=this.cache,i=t.length,a=hr(e,i);$e(n,a)||(s.uniform1iv(this.addr,a),Xe(n,a));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||tf,a[o])}function h2(s){switch(s){case 5126:return q1;case 35664:return $1;case 35665:return X1;case 35666:return Y1;case 35674:return j1;case 35675:return K1;case 35676:return Z1;case 5124:case 35670:return Q1;case 35667:case 35671:return J1;case 35668:case 35672:return t2;case 35669:case 35673:return e2;case 5125:return n2;case 36294:return i2;case 36295:return s2;case 36296:return a2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return r2;case 35680:case 36300:case 36308:case 36293:return l2;case 36289:case 36303:case 36311:case 36292:return c2}}class d2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=W1(e.type)}}class u2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h2(e.type)}}class f2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,o=i.length;a!==o;++a){const r=i[a];r.setValue(t,e[r.id],n)}}}const nl=/(\w+)(\])?(\[|\.)?/g;function sd(s,t){s.seq.push(t),s.map[t.id]=t}function p2(s,t,e){const n=s.name,i=n.length;for(nl.lastIndex=0;;){const a=nl.exec(n),o=nl.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===i){sd(e,c===void 0?new d2(r,s,t):new u2(r,s,t));break}else{let u=e.map[r];u===void 0&&(u=new f2(r),sd(e,u)),e=u}}}class Go{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),o=t.getUniformLocation(e,a.name);p2(a,o,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,o=e.length;a!==o;++a){const r=e[a],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function ad(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const m2=37297;let g2=0;function x2(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=i;o<a;o++){const r=o+1;n.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return n.join(`
`)}function v2(s){const t=ye.getPrimaries(ye.workingColorSpace),e=ye.getPrimaries(s);let n;switch(t===e?n="":t===Ko&&e===jo?n="LinearDisplayP3ToLinearSRGB":t===jo&&e===Ko&&(n="LinearSRGBToLinearDisplayP3"),s){case _i:case cr:return[n,"LinearTransferOETF"];case Tn:case Wc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function od(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+x2(s.getShaderSource(t),o)}else return i}function y2(s,t){const e=v2(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function b2(s,t){let e;switch(t){case _p:e="Linear";break;case Mp:e="Reinhard";break;case Sp:e="Cineon";break;case Ep:e="ACESFilmic";break;case Tp:e="AgX";break;case Ap:e="Neutral";break;case wp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vo=new C;function _2(){ye.getLuminanceCoefficients(vo);const s=vo.x.toFixed(4),t=vo.y.toFixed(4),e=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function S2(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E2(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),o=a.name;let r=1;a.type===s.FLOAT_MAT2&&(r=2),a.type===s.FLOAT_MAT3&&(r=3),a.type===s.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:s.getAttribLocation(t,o),locationSize:r}}return e}function ya(s){return s!==""}function rd(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ld(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const w2=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(s){return s.replace(w2,A2)}const T2=new Map;function A2(s,t){let e=Qt[t];if(e===void 0){const n=T2.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gc(e)}const R2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(s){return s.replace(R2,P2)}function P2(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function hd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function C2(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Pu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===tp?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function L2(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case qs:case $s:t="ENVMAP_TYPE_CUBE";break;case lr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I2(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===$s&&(t="ENVMAP_MODE_REFRACTION"),t}function D2(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Uc:t="ENVMAP_BLENDING_MULTIPLY";break;case yp:t="ENVMAP_BLENDING_MIX";break;case bp:t="ENVMAP_BLENDING_ADD";break}return t}function N2(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function O2(s,t,e,n){const i=s.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=C2(e),c=L2(e),d=I2(e),u=D2(e),f=N2(e),h=M2(e),m=S2(a),x=i.createProgram();let p,g,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ya).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ya).join(`
`),g.length>0&&(g+=`
`)):(p=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),g=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==xi?b2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,y2("linearToOutputTexel",e.outputColorSpace),_2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),o=gc(o),o=rd(o,e),o=ld(o,e),r=gc(r),r=rd(r,e),r=ld(r,e),o=cd(o),r=cd(r),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=M+p+o,b=M+g+r,P=ad(i,i.VERTEX_SHADER,v),T=ad(i,i.FRAGMENT_SHADER,b);i.attachShader(x,P),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function _(E){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(x).trim(),N=i.getShaderInfoLog(P).trim(),V=i.getShaderInfoLog(T).trim();let $=!0,W=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,P,T);else{const J=od(i,P,"vertex"),X=od(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+J+`
`+X)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(N===""||V==="")&&(W=!1);W&&(E.diagnostics={runnable:$,programLog:B,vertexShader:{log:N,prefix:p},fragmentShader:{log:V,prefix:g}})}i.deleteShader(P),i.deleteShader(T),A=new Go(i,x),I=E2(i,x)}let A;this.getUniforms=function(){return A===void 0&&_(this),A};let I;this.getAttributes=function(){return I===void 0&&_(this),I};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,m2)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=T,this}let U2=0;class k2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new F2(t),e.set(t,n)),n}}class F2{constructor(t){this.id=U2++,this.code=t,this.usedTimes=0}}function z2(s,t,e,n,i,a,o){const r=new $c,l=new k2,c=new Set,d=[],u=i.logarithmicDepthBuffer,f=i.reverseDepthBuffer,h=i.vertexTextures;let m=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,E,B,N,V){const $=N.fog,W=V.geometry,J=y.isMeshStandardMaterial?N.environment:null,X=(y.isMeshStandardMaterial?e:t).get(y.envMap||J),ct=X&&X.mapping===lr?X.image.height:null,ut=x[y.type];y.precision!==null&&(m=i.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const ft=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,$t=ft!==void 0?ft.length:0;let Yt=0;W.morphAttributes.position!==void 0&&(Yt=1),W.morphAttributes.normal!==void 0&&(Yt=2),W.morphAttributes.color!==void 0&&(Yt=3);let nt,rt,At,St;if(ut){const Ke=Jn[ut];nt=Ke.vertexShader,rt=Ke.fragmentShader}else nt=y.vertexShader,rt=y.fragmentShader,l.update(y),At=l.getVertexShaderID(y),St=l.getFragmentShaderID(y);const zt=s.getRenderTarget(),Ot=V.isInstancedMesh===!0,Ut=V.isBatchedMesh===!0,kt=!!y.map,ee=!!y.matcap,O=!!X,je=!!y.aoMap,ne=!!y.lightMap,ae=!!y.bumpMap,Gt=!!y.normalMap,me=!!y.displacementMap,Ht=!!y.emissiveMap,L=!!y.metalnessMap,S=!!y.roughnessMap,U=y.anisotropy>0,tt=y.clearcoat>0,Z=y.dispersion>0,et=y.iridescence>0,wt=y.sheen>0,pt=y.transmission>0,xt=U&&!!y.anisotropyMap,oe=tt&&!!y.clearcoatMap,ot=tt&&!!y.clearcoatNormalMap,Rt=tt&&!!y.clearcoatRoughnessMap,Vt=et&&!!y.iridescenceMap,qt=et&&!!y.iridescenceThicknessMap,Tt=wt&&!!y.sheenColorMap,ie=wt&&!!y.sheenRoughnessMap,jt=!!y.specularMap,be=!!y.specularColorMap,k=!!y.specularIntensityMap,mt=pt&&!!y.transmissionMap,Q=pt&&!!y.thicknessMap,at=!!y.gradientMap,yt=!!y.alphaMap,Mt=y.alphaTest>0,re=!!y.alphaHash,Ue=!!y.extensions;let Fe=xi;y.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(Fe=s.toneMapping);const le={shaderID:ut,shaderType:y.type,shaderName:y.name,vertexShader:nt,fragmentShader:rt,defines:y.defines,customVertexShaderID:At,customFragmentShaderID:St,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Ut,batchingColor:Ut&&V._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&V.instanceColor!==null,instancingMorph:Ot&&V.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:zt===null?s.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:_i,alphaToCoverage:!!y.alphaToCoverage,map:kt,matcap:ee,envMap:O,envMapMode:O&&X.mapping,envMapCubeUVHeight:ct,aoMap:je,lightMap:ne,bumpMap:ae,normalMap:Gt,displacementMap:h&&me,emissiveMap:Ht,normalMapObjectSpace:Gt&&y.normalMapType===Lp,normalMapTangentSpace:Gt&&y.normalMapType===Bu,metalnessMap:L,roughnessMap:S,anisotropy:U,anisotropyMap:xt,clearcoat:tt,clearcoatMap:oe,clearcoatNormalMap:ot,clearcoatRoughnessMap:Rt,dispersion:Z,iridescence:et,iridescenceMap:Vt,iridescenceThicknessMap:qt,sheen:wt,sheenColorMap:Tt,sheenRoughnessMap:ie,specularMap:jt,specularColorMap:be,specularIntensityMap:k,transmission:pt,transmissionMap:mt,thicknessMap:Q,gradientMap:at,opaque:y.transparent===!1&&y.blending===Fs&&y.alphaToCoverage===!1,alphaMap:yt,alphaTest:Mt,alphaHash:re,combine:y.combine,mapUv:kt&&p(y.map.channel),aoMapUv:je&&p(y.aoMap.channel),lightMapUv:ne&&p(y.lightMap.channel),bumpMapUv:ae&&p(y.bumpMap.channel),normalMapUv:Gt&&p(y.normalMap.channel),displacementMapUv:me&&p(y.displacementMap.channel),emissiveMapUv:Ht&&p(y.emissiveMap.channel),metalnessMapUv:L&&p(y.metalnessMap.channel),roughnessMapUv:S&&p(y.roughnessMap.channel),anisotropyMapUv:xt&&p(y.anisotropyMap.channel),clearcoatMapUv:oe&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:ot&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(y.sheenRoughnessMap.channel),specularMapUv:jt&&p(y.specularMap.channel),specularColorMapUv:be&&p(y.specularColorMap.channel),specularIntensityMapUv:k&&p(y.specularIntensityMap.channel),transmissionMapUv:mt&&p(y.transmissionMap.channel),thicknessMapUv:Q&&p(y.thicknessMap.channel),alphaMapUv:yt&&p(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Gt||U),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!W.attributes.uv&&(kt||yt),fog:!!$,useFog:y.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:V.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:$t,morphTextureStride:Yt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:Fe,decodeVideoTexture:kt&&y.map.isVideoTexture===!0&&ye.getTransfer(y.map.colorSpace)===Pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ce,flipSided:y.side===mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ue&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&y.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function M(y){const E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(const B in y.defines)E.push(B),E.push(y.defines[B]);return y.isRawShaderMaterial===!1&&(v(E,y),b(E,y),E.push(s.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function v(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function b(y,E){r.disableAll(),E.supportsVertexTextures&&r.enable(0),E.instancing&&r.enable(1),E.instancingColor&&r.enable(2),E.instancingMorph&&r.enable(3),E.matcap&&r.enable(4),E.envMap&&r.enable(5),E.normalMapObjectSpace&&r.enable(6),E.normalMapTangentSpace&&r.enable(7),E.clearcoat&&r.enable(8),E.iridescence&&r.enable(9),E.alphaTest&&r.enable(10),E.vertexColors&&r.enable(11),E.vertexAlphas&&r.enable(12),E.vertexUv1s&&r.enable(13),E.vertexUv2s&&r.enable(14),E.vertexUv3s&&r.enable(15),E.vertexTangents&&r.enable(16),E.anisotropy&&r.enable(17),E.alphaHash&&r.enable(18),E.batching&&r.enable(19),E.dispersion&&r.enable(20),E.batchingColor&&r.enable(21),y.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reverseDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.alphaToCoverage&&r.enable(20),y.push(r.mask)}function P(y){const E=x[y.type];let B;if(E){const N=Jn[E];B=Mm.clone(N.uniforms)}else B=y.uniforms;return B}function T(y,E){let B;for(let N=0,V=d.length;N<V;N++){const $=d[N];if($.cacheKey===E){B=$,++B.usedTimes;break}}return B===void 0&&(B=new O2(s,E,y,a),d.push(B)),B}function _(y){if(--y.usedTimes===0){const E=d.indexOf(y);d[E]=d[d.length-1],d.pop(),y.destroy()}}function A(y){l.remove(y)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:P,acquireProgram:T,releaseProgram:_,releaseShaderCache:A,programs:d,dispose:I}}function B2(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let r=s.get(o);return r===void 0&&(r={},s.set(o,r)),r}function n(o){s.delete(o)}function i(o,r,l){s.get(o)[r]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function G2(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function dd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ud(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,h,m,x,p){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:h,groupOrder:m,renderOrder:u.renderOrder,z:x,group:p},s[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=h,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=x,g.group=p),t++,g}function r(u,f,h,m,x,p){const g=o(u,f,h,m,x,p);h.transmission>0?n.push(g):h.transparent===!0?i.push(g):e.push(g)}function l(u,f,h,m,x,p){const g=o(u,f,h,m,x,p);h.transmission>0?n.unshift(g):h.transparent===!0?i.unshift(g):e.unshift(g)}function c(u,f){e.length>1&&e.sort(u||G2),n.length>1&&n.sort(f||dd),i.length>1&&i.sort(f||dd)}function d(){for(let u=t,f=s.length;u<f;u++){const h=s[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:r,unshift:l,finish:d,sort:c}}function H2(){let s=new WeakMap;function t(n,i){const a=s.get(n);let o;return a===void 0?(o=new ud,s.set(n,[o])):i>=a.length?(o=new ud,a.push(o)):o=a[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function V2(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Wt};break;case"SpotLight":e={position:new C,direction:new C,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function W2(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let q2=0;function $2(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function X2(s){const t=new V2,e=W2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const i=new C,a=new pe,o=new pe;function r(c){let d=0,u=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let h=0,m=0,x=0,p=0,g=0,M=0,v=0,b=0,P=0,T=0,_=0;c.sort($2);for(let I=0,y=c.length;I<y;I++){const E=c[I],B=E.color,N=E.intensity,V=E.distance,$=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=B.r*N,u+=B.g*N,f+=B.b*N;else if(E.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(E.sh.coefficients[W],N);_++}else if(E.isDirectionalLight){const W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const J=E.shadow,X=e.get(E);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.directionalShadow[h]=X,n.directionalShadowMap[h]=$,n.directionalShadowMatrix[h]=E.shadow.matrix,M++}n.directional[h]=W,h++}else if(E.isSpotLight){const W=t.get(E);W.position.setFromMatrixPosition(E.matrixWorld),W.color.copy(B).multiplyScalar(N),W.distance=V,W.coneCos=Math.cos(E.angle),W.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),W.decay=E.decay,n.spot[x]=W;const J=E.shadow;if(E.map&&(n.spotLightMap[P]=E.map,P++,J.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[x]=J.matrix,E.castShadow){const X=e.get(E);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=$,b++}x++}else if(E.isRectAreaLight){const W=t.get(E);W.color.copy(B).multiplyScalar(N),W.halfWidth.set(E.width*.5,0,0),W.halfHeight.set(0,E.height*.5,0),n.rectArea[p]=W,p++}else if(E.isPointLight){const W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),W.distance=E.distance,W.decay=E.decay,E.castShadow){const J=E.shadow,X=e.get(E);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=E.shadow.matrix,v++}n.point[m]=W,m++}else if(E.isHemisphereLight){const W=t.get(E);W.skyColor.copy(E.color).multiplyScalar(N),W.groundColor.copy(E.groundColor).multiplyScalar(N),n.hemi[g]=W,g++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==h||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==p||A.hemiLength!==g||A.numDirectionalShadows!==M||A.numPointShadows!==v||A.numSpotShadows!==b||A.numSpotMaps!==P||A.numLightProbes!==_)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=_,A.directionalLength=h,A.pointLength=m,A.spotLength=x,A.rectAreaLength=p,A.hemiLength=g,A.numDirectionalShadows=M,A.numPointShadows=v,A.numSpotShadows=b,A.numSpotMaps=P,A.numLightProbes=_,n.version=q2++)}function l(c,d){let u=0,f=0,h=0,m=0,x=0;const p=d.matrixWorldInverse;for(let g=0,M=c.length;g<M;g++){const v=c[g];if(v.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(p),u++}else if(v.isSpotLight){const b=n.spot[h];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(p),h++}else if(v.isRectAreaLight){const b=n.rectArea[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),o.identity(),a.copy(v.matrixWorld),a.premultiply(p),o.extractRotation(a),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){const b=n.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),x++}}}return{setup:r,setupView:l,state:n}}function fd(s){const t=new X2(s),e=[],n=[];function i(d){c.camera=d,e.length=0,n.length=0}function a(d){e.push(d)}function o(d){n.push(d)}function r(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:r,setupLightsView:l,pushLight:a,pushShadow:o}}function Y2(s){let t=new WeakMap;function e(i,a=0){const o=t.get(i);let r;return o===void 0?(r=new fd(s),t.set(i,[r])):a>=o.length?(r=new fd(s),o.push(r)):r=o[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}class j2 extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class K2 extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Z2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q2=`uniform sampler2D shadow_pass;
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
}`;function J2(s,t,e){let n=new Xc;const i=new Bt,a=new Bt,o=new Se,r=new j2({depthPacking:Cp}),l=new K2,c={},d=e.maxTextureSize,u={[yi]:mn,[mn]:yi,[ce]:ce},f=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Z2,fragmentShader:Q2}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const m=new Ie;m.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new G(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pu;let g=this.type;this.render=function(T,_,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const I=s.getRenderTarget(),y=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),B=s.state;B.setBlending(Ui),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const N=g!==hi&&this.type===hi,V=g===hi&&this.type!==hi;for(let $=0,W=T.length;$<W;$++){const J=T[$],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const ct=X.getFrameExtents();if(i.multiply(ct),a.copy(X.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/ct.x),i.x=a.x*ct.x,X.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/ct.y),i.y=a.y*ct.y,X.mapSize.y=a.y)),X.map===null||N===!0||V===!0){const ft=this.type!==hi?{minFilter:Te,magFilter:Te}:{};X.map!==null&&X.map.dispose(),X.map=new Fi(i.x,i.y,ft),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const ut=X.getViewportCount();for(let ft=0;ft<ut;ft++){const $t=X.getViewport(ft);o.set(a.x*$t.x,a.y*$t.y,a.x*$t.z,a.y*$t.w),B.viewport(o),X.updateMatrices(J,ft),n=X.getFrustum(),b(_,A,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===hi&&M(X,A),X.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(I,y,E)};function M(T,_){const A=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Fi(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(_,null,A,f,x,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(_,null,A,h,x,null)}function v(T,_,A,I){let y=null;const E=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)y=E;else if(y=A.isPointLight===!0?l:r,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0){const B=y.uuid,N=_.uuid;let V=c[B];V===void 0&&(V={},c[B]=V);let $=V[N];$===void 0&&($=y.clone(),V[N]=$,_.addEventListener("dispose",P)),y=$}if(y.visible=_.visible,y.wireframe=_.wireframe,I===hi?y.side=_.shadowSide!==null?_.shadowSide:_.side:y.side=_.shadowSide!==null?_.shadowSide:u[_.side],y.alphaMap=_.alphaMap,y.alphaTest=_.alphaTest,y.map=_.map,y.clipShadows=_.clipShadows,y.clippingPlanes=_.clippingPlanes,y.clipIntersection=_.clipIntersection,y.displacementMap=_.displacementMap,y.displacementScale=_.displacementScale,y.displacementBias=_.displacementBias,y.wireframeLinewidth=_.wireframeLinewidth,y.linewidth=_.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=s.properties.get(y);B.light=A}return y}function b(T,_,A,I,y){if(T.visible===!1)return;if(T.layers.test(_.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===hi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const N=t.update(T),V=T.material;if(Array.isArray(V)){const $=N.groups;for(let W=0,J=$.length;W<J;W++){const X=$[W],ct=V[X.materialIndex];if(ct&&ct.visible){const ut=v(T,ct,I,y);T.onBeforeShadow(s,T,_,A,N,ut,X),s.renderBufferDirect(A,null,N,ut,T,X),T.onAfterShadow(s,T,_,A,N,ut,X)}}}else if(V.visible){const $=v(T,V,I,y);T.onBeforeShadow(s,T,_,A,N,$,null),s.renderBufferDirect(A,null,N,$,T,null),T.onAfterShadow(s,T,_,A,N,$,null)}}const B=T.children;for(let N=0,V=B.length;N<V;N++)b(B[N],_,A,I,y)}function P(T){T.target.removeEventListener("dispose",P);for(const A in c){const I=c[A],y=T.target.uuid;y in I&&(I[y].dispose(),delete I[y])}}}const tx={[Nl]:Ol,[Ul]:zl,[kl]:Bl,[Ws]:Fl,[Ol]:Nl,[zl]:Ul,[Bl]:kl,[Fl]:Ws};function ex(s){function t(){let k=!1;const mt=new Se;let Q=null;const at=new Se(0,0,0,0);return{setMask:function(yt){Q!==yt&&!k&&(s.colorMask(yt,yt,yt,yt),Q=yt)},setLocked:function(yt){k=yt},setClear:function(yt,Mt,re,Ue,Fe){Fe===!0&&(yt*=Ue,Mt*=Ue,re*=Ue),mt.set(yt,Mt,re,Ue),at.equals(mt)===!1&&(s.clearColor(yt,Mt,re,Ue),at.copy(mt))},reset:function(){k=!1,Q=null,at.set(-1,0,0,0)}}}function e(){let k=!1,mt=!1,Q=null,at=null,yt=null;return{setReversed:function(Mt){mt=Mt},setTest:function(Mt){Mt?At(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(Mt){Q!==Mt&&!k&&(s.depthMask(Mt),Q=Mt)},setFunc:function(Mt){if(mt&&(Mt=tx[Mt]),at!==Mt){switch(Mt){case Nl:s.depthFunc(s.NEVER);break;case Ol:s.depthFunc(s.ALWAYS);break;case Ul:s.depthFunc(s.LESS);break;case Ws:s.depthFunc(s.LEQUAL);break;case kl:s.depthFunc(s.EQUAL);break;case Fl:s.depthFunc(s.GEQUAL);break;case zl:s.depthFunc(s.GREATER);break;case Bl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}at=Mt}},setLocked:function(Mt){k=Mt},setClear:function(Mt){yt!==Mt&&(s.clearDepth(Mt),yt=Mt)},reset:function(){k=!1,Q=null,at=null,yt=null}}}function n(){let k=!1,mt=null,Q=null,at=null,yt=null,Mt=null,re=null,Ue=null,Fe=null;return{setTest:function(le){k||(le?At(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(le){mt!==le&&!k&&(s.stencilMask(le),mt=le)},setFunc:function(le,Ke,An){(Q!==le||at!==Ke||yt!==An)&&(s.stencilFunc(le,Ke,An),Q=le,at=Ke,yt=An)},setOp:function(le,Ke,An){(Mt!==le||re!==Ke||Ue!==An)&&(s.stencilOp(le,Ke,An),Mt=le,re=Ke,Ue=An)},setLocked:function(le){k=le},setClear:function(le){Fe!==le&&(s.clearStencil(le),Fe=le)},reset:function(){k=!1,mt=null,Q=null,at=null,yt=null,Mt=null,re=null,Ue=null,Fe=null}}}const i=new t,a=new e,o=new n,r=new WeakMap,l=new WeakMap;let c={},d={},u=new WeakMap,f=[],h=null,m=!1,x=null,p=null,g=null,M=null,v=null,b=null,P=null,T=new Wt(0,0,0),_=0,A=!1,I=null,y=null,E=null,B=null,N=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,W=0;const J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(J)[1]),$=W>=1):J.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),$=W>=2);let X=null,ct={};const ut=s.getParameter(s.SCISSOR_BOX),ft=s.getParameter(s.VIEWPORT),$t=new Se().fromArray(ut),Yt=new Se().fromArray(ft);function nt(k,mt,Q,at){const yt=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(k,Mt),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let re=0;re<Q;re++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(mt,0,s.RGBA,1,1,at,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D(mt+re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return Mt}const rt={};rt[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),rt[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),rt[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),a.setClear(1),o.setClear(0),At(s.DEPTH_TEST),a.setFunc(Ws),ne(!1),ae(bh),At(s.CULL_FACE),O(Ui);function At(k){c[k]!==!0&&(s.enable(k),c[k]=!0)}function St(k){c[k]!==!1&&(s.disable(k),c[k]=!1)}function zt(k,mt){return d[k]!==mt?(s.bindFramebuffer(k,mt),d[k]=mt,k===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=mt),k===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=mt),!0):!1}function Ot(k,mt){let Q=f,at=!1;if(k){Q=u.get(mt),Q===void 0&&(Q=[],u.set(mt,Q));const yt=k.textures;if(Q.length!==yt.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,re=yt.length;Mt<re;Mt++)Q[Mt]=s.COLOR_ATTACHMENT0+Mt;Q.length=yt.length,at=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,at=!0);at&&s.drawBuffers(Q)}function Ut(k){return h!==k?(s.useProgram(k),h=k,!0):!1}const kt={[ts]:s.FUNC_ADD,[np]:s.FUNC_SUBTRACT,[ip]:s.FUNC_REVERSE_SUBTRACT};kt[sp]=s.MIN,kt[ap]=s.MAX;const ee={[op]:s.ZERO,[rp]:s.ONE,[lp]:s.SRC_COLOR,[Il]:s.SRC_ALPHA,[pp]:s.SRC_ALPHA_SATURATE,[up]:s.DST_COLOR,[hp]:s.DST_ALPHA,[cp]:s.ONE_MINUS_SRC_COLOR,[Dl]:s.ONE_MINUS_SRC_ALPHA,[fp]:s.ONE_MINUS_DST_COLOR,[dp]:s.ONE_MINUS_DST_ALPHA,[mp]:s.CONSTANT_COLOR,[gp]:s.ONE_MINUS_CONSTANT_COLOR,[xp]:s.CONSTANT_ALPHA,[vp]:s.ONE_MINUS_CONSTANT_ALPHA};function O(k,mt,Q,at,yt,Mt,re,Ue,Fe,le){if(k===Ui){m===!0&&(St(s.BLEND),m=!1);return}if(m===!1&&(At(s.BLEND),m=!0),k!==ep){if(k!==x||le!==A){if((p!==ts||v!==ts)&&(s.blendEquation(s.FUNC_ADD),p=ts,v=ts),le)switch(k){case Fs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _h:s.blendFunc(s.ONE,s.ONE);break;case Mh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Fs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _h:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Mh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}g=null,M=null,b=null,P=null,T.set(0,0,0),_=0,x=k,A=le}return}yt=yt||mt,Mt=Mt||Q,re=re||at,(mt!==p||yt!==v)&&(s.blendEquationSeparate(kt[mt],kt[yt]),p=mt,v=yt),(Q!==g||at!==M||Mt!==b||re!==P)&&(s.blendFuncSeparate(ee[Q],ee[at],ee[Mt],ee[re]),g=Q,M=at,b=Mt,P=re),(Ue.equals(T)===!1||Fe!==_)&&(s.blendColor(Ue.r,Ue.g,Ue.b,Fe),T.copy(Ue),_=Fe),x=k,A=!1}function je(k,mt){k.side===ce?St(s.CULL_FACE):At(s.CULL_FACE);let Q=k.side===mn;mt&&(Q=!Q),ne(Q),k.blending===Fs&&k.transparent===!1?O(Ui):O(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),i.setMask(k.colorWrite);const at=k.stencilWrite;o.setTest(at),at&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),me(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?At(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function ne(k){I!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),I=k)}function ae(k){k!==Qf?(At(s.CULL_FACE),k!==y&&(k===bh?s.cullFace(s.BACK):k===Jf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),y=k}function Gt(k){k!==E&&($&&s.lineWidth(k),E=k)}function me(k,mt,Q){k?(At(s.POLYGON_OFFSET_FILL),(B!==mt||N!==Q)&&(s.polygonOffset(mt,Q),B=mt,N=Q)):St(s.POLYGON_OFFSET_FILL)}function Ht(k){k?At(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function L(k){k===void 0&&(k=s.TEXTURE0+V-1),X!==k&&(s.activeTexture(k),X=k)}function S(k,mt,Q){Q===void 0&&(X===null?Q=s.TEXTURE0+V-1:Q=X);let at=ct[Q];at===void 0&&(at={type:void 0,texture:void 0},ct[Q]=at),(at.type!==k||at.texture!==mt)&&(X!==Q&&(s.activeTexture(Q),X=Q),s.bindTexture(k,mt||rt[k]),at.type=k,at.texture=mt)}function U(){const k=ct[X];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function tt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{s.texSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{s.texSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{s.texStorage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{s.texStorage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{s.texImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Vt(){try{s.texImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qt(k){$t.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),$t.copy(k))}function Tt(k){Yt.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),Yt.copy(k))}function ie(k,mt){let Q=l.get(mt);Q===void 0&&(Q=new WeakMap,l.set(mt,Q));let at=Q.get(k);at===void 0&&(at=s.getUniformBlockIndex(mt,k.name),Q.set(k,at))}function jt(k,mt){const at=l.get(mt).get(k);r.get(mt)!==at&&(s.uniformBlockBinding(mt,at,k.__bindingPointIndex),r.set(mt,at))}function be(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},X=null,ct={},d={},u=new WeakMap,f=[],h=null,m=!1,x=null,p=null,g=null,M=null,v=null,b=null,P=null,T=new Wt(0,0,0),_=0,A=!1,I=null,y=null,E=null,B=null,N=null,$t.set(0,0,s.canvas.width,s.canvas.height),Yt.set(0,0,s.canvas.width,s.canvas.height),i.reset(),a.reset(),o.reset()}return{buffers:{color:i,depth:a,stencil:o},enable:At,disable:St,bindFramebuffer:zt,drawBuffers:Ot,useProgram:Ut,setBlending:O,setMaterial:je,setFlipSided:ne,setCullFace:ae,setLineWidth:Gt,setPolygonOffset:me,setScissorTest:Ht,activeTexture:L,bindTexture:S,unbindTexture:U,compressedTexImage2D:tt,compressedTexImage3D:Z,texImage2D:Rt,texImage3D:Vt,updateUBOMapping:ie,uniformBlockBinding:jt,texStorage2D:oe,texStorage3D:ot,texSubImage2D:et,texSubImage3D:wt,compressedTexSubImage2D:pt,compressedTexSubImage3D:xt,scissor:qt,viewport:Tt,reset:be}}function pd(s,t,e,n){const i=nx(n);switch(e){case Nu:return s*t;case Uu:return s*t;case ku:return s*t*2;case Bc:return s*t/i.components*i.byteLength;case Gc:return s*t/i.components*i.byteLength;case Fu:return s*t*2/i.components*i.byteLength;case Hc:return s*t*2/i.components*i.byteLength;case Ou:return s*t*3/i.components*i.byteLength;case Xn:return s*t*4/i.components*i.byteLength;case Vc:return s*t*4/i.components*i.byteLength;case Oo:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ql:case Xl:return Math.max(s,16)*Math.max(t,8)/4;case Wl:case $l:return Math.max(s,8)*Math.max(t,8)/2;case Yl:case jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Kl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case tc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ec:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ac:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case oc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case rc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case lc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case cc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case zo:case dc:case uc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case zu:case fc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case pc:case mc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nx(s){switch(s){case bi:case Lu:return{byteLength:1,components:1};case Ia:case Iu:case Fa:return{byteLength:2,components:1};case Fc:case zc:return{byteLength:2,components:4};case as:case kc:case ei:return{byteLength:4,components:1};case Du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function ix(s,t,e,n,i,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,d=new WeakMap;let u;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,S){return h?new OffscreenCanvas(L,S):Qo("canvas")}function x(L,S,U){let tt=1;const Z=Ht(L);if((Z.width>U||Z.height>U)&&(tt=U/Math.max(Z.width,Z.height)),tt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const et=Math.floor(tt*Z.width),wt=Math.floor(tt*Z.height);u===void 0&&(u=m(et,wt));const pt=S?m(et,wt):u;return pt.width=et,pt.height=wt,pt.getContext("2d").drawImage(L,0,0,et,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+et+"x"+wt+")."),pt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),L;return L}function p(L){return L.generateMipmaps&&L.minFilter!==Te&&L.minFilter!==Wn}function g(L){s.generateMipmap(L)}function M(L,S,U,tt,Z=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let et=S;if(S===s.RED&&(U===s.FLOAT&&(et=s.R32F),U===s.HALF_FLOAT&&(et=s.R16F),U===s.UNSIGNED_BYTE&&(et=s.R8)),S===s.RED_INTEGER&&(U===s.UNSIGNED_BYTE&&(et=s.R8UI),U===s.UNSIGNED_SHORT&&(et=s.R16UI),U===s.UNSIGNED_INT&&(et=s.R32UI),U===s.BYTE&&(et=s.R8I),U===s.SHORT&&(et=s.R16I),U===s.INT&&(et=s.R32I)),S===s.RG&&(U===s.FLOAT&&(et=s.RG32F),U===s.HALF_FLOAT&&(et=s.RG16F),U===s.UNSIGNED_BYTE&&(et=s.RG8)),S===s.RG_INTEGER&&(U===s.UNSIGNED_BYTE&&(et=s.RG8UI),U===s.UNSIGNED_SHORT&&(et=s.RG16UI),U===s.UNSIGNED_INT&&(et=s.RG32UI),U===s.BYTE&&(et=s.RG8I),U===s.SHORT&&(et=s.RG16I),U===s.INT&&(et=s.RG32I)),S===s.RGB_INTEGER&&(U===s.UNSIGNED_BYTE&&(et=s.RGB8UI),U===s.UNSIGNED_SHORT&&(et=s.RGB16UI),U===s.UNSIGNED_INT&&(et=s.RGB32UI),U===s.BYTE&&(et=s.RGB8I),U===s.SHORT&&(et=s.RGB16I),U===s.INT&&(et=s.RGB32I)),S===s.RGBA_INTEGER&&(U===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),U===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),U===s.UNSIGNED_INT&&(et=s.RGBA32UI),U===s.BYTE&&(et=s.RGBA8I),U===s.SHORT&&(et=s.RGBA16I),U===s.INT&&(et=s.RGBA32I)),S===s.RGB&&U===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),S===s.RGBA){const wt=Z?Yo:ye.getTransfer(tt);U===s.FLOAT&&(et=s.RGBA32F),U===s.HALF_FLOAT&&(et=s.RGBA16F),U===s.UNSIGNED_BYTE&&(et=wt===Pe?s.SRGB8_ALPHA8:s.RGBA8),U===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),U===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(L,S){let U;return L?S===null||S===as||S===Xs?U=s.DEPTH24_STENCIL8:S===ei?U=s.DEPTH32F_STENCIL8:S===Ia&&(U=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===as||S===Xs?U=s.DEPTH_COMPONENT24:S===ei?U=s.DEPTH_COMPONENT32F:S===Ia&&(U=s.DEPTH_COMPONENT16),U}function b(L,S){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==Te&&L.minFilter!==Wn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function P(L){const S=L.target;S.removeEventListener("dispose",P),_(S),S.isVideoTexture&&d.delete(S)}function T(L){const S=L.target;S.removeEventListener("dispose",T),I(S)}function _(L){const S=n.get(L);if(S.__webglInit===void 0)return;const U=L.source,tt=f.get(U);if(tt){const Z=tt[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&A(L),Object.keys(tt).length===0&&f.delete(U)}n.remove(L)}function A(L){const S=n.get(L);s.deleteTexture(S.__webglTexture);const U=L.source,tt=f.get(U);delete tt[S.__cacheKey],o.memory.textures--}function I(L){const S=n.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let Z=0;Z<S.__webglFramebuffer[tt].length;Z++)s.deleteFramebuffer(S.__webglFramebuffer[tt][Z]);else s.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)s.deleteFramebuffer(S.__webglFramebuffer[tt]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const U=L.textures;for(let tt=0,Z=U.length;tt<Z;tt++){const et=n.get(U[tt]);et.__webglTexture&&(s.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(U[tt])}n.remove(L)}let y=0;function E(){y=0}function B(){const L=y;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),y+=1,L}function N(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function V(L,S){const U=n.get(L);if(L.isVideoTexture&&Gt(L),L.isRenderTargetTexture===!1&&L.version>0&&U.__version!==L.version){const tt=L.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Yt(U,L,S);return}}e.bindTexture(s.TEXTURE_2D,U.__webglTexture,s.TEXTURE0+S)}function $(L,S){const U=n.get(L);if(L.version>0&&U.__version!==L.version){Yt(U,L,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,U.__webglTexture,s.TEXTURE0+S)}function W(L,S){const U=n.get(L);if(L.version>0&&U.__version!==L.version){Yt(U,L,S);return}e.bindTexture(s.TEXTURE_3D,U.__webglTexture,s.TEXTURE0+S)}function J(L,S){const U=n.get(L);if(L.version>0&&U.__version!==L.version){nt(U,L,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+S)}const X={[ss]:s.REPEAT,[pi]:s.CLAMP_TO_EDGE,[Vl]:s.MIRRORED_REPEAT},ct={[Te]:s.NEAREST,[Rp]:s.NEAREST_MIPMAP_NEAREST,[Za]:s.NEAREST_MIPMAP_LINEAR,[Wn]:s.LINEAR,[Pr]:s.LINEAR_MIPMAP_NEAREST,[ns]:s.LINEAR_MIPMAP_LINEAR},ut={[Ip]:s.NEVER,[Fp]:s.ALWAYS,[Dp]:s.LESS,[Gu]:s.LEQUAL,[Np]:s.EQUAL,[kp]:s.GEQUAL,[Op]:s.GREATER,[Up]:s.NOTEQUAL};function ft(L,S){if(S.type===ei&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Wn||S.magFilter===Pr||S.magFilter===Za||S.magFilter===ns||S.minFilter===Wn||S.minFilter===Pr||S.minFilter===Za||S.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,X[S.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,X[S.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,X[S.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ct[S.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ct[S.minFilter]),S.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Te||S.minFilter!==Za&&S.minFilter!==ns||S.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const U=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function $t(L,S){let U=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",P));const tt=S.source;let Z=f.get(tt);Z===void 0&&(Z={},f.set(tt,Z));const et=N(S);if(et!==L.__cacheKey){Z[et]===void 0&&(Z[et]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,U=!0),Z[et].usedTimes++;const wt=Z[L.__cacheKey];wt!==void 0&&(Z[L.__cacheKey].usedTimes--,wt.usedTimes===0&&A(S)),L.__cacheKey=et,L.__webglTexture=Z[et].texture}return U}function Yt(L,S,U){let tt=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(tt=s.TEXTURE_3D);const Z=$t(L,S),et=S.source;e.bindTexture(tt,L.__webglTexture,s.TEXTURE0+U);const wt=n.get(et);if(et.version!==wt.__version||Z===!0){e.activeTexture(s.TEXTURE0+U);const pt=ye.getPrimaries(ye.workingColorSpace),xt=S.colorSpace===Ni?null:ye.getPrimaries(S.colorSpace),oe=S.colorSpace===Ni||pt===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ot=x(S.image,!1,i.maxTextureSize);ot=me(S,ot);const Rt=a.convert(S.format,S.colorSpace),Vt=a.convert(S.type);let qt=M(S.internalFormat,Rt,Vt,S.colorSpace,S.isVideoTexture);ft(tt,S);let Tt;const ie=S.mipmaps,jt=S.isVideoTexture!==!0,be=wt.__version===void 0||Z===!0,k=et.dataReady,mt=b(S,ot);if(S.isDepthTexture)qt=v(S.format===Ys,S.type),be&&(jt?e.texStorage2D(s.TEXTURE_2D,1,qt,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,qt,ot.width,ot.height,0,Rt,Vt,null));else if(S.isDataTexture)if(ie.length>0){jt&&be&&e.texStorage2D(s.TEXTURE_2D,mt,qt,ie[0].width,ie[0].height);for(let Q=0,at=ie.length;Q<at;Q++)Tt=ie[Q],jt?k&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,Tt.width,Tt.height,Rt,Vt,Tt.data):e.texImage2D(s.TEXTURE_2D,Q,qt,Tt.width,Tt.height,0,Rt,Vt,Tt.data);S.generateMipmaps=!1}else jt?(be&&e.texStorage2D(s.TEXTURE_2D,mt,qt,ot.width,ot.height),k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot.width,ot.height,Rt,Vt,ot.data)):e.texImage2D(s.TEXTURE_2D,0,qt,ot.width,ot.height,0,Rt,Vt,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){jt&&be&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,qt,ie[0].width,ie[0].height,ot.depth);for(let Q=0,at=ie.length;Q<at;Q++)if(Tt=ie[Q],S.format!==Xn)if(Rt!==null)if(jt){if(k)if(S.layerUpdates.size>0){const yt=pd(Tt.width,Tt.height,S.format,S.type);for(const Mt of S.layerUpdates){const re=Tt.data.subarray(Mt*yt/Tt.data.BYTES_PER_ELEMENT,(Mt+1)*yt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,Mt,Tt.width,Tt.height,1,Rt,re,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,Tt.width,Tt.height,ot.depth,Rt,Tt.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,qt,Tt.width,Tt.height,ot.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?k&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,Tt.width,Tt.height,ot.depth,Rt,Vt,Tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,qt,Tt.width,Tt.height,ot.depth,0,Rt,Vt,Tt.data)}else{jt&&be&&e.texStorage2D(s.TEXTURE_2D,mt,qt,ie[0].width,ie[0].height);for(let Q=0,at=ie.length;Q<at;Q++)Tt=ie[Q],S.format!==Xn?Rt!==null?jt?k&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,Tt.width,Tt.height,Rt,Tt.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,qt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?k&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,Tt.width,Tt.height,Rt,Vt,Tt.data):e.texImage2D(s.TEXTURE_2D,Q,qt,Tt.width,Tt.height,0,Rt,Vt,Tt.data)}else if(S.isDataArrayTexture)if(jt){if(be&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,qt,ot.width,ot.height,ot.depth),k)if(S.layerUpdates.size>0){const Q=pd(ot.width,ot.height,S.format,S.type);for(const at of S.layerUpdates){const yt=ot.data.subarray(at*Q/ot.data.BYTES_PER_ELEMENT,(at+1)*Q/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,at,ot.width,ot.height,1,Rt,Vt,yt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Rt,Vt,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,qt,ot.width,ot.height,ot.depth,0,Rt,Vt,ot.data);else if(S.isData3DTexture)jt?(be&&e.texStorage3D(s.TEXTURE_3D,mt,qt,ot.width,ot.height,ot.depth),k&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Rt,Vt,ot.data)):e.texImage3D(s.TEXTURE_3D,0,qt,ot.width,ot.height,ot.depth,0,Rt,Vt,ot.data);else if(S.isFramebufferTexture){if(be)if(jt)e.texStorage2D(s.TEXTURE_2D,mt,qt,ot.width,ot.height);else{let Q=ot.width,at=ot.height;for(let yt=0;yt<mt;yt++)e.texImage2D(s.TEXTURE_2D,yt,qt,Q,at,0,Rt,Vt,null),Q>>=1,at>>=1}}else if(ie.length>0){if(jt&&be){const Q=Ht(ie[0]);e.texStorage2D(s.TEXTURE_2D,mt,qt,Q.width,Q.height)}for(let Q=0,at=ie.length;Q<at;Q++)Tt=ie[Q],jt?k&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,Rt,Vt,Tt):e.texImage2D(s.TEXTURE_2D,Q,qt,Rt,Vt,Tt);S.generateMipmaps=!1}else if(jt){if(be){const Q=Ht(ot);e.texStorage2D(s.TEXTURE_2D,mt,qt,Q.width,Q.height)}k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Rt,Vt,ot)}else e.texImage2D(s.TEXTURE_2D,0,qt,Rt,Vt,ot);p(S)&&g(tt),wt.__version=et.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function nt(L,S,U){if(S.image.length!==6)return;const tt=$t(L,S),Z=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+U);const et=n.get(Z);if(Z.version!==et.__version||tt===!0){e.activeTexture(s.TEXTURE0+U);const wt=ye.getPrimaries(ye.workingColorSpace),pt=S.colorSpace===Ni?null:ye.getPrimaries(S.colorSpace),xt=S.colorSpace===Ni||wt===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const oe=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,Rt=[];for(let at=0;at<6;at++)!oe&&!ot?Rt[at]=x(S.image[at],!0,i.maxCubemapSize):Rt[at]=ot?S.image[at].image:S.image[at],Rt[at]=me(S,Rt[at]);const Vt=Rt[0],qt=a.convert(S.format,S.colorSpace),Tt=a.convert(S.type),ie=M(S.internalFormat,qt,Tt,S.colorSpace),jt=S.isVideoTexture!==!0,be=et.__version===void 0||tt===!0,k=Z.dataReady;let mt=b(S,Vt);ft(s.TEXTURE_CUBE_MAP,S);let Q;if(oe){jt&&be&&e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,ie,Vt.width,Vt.height);for(let at=0;at<6;at++){Q=Rt[at].mipmaps;for(let yt=0;yt<Q.length;yt++){const Mt=Q[yt];S.format!==Xn?qt!==null?jt?k&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt,0,0,Mt.width,Mt.height,qt,Mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt,ie,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt,0,0,Mt.width,Mt.height,qt,Tt,Mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt,ie,Mt.width,Mt.height,0,qt,Tt,Mt.data)}}}else{if(Q=S.mipmaps,jt&&be){Q.length>0&&mt++;const at=Ht(Rt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,ie,at.width,at.height)}for(let at=0;at<6;at++)if(ot){jt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Rt[at].width,Rt[at].height,qt,Tt,Rt[at].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ie,Rt[at].width,Rt[at].height,0,qt,Tt,Rt[at].data);for(let yt=0;yt<Q.length;yt++){const re=Q[yt].image[at].image;jt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt+1,0,0,re.width,re.height,qt,Tt,re.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt+1,ie,re.width,re.height,0,qt,Tt,re.data)}}else{jt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,qt,Tt,Rt[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ie,qt,Tt,Rt[at]);for(let yt=0;yt<Q.length;yt++){const Mt=Q[yt];jt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt+1,0,0,qt,Tt,Mt.image[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt+1,ie,qt,Tt,Mt.image[at])}}}p(S)&&g(s.TEXTURE_CUBE_MAP),et.__version=Z.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function rt(L,S,U,tt,Z,et){const wt=a.convert(U.format,U.colorSpace),pt=a.convert(U.type),xt=M(U.internalFormat,wt,pt,U.colorSpace);if(!n.get(S).__hasExternalTextures){const ot=Math.max(1,S.width>>et),Rt=Math.max(1,S.height>>et);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,et,xt,ot,Rt,S.depth,0,wt,pt,null):e.texImage2D(Z,et,xt,ot,Rt,0,wt,pt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),ae(S)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,Z,n.get(U).__webglTexture,0,ne(S)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,Z,n.get(U).__webglTexture,et),e.bindFramebuffer(s.FRAMEBUFFER,null)}function At(L,S,U){if(s.bindRenderbuffer(s.RENDERBUFFER,L),S.depthBuffer){const tt=S.depthTexture,Z=tt&&tt.isDepthTexture?tt.type:null,et=v(S.stencilBuffer,Z),wt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=ne(S);ae(S)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt,et,S.width,S.height):U?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,et,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,et,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,L)}else{const tt=S.textures;for(let Z=0;Z<tt.length;Z++){const et=tt[Z],wt=a.convert(et.format,et.colorSpace),pt=a.convert(et.type),xt=M(et.internalFormat,wt,pt,et.colorSpace),oe=ne(S);U&&ae(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,xt,S.width,S.height):ae(S)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe,xt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,xt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function St(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const tt=n.get(S.depthTexture).__webglTexture,Z=ne(S);if(S.depthTexture.format===zs)ae(S)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(S.depthTexture.format===Ys)ae(S)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function zt(L){const S=n.get(L),U=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){const tt=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),tt){const Z=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,tt.removeEventListener("dispose",Z)};tt.addEventListener("dispose",Z),S.__depthDisposeCallback=Z}S.__boundDepthTexture=tt}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");St(S.__webglFramebuffer,L)}else if(U){S.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[tt]),S.__webglDepthbuffer[tt]===void 0)S.__webglDepthbuffer[tt]=s.createRenderbuffer(),At(S.__webglDepthbuffer[tt],L,!1);else{const Z=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,et)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),At(S.__webglDepthbuffer,L,!1);else{const tt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,Z)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ot(L,S,U){const tt=n.get(L);S!==void 0&&rt(tt.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),U!==void 0&&zt(L)}function Ut(L){const S=L.texture,U=n.get(L),tt=n.get(S);L.addEventListener("dispose",T);const Z=L.textures,et=L.isWebGLCubeRenderTarget===!0,wt=Z.length>1;if(wt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=S.version,o.memory.textures++),et){U.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0){U.__webglFramebuffer[pt]=[];for(let xt=0;xt<S.mipmaps.length;xt++)U.__webglFramebuffer[pt][xt]=s.createFramebuffer()}else U.__webglFramebuffer[pt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){U.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)U.__webglFramebuffer[pt]=s.createFramebuffer()}else U.__webglFramebuffer=s.createFramebuffer();if(wt)for(let pt=0,xt=Z.length;pt<xt;pt++){const oe=n.get(Z[pt]);oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&ae(L)===!1){U.__webglMultisampledFramebuffer=s.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let pt=0;pt<Z.length;pt++){const xt=Z[pt];U.__webglColorRenderbuffer[pt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,U.__webglColorRenderbuffer[pt]);const oe=a.convert(xt.format,xt.colorSpace),ot=a.convert(xt.type),Rt=M(xt.internalFormat,oe,ot,xt.colorSpace,L.isXRRenderTarget===!0),Vt=ne(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt,Rt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,U.__webglColorRenderbuffer[pt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(U.__webglDepthRenderbuffer=s.createRenderbuffer(),At(U.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(et){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),ft(s.TEXTURE_CUBE_MAP,S);for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)rt(U.__webglFramebuffer[pt][xt],L,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,xt);else rt(U.__webglFramebuffer[pt],L,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);p(S)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let pt=0,xt=Z.length;pt<xt;pt++){const oe=Z[pt],ot=n.get(oe);e.bindTexture(s.TEXTURE_2D,ot.__webglTexture),ft(s.TEXTURE_2D,oe),rt(U.__webglFramebuffer,L,oe,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,0),p(oe)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let pt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(pt,tt.__webglTexture),ft(pt,S),S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)rt(U.__webglFramebuffer[xt],L,S,s.COLOR_ATTACHMENT0,pt,xt);else rt(U.__webglFramebuffer,L,S,s.COLOR_ATTACHMENT0,pt,0);p(S)&&g(pt),e.unbindTexture()}L.depthBuffer&&zt(L)}function kt(L){const S=L.textures;for(let U=0,tt=S.length;U<tt;U++){const Z=S[U];if(p(Z)){const et=L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,wt=n.get(Z).__webglTexture;e.bindTexture(et,wt),g(et),e.unbindTexture()}}}const ee=[],O=[];function je(L){if(L.samples>0){if(ae(L)===!1){const S=L.textures,U=L.width,tt=L.height;let Z=s.COLOR_BUFFER_BIT;const et=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(L),pt=S.length>1;if(pt)for(let xt=0;xt<S.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let xt=0;xt<S.length;xt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),pt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);const oe=n.get(S[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,oe,0)}s.blitFramebuffer(0,0,U,tt,0,0,U,tt,Z,s.NEAREST),l===!0&&(ee.length=0,O.length=0,ee.push(s.COLOR_ATTACHMENT0+xt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ee.push(et),O.push(et),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pt)for(let xt=0;xt<S.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);const oe=n.get(S[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,oe,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const S=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function ne(L){return Math.min(i.maxSamples,L.samples)}function ae(L){const S=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Gt(L){const S=o.render.frame;d.get(L)!==S&&(d.set(L,S),L.update())}function me(L,S){const U=L.colorSpace,tt=L.format,Z=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||U!==_i&&U!==Ni&&(ye.getTransfer(U)===Pe?(tt!==Xn||Z!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),S}function Ht(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=E,this.setTexture2D=V,this.setTexture2DArray=$,this.setTexture3D=W,this.setTextureCube=J,this.rebindTextures=Ot,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=ae}function sx(s,t){function e(n,i=Ni){let a;const o=ye.getTransfer(i);if(n===bi)return s.UNSIGNED_BYTE;if(n===Fc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Du)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Lu)return s.BYTE;if(n===Iu)return s.SHORT;if(n===Ia)return s.UNSIGNED_SHORT;if(n===kc)return s.INT;if(n===as)return s.UNSIGNED_INT;if(n===ei)return s.FLOAT;if(n===Fa)return s.HALF_FLOAT;if(n===Nu)return s.ALPHA;if(n===Ou)return s.RGB;if(n===Xn)return s.RGBA;if(n===Uu)return s.LUMINANCE;if(n===ku)return s.LUMINANCE_ALPHA;if(n===zs)return s.DEPTH_COMPONENT;if(n===Ys)return s.DEPTH_STENCIL;if(n===Bc)return s.RED;if(n===Gc)return s.RED_INTEGER;if(n===Fu)return s.RG;if(n===Hc)return s.RG_INTEGER;if(n===Vc)return s.RGBA_INTEGER;if(n===Oo||n===Uo||n===ko||n===Fo)if(o===Pe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Oo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Oo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===ql||n===$l||n===Xl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Wl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===jl||n===Kl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Yl||n===jl)return o===Pe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Kl)return o===Pe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zl||n===Ql||n===Jl||n===tc||n===ec||n===nc||n===ic||n===sc||n===ac||n===oc||n===rc||n===lc||n===cc||n===hc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Zl)return o===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ql)return o===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return o===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return o===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ec)return o===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return o===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return o===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return o===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return o===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return o===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rc)return o===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lc)return o===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cc)return o===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return o===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===dc||n===uc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===zo)return o===Pe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zu||n===fc||n===pc||n===mc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===zo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class ax extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Zt extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ox={type:"move"};class il{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=d.position.distanceTo(u.position),h=.02,m=.005;c.inputState.pinching&&f>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(ox)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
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

}`;class cx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ln,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new zi({vertexShader:rx,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new G(new Le(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hx extends rs{constructor(t,e){super();const n=this;let i=null,a=1,o=null,r="local-floor",l=1,c=null,d=null,u=null,f=null,h=null,m=null;const x=new cx,p=e.getContextAttributes();let g=null,M=null;const v=[],b=[],P=new Bt;let T=null;const _=new pn;_.layers.enable(1),_.viewport=new Se;const A=new pn;A.layers.enable(2),A.viewport=new Se;const I=[_,A],y=new ax;y.layers.enable(1),y.layers.enable(2);let E=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let rt=v[nt];return rt===void 0&&(rt=new il,v[nt]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(nt){let rt=v[nt];return rt===void 0&&(rt=new il,v[nt]=rt),rt.getGripSpace()},this.getHand=function(nt){let rt=v[nt];return rt===void 0&&(rt=new il,v[nt]=rt),rt.getHandSpace()};function N(nt){const rt=b.indexOf(nt.inputSource);if(rt===-1)return;const At=v[rt];At!==void 0&&(At.update(nt.inputSource,nt.frame,c||o),At.dispatchEvent({type:nt.type,data:nt.inputSource}))}function V(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",$);for(let nt=0;nt<v.length;nt++){const rt=b[nt];rt!==null&&(b[nt]=null,v[nt].disconnect(rt))}E=null,B=null,x.reset(),t.setRenderTarget(g),h=null,f=null,u=null,i=null,M=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(nt){if(i=nt,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",V),i.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){const rt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Fi(h.framebufferWidth,h.framebufferHeight,{format:Xn,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let rt=null,At=null,St=null;p.depth&&(St=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=p.stencil?Ys:zs,At=p.stencil?Xs:as);const zt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:a};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(zt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Fi(f.textureWidth,f.textureHeight,{format:Xn,type:bi,depthTexture:new Qu(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(r),Yt.setContext(i),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(nt){for(let rt=0;rt<nt.removed.length;rt++){const At=nt.removed[rt],St=b.indexOf(At);St>=0&&(b[St]=null,v[St].disconnect(At))}for(let rt=0;rt<nt.added.length;rt++){const At=nt.added[rt];let St=b.indexOf(At);if(St===-1){for(let Ot=0;Ot<v.length;Ot++)if(Ot>=b.length){b.push(At),St=Ot;break}else if(b[Ot]===null){b[Ot]=At,St=Ot;break}if(St===-1)break}const zt=v[St];zt&&zt.connect(At)}}const W=new C,J=new C;function X(nt,rt,At){W.setFromMatrixPosition(rt.matrixWorld),J.setFromMatrixPosition(At.matrixWorld);const St=W.distanceTo(J),zt=rt.projectionMatrix.elements,Ot=At.projectionMatrix.elements,Ut=zt[14]/(zt[10]-1),kt=zt[14]/(zt[10]+1),ee=(zt[9]+1)/zt[5],O=(zt[9]-1)/zt[5],je=(zt[8]-1)/zt[0],ne=(Ot[8]+1)/Ot[0],ae=Ut*je,Gt=Ut*ne,me=St/(-je+ne),Ht=me*-je;if(rt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Ht),nt.translateZ(me),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),zt[10]===-1)nt.projectionMatrix.copy(rt.projectionMatrix),nt.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const L=Ut+me,S=kt+me,U=ae-Ht,tt=Gt+(St-Ht),Z=ee*kt/S*L,et=O*kt/S*L;nt.projectionMatrix.makePerspective(U,tt,Z,et,L,S),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function ct(nt,rt){rt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(rt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(i===null)return;let rt=nt.near,At=nt.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(At=x.depthFar)),y.near=A.near=_.near=rt,y.far=A.far=_.far=At,(E!==y.near||B!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,B=y.far);const St=nt.parent,zt=y.cameras;ct(y,St);for(let Ot=0;Ot<zt.length;Ot++)ct(zt[Ot],St);zt.length===2?X(y,_,A):y.projectionMatrix.copy(_.projectionMatrix),ut(nt,y,St)};function ut(nt,rt,At){At===null?nt.matrix.copy(rt.matrixWorld):(nt.matrix.copy(At.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(rt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(rt.projectionMatrix),nt.projectionMatrixInverse.copy(rt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Da*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(nt){l=nt,f!==null&&(f.fixedFoveation=nt),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=nt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let ft=null;function $t(nt,rt){if(d=rt.getViewerPose(c||o),m=rt,d!==null){const At=d.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let St=!1;At.length!==y.cameras.length&&(y.cameras.length=0,St=!0);for(let Ot=0;Ot<At.length;Ot++){const Ut=At[Ot];let kt=null;if(h!==null)kt=h.getViewport(Ut);else{const O=u.getViewSubImage(f,Ut);kt=O.viewport,Ot===0&&(t.setRenderTargetTextures(M,O.colorTexture,f.ignoreDepthValues?void 0:O.depthStencilTexture),t.setRenderTarget(M))}let ee=I[Ot];ee===void 0&&(ee=new pn,ee.layers.enable(Ot),ee.viewport=new Se,I[Ot]=ee),ee.matrix.fromArray(Ut.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ut.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(kt.x,kt.y,kt.width,kt.height),Ot===0&&(y.matrix.copy(ee.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),St===!0&&y.cameras.push(ee)}const zt=i.enabledFeatures;if(zt&&zt.includes("depth-sensing")){const Ot=u.getDepthInformation(At[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,i.renderState)}}for(let At=0;At<v.length;At++){const St=b[At],zt=v[At];St!==null&&zt!==void 0&&zt.update(St,rt,c||o)}ft&&ft(nt,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}const Yt=new Zu;Yt.setAnimationLoop($t),this.setAnimationLoop=function(nt){ft=nt},this.dispose=function(){}}}const Xi=new Yn,dx=new pe;function ux(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Yu(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,M,v,b){g.isMeshBasicMaterial||g.isMeshLambertMaterial?a(p,g):g.isMeshToonMaterial?(a(p,g),u(p,g)):g.isMeshPhongMaterial?(a(p,g),d(p,g)):g.isMeshStandardMaterial?(a(p,g),f(p,g),g.isMeshPhysicalMaterial&&h(p,g,b)):g.isMeshMatcapMaterial?(a(p,g),m(p,g)):g.isMeshDepthMaterial?a(p,g):g.isMeshDistanceMaterial?(a(p,g),x(p,g)):g.isMeshNormalMaterial?a(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&r(p,g)):g.isPointsMaterial?l(p,g,M,v):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===mn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===mn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const M=t.get(g),v=M.envMap,b=M.envMapRotation;v&&(p.envMap.value=v,Xi.copy(b),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),p.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(Xi)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function r(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=v*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function d(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function h(p,g,M){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const M=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fx(s,t,e,n){let i={},a={},o=[];const r=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){const b=v.program;n.uniformBlockBinding(M,b)}function c(M,v){let b=i[M.id];b===void 0&&(m(M),b=d(M),i[M.id]=b,M.addEventListener("dispose",p));const P=v.program;n.updateUBOMapping(M,P);const T=t.render.frame;a[M.id]!==T&&(f(M),a[M.id]=T)}function d(M){const v=u();M.__bindingPointIndex=v;const b=s.createBuffer(),P=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,P,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function u(){for(let M=0;M<r;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const v=i[M.id],b=M.uniforms,P=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,_=b.length;T<_;T++){const A=Array.isArray(b[T])?b[T]:[b[T]];for(let I=0,y=A.length;I<y;I++){const E=A[I];if(h(E,T,I,P)===!0){const B=E.__offset,N=Array.isArray(E.value)?E.value:[E.value];let V=0;for(let $=0;$<N.length;$++){const W=N[$],J=x(W);typeof W=="number"||typeof W=="boolean"?(E.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,B+V,E.__data)):W.isMatrix3?(E.__data[0]=W.elements[0],E.__data[1]=W.elements[1],E.__data[2]=W.elements[2],E.__data[3]=0,E.__data[4]=W.elements[3],E.__data[5]=W.elements[4],E.__data[6]=W.elements[5],E.__data[7]=0,E.__data[8]=W.elements[6],E.__data[9]=W.elements[7],E.__data[10]=W.elements[8],E.__data[11]=0):(W.toArray(E.__data,V),V+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,v,b,P){const T=M.value,_=v+"_"+b;if(P[_]===void 0)return typeof T=="number"||typeof T=="boolean"?P[_]=T:P[_]=T.clone(),!0;{const A=P[_];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return P[_]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function m(M){const v=M.uniforms;let b=0;const P=16;for(let _=0,A=v.length;_<A;_++){const I=Array.isArray(v[_])?v[_]:[v[_]];for(let y=0,E=I.length;y<E;y++){const B=I[y],N=Array.isArray(B.value)?B.value:[B.value];for(let V=0,$=N.length;V<$;V++){const W=N[V],J=x(W),X=b%P,ct=X%J.boundary,ut=X+ct;b+=ct,ut!==0&&P-ut<J.storage&&(b+=P-ut),B.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=J.storage}}}const T=b%P;return T>0&&(b+=P-T),M.__size=b,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){const v=M.target;v.removeEventListener("dispose",p);const b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete a[v.id]}function g(){for(const M in i)s.deleteBuffer(i[M]);o=[],i={},a={}}return{bind:l,update:c,dispose:g}}class sf{constructor(t={}){const{canvas:e=em(),context:n=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const h=new Uint32Array(4),m=new Int32Array(4);let x=null,p=null;const g=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tn,this.toneMapping=xi,this.toneMappingExposure=1;const v=this;let b=!1,P=0,T=0,_=null,A=-1,I=null;const y=new Se,E=new Se;let B=null;const N=new Wt(0);let V=0,$=e.width,W=e.height,J=1,X=null,ct=null;const ut=new Se(0,0,$,W),ft=new Se(0,0,$,W);let $t=!1;const Yt=new Xc;let nt=!1,rt=!1;const At=new pe,St=new pe,zt=new C,Ot=new Se,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function ee(){return _===null?J:1}let O=n;function je(w,F){return e.getContext(w,F)}try{const w={alpha:!0,depth:i,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Oc}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),O===null){const F="webgl2";if(O=je(F,w),O===null)throw je(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ne,ae,Gt,me,Ht,L,S,U,tt,Z,et,wt,pt,xt,oe,ot,Rt,Vt,qt,Tt,ie,jt,be,k;function mt(){ne=new y1(O),ne.init(),jt=new sx(O,ne),ae=new f1(O,ne,t,jt),Gt=new ex(O),ae.reverseDepthBuffer&&Gt.buffers.depth.setReversed(!0),me=new M1(O),Ht=new B2,L=new ix(O,ne,Gt,Ht,ae,jt,me),S=new m1(v),U=new v1(v),tt=new Pm(O),be=new d1(O,tt),Z=new b1(O,tt,me,be),et=new E1(O,Z,tt,me),qt=new S1(O,ae,L),ot=new p1(Ht),wt=new z2(v,S,U,ne,ae,be,ot),pt=new ux(v,Ht),xt=new H2,oe=new Y2(ne),Vt=new h1(v,S,U,Gt,et,f,l),Rt=new J2(v,et,ae),k=new fx(O,me,ae,Gt),Tt=new u1(O,ne,me),ie=new _1(O,ne,me),me.programs=wt.programs,v.capabilities=ae,v.extensions=ne,v.properties=Ht,v.renderLists=xt,v.shadowMap=Rt,v.state=Gt,v.info=me}mt();const Q=new hx(v,O);this.xr=Q,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const w=ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(w){w!==void 0&&(J=w,this.setSize($,W,!1))},this.getSize=function(w){return w.set($,W)},this.setSize=function(w,F,Y=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=w,W=F,e.width=Math.floor(w*J),e.height=Math.floor(F*J),Y===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set($*J,W*J).floor()},this.setDrawingBufferSize=function(w,F,Y){$=w,W=F,J=Y,e.width=Math.floor(w*Y),e.height=Math.floor(F*Y),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(y)},this.getViewport=function(w){return w.copy(ut)},this.setViewport=function(w,F,Y,K){w.isVector4?ut.set(w.x,w.y,w.z,w.w):ut.set(w,F,Y,K),Gt.viewport(y.copy(ut).multiplyScalar(J).round())},this.getScissor=function(w){return w.copy(ft)},this.setScissor=function(w,F,Y,K){w.isVector4?ft.set(w.x,w.y,w.z,w.w):ft.set(w,F,Y,K),Gt.scissor(E.copy(ft).multiplyScalar(J).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(w){Gt.setScissorTest($t=w)},this.setOpaqueSort=function(w){X=w},this.setTransparentSort=function(w){ct=w},this.getClearColor=function(w){return w.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(w=!0,F=!0,Y=!0){let K=0;if(w){let H=!1;if(_!==null){const ht=_.texture.format;H=ht===Vc||ht===Hc||ht===Gc}if(H){const ht=_.texture.type,bt=ht===bi||ht===as||ht===Ia||ht===Xs||ht===Fc||ht===zc,Et=Vt.getClearColor(),Ct=Vt.getClearAlpha(),Ft=Et.r,Dt=Et.g,It=Et.b;bt?(h[0]=Ft,h[1]=Dt,h[2]=It,h[3]=Ct,O.clearBufferuiv(O.COLOR,0,h)):(m[0]=Ft,m[1]=Dt,m[2]=It,m[3]=Ct,O.clearBufferiv(O.COLOR,0,m))}else K|=O.COLOR_BUFFER_BIT}F&&(K|=O.DEPTH_BUFFER_BIT,O.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Y&&(K|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),xt.dispose(),oe.dispose(),Ht.dispose(),S.dispose(),U.dispose(),et.dispose(),be.dispose(),k.dispose(),wt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Ha),Q.removeEventListener("sessionend",ea),jn.stop()};function at(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const w=me.autoReset,F=Rt.enabled,Y=Rt.autoUpdate,K=Rt.needsUpdate,H=Rt.type;mt(),me.autoReset=w,Rt.enabled=F,Rt.autoUpdate=Y,Rt.needsUpdate=K,Rt.type=H}function Mt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function re(w){const F=w.target;F.removeEventListener("dispose",re),Ue(F)}function Ue(w){Fe(w),Ht.remove(w)}function Fe(w){const F=Ht.get(w).programs;F!==void 0&&(F.forEach(function(Y){wt.releaseProgram(Y)}),w.isShaderMaterial&&wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,Y,K,H,ht){F===null&&(F=Ut);const bt=H.isMesh&&H.matrixWorld.determinant()<0,Et=gr(w,F,Y,K,H);Gt.setMaterial(K,bt);let Ct=Y.index,Ft=1;if(K.wireframe===!0){if(Ct=Z.getWireframeAttribute(Y),Ct===void 0)return;Ft=2}const Dt=Y.drawRange,It=Y.attributes.position;let ge=Dt.start*Ft,xe=(Dt.start+Dt.count)*Ft;ht!==null&&(ge=Math.max(ge,ht.start*Ft),xe=Math.min(xe,(ht.start+ht.count)*Ft)),Ct!==null?(ge=Math.max(ge,0),xe=Math.min(xe,Ct.count)):It!=null&&(ge=Math.max(ge,0),xe=Math.min(xe,It.count));const ue=xe-ge;if(ue<0||ue===1/0)return;be.setup(H,K,Et,Y,Ct);let cn,he=Tt;if(Ct!==null&&(cn=tt.get(Ct),he=ie,he.setIndex(cn)),H.isMesh)K.wireframe===!0?(Gt.setLineWidth(K.wireframeLinewidth*ee()),he.setMode(O.LINES)):he.setMode(O.TRIANGLES);else if(H.isLine){let Nt=K.linewidth;Nt===void 0&&(Nt=1),Gt.setLineWidth(Nt*ee()),H.isLineSegments?he.setMode(O.LINES):H.isLineLoop?he.setMode(O.LINE_LOOP):he.setMode(O.LINE_STRIP)}else H.isPoints?he.setMode(O.POINTS):H.isSprite&&he.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)he.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))he.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Nt=H._multiDrawStarts,Ve=H._multiDrawCounts,fe=H._multiDrawCount,_n=Ct?tt.get(Ct).bytesPerElement:1,Mi=Ht.get(K).currentProgram.getUniforms();for(let tn=0;tn<fe;tn++)Mi.setValue(O,"_gl_DrawID",tn),he.render(Nt[tn]/_n,Ve[tn])}else if(H.isInstancedMesh)he.renderInstances(ge,ue,H.count);else if(Y.isInstancedBufferGeometry){const Nt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ve=Math.min(Y.instanceCount,Nt);he.renderInstances(ge,ue,Ve)}else he.render(ge,ue)};function le(w,F,Y){w.transparent===!0&&w.side===ce&&w.forceSinglePass===!1?(w.side=mn,w.needsUpdate=!0,us(w,F,Y),w.side=yi,w.needsUpdate=!0,us(w,F,Y),w.side=ce):us(w,F,Y)}this.compile=function(w,F,Y=null){Y===null&&(Y=w),p=oe.get(Y),p.init(F),M.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),w!==Y&&w.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const K=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ht=H.material;if(ht)if(Array.isArray(ht))for(let bt=0;bt<ht.length;bt++){const Et=ht[bt];le(Et,Y,H),K.add(Et)}else le(ht,Y,H),K.add(ht)}),M.pop(),p=null,K},this.compileAsync=function(w,F,Y=null){const K=this.compile(w,F,Y);return new Promise(H=>{function ht(){if(K.forEach(function(bt){Ht.get(bt).currentProgram.isReady()&&K.delete(bt)}),K.size===0){H(w);return}setTimeout(ht,10)}ne.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Ke=null;function An(w){Ke&&Ke(w)}function Ha(){jn.stop()}function ea(){jn.start()}const jn=new Zu;jn.setAnimationLoop(An),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(w){Ke=w,Q.setAnimationLoop(w),w===null?jn.stop():jn.start()},Q.addEventListener("sessionstart",Ha),Q.addEventListener("sessionend",ea),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(F),F=Q.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,F,_),p=oe.get(w,M.length),p.init(F),M.push(p),St.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Yt.setFromProjectionMatrix(St),rt=this.localClippingEnabled,nt=ot.init(this.clippingPlanes,rt),x=xt.get(w,g.length),x.init(),g.push(x),Q.enabled===!0&&Q.isPresenting===!0){const ht=v.xr.getDepthSensingMesh();ht!==null&&hs(ht,F,-1/0,v.sortObjects)}hs(w,F,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(X,ct),kt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,kt&&Vt.addToRenderList(x,w),this.info.render.frame++,nt===!0&&ot.beginShadows();const Y=p.state.shadowsArray;Rt.render(Y,w,F),nt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=x.opaque,H=x.transmissive;if(p.setupLights(),F.isArrayCamera){const ht=F.cameras;if(H.length>0)for(let bt=0,Et=ht.length;bt<Et;bt++){const Ct=ht[bt];na(K,H,w,Ct)}kt&&Vt.render(w);for(let bt=0,Et=ht.length;bt<Et;bt++){const Ct=ht[bt];Va(x,w,Ct,Ct.viewport)}}else H.length>0&&na(K,H,w,F),kt&&Vt.render(w),Va(x,w,F);_!==null&&(L.updateMultisampleRenderTarget(_),L.updateRenderTargetMipmap(_)),w.isScene===!0&&w.onAfterRender(v,w,F),be.resetDefaultState(),A=-1,I=null,M.pop(),M.length>0?(p=M[M.length-1],nt===!0&&ot.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,g.pop(),g.length>0?x=g[g.length-1]:x=null};function hs(w,F,Y,K){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Yt.intersectsSprite(w)){K&&Ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(St);const bt=et.update(w),Et=w.material;Et.visible&&x.push(w,bt,Et,Y,Ot.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Yt.intersectsObject(w))){const bt=et.update(w),Et=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ot.copy(w.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ot.copy(bt.boundingSphere.center)),Ot.applyMatrix4(w.matrixWorld).applyMatrix4(St)),Array.isArray(Et)){const Ct=bt.groups;for(let Ft=0,Dt=Ct.length;Ft<Dt;Ft++){const It=Ct[Ft],ge=Et[It.materialIndex];ge&&ge.visible&&x.push(w,bt,ge,Y,Ot.z,It)}}else Et.visible&&x.push(w,bt,Et,Y,Ot.z,null)}}const ht=w.children;for(let bt=0,Et=ht.length;bt<Et;bt++)hs(ht[bt],F,Y,K)}function Va(w,F,Y,K){const H=w.opaque,ht=w.transmissive,bt=w.transparent;p.setupLightsView(Y),nt===!0&&ot.setGlobalState(v.clippingPlanes,Y),K&&Gt.viewport(y.copy(K)),H.length>0&&ds(H,F,Y),ht.length>0&&ds(ht,F,Y),bt.length>0&&ds(bt,F,Y),Gt.buffers.depth.setTest(!0),Gt.buffers.depth.setMask(!0),Gt.buffers.color.setMask(!0),Gt.setPolygonOffset(!1)}function na(w,F,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Fi(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Fa:bi,minFilter:ns,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));const ht=p.state.transmissionRenderTarget[K.id],bt=K.viewport||y;ht.setSize(bt.z,bt.w);const Et=v.getRenderTarget();v.setRenderTarget(ht),v.getClearColor(N),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),kt&&Vt.render(Y);const Ct=v.toneMapping;v.toneMapping=xi;const Ft=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),nt===!0&&ot.setGlobalState(v.clippingPlanes,K),ds(w,Y,K),L.updateMultisampleRenderTarget(ht),L.updateRenderTargetMipmap(ht),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let It=0,ge=F.length;It<ge;It++){const xe=F[It],ue=xe.object,cn=xe.geometry,he=xe.material,Nt=xe.group;if(he.side===ce&&ue.layers.test(K.layers)){const Ve=he.side;he.side=mn,he.needsUpdate=!0,Wa(ue,Y,K,cn,he,Nt),he.side=Ve,he.needsUpdate=!0,Dt=!0}}Dt===!0&&(L.updateMultisampleRenderTarget(ht),L.updateRenderTargetMipmap(ht))}v.setRenderTarget(Et),v.setClearColor(N,V),Ft!==void 0&&(K.viewport=Ft),v.toneMapping=Ct}function ds(w,F,Y){const K=F.isScene===!0?F.overrideMaterial:null;for(let H=0,ht=w.length;H<ht;H++){const bt=w[H],Et=bt.object,Ct=bt.geometry,Ft=K===null?bt.material:K,Dt=bt.group;Et.layers.test(Y.layers)&&Wa(Et,F,Y,Ct,Ft,Dt)}}function Wa(w,F,Y,K,H,ht){w.onBeforeRender(v,F,Y,K,H,ht),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(v,F,Y,K,w,ht),H.transparent===!0&&H.side===ce&&H.forceSinglePass===!1?(H.side=mn,H.needsUpdate=!0,v.renderBufferDirect(Y,F,K,H,w,ht),H.side=yi,H.needsUpdate=!0,v.renderBufferDirect(Y,F,K,H,w,ht),H.side=ce):v.renderBufferDirect(Y,F,K,H,w,ht),w.onAfterRender(v,F,Y,K,H,ht)}function us(w,F,Y){F.isScene!==!0&&(F=Ut);const K=Ht.get(w),H=p.state.lights,ht=p.state.shadowsArray,bt=H.state.version,Et=wt.getParameters(w,H.state,ht,F,Y),Ct=wt.getProgramCacheKey(Et);let Ft=K.programs;K.environment=w.isMeshStandardMaterial?F.environment:null,K.fog=F.fog,K.envMap=(w.isMeshStandardMaterial?U:S).get(w.envMap||K.environment),K.envMapRotation=K.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ft===void 0&&(w.addEventListener("dispose",re),Ft=new Map,K.programs=Ft);let Dt=Ft.get(Ct);if(Dt!==void 0){if(K.currentProgram===Dt&&K.lightsStateVersion===bt)return Rn(w,Et),Dt}else Et.uniforms=wt.getUniforms(w),w.onBeforeCompile(Et,v),Dt=wt.acquireProgram(Et,Ct),Ft.set(Ct,Dt),K.uniforms=Et.uniforms;const It=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(It.clippingPlanes=ot.uniform),Rn(w,Et),K.needsLights=qa(w),K.lightsStateVersion=bt,K.needsLights&&(It.ambientLightColor.value=H.state.ambient,It.lightProbe.value=H.state.probe,It.directionalLights.value=H.state.directional,It.directionalLightShadows.value=H.state.directionalShadow,It.spotLights.value=H.state.spot,It.spotLightShadows.value=H.state.spotShadow,It.rectAreaLights.value=H.state.rectArea,It.ltc_1.value=H.state.rectAreaLTC1,It.ltc_2.value=H.state.rectAreaLTC2,It.pointLights.value=H.state.point,It.pointLightShadows.value=H.state.pointShadow,It.hemisphereLights.value=H.state.hemi,It.directionalShadowMap.value=H.state.directionalShadowMap,It.directionalShadowMatrix.value=H.state.directionalShadowMatrix,It.spotShadowMap.value=H.state.spotShadowMap,It.spotLightMatrix.value=H.state.spotLightMatrix,It.spotLightMap.value=H.state.spotLightMap,It.pointShadowMap.value=H.state.pointShadowMap,It.pointShadowMatrix.value=H.state.pointShadowMatrix),K.currentProgram=Dt,K.uniformsList=null,Dt}function ia(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=Go.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Rn(w,F){const Y=Ht.get(w);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function gr(w,F,Y,K,H){F.isScene!==!0&&(F=Ut),L.resetTextureUnits();const ht=F.fog,bt=K.isMeshStandardMaterial?F.environment:null,Et=_===null?v.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:_i,Ct=(K.isMeshStandardMaterial?U:S).get(K.envMap||bt),Ft=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Dt=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),It=!!Y.morphAttributes.position,ge=!!Y.morphAttributes.normal,xe=!!Y.morphAttributes.color;let ue=xi;K.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(ue=v.toneMapping);const cn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,he=cn!==void 0?cn.length:0,Nt=Ht.get(K),Ve=p.state.lights;if(nt===!0&&(rt===!0||w!==I)){const hn=w===I&&K.id===A;ot.setState(K,w,hn)}let fe=!1;K.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Ve.state.version||Nt.outputColorSpace!==Et||H.isBatchedMesh&&Nt.batching===!1||!H.isBatchedMesh&&Nt.batching===!0||H.isBatchedMesh&&Nt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Nt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Nt.instancing===!1||!H.isInstancedMesh&&Nt.instancing===!0||H.isSkinnedMesh&&Nt.skinning===!1||!H.isSkinnedMesh&&Nt.skinning===!0||H.isInstancedMesh&&Nt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Nt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Nt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Nt.instancingMorph===!1&&H.morphTexture!==null||Nt.envMap!==Ct||K.fog===!0&&Nt.fog!==ht||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ot.numPlanes||Nt.numIntersection!==ot.numIntersection)||Nt.vertexAlphas!==Ft||Nt.vertexTangents!==Dt||Nt.morphTargets!==It||Nt.morphNormals!==ge||Nt.morphColors!==xe||Nt.toneMapping!==ue||Nt.morphTargetsCount!==he)&&(fe=!0):(fe=!0,Nt.__version=K.version);let _n=Nt.currentProgram;fe===!0&&(_n=us(K,F,H));let Mi=!1,tn=!1,ii=!1;const Ne=_n.getUniforms(),Fn=Nt.uniforms;if(Gt.useProgram(_n.program)&&(Mi=!0,tn=!0,ii=!0),K.id!==A&&(A=K.id,tn=!0),Mi||I!==w){ae.reverseDepthBuffer?(At.copy(w.projectionMatrix),im(At),sm(At),Ne.setValue(O,"projectionMatrix",At)):Ne.setValue(O,"projectionMatrix",w.projectionMatrix),Ne.setValue(O,"viewMatrix",w.matrixWorldInverse);const hn=Ne.map.cameraPosition;hn!==void 0&&hn.setValue(O,zt.setFromMatrixPosition(w.matrixWorld)),ae.logarithmicDepthBuffer&&Ne.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ne.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),I!==w&&(I=w,tn=!0,ii=!0)}if(H.isSkinnedMesh){Ne.setOptional(O,H,"bindMatrix"),Ne.setOptional(O,H,"bindMatrixInverse");const hn=H.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ne.setValue(O,"boneTexture",hn.boneTexture,L))}H.isBatchedMesh&&(Ne.setOptional(O,H,"batchingTexture"),Ne.setValue(O,"batchingTexture",H._matricesTexture,L),Ne.setOptional(O,H,"batchingIdTexture"),Ne.setValue(O,"batchingIdTexture",H._indirectTexture,L),Ne.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&Ne.setValue(O,"batchingColorTexture",H._colorsTexture,L));const fs=Y.morphAttributes;if((fs.position!==void 0||fs.normal!==void 0||fs.color!==void 0)&&qt.update(H,Y,_n),(tn||Nt.receiveShadow!==H.receiveShadow)&&(Nt.receiveShadow=H.receiveShadow,Ne.setValue(O,"receiveShadow",H.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Fn.envMap.value=Ct,Fn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&F.environment!==null&&(Fn.envMapIntensity.value=F.environmentIntensity),tn&&(Ne.setValue(O,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&xr(Fn,ii),ht&&K.fog===!0&&pt.refreshFogUniforms(Fn,ht),pt.refreshMaterialUniforms(Fn,K,J,W,p.state.transmissionRenderTarget[w.id]),Go.upload(O,ia(Nt),Fn,L)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Go.upload(O,ia(Nt),Fn,L),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ne.setValue(O,"center",H.center),Ne.setValue(O,"modelViewMatrix",H.modelViewMatrix),Ne.setValue(O,"normalMatrix",H.normalMatrix),Ne.setValue(O,"modelMatrix",H.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const hn=K.uniformsGroups;for(let Gi=0,$a=hn.length;Gi<$a;Gi++){const Xa=hn[Gi];k.update(Xa,_n),k.bind(Xa,_n)}}return _n}function xr(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function qa(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(w,F,Y){Ht.get(w.texture).__webglTexture=F,Ht.get(w.depthTexture).__webglTexture=Y;const K=Ht.get(w);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Y===void 0,K.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){const Y=Ht.get(w);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,Y=0){_=w,P=F,T=Y;let K=!0,H=null,ht=!1,bt=!1;if(w){const Ct=Ht.get(w);if(Ct.__useDefaultFramebuffer!==void 0)Gt.bindFramebuffer(O.FRAMEBUFFER,null),K=!1;else if(Ct.__webglFramebuffer===void 0)L.setupRenderTarget(w);else if(Ct.__hasExternalTextures)L.rebindTextures(w,Ht.get(w.texture).__webglTexture,Ht.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const It=w.depthTexture;if(Ct.__boundDepthTexture!==It){if(It!==null&&Ht.has(It)&&(w.width!==It.image.width||w.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(w)}}const Ft=w.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(bt=!0);const Dt=Ht.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Dt[F])?H=Dt[F][Y]:H=Dt[F],ht=!0):w.samples>0&&L.useMultisampledRTT(w)===!1?H=Ht.get(w).__webglMultisampledFramebuffer:Array.isArray(Dt)?H=Dt[Y]:H=Dt,y.copy(w.viewport),E.copy(w.scissor),B=w.scissorTest}else y.copy(ut).multiplyScalar(J).floor(),E.copy(ft).multiplyScalar(J).floor(),B=$t;if(Gt.bindFramebuffer(O.FRAMEBUFFER,H)&&K&&Gt.drawBuffers(w,H),Gt.viewport(y),Gt.scissor(E),Gt.setScissorTest(B),ht){const Ct=Ht.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ct.__webglTexture,Y)}else if(bt){const Ct=Ht.get(w.texture),Ft=F||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.__webglTexture,Y||0,Ft)}A=-1},this.readRenderTargetPixels=function(w,F,Y,K,H,ht,bt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Ht.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(Et=Et[bt]),Et){Gt.bindFramebuffer(O.FRAMEBUFFER,Et);try{const Ct=w.texture,Ft=Ct.format,Dt=Ct.type;if(!ae.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-K&&Y>=0&&Y<=w.height-H&&O.readPixels(F,Y,K,H,jt.convert(Ft),jt.convert(Dt),ht)}finally{const Ct=_!==null?Ht.get(_).__webglFramebuffer:null;Gt.bindFramebuffer(O.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(w,F,Y,K,H,ht,bt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Ht.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(Et=Et[bt]),Et){const Ct=w.texture,Ft=Ct.format,Dt=Ct.type;if(!ae.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-K&&Y>=0&&Y<=w.height-H){Gt.bindFramebuffer(O.FRAMEBUFFER,Et);const It=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,It),O.bufferData(O.PIXEL_PACK_BUFFER,ht.byteLength,O.STREAM_READ),O.readPixels(F,Y,K,H,jt.convert(Ft),jt.convert(Dt),0);const ge=_!==null?Ht.get(_).__webglFramebuffer:null;Gt.bindFramebuffer(O.FRAMEBUFFER,ge);const xe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await nm(O,xe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,It),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ht),O.deleteBuffer(It),O.deleteSync(xe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,Y=0){w.isTexture!==!0&&(Bo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);const K=Math.pow(2,-Y),H=Math.floor(w.image.width*K),ht=Math.floor(w.image.height*K),bt=F!==null?F.x:0,Et=F!==null?F.y:0;L.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,bt,Et,H,ht),Gt.unbindTexture()},this.copyTextureToTexture=function(w,F,Y=null,K=null,H=0){w.isTexture!==!0&&(Bo("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,w=arguments[1],F=arguments[2],H=arguments[3]||0,Y=null);let ht,bt,Et,Ct,Ft,Dt;Y!==null?(ht=Y.max.x-Y.min.x,bt=Y.max.y-Y.min.y,Et=Y.min.x,Ct=Y.min.y):(ht=w.image.width,bt=w.image.height,Et=0,Ct=0),K!==null?(Ft=K.x,Dt=K.y):(Ft=0,Dt=0);const It=jt.convert(F.format),ge=jt.convert(F.type);L.setTexture2D(F,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);const xe=O.getParameter(O.UNPACK_ROW_LENGTH),ue=O.getParameter(O.UNPACK_IMAGE_HEIGHT),cn=O.getParameter(O.UNPACK_SKIP_PIXELS),he=O.getParameter(O.UNPACK_SKIP_ROWS),Nt=O.getParameter(O.UNPACK_SKIP_IMAGES),Ve=w.isCompressedTexture?w.mipmaps[H]:w.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,Ve.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ve.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Et),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ct),w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,H,Ft,Dt,ht,bt,It,ge,Ve.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,H,Ft,Dt,Ve.width,Ve.height,It,Ve.data):O.texSubImage2D(O.TEXTURE_2D,H,Ft,Dt,ht,bt,It,ge,Ve),O.pixelStorei(O.UNPACK_ROW_LENGTH,xe),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ue),O.pixelStorei(O.UNPACK_SKIP_PIXELS,cn),O.pixelStorei(O.UNPACK_SKIP_ROWS,he),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Nt),H===0&&F.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),Gt.unbindTexture()},this.copyTextureToTexture3D=function(w,F,Y=null,K=null,H=0){w.isTexture!==!0&&(Bo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,K=arguments[1]||null,w=arguments[2],F=arguments[3],H=arguments[4]||0);let ht,bt,Et,Ct,Ft,Dt,It,ge,xe;const ue=w.isCompressedTexture?w.mipmaps[H]:w.image;Y!==null?(ht=Y.max.x-Y.min.x,bt=Y.max.y-Y.min.y,Et=Y.max.z-Y.min.z,Ct=Y.min.x,Ft=Y.min.y,Dt=Y.min.z):(ht=ue.width,bt=ue.height,Et=ue.depth,Ct=0,Ft=0,Dt=0),K!==null?(It=K.x,ge=K.y,xe=K.z):(It=0,ge=0,xe=0);const cn=jt.convert(F.format),he=jt.convert(F.type);let Nt;if(F.isData3DTexture)L.setTexture3D(F,0),Nt=O.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)L.setTexture2DArray(F,0),Nt=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);const Ve=O.getParameter(O.UNPACK_ROW_LENGTH),fe=O.getParameter(O.UNPACK_IMAGE_HEIGHT),_n=O.getParameter(O.UNPACK_SKIP_PIXELS),Mi=O.getParameter(O.UNPACK_SKIP_ROWS),tn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ue.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ue.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ct),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ft),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Dt),w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Nt,H,It,ge,xe,ht,bt,Et,cn,he,ue.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Nt,H,It,ge,xe,ht,bt,Et,cn,ue.data):O.texSubImage3D(Nt,H,It,ge,xe,ht,bt,Et,cn,he,ue),O.pixelStorei(O.UNPACK_ROW_LENGTH,Ve),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,fe),O.pixelStorei(O.UNPACK_SKIP_PIXELS,_n),O.pixelStorei(O.UNPACK_SKIP_ROWS,Mi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,tn),H===0&&F.generateMipmaps&&O.generateMipmap(Nt),Gt.unbindTexture()},this.initRenderTarget=function(w){Ht.get(w).__webglFramebuffer===void 0&&L.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?L.setTextureCube(w,0):w.isData3DTexture?L.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?L.setTexture2DArray(w,0):L.setTexture2D(w,0),Gt.unbindTexture()},this.resetState=function(){P=0,T=0,_=null,Gt.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Wc?"display-p3":"srgb",e.unpackColorSpace=ye.workingColorSpace===cr?"display-p3":"srgb"}}class Kc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new Kc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Zc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new Zc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class dr extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class px extends ln{constructor(t=null,e=1,n=1,i,a,o,r,l,c=Te,d=Te,u,f){super(null,o,r,l,c,d,i,a,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class md extends yn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ps=new pe,gd=new pe,yo=[],xd=new Bi,mx=new pe,da=new G,ua=new ls;class Zn extends G{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new md(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,mx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),xd.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(xd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),ua.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(ua)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,o=t*a+1;for(let r=0;r<n.length;r++)n[r]=i[o+r]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(n),t.ray.intersectsSphere(ua)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Ps),gd.multiplyMatrices(n,Ps),da.matrixWorld=gd,da.raycast(t,yo);for(let o=0,r=yo.length;o<r;o++){const l=yo[o];l.instanceId=a,l.object=this,e.push(l)}yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new md(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new px(new Float32Array(i*this.count),i,this.count,Bc,ei));const a=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const r=this.geometry.morphTargetsRelative?1:1-o,l=i*t;a[l]=r,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ur extends cs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Jo=new C,tr=new C,vd=new pe,fa=new za,bo=new ls,sl=new C,yd=new C;class di extends Ae{constructor(t=new Ie,e=new ur){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,a=e.count;i<a;i++)Jo.fromBufferAttribute(e,i-1),tr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Jo.distanceTo(tr);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(i),bo.radius+=a,t.ray.intersectsSphere(bo)===!1)return;vd.copy(i).invert(),fa.copy(t.ray).applyMatrix4(vd);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const h=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=h,p=m-1;x<p;x+=c){const g=d.getX(x),M=d.getX(x+1),v=_o(this,t,fa,l,g,M);v&&e.push(v)}if(this.isLineLoop){const x=d.getX(m-1),p=d.getX(h),g=_o(this,t,fa,l,x,p);g&&e.push(g)}}else{const h=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=h,p=m-1;x<p;x+=c){const g=_o(this,t,fa,l,x,x+1);g&&e.push(g)}if(this.isLineLoop){const x=_o(this,t,fa,l,m-1,h);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=i.length;a<o;a++){const r=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function _o(s,t,e,n,i,a){const o=s.geometry.attributes.position;if(Jo.fromBufferAttribute(o,i),tr.fromBufferAttribute(o,a),e.distanceSqToSegment(Jo,tr,sl,yd)>n)return;sl.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(sl);if(!(l<t.near||l>t.far))return{distance:l,point:yd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const bd=new C,_d=new C;class af extends di{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,a=e.count;i<a;i+=2)bd.fromBufferAttribute(e,i),_d.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+bd.distanceTo(_d);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class of extends cs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Md=new pe,xc=new za,Mo=new ls,So=new C;class gx extends Ae{constructor(t=new Ie,e=new of){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(i),Mo.radius+=a,t.ray.intersectsSphere(Mo)===!1)return;Md.copy(i).invert(),xc.copy(t.ray).applyMatrix4(Md);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let m=f,x=h;m<x;m++){const p=c.getX(m);So.fromBufferAttribute(u,p),Sd(So,p,l,i,t,e,this)}}else{const f=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let m=f,x=h;m<x;m++)So.fromBufferAttribute(u,m),Sd(So,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=i.length;a<o;a++){const r=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function Sd(s,t,e,n,i,a,o){const r=xc.distanceSqToPoint(s);if(r<e){const l=new C;xc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Js extends ln{constructor(t,e,n,i,a,o,r,l,c){super(t,e,n,i,a,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xx{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),a=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),a+=n.distanceTo(i),e.push(a),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const a=n.length;let o;e?o=e:o=t*n[a-1];let r=0,l=a-1,c;for(;r<=l;)if(i=Math.floor(r+(l-r)/2),c=n[i]-o,c<0)r=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(a-1);const d=n[i],f=n[i+1]-d,h=(o-d)/f;return(i+h)/(a-1)}getTangent(t,e){let i=t-1e-4,a=t+1e-4;i<0&&(i=0),a>1&&(a=1);const o=this.getPoint(i),r=this.getPoint(a),l=e||(o.isVector2?new Bt:new C);return l.copy(r).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new C,i=[],a=[],o=[],r=new C,l=new pe;for(let h=0;h<=t;h++){const m=h/t;i[h]=this.getTangentAt(m,new C)}a[0]=new C,o[0]=new C;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),r.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],r),o[0].crossVectors(i[0],a[0]);for(let h=1;h<=t;h++){if(a[h]=a[h-1].clone(),o[h]=o[h-1].clone(),r.crossVectors(i[h-1],i[h]),r.length()>Number.EPSILON){r.normalize();const m=Math.acos(Je(i[h-1].dot(i[h]),-1,1));a[h].applyMatrix4(l.makeRotationAxis(r,m))}o[h].crossVectors(i[h],a[h])}if(e===!0){let h=Math.acos(Je(a[0].dot(a[t]),-1,1));h/=t,i[0].dot(r.crossVectors(a[0],a[t]))>0&&(h=-h);for(let m=1;m<=t;m++)a[m].applyMatrix4(l.makeRotationAxis(i[m],h*m)),o[m].crossVectors(i[m],a[m])}return{tangents:i,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Qc(){let s=0,t=0,e=0,n=0;function i(a,o,r,l){s=a,t=r,e=-3*a+3*o-2*r-l,n=2*a-2*o+r+l}return{initCatmullRom:function(a,o,r,l,c){i(o,r,c*(r-a),c*(l-o))},initNonuniformCatmullRom:function(a,o,r,l,c,d,u){let f=(o-a)/c-(r-a)/(c+d)+(r-o)/d,h=(r-o)/d-(l-o)/(d+u)+(l-r)/u;f*=d,h*=d,i(o,r,f,h)},calc:function(a){const o=a*a,r=o*a;return s+t*a+e*o+n*r}}}const Eo=new C,al=new Qc,ol=new Qc,rl=new Qc;class vx extends xx{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){const n=e,i=this.points,a=i.length,o=(a-(this.closed?0:1))*t;let r=Math.floor(o),l=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/a)+1)*a:l===0&&r===a-1&&(r=a-2,l=1);let c,d;this.closed||r>0?c=i[(r-1)%a]:(Eo.subVectors(i[0],i[1]).add(i[0]),c=Eo);const u=i[r%a],f=i[(r+1)%a];if(this.closed||r+2<a?d=i[(r+2)%a]:(Eo.subVectors(i[a-1],i[a-2]).add(i[a-1]),d=Eo),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),h),x=Math.pow(u.distanceToSquared(f),h),p=Math.pow(f.distanceToSquared(d),h);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),al.initNonuniformCatmullRom(c.x,u.x,f.x,d.x,m,x,p),ol.initNonuniformCatmullRom(c.y,u.y,f.y,d.y,m,x,p),rl.initNonuniformCatmullRom(c.z,u.z,f.z,d.z,m,x,p)}else this.curveType==="catmullrom"&&(al.initCatmullRom(c.x,u.x,f.x,d.x,this.tension),ol.initCatmullRom(c.y,u.y,f.y,d.y,this.tension),rl.initCatmullRom(c.z,u.z,f.z,d.z,this.tension));return n.set(al.calc(l),ol.calc(l),rl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Jc extends Ie{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const a=[],o=[],r=[],l=[],c=new C,d=new Bt;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const h=n+u/e*i;c.x=t*Math.cos(h),c.y=t*Math.sin(h),o.push(c.x,c.y,c.z),r.push(0,0,1),d.x=(o[f]/t+1)/2,d.y=(o[f+1]/t+1)/2,l.push(d.x,d.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class _e extends Ie{constructor(t=1,e=1,n=1,i=32,a=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const d=[],u=[],f=[],h=[];let m=0;const x=[],p=n/2;let g=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(h,2));function M(){const b=new C,P=new C;let T=0;const _=(e-t)/n;for(let A=0;A<=a;A++){const I=[],y=A/a,E=y*(e-t)+t;for(let B=0;B<=i;B++){const N=B/i,V=N*l+r,$=Math.sin(V),W=Math.cos(V);P.x=E*$,P.y=-y*n+p,P.z=E*W,u.push(P.x,P.y,P.z),b.set($,_,W).normalize(),f.push(b.x,b.y,b.z),h.push(N,1-y),I.push(m++)}x.push(I)}for(let A=0;A<i;A++)for(let I=0;I<a;I++){const y=x[I][A],E=x[I+1][A],B=x[I+1][A+1],N=x[I][A+1];t>0&&(d.push(y,E,N),T+=3),e>0&&(d.push(E,B,N),T+=3)}c.addGroup(g,T,0),g+=T}function v(b){const P=m,T=new Bt,_=new C;let A=0;const I=b===!0?t:e,y=b===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,p*y,0),f.push(0,y,0),h.push(.5,.5),m++;const E=m;for(let B=0;B<=i;B++){const V=B/i*l+r,$=Math.cos(V),W=Math.sin(V);_.x=I*W,_.y=p*y,_.z=I*$,u.push(_.x,_.y,_.z),f.push(0,y,0),T.x=$*.5+.5,T.y=W*.5*y+.5,h.push(T.x,T.y),m++}for(let B=0;B<i;B++){const N=P+B,V=E+B;b===!0?d.push(V,V+1,N):d.push(V+1,V,N),A+=3}c.addGroup(g,A,b===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class In extends _e{constructor(t=1,e=1,n=32,i=1,a=!1,o=0,r=Math.PI*2){super(0,t,e,n,i,a,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(t){return new In(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ba extends Ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],o=[];r(i),c(n),d(),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(a.slice(),3)),this.setAttribute("uv",new te(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function r(M){const v=new C,b=new C,P=new C;for(let T=0;T<e.length;T+=3)h(e[T+0],v),h(e[T+1],b),h(e[T+2],P),l(v,b,P,M)}function l(M,v,b,P){const T=P+1,_=[];for(let A=0;A<=T;A++){_[A]=[];const I=M.clone().lerp(b,A/T),y=v.clone().lerp(b,A/T),E=T-A;for(let B=0;B<=E;B++)B===0&&A===T?_[A][B]=I:_[A][B]=I.clone().lerp(y,B/E)}for(let A=0;A<T;A++)for(let I=0;I<2*(T-A)-1;I++){const y=Math.floor(I/2);I%2===0?(f(_[A][y+1]),f(_[A+1][y]),f(_[A][y])):(f(_[A][y+1]),f(_[A+1][y+1]),f(_[A+1][y]))}}function c(M){const v=new C;for(let b=0;b<a.length;b+=3)v.x=a[b+0],v.y=a[b+1],v.z=a[b+2],v.normalize().multiplyScalar(M),a[b+0]=v.x,a[b+1]=v.y,a[b+2]=v.z}function d(){const M=new C;for(let v=0;v<a.length;v+=3){M.x=a[v+0],M.y=a[v+1],M.z=a[v+2];const b=p(M)/2/Math.PI+.5,P=g(M)/Math.PI+.5;o.push(b,1-P)}m(),u()}function u(){for(let M=0;M<o.length;M+=6){const v=o[M+0],b=o[M+2],P=o[M+4],T=Math.max(v,b,P),_=Math.min(v,b,P);T>.9&&_<.1&&(v<.2&&(o[M+0]+=1),b<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function f(M){a.push(M.x,M.y,M.z)}function h(M,v){const b=M*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function m(){const M=new C,v=new C,b=new C,P=new C,T=new Bt,_=new Bt,A=new Bt;for(let I=0,y=0;I<a.length;I+=9,y+=6){M.set(a[I+0],a[I+1],a[I+2]),v.set(a[I+3],a[I+4],a[I+5]),b.set(a[I+6],a[I+7],a[I+8]),T.set(o[y+0],o[y+1]),_.set(o[y+2],o[y+3]),A.set(o[y+4],o[y+5]),P.copy(M).add(v).add(b).divideScalar(3);const E=p(P);x(T,y+0,M,E),x(_,y+2,v,E),x(A,y+4,b,E)}}function x(M,v,b,P){P<0&&M.x===1&&(o[v]=M.x-1),b.x===0&&b.z===0&&(o[v]=P/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ba(t.vertices,t.indices,t.radius,t.details)}}class th extends Ba{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new th(t.radius,t.detail)}}class er extends Ba{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new er(t.radius,t.detail)}}class Us extends Ba{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Us(t.radius,t.detail)}}class eh extends Ie{constructor(t=.5,e=1,n=32,i=1,a=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const r=[],l=[],c=[],d=[];let u=t;const f=(e-t)/i,h=new C,m=new Bt;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){const g=a+p/n*o;h.x=u*Math.cos(g),h.y=u*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),m.x=(h.x/e+1)/2,m.y=(h.y/e+1)/2,d.push(m.x,m.y)}u+=f}for(let x=0;x<i;x++){const p=x*(n+1);for(let g=0;g<n;g++){const M=g+p,v=M,b=M+n+1,P=M+n+2,T=M+1;r.push(v,b,T),r.push(b,P,T)}}this.setIndex(r),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new eh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class vi extends Ie{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+r,Math.PI);let c=0;const d=[],u=new C,f=new C,h=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){const M=[],v=g/n;let b=0;g===0&&o===0?b=.5/e:g===n&&l===Math.PI&&(b=-.5/e);for(let P=0;P<=e;P++){const T=P/e;u.x=-t*Math.cos(i+T*a)*Math.sin(o+v*r),u.y=t*Math.cos(o+v*r),u.z=t*Math.sin(i+T*a)*Math.sin(o+v*r),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(T+b,1-v),M.push(c++)}d.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){const v=d[g][M+1],b=d[g][M],P=d[g+1][M],T=d[g+1][M+1];(g!==0||o>0)&&h.push(v,b,T),(g!==n-1||l<Math.PI)&&h.push(b,P,T)}this.setIndex(h),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $n extends Ie{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const o=[],r=[],l=[],c=[],d=new C,u=new C,f=new C;for(let h=0;h<=n;h++)for(let m=0;m<=i;m++){const x=m/i*a,p=h/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),r.push(u.x,u.y,u.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),f.subVectors(u,d).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(h/n)}for(let h=1;h<=n;h++)for(let m=1;m<=i;m++){const x=(i+1)*h+m-1,p=(i+1)*(h-1)+m-1,g=(i+1)*(h-1)+m,M=(i+1)*h+m;o.push(x,p,M),o.push(p,g,M)}this.setIndex(o),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class vt extends cs{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Wt(16777215),this.specular=new Wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bu,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class fr extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class nh extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ll=new pe,Ed=new C,wd=new C;class rf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xc,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ed),wd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wd),e.updateMatrixWorld(),ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ll),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Td=new pe,pa=new C,cl=new C;class yx extends rf{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),pa.setFromMatrixPosition(t.matrixWorld),n.position.copy(pa),cl.copy(n.position),cl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(cl),n.updateMatrixWorld(),i.makeTranslation(-pa.x,-pa.y,-pa.z),Td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Td)}}class bx extends fr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new yx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class _x extends rf{constructor(){super(new Yc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gs extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new _x}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lf extends fr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ad=new pe;class cf{constructor(t,e,n=0,i=1/0){this.ray=new za(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new $c,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ad.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ad),this}intersectObject(t,e=!0,n=[]){return vc(t,this,n,e),n.sort(Rd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,a=t.length;i<a;i++)vc(t[i],this,n,e);return n.sort(Rd),n}}function Rd(s,t){return s.distance-t.distance}function vc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const a=s.children;for(let o=0,r=a.length;o<r;o++)vc(a[o],t,e,!0)}}class Pd{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Je(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Mx extends af{constructor(t=10,e=10,n=4473924,i=8947848){n=new Wt(n),i=new Wt(i);const a=e/2,o=t/e,r=t/2,l=[],c=[];for(let f=0,h=0,m=-r;f<=e;f++,m+=o){l.push(-r,0,m,r,0,m),l.push(m,0,-r,m,0,r);const x=f===a?n:i;x.toArray(c,h),h+=3,x.toArray(c,h),h+=3,x.toArray(c,h),h+=3,x.toArray(c,h),h+=3}const d=new Ie;d.setAttribute("position",new te(l,3)),d.setAttribute("color",new te(c,3));const u=new ur({vertexColors:!0,toneMapped:!1});super(d,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const wo=new Bi;class Sx extends af{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),a=new Ie;a.setIndex(new yn(n,1)),a.setAttribute("position",new yn(i,3)),super(a,new ur({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(t!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&wo.setFromObject(this.object),wo.isEmpty())return;const e=wo.min,n=wo.max,i=this.geometry.attributes.position,a=i.array;a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=e.x,a[4]=n.y,a[5]=n.z,a[6]=e.x,a[7]=e.y,a[8]=n.z,a[9]=n.x,a[10]=e.y,a[11]=n.z,a[12]=n.x,a[13]=n.y,a[14]=e.z,a[15]=e.x,a[16]=n.y,a[17]=e.z,a[18]=e.x,a[19]=e.y,a[20]=e.z,a[21]=n.x,a[22]=e.y,a[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class hf extends rs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oc);class Ga{camera;mode=0;smoothed=new C;look=new C;fov=70;init=!1;constructor(t){this.camera=new pn(70,t,.3,1600),this.camera.position.set(0,6,-12)}cycle(){return this.mode=(this.mode+1)%4,this.mode}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}snap(t,e){this.init=!1,this.update(.016,t,e,0,0,null)}update(t,e,n,i,a,o){const r=Math.sin(n),l=Math.cos(n);let c=a;o?.kerb&&(c=Math.max(c,.22)),o?.offTrack&&(c=Math.max(c,.4));let d=0,u=0,f=0,h=0,m=0,x=0,p=70,g=7;if(this.mode===0){const v=8.6+i*.026,b=3.3+i*.008;d=e.x-r*v,u=e.y+b,f=e.z-l*v,h=e.x+r*(6+i*.06),m=e.y+1.1,x=e.z+l*(6+i*.06),p=68+Math.min(12,i*.2),g=6.5}else if(this.mode===1)d=e.x+r*.35+Math.cos(n)*0,u=e.y+1.16,f=e.z+l*.35,h=e.x+r*30,m=e.y+1.35,x=e.z+l*30,p=78,g=22;else if(this.mode===2){const v=16+i*.05;d=e.x-r*v,u=e.y+8.2,f=e.z-l*v,h=e.x+r*4,m=e.y+.7,x=e.z+l*4,p=64+Math.min(8,i*.1),g=4.2}else{const v=10+i*.03;d=e.x-r*v,u=e.y+26,f=e.z-l*v,h=e.x+r*10,m=e.y+.5,x=e.z+l*10,p=52,g=4}if(!this.init)this.smoothed.set(d,u,f),this.look.set(h,m,x),this.init=!0;else{const v=1-Math.exp(-t*g);this.smoothed.x+=(d-this.smoothed.x)*v,this.smoothed.y+=(u-this.smoothed.y)*v,this.smoothed.z+=(f-this.smoothed.z)*v;const b=this.mode===1?1:1-Math.exp(-t*9);this.look.x+=(h-this.look.x)*b,this.look.y+=(m-this.look.y)*b,this.look.z+=(x-this.look.z)*b}const M=c*.28;this.camera.position.set(this.smoothed.x+(Math.random()-.5)*M,Math.max(e.y+.55,this.smoothed.y+(Math.random()-.5)*M),this.smoothed.z+(Math.random()-.5)*M),this.camera.lookAt(this.look),this.mode===1&&(this.camera.rotation.z+=(Math.random()-.5)*c*.03),this.fov+=(p-this.fov)*Math.min(1,t*3),Math.abs(this.camera.fov-this.fov)>.05&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}}const Ex=Ga.prototype.update;Ga.prototype.update=function(s,t,e,n,i,a){const o=Ex.call(this,s,t,e,n,i,a);if(this.mode===1){const r=Math.sin(e),l=Math.cos(e);this.camera.position.set(t.x-r*.12,t.y+1.48,t.z-l*.12),this.camera.lookAt(t.x+r*52,t.y+1.02,t.z+l*52),this.camera.fov=86,this.camera.updateProjectionMatrix()}return o};const wx=Ga.prototype.cycle;Ga.prototype.cycle=function(){const s=wx.call(this);return this.init=!1,s};const yc=["CHASE CAM","HELMET CAM","HIGH CHASE","BROADCAST"];let nr=0;const fi=document.getElementById("hud"),df=()=>{if(!fi||fi.classList.contains("hidden")||!fi.classList.contains("hud-root"))return;let s=fi.querySelector(".hud-camera");s||(s=document.createElement("div"),s.className="hud-camera",s.innerHTML="<i></i><span></span>",fi.appendChild(s));const t=s.querySelector("span");t&&t.textContent!==yc[nr]&&(t.textContent=yc[nr])};fi&&new MutationObserver(df).observe(fi,{attributes:!0,attributeFilter:["class"]});window.addEventListener("keydown",s=>{s.code==="KeyC"&&!s.repeat&&fi&&!fi.classList.contains("hidden")&&(nr=(nr+1)%yc.length,df())},!0);const Tx={"#35e7ff":"#f0eee3","#152b3b":"#080e0d","#ff3d81":"#c8f36a","rgba(53,231,255,0.075)":"rgba(214,229,211,0.055)","rgba(53,231,255,0.12)":"rgba(242,103,69,0.16)","rgba(73,172,204,0.9)":"#d9dfd1","rgba(230,251,255,0.92)":"rgba(200,243,106,0.92)","rgba(255,61,129,0.18)":"rgba(242,103,69,0.16)","rgba(255,61,129,0.9)":"rgba(242,103,69,0.92)","rgba(155,184,206,0.42)":"rgba(229,235,221,0.30)"},Cd=CanvasRenderingContext2D.prototype;for(const s of["strokeStyle","fillStyle"]){const t=Object.getOwnPropertyDescriptor(Cd,s);!t?.get||!t.set||Object.defineProperty(Cd,s,{configurable:t.configurable,enumerable:t.enumerable,get:t.get,set(e){t.set.call(this,typeof e=="string"?Tx[e]??e:e)}})}const Ld=CanvasRenderingContext2D.prototype.stroke;CanvasRenderingContext2D.prototype.stroke=function(s){const t=()=>s?Ld.call(this,s):Ld.call(this),e=this.strokeStyle,n=this.lineWidth;if(!(e==="#d9dfd1"&&n>=6))return t();const a=this.getLineDash(),o=this.lineDashOffset,r=(l,c,d=[],u=0)=>{this.strokeStyle=l,this.lineWidth=c,this.setLineDash(d),this.lineDashOffset=u,t()};r("rgba(0,0,0,.72)",n+30),r("#a9b2a7",n+22),r("#c94b43",n+16,[18,18]),r("#e5e6d9",n+16,[18,18],18),r("#353c3a",n+10),r("#59625c",n+4),r("#353c3a",n),r("rgba(236,239,226,.92)",2.2),r("rgba(236,239,226,.38)",1.2,[5,13]),this.strokeStyle=e,this.lineWidth=n,this.setLineDash(a),this.lineDashOffset=o};const ma={res:"640x360",crt:!0,steer:1,steerAssist:"light"},hl={penalties:!0,collisions:!0},Yi={master:.8,engine:.8,environment:.7,effects:.8,muted:!1},ba={enabled:!0,deadzone:.14,sensitivity:1},ih={throttle:"KeyW",brake:"KeyS",left:"KeyA",right:"KeyD",handbrake:"ShiftLeft",ers:"Space"},Pi={teamName:"Pixel Racing",driverName:"YOU",number:"07",primary:"#e63b2e",secondary:"#101018",accent:"#ffd447",pattern:"stripes"},En={width:18,kerb:"redwhite",laps:3,theme:"daylight",tyre:"medium",grid:10,weatherMode:"dynamic",barrierStyle:"armco",runoffWidth:6},bc={rookie:"ROOKIE",pro:"PRO",ace:"ACE"},_c={daylight:"DAYLIGHT GP",sunset:"SUNSET DESERT",night:"NIGHT STREET",wet:"WET RAIN"},Aa={redwhite:"RED / WHITE",bluewhite:"BLUE / WHITE",yellowblack:"YELLOW / BLACK"},Ax={stripes:"CLASSIC STRIPES",swoop:"SIDEPOD SWOOP",twotone:"TWO-TONE SPLIT",block:"RETRO BLOCK"},Id={"640x360":[640,360],"800x450":[800,450],"960x540":[960,540],"1280x720":[1280,720]},Ra=["640x360","800x450","960x540","1280x720"];class Rx{renderer;canvas;target;quadScene;quadCamera;quadMat;quad;width;height;resName="640x360";constructor(t,e="640x360"){this.canvas=t,this.renderer=new sf({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=Tn,this.renderer.toneMapping=xi,this.renderer.shadowMap.enabled=!1,this.renderer.autoClear=!1;const[n,i]=Id[e];this.width=n,this.height=i,this.resName=e,this.target=this.makeTarget(n,i),this.quadScene=new dr,this.quadCamera=new Yc(-1,1,1,-1,0,1),this.quadMat=new ve({map:this.target.texture,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.quad=new G(new Le(2,2),this.quadMat),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.renderer.setSize(n,i,!1),this.canvas.width=n,this.canvas.height=i,this.resize()}makeTarget(t,e){const n=new Fi(t,e,{minFilter:Te,magFilter:Te,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,samples:0});return n.texture.colorSpace=_i,n}setResolution(t){if(t===this.resName)return;const[e,n]=Id[t];this.resName=t,this.width=e,this.height=n,this.target.dispose(),this.target=this.makeTarget(e,n),this.quadMat.map=this.target.texture,this.quadMat.needsUpdate=!0,this.renderer.setSize(e,n,!1),this.canvas.width=e,this.canvas.height=n,this.resize()}get resolutionName(){return this.resName}cycleResolution(){const t=Ra.indexOf(this.resName),e=Ra[(t+1)%Ra.length];return this.setResolution(e),e}resize(){const t=window.innerWidth,e=window.innerHeight,n=this.width/this.height;let i=t,a=e;t/e>n?i=e*n:a=t/n,this.canvas.style.width=`${Math.round(i)}px`,this.canvas.style.height=`${Math.round(a)}px`}render(t,e){this.renderer.setRenderTarget(this.target),this.renderer.clear(),this.renderer.render(t,e),this.renderer.setRenderTarget(null),this.renderer.clear(),this.renderer.render(this.quadScene,this.quadCamera)}}const Hs=["throttle","brake","left","right","handbrake","ers"],Mc={throttle:"THROTTLE",brake:"BRAKE / REVERSE",left:"STEER LEFT",right:"STEER RIGHT",handbrake:"HANDBRAKE",ers:"ERS BOOST"},Dd={Space:"SPACE",ShiftLeft:"L-SHIFT",ShiftRight:"R-SHIFT",ControlLeft:"L-CTRL",ControlRight:"R-CTRL",AltLeft:"L-ALT",AltRight:"R-ALT",ArrowUp:"UP",ArrowDown:"DOWN",ArrowLeft:"LEFT",ArrowRight:"RIGHT",Enter:"ENTER",Tab:"TAB",Backspace:"BKSP",CapsLock:"CAPS",Comma:"COMMA",Period:"PERIOD",Slash:"SLASH",Semicolon:"SEMI",Quote:"QUOTE",BracketLeft:"[",BracketRight:"]",Backquote:"`",Minus:"-",Equal:"=",Backslash:"\\"};function ti(s){return s?Dd[s]?Dd[s]:s.startsWith("Key")?s.slice(3):s.startsWith("Digit")?s.slice(5):s.startsWith("Numpad")?`NUM ${s.slice(6)}`:s.toUpperCase():"—"}const Pa={ArrowUp:"DEFAULT THROTTLE",ArrowDown:"DEFAULT BRAKE / REVERSE",ArrowLeft:"DEFAULT STEER LEFT",ArrowRight:"DEFAULT STEER RIGHT",Escape:"PAUSE / BACK",KeyP:"CYCLE RENDER RESOLUTION",KeyM:"MUTE SOUND",KeyC:"CHANGE CAMERA",KeyR:"RESET CAR TO TRACK",KeyT:"TOGGLE TIMING TOWER",Enter:"CONFIRM / START RACE",Digit1:"PIT TYRE 1",Digit2:"PIT TYRE 2",Digit3:"PIT TYRE 3",Digit4:"PIT TYRE 4",Digit5:"PIT TYRE 5"};function Px(s,t,e){if(!t)return{ok:!1,reason:"NO KEY DETECTED"};if(Pa[t])return{ok:!1,reason:`${ti(t)} IS RESERVED FOR ${Pa[t]}`};for(const n of Hs)if(n!==s&&e[n]===t)return{ok:!1,reason:`${ti(t)} IS ALREADY USED BY ${Mc[n]}`,duplicateOf:n};return{ok:!0}}function uf(s){const t={},e=new Set;if(s&&typeof s=="object")for(const i of Hs){const a=typeof s[i]=="string"?s[i]:"";a&&!e.has(a)&&!Pa[a]&&(t[i]=a,e.add(a))}for(const i of Hs){if(t[i])continue;const a=ih[i];!e.has(a)&&!Pa[a]&&(t[i]=a,e.add(a))}const n="ABCDEFGHIJKLMNOPQRSTUVWXYZ";for(const i of Hs)if(!t[i])for(const a of n){const o=`Key${a}`;if(!e.has(o)&&!Pa[o]){t[i]=o,e.add(o);break}}return t}const Cx={length:5793,points:[[263.8,-802],[283.9,-803.2],[304.1,-804.4],[324.3,-805.6],[344.4,-806.8],[364.6,-808.5],[384.3,-812.7],[401.5,-823.1],[414.8,-838.2],[430.4,-850.8],[449.1,-858.2],[468.7,-863.2],[488.2,-868.2],[507.6,-874],[526.8,-880.2],[546,-886.6],[565.1,-893],[584.3,-899.5],[603.4,-905.9],[622.6,-912.3],[641.7,-918.8],[660.9,-925.2],[680.1,-931.5],[699.5,-937.1],[719.3,-940.8],[739.3,-940.5],[758.7,-935.2],[775.9,-924.9],[789.7,-910.5],[799.4,-892.9],[805,-873.6],[808,-853.6],[810,-833.5],[811.9,-813.4],[813.8,-793.3],[815.7,-773.2],[817.7,-753.1],[819.7,-733],[821.8,-712.9],[823.8,-692.8],[825.7,-672.7],[826.7,-652.5],[824.7,-632.5],[816.6,-614.4],[802.6,-600.1],[785.8,-589],[768.2,-579.1],[750.4,-569.5],[732.7,-559.9],[714.9,-550.3],[697.1,-540.6],[679.4,-530.9],[661.8,-521.1],[644.2,-511.2],[626.5,-501.3],[608.9,-491.5],[591.3,-481.6],[573.6,-471.8],[555.9,-462],[538.3,-452.2],[520.7,-442.2],[503.4,-431.8],[486.5,-420.8],[470,-409.1],[453.8,-397],[438.1,-384.4],[422.6,-371.4],[407.3,-358.2],[392,-345.1],[376.6,-331.9],[361.3,-318.7],[346,-305.6],[330.7,-292.4],[315.5,-279.1],[300.4,-265.6],[285.4,-252.1],[270.4,-238.5],[255.5,-225],[240.4,-211.5],[225.3,-198.1],[210.2,-184.7],[195,-171.4],[179.8,-158],[164.6,-144.7],[149.5,-131.4],[134.3,-118],[119.1,-104.7],[103.9,-91.4],[88.8,-78],[73.6,-64.7],[58.4,-51.4],[43.3,-38],[28.1,-24.7],[12.9,-11.3],[-2,2.3],[-15.9,16.9],[-26.7,33.8],[-31.6,53.2],[-32.1,73.3],[-32,93.5],[-34.2,113.6],[-39.9,132.9],[-49.2,150.7],[-61.4,166.8],[-75.2,181.5],[-88.4,196.8],[-98.2,214.4],[-103.9,233.7],[-107.2,253.6],[-109.8,273.7],[-112.2,293.7],[-114.7,313.8],[-117.1,333.8],[-119.5,353.9],[-121.9,373.9],[-124.1,394],[-126.3,414.1],[-128.4,434.2],[-130.5,454.3],[-132.6,474.4],[-134.6,494.5],[-136.7,514.6],[-138.8,534.7],[-140.9,554.7],[-143,574.8],[-145,594.9],[-147.1,615],[-149.2,635.1],[-151.3,655.2],[-153.3,675.3],[-155.4,695.4],[-157.5,715.5],[-159.6,735.6],[-161.6,755.7],[-163.7,775.8],[-165.8,795.9],[-167.9,816],[-170,836.1],[-172,856.2],[-174.1,876.3],[-176.2,896.3],[-178.3,916.4],[-180.3,936.5],[-182.4,956.6],[-184.5,976.7],[-186.6,996.8],[-188.7,1016.9],[-190.7,1037],[-192.8,1057.1],[-194.9,1077.2],[-197,1097.3],[-199,1117.4],[-201.1,1137.5],[-203.5,1157.5],[-206.9,1177.5],[-212.8,1196.7],[-222.8,1214.2],[-236.8,1228.7],[-254,1239.2],[-273.2,1245.2],[-293.4,1246.5],[-313.3,1243.3],[-332.3,1236.5],[-350.2,1227],[-366.5,1215.2],[-381.2,1201.3],[-394,1185.7],[-404.8,1168.6],[-413.9,1150.6],[-421.4,1131.8],[-427.5,1112.6],[-432.2,1092.9],[-435.4,1073],[-437.5,1052.9],[-438.6,1032.7],[-439.3,1012.6],[-439.7,992.4],[-440.1,972.2],[-440.6,952],[-441.1,931.8],[-441.5,911.6],[-441.7,891.4],[-441.7,871.2],[-441.3,851],[-440.5,830.8],[-439.2,810.6],[-437.5,790.5],[-435.6,770.4],[-433.7,750.3],[-431.7,730.2],[-429.6,710.1],[-427.5,690],[-425.4,669.9],[-423.3,649.8],[-421.3,629.7],[-419.2,609.6],[-417.1,589.5],[-415,569.4],[-412.8,549.3],[-410.5,529.3],[-408.1,509.2],[-405.6,489.2],[-403.2,469.1],[-400.9,449],[-399,428.9],[-397.2,408.8],[-395.5,388.7],[-393.8,368.6],[-392.1,348.4],[-390.4,328.3],[-388.7,308.2],[-387,288],[-385.2,267.9],[-383.5,247.8],[-381.8,227.7],[-380.1,207.5],[-378.4,187.4],[-376.7,167.3],[-375,147.1],[-373.3,127],[-371.6,106.9],[-369.8,86.8],[-368.1,66.6],[-366.4,46.5],[-364.7,26.4],[-362.9,6.2],[-361.1,-13.9],[-359.2,-34],[-357.4,-54.1],[-355.5,-74.2],[-353.7,-94.3],[-351.8,-114.5],[-349.8,-134.6],[-346.2,-154.4],[-335.3,-171.1],[-319.1,-183.1],[-308.4,-199.3],[-308.5,-219.2],[-312.9,-238.9],[-318,-258.5],[-322.9,-278.1],[-327.1,-297.8],[-330.1,-317.8],[-331.6,-337.9],[-331.7,-358.1],[-330.8,-378.3],[-329.4,-398.5],[-327.9,-418.6],[-326.3,-438.8],[-324.8,-458.9],[-323.2,-479],[-321.1,-499.1],[-318,-519.1],[-313.6,-538.8],[-307.8,-558.1],[-300.8,-577.1],[-292.6,-595.5],[-283.2,-613.4],[-272.5,-630.6],[-260.6,-646.9],[-247.6,-662.3],[-233.6,-676.9],[-218.8,-690.6],[-203.1,-703.3],[-186.7,-715.1],[-169.6,-725.9],[-152.1,-735.9],[-134,-744.9],[-115.5,-752.9],[-96.5,-759.9],[-77.2,-766],[-57.7,-771.2],[-38,-775.4],[-18,-778.7],[2,-781.2],[22.1,-783.2],[42.2,-785],[62.4,-786.7],[82.5,-788.4],[102.6,-790.2],[122.7,-791.9],[142.9,-793.6],[163,-795.3],[183.1,-796.9],[203.3,-798.3],[223.4,-799.6],[243.6,-800.8]]},Lx={length:5891,points:[[2.8,849.3],[-8.2,866.5],[-19.3,883.7],[-30.6,900.7],[-42.3,917.4],[-55.2,933.3],[-70.1,947.3],[-87.3,958.1],[-106.5,964.9],[-126.8,966.8],[-147,964.1],[-166.2,957.2],[-183.2,945.9],[-197.2,931],[-208.3,913.9],[-217.8,895.8],[-226.8,877.5],[-236.3,859.4],[-246.5,841.7],[-257.5,824.5],[-269.4,807.9],[-282,791.8],[-295.1,776.2],[-308.7,760.9],[-322.7,746],[-336.7,731.2],[-350.5,716.1],[-363.9,700.7],[-377,685.1],[-390.2,669.4],[-403.6,654],[-418.6,640.4],[-437.4,634.2],[-456.6,639.7],[-474.5,649.5],[-493.8,655.3],[-513.3,650.9],[-529.6,638.6],[-543.1,623.4],[-554.8,606.6],[-564.4,588.6],[-572.2,569.7],[-578,550.1],[-580.7,529.9],[-577.9,509.7],[-569.9,491],[-558.9,473.8],[-547,457.2],[-534.6,440.9],[-522.2,424.7],[-509.7,408.5],[-497.3,392.3],[-484.9,376.1],[-472.5,359.9],[-460,343.7],[-447.6,327.5],[-435.2,311.3],[-422.7,295.1],[-410.3,278.8],[-397.9,262.6],[-385.5,246.4],[-373,230.2],[-360.6,214],[-348.2,197.8],[-335.7,181.6],[-323.2,165.5],[-310.7,149.3],[-298.1,133.3],[-284.9,117.7],[-270.2,103.5],[-253,92.7],[-233.7,86.3],[-213.5,84.1],[-193.1,84.8],[-172.8,86.9],[-152.5,89.7],[-132.3,92.7],[-112.1,95.2],[-91.7,96.9],[-71.3,96.9],[-51,94.9],[-31.1,90.5],[-12.1,83.3],[5.7,73.3],[22.4,61.5],[38.5,49],[54.6,36.3],[70.5,23.6],[86.5,10.9],[102.5,-1.8],[118.5,-14.5],[134.8,-26.9],[151.8,-38],[170.8,-44.7],[190.1,-41],[203.7,-26.4],[211.7,-7.7],[217.7,11.8],[223.7,31.3],[231.9,50],[246.4,63.8],[265.8,63],[280.6,49.8],[290.3,31.9],[297.7,12.9],[303.8,-6.6],[308.8,-26.4],[312.5,-46.5],[314.3,-66.8],[313.3,-87.1],[308,-106.7],[297.6,-124.1],[283.9,-139.2],[269,-153.3],[254,-167],[238.9,-180.8],[223.8,-194.6],[208.7,-208.4],[193.6,-222.1],[178.6,-235.9],[163.5,-249.7],[148.4,-263.4],[133.3,-277.2],[118.2,-291],[103.1,-304.8],[88,-318.5],[73,-332.3],[57.9,-346.1],[42.8,-359.8],[27.7,-373.6],[12.6,-387.4],[-2.5,-401.2],[-17.6,-414.9],[-32.6,-428.7],[-47.7,-442.5],[-62.8,-456.2],[-77.9,-470],[-93,-483.8],[-108.1,-497.6],[-123.1,-511.3],[-138.2,-525.1],[-153.4,-538.8],[-169.1,-551.8],[-186,-563.3],[-204.6,-571.6],[-224.7,-575.2],[-244.9,-573.2],[-263.5,-564.9],[-277.5,-550.2],[-285.5,-531.5],[-289.6,-511.5],[-292.5,-491.2],[-296.3,-471.2],[-303.5,-452.2],[-316.3,-436.7],[-334.3,-427.8],[-354.3,-426.8],[-373.2,-433.7],[-388.1,-447.2],[-396.6,-465.5],[-397.6,-485.7],[-392.8,-505.5],[-385,-524.3],[-376.2,-542.7],[-367,-561],[-357.8,-579.2],[-348.6,-597.5],[-339.2,-615.6],[-329,-633.3],[-317.3,-650],[-304.1,-665.6],[-289.8,-680.1],[-274.6,-693.8],[-258.6,-706.5],[-241.5,-717.7],[-223.3,-726.9],[-204.2,-734.2],[-184.5,-739.7],[-164.4,-743.4],[-144.2,-746],[-123.9,-748.2],[-103.5,-750.2],[-83.2,-752.1],[-62.9,-753.9],[-42.5,-755.8],[-22.2,-757.7],[-1.8,-759.5],[18.5,-761.4],[38.8,-763.2],[59.2,-765],[79.5,-766.8],[99.9,-768.6],[120.2,-770.4],[140.6,-772.1],[160.9,-773.9],[181.3,-775.7],[201.6,-777.3],[222,-778.4],[242.5,-778.2],[262.7,-775.5],[282.1,-769.2],[299.7,-758.9],[314.7,-745.1],[326.8,-728.7],[336.1,-710.5],[343.4,-691.4],[349.4,-671.9],[354.7,-652.2],[359.8,-632.4],[364.9,-612.6],[370,-592.8],[374.9,-573],[379,-553],[382.4,-532.9],[385.2,-512.6],[387.6,-492.3],[389.6,-472],[391.2,-451.6],[392.4,-431.3],[393.5,-410.9],[394.5,-390.5],[395.5,-370.1],[396.2,-349.6],[396.8,-329.2],[397.5,-308.8],[398.6,-288.4],[400.7,-268.1],[405.1,-248.2],[412,-229],[420.6,-210.5],[429.7,-192.2],[437.5,-173.4],[442,-153.5],[441.6,-133.2],[437.3,-113.3],[430.9,-93.9],[423.9,-74.7],[417.2,-55.4],[412,-35.7],[409.3,-15.5],[410.4,4.8],[415.5,24.5],[424.1,42.9],[434.7,60.4],[445.5,77.7],[454.4,96],[459.3,115.7],[458.8,135.9],[452.6,155.2],[441.5,172.1],[426.8,186.3],[410.3,198.3],[393.1,209.2],[375.6,219.8],[358.8,231.4],[343.6,244.9],[330.5,260.6],[319.3,277.6],[309.1,295.3],[299.3,313.2],[289.7,331.2],[280,349.2],[270.4,367.2],[260.7,385.2],[250.9,403.2],[241.2,421.1],[231.4,439.1],[221.7,457],[211.9,475],[202.2,492.9],[192.4,510.9],[182.7,528.8],[172.9,546.8],[163.2,564.7],[153.4,582.6],[143.7,600.6],[133.9,618.5],[124.2,636.5],[114.4,654.4],[104.7,672.4],[94.9,690.3],[85.1,708.3],[75.4,726.2],[65.6,744.2],[55.9,762.1],[45.9,779.9],[35.6,797.6],[24.8,814.9],[13.9,832.2]]},Ix={length:7004,points:[[572.9,341.5],[578.4,361.1],[584,380.7],[589.4,400.4],[594.6,420.1],[598.1,440.2],[597.3,460.4],[589.6,479.1],[576.5,494.7],[562.3,509.3],[551.1,526.1],[545.9,545.5],[546.3,565.8],[549.6,585.9],[553.9,605.9],[558,625.9],[560.7,646],[559.9,666.3],[553.6,685.4],[541.8,701.9],[526.8,715.6],[510.5,727.8],[493.8,739.5],[477,751.1],[460.2,762.7],[443.4,774.3],[426.6,785.9],[409.9,797.5],[393.1,809.1],[376.3,820.7],[359.5,832.3],[342.7,843.9],[325.9,855.5],[308.9,866.6],[290.9,876.2],[271.3,881.4],[251.3,879.3],[234,868.7],[223.6,851.4],[221.6,831.2],[227.8,812],[240.3,796],[256.1,783.2],[273.1,771.9],[290.4,761.1],[307.7,750.4],[324.9,739.4],[341.3,727.3],[355.1,712.5],[363.5,694.3],[365.1,674.2],[361.7,654.2],[355.9,634.6],[349.4,615.3],[342.8,596],[336.3,576.6],[329.9,557.3],[323.9,537.8],[318.4,518.1],[313.4,498.4],[308.9,478.5],[304.8,458.5],[301,438.5],[297.1,418.4],[293.3,398.4],[289.5,378.4],[285.6,358.3],[281.9,338.3],[278.3,318.2],[274.8,298.1],[271.5,278],[268.1,257.9],[264.1,237.9],[258.5,218.3],[250,199.8],[238.1,183.4],[223.1,169.7],[205.7,159.2],[186.6,152.1],[166.7,148.1],[146.4,145.9],[126.1,144.8],[105.7,145],[85.4,147.3],[65.7,152.2],[46.8,159.7],[29.1,169.9],[13.1,182.4],[-1.1,197],[-13.2,213.4],[-23.5,231],[-32.3,249.4],[-40.4,268.1],[-48.1,287],[-55.7,305.9],[-63.2,324.9],[-70.8,343.8],[-78.4,362.8],[-86,381.7],[-93.6,400.6],[-101.2,419.6],[-108.8,438.5],[-116.4,457.4],[-124,476.3],[-131.6,495.2],[-139.7,514],[-149,532.1],[-160.8,548.7],[-175.9,562.3],[-194,571.6],[-213.9,575.6],[-234.2,574.2],[-253.6,568],[-272,559.2],[-290.6,550.9],[-310.4,546],[-330.7,546.2],[-350.3,551.7],[-367.6,562.4],[-382,576.7],[-394.4,592.9],[-405.7,609.9],[-416.8,627.1],[-427.7,644.3],[-438.7,661.5],[-449.6,678.7],[-460.6,695.9],[-471.6,713],[-483.3,729.8],[-497,744.7],[-514.2,755.3],[-533.9,758.6],[-553.6,754.4],[-571.7,745.2],[-588.6,733.8],[-605.2,721.8],[-621.7,709.8],[-638,697.6],[-653.8,684.7],[-668,670.2],[-679.6,653.5],[-687.8,634.9],[-692.2,615.1],[-692.7,594.8],[-689.6,574.7],[-684.1,555.1],[-677.4,535.8],[-670,516.8],[-662,498.1],[-652.8,479.9],[-642.7,462.2],[-631.7,445],[-619.8,428.5],[-607,412.5],[-593.7,397.1],[-579.9,382],[-565.8,367.4],[-551.3,353],[-536.7,338.8],[-521.8,324.8],[-506.5,311.3],[-490.6,298.6],[-474,286.7],[-456.8,275.8],[-439.1,265.6],[-421.2,255.9],[-403.1,246.4],[-385.1,236.9],[-367,227.5],[-348.9,218.1],[-330.8,208.6],[-312.7,199.2],[-294.7,189.6],[-277,179.6],[-259.7,168.7],[-243.2,156.8],[-227.5,143.7],[-212.9,129.5],[-199.2,114.4],[-186.7,98.3],[-175.2,81.5],[-164.8,63.9],[-155.2,45.9],[-146.3,27.6],[-137.7,9.1],[-129.3,-9.5],[-120.9,-28.1],[-112.6,-46.7],[-104.3,-65.4],[-96.5,-84.2],[-89.9,-103.5],[-85.4,-123.4],[-83.8,-143.6],[-85.3,-163.9],[-89.5,-183.8],[-95.7,-203.3],[-102.8,-222.4],[-110.2,-241.4],[-117.5,-260.4],[-124.8,-279.5],[-132.1,-298.5],[-139.4,-317.6],[-146.5,-336.7],[-153.7,-355.8],[-160.6,-375],[-167.2,-394.3],[-172.9,-413.9],[-177.7,-433.7],[-181.9,-453.7],[-185.3,-473.8],[-188.2,-494],[-190.6,-514.2],[-192.5,-534.5],[-194.1,-554.9],[-195.6,-575.2],[-197,-595.6],[-198.3,-615.9],[-199.5,-636.3],[-199.2,-656.6],[-193,-675.8],[-175.5,-686],[-156.7,-693.5],[-146.7,-709.6],[-151.4,-729.1],[-161.1,-747],[-171.7,-764.4],[-182.3,-781.8],[-192.8,-799.3],[-203.1,-816.9],[-213.3,-834.6],[-223.4,-852.4],[-233.5,-870.1],[-243.6,-887.8],[-253.7,-905.5],[-263.8,-923.3],[-273.9,-941],[-283.9,-958.7],[-294,-976.4],[-304.2,-994.1],[-314.3,-1011.9],[-324.4,-1029.6],[-334.5,-1047.3],[-344.7,-1065],[-354.8,-1082.7],[-364.9,-1100.4],[-375.1,-1118.1],[-385.2,-1135.8],[-395.3,-1153.5],[-405.1,-1171.4],[-412,-1190.4],[-404.9,-1207.3],[-385.4,-1207.8],[-366.4,-1200.3],[-348.1,-1191.4],[-329.7,-1182.5],[-311.3,-1173.7],[-293,-1164.8],[-274.7,-1155.7],[-256.8,-1146],[-239.2,-1135.7],[-222,-1124.7],[-205.2,-1113.1],[-188.8,-1101],[-172.6,-1088.6],[-156.7,-1075.8],[-141.3,-1062.4],[-126.4,-1048.4],[-112.2,-1033.8],[-98.6,-1018.7],[-85.2,-1003.2],[-72.1,-987.6],[-59,-972],[-45.9,-956.4],[-32.8,-940.8],[-19.6,-925.1],[-6.5,-909.5],[6.6,-893.9],[19.7,-878.2],[32.8,-862.6],[45.9,-847],[59.1,-831.4],[72.6,-816.1],[87.2,-801.9],[103.2,-789.2],[120,-777.7],[136.8,-766.2],[152.8,-753.5],[166.8,-738.7],[178.2,-721.7],[186.9,-703.3],[193.2,-683.9],[197.5,-664],[200.9,-643.9],[205.2,-623.9],[211.7,-604.6],[220.6,-586.2],[230.8,-568.6],[241.5,-551.2],[252.3,-533.9],[263.2,-516.6],[274,-499.3],[284.8,-482],[295.6,-464.7],[306.4,-447.4],[317.2,-430.2],[328.1,-412.9],[338.9,-395.6],[349.6,-378.2],[359.8,-360.6],[369.2,-342.5],[377.6,-323.9],[385.1,-304.9],[391.7,-285.6],[397.6,-266.1],[403.3,-246.5],[409,-226.9],[414.6,-207.3],[420.2,-187.7],[425.8,-168.1],[431.5,-148.5],[437.1,-128.9],[442.7,-109.3],[448.3,-89.7],[453.9,-70],[459.6,-50.4],[465.2,-30.8],[470.8,-11.2],[476.5,8.4],[482.2,28],[487.8,47.6],[493.5,67.2],[499.2,86.7],[504.8,106.3],[510.5,125.9],[516.2,145.5],[521.8,165.1],[527.5,184.7],[533.2,204.3],[538.9,223.9],[544.5,243.5],[550.2,263.1],[555.9,282.7],[561.5,302.3],[567.2,321.9]]},Dx={length:5807,points:[[-573.5,-81.7],[-554.5,-74.4],[-535.5,-67.2],[-516.4,-60.2],[-497.2,-53.4],[-478,-46.7],[-458.8,-40],[-439.5,-33.5],[-420.2,-27.2],[-400.8,-21],[-381.4,-14.9],[-362,-8.7],[-342.7,-2.3],[-323.4,4.2],[-304.2,10.9],[-285,17.8],[-266,24.9],[-247,32.1],[-227.9,39.2],[-208.6,45.7],[-188.8,50.2],[-168.5,51.3],[-148.3,48.9],[-128.6,43.8],[-109.4,37.1],[-90.7,29.2],[-72.4,20.3],[-54.6,10.4],[-37.4,-.5],[-20.9,-12.5],[-5.2,-25.3],[10.1,-38.8],[25,-52.6],[39.8,-66.5],[54.7,-80.4],[69.6,-94.3],[84.5,-108.2],[99.4,-122],[114.6,-135.5],[130.3,-148.5],[146.9,-160.2],[165.4,-168.1],[185.3,-167],[204.3,-159.8],[224.1,-156.7],[242.9,-163.3],[260,-174.3],[277.4,-184.8],[296.3,-192.2],[316.3,-195.7],[336.7,-195.7],[356.8,-193.1],[376.6,-188.2],[395.7,-181.3],[414,-172.5],[431.5,-162.1],[448,-150.2],[463.4,-136.9],[477.8,-122.5],[491.6,-107.5],[504.9,-92.1],[517.9,-76.5],[530.8,-60.8],[543.7,-45],[556.6,-29.3],[569.4,-13.5],[582.3,2.2],[595.2,18],[608.1,33.7],[621,49.5],[633.9,65.2],[646.8,80.9],[659.7,96.7],[672.6,112.4],[685.5,128.1],[698.5,143.7],[711.5,159.4],[724.5,175],[737.5,190.7],[750.5,206.3],[763.5,222],[776.5,237.6],[789.5,253.3],[802.4,269],[815.3,284.8],[828.2,300.5],[841.1,316.3],[853.9,332],[866.8,347.8],[879.7,363.6],[892.5,379.3],[905.4,395.1],[918.2,410.9],[930.9,426.8],[942.7,443.3],[952.7,461.1],[959.2,480.3],[961.7,500.5],[960.1,520.7],[955.6,540.6],[949,559.8],[939.8,577.9],[926.4,593],[908.7,602.5],[888.8,604.7],[869.4,599.6],[852.6,588.5],[838.8,573.7],[826.9,557.2],[815.6,540.2],[804.5,523.2],[793.4,506.1],[782.3,489.1],[771.2,472.1],[759.7,455.3],[746.9,439.5],[731.4,426.5],[713,418.1],[693.2,414],[673,411.9],[652.8,409.1],[633.5,403],[616.7,391.8],[604.1,376],[595.6,357.6],[589.4,338.2],[584,318.6],[578,299.2],[570,280.5],[558.7,263.6],[543.8,249.8],[526,240],[506.4,234.3],[486.3,231.7],[466,230.4],[445.7,228.2],[426.1,223.1],[408.1,213.7],[393,200.2],[381.9,183.2],[375.1,164.2],[372.9,144],[375.1,123.8],[380.3,104.2],[386.8,84.9],[393.3,65.6],[398.2,45.9],[399.7,25.7],[396.4,5.8],[387.9,-12.5],[374.7,-27.8],[358.4,-39.9],[340.8,-50.1],[322.6,-59.2],[303.9,-67.2],[284.7,-73.8],[264.9,-78.4],[244.8,-81.1],[224.5,-81.9],[204.2,-80.5],[184.3,-76.7],[164.9,-70.4],[146.3,-62.4],[128.3,-52.8],[111.2,-41.8],[95.2,-29.3],[80.3,-15.5],[66.2,-.8],[52.8,14.5],[39.8,30.1],[26.8,45.8],[13.9,61.5],[.9,77.2],[-12.2,92.7],[-26.6,107.1],[-43.6,118],[-62.8,124.1],[-83,127],[-103.2,128.9],[-123.5,130.8],[-143.7,132.6],[-164,133.7],[-184.2,131.6],[-201.3,121.2],[-210.5,103.1],[-216.1,83.5],[-220.9,63.7],[-225.6,43.9],[-230,24.1],[-233.9,4.1],[-237.5,-15.9],[-241,-36],[-244.4,-56],[-247.9,-76.1],[-251.4,-96.1],[-254.8,-116.2],[-258.2,-136.2],[-261.2,-156.4],[-262.7,-176.6],[-261.6,-196.9],[-257.5,-216.8],[-250.9,-236],[-243.2,-254.9],[-235.6,-273.7],[-230.7,-293.3],[-235.7,-311.9],[-253.8,-315.7],[-269.3,-302.8],[-281,-286.1],[-291.4,-268.7],[-301.8,-251.2],[-312.5,-233.9],[-323.4,-216.7],[-334.8,-199.9],[-347.2,-183.7],[-360.9,-168.7],[-376.1,-155.3],[-392.8,-143.6],[-410.7,-134.1],[-429.7,-127],[-449.5,-122.3],[-469.6,-119.3],[-489.9,-117.6],[-510.2,-117.1],[-530.5,-118.1],[-550.7,-120.7],[-570.6,-124.7],[-590.4,-129.7],[-609.9,-135.5],[-629.1,-142],[-648.1,-149.2],[-666.8,-157.3],[-684.9,-166.6],[-702.3,-177],[-719,-188.7],[-734.7,-201.6],[-749.6,-215.5],[-763.4,-230.4],[-776.1,-246.3],[-787.5,-263.1],[-797.5,-280.8],[-806.1,-299.2],[-813.8,-318.1],[-821.1,-337.1],[-828.3,-356.1],[-835.9,-375],[-844,-393.6],[-853.3,-411.7],[-864.8,-428.4],[-879.7,-442],[-897.9,-450.6],[-917.7,-454.4],[-938,-454.4],[-958.2,-451.8],[-977.8,-446.7],[-996.4,-438.5],[-1012.4,-426.2],[-1023.7,-409.6],[-1028.6,-390],[-1027.1,-369.9],[-1020.1,-350.8],[-1008.9,-333.9],[-995.1,-318.9],[-980.1,-305.2],[-964.7,-291.9],[-949.3,-278.7],[-933.7,-265.6],[-917.8,-252.8],[-901.6,-240.5],[-885.1,-228.6],[-868.4,-217],[-851.5,-205.7],[-834.3,-194.8],[-816.8,-184.4],[-798.9,-174.7],[-780.7,-165.6],[-762.5,-156.6],[-744.3,-147.6],[-725.9,-138.9],[-707.2,-130.8],[-688.2,-123.5],[-669.1,-116.5],[-649.9,-109.8],[-630.7,-103.1],[-611.5,-96.2],[-592.5,-89]]},Nx={length:3337,points:[[-341.04,140.53],[-340.04,130.44],[-339.03,120.35],[-337.36,110.36],[-335.59,100.38],[-333.47,90.47],[-331.24,80.58],[-329,70.69],[-326.75,60.8],[-324.29,50.97],[-321.6,41.2],[-317.63,32.05],[-311.57,23.92],[-304.45,17.15],[-295.12,13.18],[-285.64,9.73],[-275.65,8.01],[-265.65,6.33],[-255.6,4.99],[-245.55,3.66],[-235.53,2.18],[-225.5,.7],[-215.53,-1.14],[-205.57,-3.05],[-195.68,-5.26],[-185.82,-7.6],[-176,-10.13],[-166.22,-12.81],[-156.46,-15.55],[-146.73,-18.36],[-136.98,-21.16],[-127.23,-23.92],[-117.46,-26.63],[-107.64,-29.17],[-97.82,-31.67],[-87.91,-33.81],[-78,-35.96],[-68.02,-37.73],[-58.04,-39.5],[-48.07,-41.31],[-38.09,-43.12],[-28.24,-45.48],[-18.43,-48.05],[-8.81,-51.19],[.7,-54.72],[10.09,-58.52],[19.36,-62.63],[28.62,-66.74],[37.89,-70.85],[47.19,-74.88],[56.61,-78.63],[66.05,-82.33],[75.73,-85.33],[85.41,-88.34],[95.28,-90.65],[105.15,-92.94],[115.11,-94.84],[125.08,-96.65],[135.04,-98.57],[144.98,-100.53],[154.83,-102.93],[164.59,-105.65],[174.11,-109.06],[183.32,-113.28],[192.15,-118.16],[200.25,-124.25],[207.97,-130.74],[214.41,-138.57],[220.53,-146.59],[224.42,-155.95],[228.28,-165.32],[229.05,-175.43],[229.82,-185.54],[228.03,-195.48],[225.97,-205.41],[222.05,-214.7],[217.63,-223.83],[212.03,-232.22],[205.85,-240.26],[199.54,-248.19],[193.12,-256.04],[187.52,-264.41],[183.03,-273.49],[180,-282.9],[180.34,-293.03],[181.39,-303],[185.41,-312.31],[189.56,-321.54],[195.13,-330.02],[200.7,-338.49],[206.69,-346.67],[212.7,-354.83],[218.76,-362.95],[224.83,-371.08],[230.86,-379.23],[236.87,-387.39],[242.88,-395.55],[248.9,-403.71],[254.9,-411.88],[260.89,-420.06],[266.91,-428.22],[272.97,-436.34],[279.12,-444.39],[285.62,-452.18],[292.24,-459.82],[300.59,-465.58],[308.93,-471.33],[318.9,-469.63],[328.75,-467.66],[334.45,-459.28],[340.15,-450.9],[343.89,-441.49],[347.52,-432.02],[351.85,-422.86],[356.33,-413.77],[363.28,-407.02],[372.11,-410.62],[372.07,-420.21],[367.69,-429.35],[367.39,-439.24],[368.28,-449.33],[374.43,-456.49],[382.57,-462.52],[391.58,-466.92],[401.15,-470.27],[410.99,-472.27],[421.11,-472.86],[430.37,-470.68],[438.35,-464.43],[443.84,-456.63],[445.93,-446.71],[447.29,-436.72],[447.19,-426.58],[446.98,-416.45],[446.31,-406.33],[445.61,-396.22],[444.51,-386.14],[443.41,-376.07],[442.04,-366.02],[440.66,-355.98],[439.04,-345.97],[437.36,-335.97],[435.52,-326],[433.62,-316.05],[431.46,-306.14],[429.13,-296.28],[426.56,-286.48],[423.7,-276.75],[420.6,-267.1],[417.03,-257.62],[413.31,-248.19],[409.01,-239.01],[404.65,-229.86],[399.65,-221.04],[394.64,-212.23],[389.05,-203.77],[383.43,-195.34],[377.37,-187.21],[371.22,-179.15],[364.8,-171.32],[358.25,-163.58],[351.47,-156.04],[344.52,-148.66],[337.31,-141.55],[329.77,-134.77],[322.04,-128.24],[313.88,-122.22],[305.62,-116.35],[296.98,-111.05],[288.33,-105.77],[279.49,-100.8],[270.65,-95.83],[261.63,-91.2],[252.61,-86.59],[243.51,-82.12],[234.39,-77.68],[225.23,-73.35],[216.04,-69.07],[206.8,-64.9],[197.51,-60.83],[188.16,-56.92],[178.73,-53.2],[169.25,-49.62],[159.66,-46.33],[150.05,-43.13],[140.29,-40.37],[130.53,-37.63],[120.69,-35.19],[110.85,-32.76],[100.95,-30.59],[91.04,-28.45],[81.1,-26.45],[71.16,-24.49],[61.3,-22.12],[51.5,-19.55],[42.15,-15.79],[33.2,-11.04],[24.29,-6.19],[15.47,-1.21],[6.28,2.78],[-3.69,4.61],[-13.7,6.09],[-23.83,6.23],[-33.97,6.42],[-44.09,6.99],[-54.21,7.56],[-64.28,8.73],[-74.35,9.93],[-84.4,11.24],[-94.45,12.57],[-104.5,13.9],[-114.55,15.24],[-124.59,16.6],[-134.63,17.99],[-144.67,19.39],[-154.71,20.82],[-164.74,22.27],[-174.77,23.75],[-184.8,25.25],[-194.81,26.82],[-204.82,28.42],[-214.77,30.37],[-224.72,32.33],[-234.22,35.85],[-243.69,39.45],[-251.7,45.55],[-259.42,52.11],[-265.34,60.22],[-270.63,68.87],[-274.93,78.01],[-278.64,87.44],[-281.84,97.05],[-284.51,106.83],[-286.79,116.69],[-288.42,126.7],[-289.77,136.73],[-290.35,146.85],[-290.74,156.97],[-289.98,167.08],[-289.2,177.19],[-286,186.8],[-282.79,196.42],[-277.6,205.09],[-272.16,213.65],[-266.96,222.35],[-261.85,231.1],[-257.97,240.41],[-254.77,250.03],[-252.22,259.82],[-250.27,269.77],[-248.4,279.73],[-246.68,289.72],[-244.96,299.71],[-243.24,309.71],[-241.61,319.71],[-240.56,329.79],[-239.55,339.87],[-240.89,349.92],[-242.23,359.97],[-244.94,369.73],[-247.8,379.45],[-248.86,389.49],[-249.4,399.61],[-247.91,409.54],[-245.46,419.38],[-242.16,428.93],[-238.19,438.26],[-233.8,447.38],[-228.89,456.25],[-223.67,464.92],[-217.8,473.19],[-211.7,481.26],[-204.68,488.57],[-197.59,495.81],[-189.65,502.12],[-181.72,508.43],[-173.85,514.82],[-165.98,521.21],[-161.51,530.1],[-157.77,539.52],[-163.46,546.81],[-170.9,553.69],[-180.23,557.18],[-190,559.87],[-200.03,560.4],[-210.16,560.01],[-219.52,556.89],[-228.39,551.97],[-235.59,545.24],[-241.27,536.84],[-246.69,528.29],[-251.71,519.48],[-256.84,510.74],[-262.23,502.15],[-267.6,493.55],[-272.84,484.87],[-278.07,476.19],[-282.54,467.09],[-287.02,458],[-290.78,448.59],[-294.45,439.14],[-297.69,429.54],[-300.8,419.89],[-303.74,410.19],[-306.6,400.46],[-309.41,390.72],[-312.17,380.97],[-314.88,371.2],[-317.51,361.41],[-320.07,351.6],[-322.46,341.75],[-324.8,331.88],[-326.8,321.94],[-328.79,312.01],[-330.46,302.01],[-332.14,292.01],[-333.59,281.98],[-335.02,271.94],[-336.3,261.88],[-337.54,251.82],[-338.6,241.74],[-339.56,231.65],[-340.39,221.55],[-341.11,211.44],[-341.68,201.32],[-342.01,191.18],[-342.25,181.05],[-342.2,170.91],[-342.09,160.78],[-341.56,150.65]]},Ox={length:5412,points:[[-147.4,598.7],[-165.3,608.7],[-183.2,618.7],[-201,628.7],[-218.9,638.7],[-236.9,648.4],[-255.8,656.2],[-275.7,657.4],[-292.4,646.9],[-303.5,629.8],[-311.6,611],[-317.4,591.3],[-320.2,571.1],[-320.9,550.6],[-320.6,530.1],[-320.1,509.7],[-319.5,489.2],[-318.8,468.7],[-318.2,448.3],[-317.5,427.8],[-316.8,407.3],[-316.2,386.8],[-315.5,366.4],[-314.9,345.9],[-314.2,325.4],[-313.5,305],[-312.6,284.5],[-311.4,264.1],[-310,243.6],[-308.6,223.2],[-307.3,202.8],[-305.9,182.3],[-304.5,161.9],[-303.1,141.5],[-301.7,121],[-300.3,100.6],[-298.9,80.2],[-297.5,59.7],[-296.2,39.3],[-295.1,18.8],[-294.2,-1.6],[-293.6,-22.1],[-293,-42.6],[-292.5,-63],[-291.9,-83.5],[-291.3,-104],[-290.8,-124.5],[-290.2,-144.9],[-289.6,-165.4],[-289,-185.9],[-288.5,-206.4],[-287.9,-226.8],[-287.3,-247.3],[-286.8,-267.8],[-286.2,-288.2],[-285.6,-308.7],[-284.9,-329.2],[-284.2,-349.7],[-283.4,-370.1],[-282.5,-390.6],[-281.7,-411],[-280.9,-431.5],[-280.1,-452],[-279.2,-472.4],[-278.4,-492.9],[-277.5,-513.4],[-275.2,-533.7],[-265.5,-550.6],[-246.6,-550.5],[-230.1,-538.6],[-215,-524.8],[-198.3,-513.1],[-178.5,-508.1],[-158.2,-510.2],[-138.4,-515.5],[-118.8,-521.5],[-99,-526.7],[-78.8,-529.8],[-58.4,-530.1],[-38,-527.9],[-17.8,-524.4],[2.3,-520.5],[22.4,-516.7],[42.5,-512.8],[62.6,-508.9],[82.7,-505],[102.8,-501.1],[122.9,-497.2],[143,-493.3],[163.1,-489.4],[183.3,-485.5],[203.4,-481.6],[223.5,-477.7],[243.6,-473.8],[263.7,-469.9],[283.8,-466],[303.9,-462.1],[324,-458.3],[344.1,-454.4],[364.2,-450.5],[384.3,-446.6],[404.4,-442.7],[424.5,-438.8],[444.6,-434.8],[464.6,-430.1],[483.4,-422.6],[497.3,-408.5],[499.8,-388.9],[492,-370.3],[479,-354.7],[463.6,-341.1],[447.5,-328.5],[431.1,-316.2],[414.8,-303.9],[398.8,-291],[383.6,-277.4],[369,-263],[354.8,-248.2],[340.9,-233.2],[328.2,-217.1],[317.3,-199.8],[308.1,-181.5],[298.8,-163.3],[287,-146.6],[270.8,-134.1],[251.3,-127.9],[230.9,-127.1],[210.5,-129],[190.1,-130.8],[169.7,-129.9],[150.2,-124.1],[133,-113.3],[118.2,-99.2],[104.8,-83.6],[92.1,-67.6],[79.4,-51.5],[66.7,-35.4],[54,-19.4],[41.3,-3.3],[28.6,12.7],[15.2,28.2],[-.4,41.2],[-19.6,44.2],[-31.8,29.2],[-33.7,8.9],[-32,-11.5],[-29,-31.7],[-25.6,-51.9],[-22.3,-72.1],[-18.9,-92.3],[-15.5,-112.5],[-12.1,-132.7],[-8.8,-152.9],[-5.5,-173.2],[-2.3,-193.4],[.8,-213.6],[3.9,-233.9],[6.8,-254.2],[9,-274.5],[8.7,-294.9],[4.3,-314.8],[-4.7,-333],[-17.6,-348.9],[-32.8,-362.5],[-50.7,-371.9],[-67.6,-364.7],[-73.8,-345.2],[-77,-325],[-79.7,-304.7],[-82.4,-284.4],[-85,-264.1],[-87.2,-243.7],[-88.9,-223.3],[-90.2,-202.8],[-91.3,-182.4],[-92.4,-162],[-93.5,-141.5],[-94.7,-121.1],[-95.8,-100.6],[-96.9,-80.1],[-98,-59.7],[-99.1,-39.2],[-100.1,-18.8],[-101.1,1.7],[-102,22.1],[-102.8,42.6],[-103.5,63.1],[-104.3,83.5],[-105,104],[-105.8,124.5],[-106.5,144.9],[-107.3,165.4],[-108.1,185.9],[-109,206.3],[-109.8,226.8],[-110.6,247.2],[-111.5,267.7],[-112.1,288.2],[-111.7,308.6],[-108.4,328.7],[-98.8,346.4],[-82.5,357.9],[-62.7,362.6],[-42.4,362.3],[-22.3,358.4],[-3.1,351.4],[14.8,341.7],[31.5,329.8],[46.4,315.9],[59.4,300],[70.1,282.6],[78.9,264.1],[86.7,245.2],[94.5,226.3],[103,207.7],[113.3,189.9],[125.9,173.9],[141,160.1],[158.1,149],[176.9,141],[196.9,136.3],[217.3,135.1],[237.6,137.2],[257.4,142.5],[276.4,150.1],[294.9,158.9],[313.3,167.9],[331.6,177],[349.8,186.4],[367.5,196.7],[383.9,209],[397.8,224],[407.3,242.1],[408.9,262.2],[400.8,280.6],[386.7,295.4],[370.2,307.5],[352.8,318.3],[335,328.4],[317.2,338.5],[299.3,348.5],[281.4,358.5],[263.6,368.5],[245.7,378.5],[227.8,388.5],[209.9,398.5],[192.1,408.5],[174.2,418.5],[156.3,428.5],[138.5,438.5],[120.6,448.6],[102.7,458.6],[84.9,468.6],[67,478.6],[49.1,488.6],[31.3,498.6],[13.4,508.6],[-4.5,518.6],[-22.3,528.6],[-40.2,538.6],[-58.1,548.6],[-76,558.6],[-93.8,568.6],[-111.7,578.7],[-129.6,588.7]]},Ux={length:4309,points:[[-241.5,185.8],[-236.8,205.8],[-231.9,225.8],[-227.1,245.8],[-222.1,265.8],[-217.1,285.7],[-212,305.7],[-206.9,325.6],[-201.8,345.5],[-196.6,365.4],[-191.5,385.4],[-186.3,405.3],[-181.2,425.2],[-176,445.1],[-170.9,465.1],[-165.7,485],[-160.5,504.9],[-155,524.7],[-148.2,544.2],[-138.6,562.3],[-124.5,577],[-105.5,583.6],[-85.8,579.3],[-68.6,568.2],[-52.5,555.4],[-34.7,545.6],[-14.6,543.7],[4.9,549.6],[23.6,558.1],[42.6,565.9],[62.4,571.4],[82.8,573.9],[103.4,573.5],[123.7,570.2],[143.3,564],[161.7,554.9],[178.7,543.3],[193.9,529.5],[207.1,513.7],[218.2,496.4],[227.2,477.9],[234.5,458.7],[240.8,439.1],[246.8,419.4],[252.7,399.7],[258.5,379.9],[263.9,360.1],[269.1,340.2],[274.2,320.2],[279.3,300.3],[284.4,280.4],[289.5,260.4],[294.5,240.5],[299.5,220.5],[304.4,200.5],[309.3,180.5],[314.2,160.6],[319.3,140.6],[324.5,120.7],[329.7,100.8],[334.9,80.9],[340.2,61],[345.4,41.1],[350.6,21.2],[355.9,1.3],[361.1,-18.6],[366.4,-38.5],[371.6,-58.4],[376.8,-78.3],[382.1,-98.2],[387.2,-118.2],[391.6,-138.3],[392.6,-158.7],[386.3,-178.1],[372.2,-192.6],[353.8,-201.5],[334,-207],[313.8,-211.2],[293.5,-214.7],[273.1,-217.1],[252.6,-217.1],[232.3,-214.1],[212.8,-207.6],[194.7,-198.1],[178.1,-185.9],[163.3,-171.7],[149.8,-156.2],[137.1,-140],[124.7,-123.5],[112.5,-107],[100.2,-90.5],[88.1,-73.9],[76,-57.2],[64.1,-40.4],[52.2,-23.6],[40.3,-6.8],[28.4,10],[16.3,26.6],[4,43.2],[-8.3,59.6],[-20.6,76.1],[-33.2,92.4],[-47.1,107.5],[-63.8,119.3],[-83,126.3],[-103.3,128.4],[-123.7,126.6],[-143.6,121.4],[-162.2,112.8],[-178.6,100.5],[-191.3,84.5],[-200,65.9],[-205.9,46.2],[-210.5,26.1],[-214.3,5.9],[-217.4,-14.4],[-219,-34.9],[-217.2,-55.4],[-207,-72.7],[-187.9,-78.1],[-168.3,-72.7],[-149.8,-63.7],[-130.4,-57.4],[-110.3,-58.5],[-93,-68.9],[-82.7,-86.4],[-81.6,-106.8],[-89.2,-125.8],[-101.3,-142.5],[-115.2,-157.6],[-129.4,-172.5],[-142.9,-188],[-154.7,-204.9],[-163.9,-223.2],[-170.6,-242.6],[-175.2,-262.7],[-177.1,-283.1],[-173.1,-302.9],[-158.2,-315],[-139,-310.2],[-123.5,-296.7],[-109.6,-281.5],[-95.9,-266.1],[-81.9,-251.1],[-66.7,-237.2],[-49.6,-225.9],[-30.4,-218.4],[-10.2,-215],[10.4,-215.5],[30.4,-219.9],[49.1,-228.4],[65.7,-240.4],[80,-255.2],[92.5,-271.5],[103.9,-288.6],[114.9,-306],[125.6,-323.6],[136.3,-341.2],[146.9,-358.8],[157.6,-376.4],[167.4,-394.5],[173.4,-413.9],[170,-433.4],[156.4,-448.2],[138.5,-458.1],[119.4,-465.9],[100.1,-473],[80.5,-479.3],[60.4,-483.3],[39.9,-483.9],[19.4,-481.9],[-.9,-478.5],[-21,-474.2],[-40.9,-469],[-60.5,-462.7],[-79.7,-455.2],[-98.5,-446.9],[-116.9,-437.8],[-134.9,-427.8],[-152.2,-416.6],[-168.3,-403.8],[-183,-389.5],[-195.8,-373.4],[-206.3,-355.7],[-214.6,-336.9],[-221.3,-317.4],[-227,-297.7],[-232.1,-277.7],[-236.8,-257.7],[-241.1,-237.6],[-245,-217.4],[-248.8,-197.2],[-253.1,-177],[-257.9,-157],[-262.8,-137],[-267.7,-117],[-272.5,-97],[-277,-76.9],[-280.4,-56.7],[-282.2,-36.1],[-282.3,-15.6],[-281.1,5],[-278.6,25.4],[-274.9,45.6],[-270.5,65.7],[-265.6,85.7],[-260.7,105.7],[-255.8,125.7],[-251.1,145.7],[-246.3,165.7]]},kx={length:4927,points:[[-469,334.2],[-473,354.4],[-476.9,374.6],[-480.9,394.8],[-484.8,415],[-489.2,435.2],[-495.8,454.6],[-508.9,469.9],[-528.5,469.8],[-544.6,457.5],[-557.3,441.3],[-569.9,425],[-584,410.2],[-599.5,396.6],[-615.2,383.3],[-630.6,369.6],[-645.1,355],[-657.5,338.7],[-665.9,320],[-669.4,299.8],[-670.6,279.3],[-678.5,260.7],[-695,248.6],[-712.8,238.3],[-729.9,226.7],[-745.1,213],[-756.4,196],[-761.2,176.3],[-759,156.1],[-751.6,137],[-742,118.8],[-732,100.8],[-721.9,82.8],[-711.9,64.9],[-701.9,46.9],[-691.8,28.9],[-681.8,10.9],[-671.8,-7.1],[-661.7,-25],[-651.7,-43],[-641.7,-61],[-631.7,-79],[-621.7,-97],[-611.7,-115],[-601.7,-133],[-591.6,-150.9],[-580.9,-168.6],[-568.5,-184.9],[-552.6,-197.7],[-532.9,-202.2],[-513.3,-196.2],[-496.3,-184.7],[-480.8,-171.1],[-466.1,-156.7],[-451.9,-141.8],[-437.6,-126.9],[-423.4,-112.1],[-408.4,-98],[-390.2,-90],[-373,-98.7],[-361.6,-115.7],[-352,-133.9],[-342.5,-152.1],[-332.7,-170.2],[-322.5,-188.1],[-312.1,-205.9],[-301.5,-223.6],[-290.2,-240.8],[-275.3,-254.8],[-255.1,-256.1],[-235.9,-248.8],[-217.9,-239],[-200,-228.7],[-182.2,-218.4],[-164.4,-208],[-146.6,-197.7],[-128.7,-187.4],[-110.9,-177.1],[-93.1,-166.8],[-75.3,-156.5],[-57.4,-146.2],[-39.6,-135.9],[-21.8,-125.6],[-3.9,-115.4],[14.3,-105.7],[32.9,-97],[52.1,-89.6],[71.9,-83.9],[92.1,-80],[112.5,-77.7],[133.1,-76.1],[153.6,-74.8],[174.2,-73.6],[194.7,-72.4],[215.3,-71.2],[235.8,-70],[256.4,-68.8],[276.9,-67.6],[297.5,-66.3],[318,-65.1],[338.6,-63.9],[359.1,-62.7],[379.7,-61.5],[400.2,-60.3],[420.8,-59.1],[441.4,-58.3],[461.9,-58.9],[482,-62.8],[500.5,-71.4],[515.3,-85.4],[524.3,-103.6],[527.5,-123.8],[527,-144.3],[524.6,-164.8],[521,-185],[516.5,-205.1],[510.8,-224.9],[504.2,-244.4],[497.3,-263.8],[490.1,-283.1],[482.8,-302.3],[475.8,-321.7],[470.4,-341.6],[467.6,-361.9],[467.2,-382.5],[468.6,-403],[471.7,-423.3],[478,-442.9],[490.2,-459.3],[509.7,-462.3],[527.4,-452.3],[543.5,-439.4],[560.7,-428.3],[579.7,-420.8],[599.8,-416.1],[619.1,-409.3],[633.1,-394.8],[639.3,-375.3],[641.9,-354.9],[643.6,-334.4],[645.3,-313.9],[647,-293.3],[649,-272.9],[651.3,-252.4],[653.9,-232],[656.7,-211.6],[659.6,-191.2],[662.4,-170.8],[665.2,-150.4],[668,-130],[670.8,-109.6],[673.5,-89.2],[676.2,-68.8],[678.9,-48.3],[681.5,-27.9],[684.2,-7.5],[686.9,12.9],[689.5,33.3],[692.2,53.7],[694.9,74.1],[697.5,94.6],[699.7,115],[700,135.6],[696.2,155.8],[687.9,174.6],[677.2,192.2],[665.4,209.1],[651.3,224],[633.3,233.3],[613,236.1],[592.4,235.8],[571.9,234.7],[551.3,233.5],[530.8,232.1],[510.2,230.5],[489.7,228.5],[469.3,226.3],[448.8,224.1],[428.3,221.9],[407.9,219.5],[387.6,216],[368.2,209.5],[351.7,197.7],[340.7,180.7],[333,161.6],[321.1,145],[301.7,138.9],[281.1,137.1],[260.6,136.1],[240,134.9],[219.5,133.8],[198.9,132.6],[178.3,131.5],[157.8,130.4],[137.2,129.3],[116.7,128.2],[96.1,127.1],[75.5,126],[55,124.9],[34.4,123.8],[13.9,122.7],[-6.7,121.6],[-27.3,120.5],[-47.8,119.4],[-68.4,118.3],[-88.9,117],[-109.4,115.4],[-129.9,112.8],[-150,108.6],[-169.5,102],[-187.8,92.7],[-204.7,81],[-220.7,68],[-236.2,54.5],[-251.7,40.9],[-267.1,27.3],[-282.6,13.7],[-298.2,.2],[-313.8,-13.1],[-330.1,-25.8],[-348.1,-35.3],[-368,-36],[-384.6,-25],[-395.1,-7.5],[-402.3,11.7],[-408.1,31.5],[-413.2,51.4],[-417.7,71.5],[-421.9,91.7],[-425.8,111.9],[-429.7,132.1],[-433.6,152.3],[-437.4,172.6],[-441.3,192.8],[-445.3,213],[-449.2,233.2],[-453.2,253.4],[-457.1,273.6],[-461.1,293.8],[-465,314]]},Fx={monza:Cx,silverstone:Lx,spafrancorchamps:Ix,suzuka:Dx,monaco:Nx,bahrain:Ox,interlagos:Ux,singapore:kx};function dl(s,t,e=96){const n=[];for(let i=0;i<e;i++){const a=i/e*Math.PI*2;let o=1;for(const[r,l,c]of t)o+=r*Math.sin(l*a+c);n.push({x:Math.cos(a)*o*s,z:Math.sin(a)*o*s})}return n}function ff(s,t=128){const e=[...s].sort((i,a)=>i.f-a.f),n=i=>{const a=(i%1+1)%1;for(let f=0;f<e.length-1;f++){const h=e[f],m=e[f+1];if(a>=h.f&&a<=m.f){const x=(a-h.f)/Math.max(1e-9,m.f-h.f),p=x*x*(3-2*x);return h.y+(m.y-h.y)*p}}const o=e[e.length-1],r=e[0],l=r.f+1-o.f,c=a>=o.f?a-o.f:a+1-o.f,d=Math.min(1,Math.max(0,c/Math.max(1e-9,l))),u=d*d*(3-2*d);return o.y+(r.y-o.y)*u};return Array.from({length:t},(i,a)=>n(a/t))}function ji(s,t=128){return ff(s.map((e,n)=>({f:n/s.length,y:e})),t)}function Ci(s,t){const e=Fx[s];return{id:t.id,name:t.name,builtin:!0,width:t.width,elevation:t.elevation,elevationProfile:t.elevationProfile,points:e.points.map(([n,i])=>({x:n,z:i}))}}const is=[{id:"builtin-harbor",name:"Harbor Point",builtin:!0,elevation:.7,points:dl(182,[[.16,2,.4],[.07,3,1.1],[.03,5,.2]])},{id:"builtin-dune",name:"Dune Ridge",builtin:!0,elevation:1.4,points:dl(196,[[.24,3,.5],[.08,5,2],[.025,8,.7]])},{id:"builtin-neon",name:"Neon Street",builtin:!0,elevation:.35,points:dl(176,[[.13,2,1],[.12,4,.3],[.045,7,1.7]])},Ci("monza",{id:"builtin-monza",name:"Monza",width:13,elevation:1.5,elevationProfile:ji([2,1.2,.4,.1,.4,1,2.2,3,2.4,1.4,.6,1,2,2.6,2.2,1.4])}),Ci("silverstone",{id:"builtin-silverstone",name:"Silverstone",width:15,elevation:2.5,elevationProfile:ji([1,2.5,4,5.5,4.5,3,2,1.5,2.5,4,5,4,2.5,1.5,1,1])}),Ci("spafrancorchamps",{id:"builtin-spa",name:"Spa-Francorchamps",width:14,elevation:18,elevationProfile:ff([{f:0,y:17},{f:.1,y:22},{f:.132,y:6},{f:.168,y:19},{f:.21,y:38},{f:.29,y:37},{f:.39,y:30},{f:.47,y:23},{f:.57,y:29},{f:.67,y:17},{f:.81,y:27},{f:.92,y:15},{f:1,y:17}])}),Ci("suzuka",{id:"builtin-suzuka",name:"Suzuka",width:13,elevation:16,elevationProfile:ji([2,6,12,20,30,38,40,36,28,20,14,10,6,4,2,1])}),Ci("monaco",{id:"builtin-monaco",name:"Monaco",width:10,elevation:4,elevationProfile:ji([1,2,4,7,9,10,8,6,4,3,2,1.5,1,.5,.5,1])}),Ci("bahrain",{id:"builtin-bahrain",name:"Bahrain",width:14,elevation:7,elevationProfile:ji([2,4,7,10,12,13,11,8,5,3,1,.5,1,2,2.5,2])}),Ci("interlagos",{id:"builtin-interlagos",name:"Interlagos",width:13,elevation:14,elevationProfile:ji([12,8,4,0,-4,-8,-12,-16,-19,-20,-18,-15,-12,-9,-6,-2])}),Ci("singapore",{id:"builtin-singapore",name:"Singapore",width:12,elevation:2,elevationProfile:ji([1,2,3,4,5,4,3,2,1,1.5,2,2.5,2,1.5,1,1])})],Oe={tracks:"apexf1.tracks.v1",livery:"apexf1.livery.v1",bests:"apexf1.bests.v1",ghosts:"apexf1.ghosts.v1",champ:"apexf1.champ.v1",settings:"apexf1.settings.v1",difficulty:"apexf1.difficulty.v1",keys:"apexf1.keys.v1",graphics:"apexf1.graphics.v1",rules:"apexf1.rules.v1",audio:"apexf1.audio.v1",controller:"apexf1.controller.v1"},sh=["redwhite","bluewhite","yellowblack"],pf=["daylight","sunset","night"],zx=["dry","dynamic","wet"],mf=["concrete","armco","tecpro","street"],Bx=["rookie","pro","ace"],Gx=Ra,Hx=["stripes","swoop","twotone","block"],Vx=["soft","medium","hard","inter","wet"];let gf=null,Nd=0;function Wx(s){gf=s}function qx(){const s=Date.now();s-Nd<1500||(Nd=s,gf?.("SAVE FAILED · STORAGE UNAVAILABLE OR FULL"))}function Un(s,t){try{const e=localStorage.getItem(s);return e?JSON.parse(e):t}catch{return t}}function kn(s,t){try{return localStorage.setItem(s,JSON.stringify(t)),!0}catch{return qx(),!1}}function Ye(s){return!!s&&typeof s=="object"&&!Array.isArray(s)}function Ce(s,t,e,n){const i=typeof s=="number"&&Number.isFinite(s)?s:t;return Math.min(n,Math.max(e,i))}function Nn(s,t,e){return typeof s=="string"&&t.includes(s)?s:e}function ul(s,t){return typeof s=="string"&&/^#[0-9a-fA-F]{3,8}$/.test(s)?s:t}function Sc(s,t,e){return typeof s!="string"?t:s.trim().slice(0,e)||t}function $x(s,t=3){if(!Array.isArray(s))return null;const e=[];for(const n of s){if(!Ye(n))continue;const i=n.x,a=n.z;typeof i!="number"||typeof a!="number"||!Number.isFinite(i)||!Number.isFinite(a)||e.push({x:i,z:a})}return e.length>=t?e:null}function xf(s){if(!Ye(s))return null;const t=$x(s.points,3);if(!t)return null;const n={id:typeof s.id=="string"&&s.id.trim()?s.id.trim().slice(0,80):`custom-${Date.now().toString(36)}`,name:Sc(s.name,"Custom Circuit",28),points:t,width:Ce(s.width,En.width,8,40),kerb:Nn(s.kerb,sh,En.kerb),updated:Ce(s.updated,Date.now(),0,Number.MAX_SAFE_INTEGER)};if(Array.isArray(s.banking)){const c=s.banking.filter(d=>typeof d=="number"&&Number.isFinite(d)).slice(0,64).map(d=>Math.min(12,Math.max(0,d)));c.length&&(n.banking=c)}if(typeof s.elevation=="number"&&Number.isFinite(s.elevation)&&(n.elevation=Math.min(4,Math.max(0,s.elevation))),pf.includes(s.theme)&&(n.theme=s.theme),Array.isArray(s.elevationProfile)){const c=s.elevationProfile.filter(d=>typeof d=="number"&&Number.isFinite(d)).slice(0,512).map(d=>Math.min(60,Math.max(-60,d)));c.length>=8&&(n.elevationProfile=c)}const i=Kx(s.environment);i&&(n.environment=i);const a=Zx(s.nodes);a&&(n.nodes=a),typeof s.startOffset=="number"&&Number.isFinite(s.startOffset)&&(n.startOffset=Math.max(0,Math.min(1e6,s.startOffset)));const o=Qx(s.kerbs);o&&(n.kerbs=o);const r=Jx(s.pit);r&&(n.pit=r);const l=tv(s.objects);return l&&(n.objects=l),typeof s.version=="number"&&Number.isFinite(s.version)&&(n.version=Math.max(0,Math.min(999,Math.round(s.version)))),n}const Xx=["left","right","both"],Yx=["grandstand","billboard","building","hotel","tree","tunnel","water"],jx=["grandstand","building","hotel","tree","adboard","bridge","tunnel","water","marshal"];function Kx(s){if(!Ye(s))return;const t={};if(typeof s.startOffset=="number"&&Number.isFinite(s.startOffset)&&(t.startOffset=Math.min(.98,Math.max(0,s.startOffset))),typeof s.pitEntryPosition=="number"&&Number.isFinite(s.pitEntryPosition)&&(t.pitEntryPosition=Math.min(.96,Math.max(.72,s.pitEntryPosition))),typeof s.runoffWidth=="number"&&Number.isFinite(s.runoffWidth)&&(t.runoffWidth=Math.min(22,Math.max(2,s.runoffWidth))),mf.includes(s.barrierStyle)&&(t.barrierStyle=s.barrierStyle),typeof s.elevationScale=="number"&&Number.isFinite(s.elevationScale)&&(t.elevationScale=Math.min(2.5,Math.max(.35,s.elevationScale))),Array.isArray(s.objects)){const e=[];for(const n of s.objects){if(!Ye(n)||typeof n.x!="number"||typeof n.z!="number"||!Number.isFinite(n.x)||!Number.isFinite(n.z))continue;const i=Yx.includes(n.kind)?n.kind:"tree",a={id:typeof n.id=="string"&&n.id?n.id.slice(0,80):`placed-${e.length}`,kind:i,x:n.x,z:n.z,rotation:Ce(n.rotation,0,-Math.PI*4,Math.PI*4),scale:Ce(n.scale,1,.4,5)};typeof n.length=="number"&&Number.isFinite(n.length)&&(a.length=Math.min(400,Math.max(4,n.length))),typeof n.width=="number"&&Number.isFinite(n.width)&&(a.width=Math.min(120,Math.max(4,n.width))),e.push(a)}t.objects=e}return t}function Od(s){if(Ye(s)&&!(typeof s.x!="number"||typeof s.z!="number")&&!(!Number.isFinite(s.x)||!Number.isFinite(s.z)))return{x:s.x,z:s.z}}function Zx(s){if(!Array.isArray(s))return;const t=[];for(const e of s.slice(0,400)){if(!Ye(e)||typeof e.x!="number"||typeof e.z!="number"||!Number.isFinite(e.x)||!Number.isFinite(e.z))continue;const n={x:e.x,z:e.z},i=Od(e.hIn),a=Od(e.hOut);i&&(n.hIn=i),a&&(n.hOut=a),e.broken===!0&&(n.broken=!0),t.push(n)}return t.length>=3?t:void 0}function Qx(s){if(!Array.isArray(s))return;const t=[];for(const e of s.slice(0,64))Ye(e)&&(typeof e.from!="number"||typeof e.to!="number"||!Number.isFinite(e.from)||!Number.isFinite(e.to)||t.push({id:typeof e.id=="string"&&e.id?e.id.slice(0,80):`kerb-${t.length}`,from:(e.from%1+1)%1,to:(e.to%1+1)%1,sides:Nn(e.sides,Xx,"both"),style:Nn(e.style,sh,"redwhite"),width:Ce(e.width,1.5,.4,4)}));return t}function Jx(s){if(!Ye(s)||typeof s.entry!="number"||typeof s.exit!="number"||typeof s.outer!="number"||!Number.isFinite(s.entry)||!Number.isFinite(s.exit)||!Number.isFinite(s.outer))return;const t={entry:Math.max(0,Math.min(1e6,s.entry)),exit:Math.max(0,Math.min(1e6,s.exit)),outer:Math.max(4,Math.min(80,s.outer))};return typeof s.inner=="number"&&Number.isFinite(s.inner)&&s.inner>0&&(t.inner=Math.max(1,Math.min(80,s.inner))),t}function tv(s){if(!Array.isArray(s))return;const t=[];for(const e of s.slice(0,500)){if(!Ye(e)||!jx.includes(e.type))continue;const n=e.type,i={id:typeof e.id=="string"&&e.id?e.id.slice(0,80):`${n}-${t.length}`,type:n,x:Ce(e.x,0,-1e4,1e4),z:Ce(e.z,0,-1e4,1e4),rotY:Ce(e.rotY,0,-Math.PI*4,Math.PI*4),sx:Ce(e.sx,1,.05,20),sy:Ce(e.sy,1,.05,20),sz:Ce(e.sz,1,.05,20),width:Ce(e.width,12,.5,300),length:Ce(e.length,20,.5,500),height:Ce(e.height,8,.5,200)};if(typeof e.y=="number"&&Number.isFinite(e.y)&&(i.y=Math.max(-50,Math.min(200,e.y))),Ye(e.span)){const a=e.span;typeof a.from=="number"&&typeof a.to=="number"&&typeof a.lateral=="number"&&Number.isFinite(a.from)&&Number.isFinite(a.to)&&Number.isFinite(a.lateral)&&(i.span={from:a.from,to:a.to,lateral:Math.max(-500,Math.min(500,a.lateral))})}t.push(i)}return t}function ev(){const s=Un(Oe.tracks,[]);if(!Array.isArray(s))return[];const t=new Set,e=[];for(const n of s){const i=xf(n);!i||t.has(i.id)||(t.add(i.id),e.push(i))}return e}function To(s){return kn(Oe.tracks,s)}function nv(){const s=Un(Oe.livery,{});if(!Ye(s))return{...Pi};const e=(typeof s.number=="string"?s.number:String(s.number??"")).replace(/[^0-9]/g,"").slice(0,2);return{teamName:Sc(s.teamName,Pi.teamName,22),driverName:Sc(s.driverName,Pi.driverName,16).toUpperCase(),number:e||Pi.number,primary:ul(s.primary,Pi.primary),secondary:ul(s.secondary,Pi.secondary),accent:ul(s.accent,Pi.accent),pattern:Nn(s.pattern,Hx,Pi.pattern)}}function iv(s){return kn(Oe.livery,s)}function sv(){const s=Un(Oe.settings,{});return Ye(s)?{width:Ce(s.width,En.width,10,30),kerb:Nn(s.kerb,sh,En.kerb),laps:Math.round(Ce(s.laps,En.laps,1,10)),theme:Nn(s.theme==="wet"?"daylight":s.theme,pf,En.theme),tyre:Nn(s.tyre,Vx,En.tyre),grid:Math.round(Ce(s.grid,En.grid,1,10)),weatherMode:Nn(s.weatherMode,zx,s.theme==="wet"?"wet":En.weatherMode),barrierStyle:Nn(s.barrierStyle,mf,En.barrierStyle),runoffWidth:Ce(s.runoffWidth,En.runoffWidth,2,22)}:{...En}}function fl(s){return kn(Oe.settings,s)}function av(){return Nn(Un(Oe.difficulty,"pro"),Bx,"pro")}function ov(s){return kn(Oe.difficulty,s)}function rv(){return uf(Un(Oe.keys,null))}function lv(s){return kn(Oe.keys,uf(s))}function cv(){const s=Un(Oe.graphics,{});return Ye(s)?{res:Nn(s.res,Gx,ma.res),crt:typeof s.crt=="boolean"?s.crt:ma.crt,steer:Ce(s.steer,ma.steer,.3,2),steerAssist:Nn(s.steerAssist,["off","light","high"],ma.steerAssist)}:{...ma}}function Ao(s){return kn(Oe.graphics,s)}function hv(){const s=Un(Oe.rules,{});return Ye(s)?{penalties:typeof s.penalties=="boolean"?s.penalties:hl.penalties,collisions:typeof s.collisions=="boolean"?s.collisions:hl.collisions}:{...hl}}function pl(s){return kn(Oe.rules,s)}function vf(){const s=Un(Oe.audio,null);if(Ye(s))return{master:Ce(s.master,Yi.master,0,1),engine:Ce(s.engine,Yi.engine,0,1),environment:Ce(s.environment,Yi.environment,0,1),effects:Ce(s.effects,Yi.effects,0,1),muted:typeof s.muted=="boolean"?s.muted:Yi.muted};let t=Yi.muted;try{t=localStorage.getItem("apexf1.sound")==="off"}catch{}return{...Yi,muted:t}}function dv(s){return kn(Oe.audio,s)}function uv(){const s=Un(Oe.controller,{});return Ye(s)?{enabled:typeof s.enabled=="boolean"?s.enabled:ba.enabled,deadzone:Ce(s.deadzone,ba.deadzone,0,.5),sensitivity:Ce(s.sensitivity,ba.sensitivity,.3,2)}:{...ba}}function fv(s){return kn(Oe.controller,s)}function ah(s){return typeof s=="number"&&Number.isFinite(s)&&s>.5&&s<3600*1e3}function oh(){const s=Un(Oe.bests,{});if(!Ye(s))return{};const t={};for(const[e,n]of Object.entries(s))ah(n)&&(t[e]=n);return t}function yf(s){return kn(Oe.bests,s)}function Ud(s){const e=oh()[s];return ah(e)?e:null}function pv(s,t){if(!s||!ah(t))return!1;const e=oh(),n=e[s];return n&&n<=t?!1:(e[s]=t,yf(e))}function mv(s){if(!Array.isArray(s))return null;const t=[];for(const e of s){if(!Ye(e))continue;const{t:n,x:i,y:a,z:o,yaw:r}=e;if(!(typeof n!="number"||typeof i!="number"||typeof a!="number"||typeof o!="number"||typeof r!="number"||!Number.isFinite(n)||!Number.isFinite(i)||!Number.isFinite(a)||!Number.isFinite(o)||!Number.isFinite(r))&&(t.push({t:n,x:i,y:a,z:o,yaw:r}),t.length>=1e4))break}return t.length?t:null}function rh(){const s=Un(Oe.ghosts,{});if(!Ye(s))return{};const t={};for(const[e,n]of Object.entries(s)){const i=mv(n);i&&(t[e]=i)}return t}function bf(s){return kn(Oe.ghosts,s)}function gv(s,t){if(!s)return!1;const e=rh();return e[s]=t,bf(e)}function xv(s){const e=rh()[s];return Array.isArray(e)&&e.length?e:null}function vv(s){const t=new Map;for(const u of is)t.set(u.name.toLowerCase(),u.id),t.set(ml(u.name),u.id);const e=new Map;for(const u of s)for(const f of new Set([u.name.toLowerCase(),ml(u.name)])){if(t.has(f))continue;const h=e.get(f)??new Set;h.add(u.id),e.set(f,h)}const n=new Map(t);for(const[u,f]of e)f.size===1&&n.set(u,f.values().next().value);const i=u=>is.some(f=>f.id===u)||s.some(f=>f.id===u)?null:n.get(u.toLowerCase())??n.get(ml(u))??null;let a=0;const o=oh();let r=!1;for(const[u,f]of Object.entries(o)){const h=i(u);h&&((!(h in o)||f<o[h])&&(o[h]=f),delete o[u],r=!0,a++)}r&&yf(o);let l=0;const c=rh();let d=!1;for(const[u,f]of Object.entries(c)){const h=i(u);h&&(h in c||(c[h]=f),delete c[u],d=!0,l++)}return d&&bf(c),{bestsMigrated:a,ghostsMigrated:l}}function ml(s){return s.trim().toLowerCase().replace(/\s+/g,"-")}const Ec=Oe;function yv(s,t){return kn(s,t)}function bv(s,t){return Un(s,t)}const _v=8;class Mv{ctx=null;master=null;effectsBus=null;oscA=null;oscB=null;oscSub=null;engineFilter=null;engineGain=null;windGain=null;tyreGain=null;rumbleGain=null;boostOsc=null;boostGain=null;noiseBuffer=null;settings=vf();paused=!1;active=!1;constructor(){if(typeof window>"u")return;const t=()=>{this.ensure(),this.ctx?.resume()};window.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("keydown",t)}get isMuted(){return this.settings.muted}get volumeSettings(){return{...this.settings}}masterLevel(){return this.settings.muted||this.paused||!this.active?0:.6*this.settings.master}applyVolumes(){if(!this.master)return;const t=this.now();this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(this.masterLevel(),t,.03),this.effectsBus&&this.effectsBus.gain.setTargetAtTime(this.settings.effects,t,.03)}ensure(){if(this.ctx||typeof window>"u")return;const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=4,n.connect(e.destination);const i=e.createGain();i.gain.value=this.masterLevel(),i.connect(n),this.master=i;const a=e.createGain();a.gain.value=this.settings.effects,a.connect(i),this.effectsBus=a;const o=Math.floor(e.sampleRate),r=e.createBuffer(1,o,e.sampleRate),l=r.getChannelData(0);for(let m=0;m<o;m++)l[m]=Math.random()*2-1;this.noiseBuffer=r;const c=()=>{const m=e.createBufferSource();return m.buffer=r,m.loop=!0,m.start(),m},d=e.createGain();d.gain.value=0,d.connect(i);const u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=600,u.Q.value=1.2,u.connect(d);const f=e.createGain();f.gain.value=.34,f.connect(u),this.engineFilter=u,this.engineGain=d,this.oscA=e.createOscillator(),this.oscA.type="sawtooth",this.oscB=e.createOscillator(),this.oscB.type="sawtooth",this.oscB.detune.value=14,this.oscSub=e.createOscillator(),this.oscSub.type="square";for(const m of[this.oscA,this.oscB,this.oscSub])m.frequency.value=60,m.connect(f),m.start();const h=(m,x,p)=>{const g=c(),M=e.createBiquadFilter();M.type=m,M.frequency.value=x,M.Q.value=p;const v=e.createGain();return v.gain.value=0,g.connect(M),M.connect(v),v.connect(i),v};this.windGain=h("lowpass",700,.7),this.tyreGain=h("bandpass",1400,5.5),this.rumbleGain=h("lowpass",260,.9),this.boostGain=e.createGain(),this.boostGain.gain.value=0,this.boostGain.connect(i),this.boostOsc=e.createOscillator(),this.boostOsc.type="triangle",this.boostOsc.frequency.value=520,this.boostOsc.connect(this.boostGain),this.boostOsc.start()}now(){return this.ctx?this.ctx.currentTime:0}glide(t,e,n=.04){t&&t.setTargetAtTime(e,this.now(),n)}setActive(t){this.active=t,t?this.applyVolumes():(this.glide(this.engineGain?.gain??null,0,.12),this.glide(this.windGain?.gain??null,0,.12),this.glide(this.tyreGain?.gain??null,0,.1),this.glide(this.rumbleGain?.gain??null,0,.1),this.glide(this.boostGain?.gain??null,0,.1),this.glide(this.master?.gain??null,0,.12))}setPaused(t){this.paused=t,this.applyVolumes()}setVolumes(t){const e={...this.settings};typeof t.master=="number"&&(e.master=Math.min(1,Math.max(0,t.master))),typeof t.engine=="number"&&(e.engine=Math.min(1,Math.max(0,t.engine))),typeof t.environment=="number"&&(e.environment=Math.min(1,Math.max(0,t.environment))),typeof t.effects=="number"&&(e.effects=Math.min(1,Math.max(0,t.effects))),typeof t.muted=="boolean"&&(e.muted=t.muted),this.settings=e,dv(e),this.applyVolumes()}toggleMute(){return this.setVolumes({muted:!this.settings.muted}),this.settings.muted}update(t){if(!this.ctx||!this.active||this.paused)return;const e=t.maxSpeed/_v,n=Math.min(1,Math.max(0,(t.speed-(t.gear-1)*e)/e)),i=44+t.gear*6+n*58;this.glide(this.oscA?.frequency??null,i,.03),this.glide(this.oscB?.frequency??null,i*1.004,.03),this.glide(this.oscSub?.frequency??null,i*.5,.03),this.glide(this.engineFilter?.frequency??null,380+n*900+t.throttle*620,.05);const a=(.045+t.throttle*.15+n*.045)*this.settings.engine;this.glide(this.engineGain?.gain??null,a,.05);const o=Math.min(1,t.speed/Math.max(1,t.maxSpeed)),r=this.settings.environment,l=this.settings.effects;this.glide(this.windGain?.gain??null,(.012+o*o*.075)*r,.08),this.glide(this.tyreGain?.gain??null,Math.min(.12,t.slip*.11)*l,.05),this.glide(this.rumbleGain?.gain??null,t.offTrack?(.09+o*.05)*r:0,.06),this.glide(this.boostGain?.gain??null,t.boost?.035*this.settings.engine:0,.06),t.boost&&this.glide(this.boostOsc?.frequency??null,620+o*500,.2)}shift(t){this.noiseBurst(t?2100:1500,6,.09,.1);const e=this.engineGain?.gain??null;if(e){const n=this.now();e.cancelScheduledValues(n),e.setValueAtTime(Math.max(.01,e.value*.4),n),e.setTargetAtTime(.16*this.settings.engine,n+.02,.06)}}impact(t){const e=Math.min(1,Math.max(.15,t));this.noiseBurst(220,.8,.22+.18*e,.12+.4*e),this.tone(70,55,.22,"sine",.12+.35*e)}countdown(t){this.tone(t?880:520,t?660:520,t?.4:.1,"square",.12)}limiter(t){this.tone(t?700:480,t?700:480,.09,"square",.06)}pitStop(){this.noiseBurst(1800,3,.12,.14),this.tone(320,220,.18,"square",.07)}pitDone(){this.tone(660,990,.16,"square",.09)}tone(t,e,n,i,a){const o=this.ctx;if(!o||!this.master||!this.effectsBus||this.settings.muted||!this.active)return;const r=this.now(),l=o.createOscillator();l.type=i,l.frequency.setValueAtTime(t,r),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),r+n);const c=o.createGain();c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(a,r+.01),c.gain.exponentialRampToValueAtTime(1e-4,r+n),l.connect(c),c.connect(this.effectsBus),l.start(r),l.stop(r+n+.02)}noiseBurst(t,e,n,i){const a=this.ctx;if(!a||!this.master||!this.effectsBus||!this.noiseBuffer||this.settings.muted||!this.active)return;const o=this.now(),r=a.createBufferSource();r.buffer=this.noiseBuffer;const l=a.createBiquadFilter();l.type="bandpass",l.frequency.value=t,l.Q.value=e;const c=a.createGain();c.gain.setValueAtTime(i,o),c.gain.exponentialRampToValueAtTime(1e-4,o+n),r.connect(l),l.connect(c),c.connect(this.effectsBus),r.start(o),r.stop(o+n+.02)}}let gl=null;function an(){return gl||(gl=new Mv),gl}const Sv=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"]),xl={left:!1,right:!1,throttle:!1,brake:!1,handbrake:!1,ers:!1};class Ev{down=new Set;pressed=new Set;binds={...ih};controller={...ba};touch={...xl};padThrottle=0;padBrake=0;padSteer=0;padHandbrake=!1;padErs=!1;lastPoll=0;isTextTarget(t){const e=t.target;return e?e.isContentEditable?!0:e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT":!1}isGameKey(t){return Sv.has(t)?!0:Object.values(this.binds).includes(t)}onKeyDown=t=>{this.isTextTarget(t)||(this.isGameKey(t.code)&&t.preventDefault(),this.down.has(t.code)||this.pressed.add(t.code),this.down.add(t.code))};onKeyUp=t=>{this.isTextTarget(t)||this.down.delete(t.code)};onBlur=()=>{this.down.clear(),this.clearGamepad(),this.touch={...xl}};clearGamepad(){this.padThrottle=0,this.padBrake=0,this.padSteer=0,this.padHandbrake=!1,this.padErs=!1}pollGamepad(t=!1){if(!this.controller.enabled){this.clearGamepad();return}if(typeof navigator>"u"||typeof navigator.getGamepads!="function"){this.clearGamepad();return}const e=typeof performance<"u"?performance.now():Date.now();if(!t&&e-this.lastPoll<16)return;this.lastPoll=e;let n=[];try{n=navigator.getGamepads?Array.from(navigator.getGamepads()):[]}catch{n=[]}const i=n.find(h=>!!h&&h.connected);if(!i){this.clearGamepad();return}const a=i.axes??[],o=i.buttons??[],r=h=>{const m=o[h];return m?typeof m=="number"?m:m.value:0},l=Math.abs(a[0]??0)>this.controller.deadzone?a[0]:0,c=Math.sign(l),d=l===0?0:c*Math.min(1,(Math.abs(l)-this.controller.deadzone)/(1-this.controller.deadzone));this.padSteer=Math.max(-1,Math.min(1,d*this.controller.sensitivity));const u=Math.max(r(7),a[5]!=null?(a[5]+1)/2:0),f=Math.max(r(6),a[4]!=null?(a[4]+1)/2:0);this.padThrottle=Math.max(0,Math.min(1,u)),this.padBrake=Math.max(0,Math.min(1,f)),this.padHandbrake=r(0)>.5||r(2)>.5,this.padErs=r(1)>.5||r(3)>.5}setKeybinds(t){this.binds={...t}}setControllerSettings(t){this.controller={...t},this.pollGamepad(!0)}setTouch(t){this.touch={...this.touch,...t}}attach(){window.addEventListener("keydown",this.onKeyDown,!0),window.addEventListener("keyup",this.onKeyUp,!0),window.addEventListener("blur",this.onBlur),document.addEventListener("visibilitychange",this.onBlur),window.addEventListener("gamepaddisconnected",()=>this.clearGamepad()),window.addEventListener("gamepadconnected",()=>this.pollGamepad(!0))}isDown(...t){return t.some(e=>this.down.has(e))}consume(t){return this.pollGamepad(),this.pressed.has(t)?(this.pressed.delete(t),!0):!1}endFrame(){this.pressed.clear()}clear(){this.down.clear(),this.pressed.clear(),this.clearGamepad(),this.touch={...xl}}held(t,...e){if(this.isDown(this.binds[t]))return!0;for(const n of e)if(!Hs.some(a=>this.binds[a]===n)&&this.isDown(n))return!0;return!1}get throttle(){this.pollGamepad();const t=this.held("throttle","ArrowUp")||this.touch.throttle?1:0;return Math.max(t,this.padThrottle)}get brake(){this.pollGamepad();const t=this.held("brake","ArrowDown")||this.touch.brake?1:0;return Math.max(t,this.padBrake)}get steer(){this.pollGamepad();let t=0;return(this.held("left","ArrowLeft")||this.touch.left)&&(t+=1),(this.held("right","ArrowRight")||this.touch.right)&&(t-=1),t!==0?t:-this.padSteer}get handbrake(){return this.pollGamepad(),this.held("handbrake")||this.touch.handbrake||this.padHandbrake}get ers(){return this.pollGamepad(),this.held("ers")||this.touch.ers||this.padErs}get gamepadActive(){return this.pollGamepad(),this.padThrottle>.05||this.padBrake>.05||Math.abs(this.padSteer)>.05||this.padHandbrake||this.padErs}}function wv(s){return s.map(t=>({...t,hIn:t.hIn?{...t.hIn}:void 0,hOut:t.hOut?{...t.hOut}:void 0}))}function Tv(s){return s.map(t=>({...t}))}function Av(s){return s.map(t=>({...t,span:t.span?{...t.span}:void 0}))}function Rv(s){return s?{...s}:void 0}function wc(s){const t={id:s.id,name:s.name,points:s.points.map(e=>({x:e.x,z:e.z})),elevation:typeof s.elevation=="number"?s.elevation:.55,builtin:!1};return Array.isArray(s.banking)&&(t.banking=s.banking.slice()),Array.isArray(s.elevationProfile)&&(t.elevationProfile=s.elevationProfile.slice()),typeof s.width=="number"&&(t.width=s.width),s.kerb&&(t.kerb=s.kerb),s.environment&&(t.environment={...s.environment,objects:s.environment.objects?.map(e=>({...e}))}),Array.isArray(s.nodes)&&(t.nodes=wv(s.nodes)),typeof s.startOffset=="number"&&(t.startOffset=s.startOffset),Array.isArray(s.kerbs)&&(t.kerbs=Tv(s.kerbs)),s.pit&&(t.pit=Rv(s.pit)),Array.isArray(s.objects)&&(t.objects=Av(s.objects)),typeof s.version=="number"&&(t.version=s.version),t}function kd(s,t){return{...t,width:s.width??t.width,kerb:s.kerb??t.kerb,barrierStyle:s.environment?.barrierStyle??t.barrierStyle,runoffWidth:s.environment?.runoffWidth??t.runoffWidth}}const ke={soft:{id:"soft",label:"SOFT",short:"S",color:"#ff3b3b",grip:1.12,wearRate:2.7,wetMul:.84,note:"QUICKEST · WEARS FASTEST"},medium:{id:"medium",label:"MEDIUM",short:"M",color:"#ffd447",grip:1,wearRate:1.2,wetMul:.86,note:"BALANCED PACE AND LIFE"},hard:{id:"hard",label:"HARD",short:"H",color:"#e8e8ee",grip:.935,wearRate:.6,wetMul:.86,note:"SLOWER · LASTS LONGEST"},inter:{id:"inter",label:"INTERMEDIATE",short:"I",color:"#39d353",grip:.93,wearRate:1.5,wetMul:1.02,note:"DAMP · THE RAIN COMPOUND"},wet:{id:"wet",label:"FULL WET",short:"W",color:"#3b7bff",grip:.86,wearRate:1.8,wetMul:1.14,note:"HEAVY RAIN · SLOW WHEN DRY"}},Ho=["soft","medium","hard","inter","wet"];function Pv(s,t){return t?s.wetMul:1}function Cv(s,t){const e=Math.min(1,Math.max(0,t));return s.grip*(1-.3*e*e)}function Lv(s,t){const e=Math.min(1,Math.max(0,t));return 1-.04*s.wearRate*e}const Iv=85e-5;function Dv(s){const t=Math.min(1.4,Math.max(0,s.lateralLoad)),e=Math.min(1,Math.max(0,s.wheelspin)),n=Math.min(1,Math.max(0,s.locking)),i=Math.min(1,Math.max(0,s.speedRatio)),a=.58+.24*t+.18*e+.08*n+.04*i-(s.wet?.09:0);return Math.min(1.2,Math.max(.3,a))}function Nv(s,t){const e=Math.min(1.4,Math.max(0,t.lateralLoad)),n=Math.min(1,Math.max(0,t.wheelspin)),i=Math.min(1,Math.max(0,t.locking)),a=Math.min(1.2,Math.max(.3,t.temperature)),o=Math.min(1,Math.max(0,t.damage)),r=Math.min(1.5,Math.max(.5,t.style)),l=.78+1*e,c=1+1.35*n,d=1+.55*i,u=1+.65*Math.max(0,a-.86)+.12*Math.max(0,.54-a),f=t.offTrack?1.35:t.kerb?1.08:1,h=t.wet?.9:1,m=1+.35*o;return Iv*s.wearRate*r*l*c*d*u*f*h*m}function Ov(s,t,e,n){const i=Math.min(1,Math.max(0,s));if(i>=1)return 1;if(n<=0)return i;const a=Math.min(2,Math.max(0,Nv(t,e)));return Math.min(1,1-(1-i)*Math.exp(-a*n))}function Uv(s,t,e,n=5){if(e<=0)return s;const i=1-Math.exp(-e/Math.max(.5,n));return s+(t-s)*i}function wn(s){if(s==null||!isFinite(s)||s<=0)return"--:--.---";const t=Math.floor(s*1e3),e=t%1e3,n=Math.floor(t/1e3)%60;return`${Math.floor(t/6e4)}:${String(n).padStart(2,"0")}.${String(e).padStart(3,"0")}`}function ci(s,t,e,n,i,a,o){return{teamName:s,driverName:t,number:e,primary:n,secondary:i,accent:a,pattern:o}}const Vo=[{name:"V. ROSSI",personality:"aggressive",number:"16",team:"Scuderia Rosso",livery:ci("Scuderia Rosso","V. ROSSI","16","#e0362c","#1a1012","#ffd447","stripes")},{name:"K. TANAKA",personality:"smooth",number:"23",team:"Scuderia Rosso",livery:ci("Scuderia Rosso","K. TANAKA","23","#f0f0f5","#c22a22","#1a1a22","twotone")},{name:"L. MOREAU",personality:"balanced",number:"4",team:"Azure GP",livery:ci("Azure GP","L. MOREAU","4","#2158e0","#0a1226","#7be0ff","swoop")},{name:"M. SILVA",personality:"defensive",number:"31",team:"Azure GP",livery:ci("Azure GP","M. SILVA","31","#0f1a3c","#2f7dff","#ffffff","block")},{name:"J. OKAFOR",personality:"aggressive",number:"11",team:"Verdant Racing",livery:ci("Verdant Racing","J. OKAFOR","11","#1fa564","#0a2418","#d9ff7a","swoop")},{name:"A. PETROV",personality:"smooth",number:"77",team:"Verdant Racing",livery:ci("Verdant Racing","A. PETROV","77","#b7e86b","#175c3a","#12200f","twotone")},{name:"S. NIELSEN",personality:"defensive",number:"3",team:"Solaris Motorsport",livery:ci("Solaris Motorsport","S. NIELSEN","3","#ffc02e","#26200f","#ff5c33","stripes")},{name:"D. HADDAD",personality:"opportunistic",number:"44",team:"Solaris Motorsport",livery:ci("Solaris Motorsport","D. HADDAD","44","#f2762c","#20222c","#ffe9b0","block")},{name:"T. BRANDT",personality:"balanced",number:"5",team:"Nightfall Racing",livery:ci("Nightfall Racing","T. BRANDT","5","#7a4ddb","#14101f","#ff5ce1","twotone")}],lh=[25,18,15,12,10,8,6,4,2,1],ki="player";function Ks(s,t){return`ai:${s}|${t}`}function kv(s){return lh[s-1]??0}function _f(s){const t=new Set,e=[];for(const n of s)!n||!n.id||t.has(n.id)||(t.add(n.id),e.push(n));return e}function Tc(s){const t=_f([...is,...s]),e=t.filter(i=>i.builtin),n=t.filter(i=>!i.builtin).slice(0,4);return[...e,...n]}function Fv(s,t,e){const n=e?_f(e):Tc(s),i=n.length?n:Tc([]),a=new Set,o=[];for(const l of Vo){const c=Ks(l.name,l.team);a.has(c)||(a.add(c),o.push({key:c,name:l.name,team:l.team,number:l.number,points:0,isPlayer:!1,wins:0}))}o.push({key:ki,name:t.driverName,team:t.teamName,number:t.number,points:0,isPlayer:!0,wins:0});const r={};for(const l of o)r[l.team]=0;return{season:i,round:0,drivers:o,constructors:r,complete:!1}}function ch(s){const t={};for(const e of s)t[e.team]=(t[e.team]??0)+e.points;return t}function zv(s){return s.retired||s.disqualified||s.finished===!1?!1:s.position>=1&&s.position<=lh.length}function Bv(s,t){const e={...s,drivers:s.drivers.map(n=>({...n,wins:n.wins??0})),constructors:{...s.constructors}};for(const n of t){const i=n.isPlayer?e.drivers.find(o=>o.isPlayer):e.drivers.find(o=>o.key===Ks(n.name,n.team));if(!i||!zv(n))continue;const a=kv(n.position);i.points+=a,n.position===1&&(i.wins=(i.wins??0)+1)}return e.constructors=ch(e.drivers),e.round=Math.min(e.season.length,e.round+1),e.complete=e.round>=e.season.length,e}function Ro(s,t){const e=s.drivers.map(a=>({...a,wins:a.wins??0})),n=e.find(a=>a.isPlayer||a.key===ki);return!n||n.name!==t.driverName||n.team!==t.teamName||n.number!==t.number?(n?(n.key=ki,n.name=t.driverName,n.team=t.teamName,n.number=t.number):e.push({key:ki,name:t.driverName,team:t.teamName,number:t.number,points:0,isPlayer:!0,wins:0}),{...s,drivers:e,constructors:ch(e)}):s}function Fd(s){return[...s.drivers].sort((t,e)=>e.points-t.points||(e.wins??0)-(t.wins??0)||t.name.localeCompare(e.name))}function Gv(s){return Object.entries(s.constructors).map(([t,e])=>({team:t,points:e})).sort((t,e)=>e.points-t.points||t.team.localeCompare(e.team))}function Hv(s){if(!Array.isArray(s))return null;const t=[];for(const e of s){if(!e||typeof e!="object")continue;const n=e.x,i=e.z;typeof n=="number"&&typeof i=="number"&&Number.isFinite(n)&&Number.isFinite(i)&&t.push({x:n,z:i})}return t.length>=3?t:null}function Vv(s,t){if(!s||typeof s!="object")return null;const e=s,n=Hv(e.points);if(!n)return null;const i={id:typeof e.id=="string"&&e.id?e.id:`season-round-${t+1}`,name:typeof e.name=="string"&&e.name?e.name.slice(0,28):`Round ${t+1}`,points:n,elevation:typeof e.elevation=="number"&&Number.isFinite(e.elevation)?e.elevation:.55,builtin:e.builtin===!0};return Array.isArray(e.banking)&&(i.banking=e.banking.filter(a=>typeof a=="number"&&Number.isFinite(a)).slice(0,64)),typeof e.width=="number"&&Number.isFinite(e.width)&&(i.width=e.width),(e.kerb==="redwhite"||e.kerb==="bluewhite"||e.kerb==="yellowblack")&&(i.kerb=e.kerb),i}function Wv(s){if(!s||typeof s!="object")return null;const t=s;if(!Array.isArray(t.season)||!Array.isArray(t.drivers))return null;const e=[];if(t.season.forEach((l,c)=>{const d=Vv(l,c);d&&e.push(d)}),!e.length)return null;const n=[],i=new Set;let a=!1;for(const l of t.drivers){if(!l||typeof l!="object")continue;const c=l,d=typeof c.name=="string"?c.name.slice(0,28):"",u=typeof c.team=="string"?c.team.slice(0,28):"";if(!d||!u)continue;const f=c.isPlayer===!0,h=f?ki:typeof c.key=="string"&&c.key.startsWith("ai:")?c.key:Ks(d,u);i.has(h)||f&&a||(i.add(h),f&&(a=!0),n.push({key:h,name:d,team:u,number:typeof c.number=="string"?c.number.slice(0,2):"",points:typeof c.points=="number"&&Number.isFinite(c.points)&&c.points>=0?c.points:0,isPlayer:f,wins:typeof c.wins=="number"&&Number.isFinite(c.wins)&&c.wins>=0?Math.floor(c.wins):0}))}if(!n.length)return null;const o=typeof t.round=="number"&&Number.isFinite(t.round)?Math.floor(t.round):0,r=Math.max(0,Math.min(e.length,o));return{season:e,round:r,drivers:n,constructors:ch(n),complete:r>=e.length}}function qv(){const s=bv(Ec.champ,null);return Wv(s)}function Po(s){try{return s?yv(Ec.champ,s):(localStorage.removeItem(Ec.champ),!0)}catch{return!1}}const Ca={arcade:{label:"ARCADE",rules:{penalties:!1,collisions:!1}},clean:{label:"CLEAN",rules:{penalties:!0,collisions:!1}},full:{label:"FULL",rules:{penalties:!0,collisions:!0}}};function $v(s){for(const t of Object.keys(Ca)){const e=Ca[t].rules;if(e.penalties===s.penalties&&e.collisions===s.collisions)return t}return null}function Xv(s,t){const e=[],n=new Set;for(const o of s)n.has(o)||(n.add(o),e.push(o));const i=[],a=new Set;for(const o of t??[])!n.has(o)||a.has(o)||(a.add(o),i.push(o));for(const o of e)a.has(o)||(a.add(o),i.push(o));return i}function Yv(s,t,e){const n=e,i=(0-s+n)%n,a=(t-s+n)%n,o=a>n/2?a-n:a,r=a>0&&a<n/2&&i>0&&i<=a,l=[!1,!1];for(let c=0;c<2;c++){const u=(Math.floor((c+1)*n/3)-s+n)%n,f=(t-s+n)%n;l[c]=f>0&&f<n/2&&u>0&&u<=f}return{signed:o,crossedLine:r,crossedSectors:l}}function jv(s,t){return s>t}function Kv(s,t){if(t)return{playerSlot:0,playerGrid:1,aiSlots:[]};const e=Math.max(0,Math.min(9,Math.round(s)-1)),n=[];for(let i=0;i<10;i++)i!==e&&n.push({slot:i,grid:i+1});return{playerSlot:e,playerGrid:e+1,aiSlots:n}}function Zv(s,t){const n=.82/(.0035*t*1.4*Math.max(10,s));return Math.max(1,Math.floor(n))}function Qv(s,t,e,n,i){const a=Math.max(10,t/48),o=Zv(a,i),r=Math.max(1,s),l=o>=r?0:Math.ceil(r/o)-1;if(l===0)return{stintLaps:o,stops:0,pitLap:null,text:n&&(e==="soft"||e==="medium"||e==="hard")?"WRONG TYRES FOR THE WET · PIT FOR WETS EARLY":`NO STOP NEEDED · TYRES LAST ~${o} LAPS`};const c=Math.min(r-1,o);return{stintLaps:o,stops:l,pitLap:c,text:l===1?`1 STOP · PIT AFTER LAP ${c} · 1-5 PICKS NEW SET`:`${l} STOPS · PIT AFTER LAP ${c} · 1-5 PICKS NEW SET`}}function Jv(s,t,e,n,i,a,o,r){if(!t||!e)return s.offTimer=0,s.offProgress=null,s.wasOffTrack=!1,s.limitsCooldown=0,!1;if(s.limitsCooldown=Math.max(0,s.limitsCooldown-r),n)return s.wasOffTrack=!0,i>6&&(s.offTimer+=r,s.offProgress||(s.offProgress={progress:a,place:o})),!1;let l=!1;if(s.wasOffTrack&&s.offProgress&&s.offTimer>1.2){const c=s.offProgress.place-o,d=a-s.offProgress.progress;c>0&&d>4e-4&&s.limitsCooldown<=0&&(l=!0)}return s.offTimer=0,s.offProgress=null,s.wasOffTrack=!1,l}function se(s){return s.replace(/[&<>"']/g,t=>{switch(t){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";default:return"&#39;"}})}function Co(s){switch(s){case"time":return"TIME TRIAL";case"championship":return"CHAMPIONSHIP";case"practice":return"PRACTICE";case"qualifying":return"QUALIFYING";default:return"QUICK RACE"}}const ty={redwhite:"repeating-linear-gradient(90deg,#e02020 0 8px,#f4f4f4 8px 16px)",bluewhite:"repeating-linear-gradient(90deg,#1b52e0 0 8px,#f4f4f4 8px 16px)",yellowblack:"repeating-linear-gradient(90deg,#e8c11a 0 8px,#1a1a1a 8px 16px)"};class ey{root;toastEl;toastTimer;finishRunning=0;constructor(t){this.root=t,this.toastEl=document.createElement("div"),this.toastEl.className="ui-toast hidden"}clear(){this.root.innerHTML="",this.root.appendChild(this.toastEl),this.root.classList.remove("ui-active")}mount(t){this.root.innerHTML=t,this.root.appendChild(this.toastEl),this.root.classList.add("ui-active")}toast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.add("hidden"),1800)}home(t){this.mount(`
      <div class="ui-screen home-screen">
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
    `);const e={race:t.onRace,circuits:t.onCircuits,time:t.onTime,practice:t.onPractice,qualify:t.onQualify,champ:t.onChamp,garage:t.onGarage,draw:t.onDraw,settings:t.onSettings};this.root.querySelectorAll("[data-act]").forEach(n=>{const i=n.dataset.act;i&&e[i]&&n.addEventListener("click",e[i])})}tracks(t){const e=t.customs.map(a=>wc(a)),n=(a,o)=>{const r=o?` · ${o.width}M · ${Aa[o.kerb]}`:"";return`
        <div class="track-card" data-pick="${se(a.id)}">
          <canvas class="thumb" width="300" height="150" data-thumb="${se(a.id)}"></canvas>
          <div class="card-meta">
            <div class="card-name">${se(a.name)}</div>
            <div class="card-sub">${a.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"}${r}</div>
          </div>
          ${o?`<button class="card-edit" data-edit="${se(o.id)}" title="Open in Track Studio">EDIT</button>`:""}
          ${o?`<button class="del" data-del="${se(o.id)}" title="Delete">×</button>`:""}
        </div>
      `};this.mount(`
      <div class="ui-screen">
        <div class="panel-wide">
          <div class="screen-head">
            <h2>SELECT CIRCUIT</h2>
            <span class="mode-tag">${Co(t.mode)}</span>
          </div>
          <div class="track-grid">
            ${t.presets.map(a=>n(a)).join("")}
            ${t.customs.map(a=>n(wc(a),a)).join("")}
          </div>
          <div class="screen-actions">
            <button class="btn small" data-act="back">BACK</button>
            <button class="btn small primary" data-act="draw">DRAW NEW</button>
            <button class="btn small" data-act="export">EXPORT JSON</button>
            <label class="btn small filebtn">IMPORT JSON<input type="file" accept=".json,application/json" data-act="import" /></label>
          </div>
        </div>
      </div>
    `);const i=[...t.presets,...e];for(const a of Array.from(this.root.querySelectorAll("[data-thumb]"))){const o=a.dataset.thumb,r=i.find(l=>l.id===o);r&&this.renderThumb(a,r)}this.root.querySelectorAll("[data-pick]").forEach(a=>{a.addEventListener("click",o=>{if(o.target.closest("[data-del],[data-edit]"))return;const r=i.find(l=>l.id===a.dataset.pick);r&&t.onPick(r)})}),this.root.querySelectorAll("[data-edit]").forEach(a=>{a.addEventListener("click",o=>{o.stopPropagation();const r=a.dataset.edit,l=t.customs.find(c=>c.id===r);l&&t.onEdit(l)})}),this.root.querySelectorAll("[data-del]").forEach(a=>{a.addEventListener("click",o=>{o.stopPropagation();const r=a.dataset.del;r&&t.onDelete(r)})}),this.root.querySelectorAll("[data-act]").forEach(a=>{const o=a.dataset.act;if(o==="back"&&a.addEventListener("click",t.onBack),o==="draw"&&a.addEventListener("click",t.onDraw),o==="export"&&a.addEventListener("click",t.onExport),o==="import"){const r=a;r.addEventListener("change",()=>{const l=r.files?.[0];l&&t.onImport(l)})}})}renderThumb(t,e){const n=t.getContext("2d");if(!n)return;const i=t.width,a=t.height;n.clearRect(0,0,i,a),n.fillStyle="#0a1220",n.fillRect(0,0,i,a),n.strokeStyle="rgba(53,231,255,0.07)",n.lineWidth=1;for(let p=0;p<i;p+=24)n.beginPath(),n.moveTo(p,0),n.lineTo(p,a),n.stroke();for(let p=0;p<a;p+=24)n.beginPath(),n.moveTo(0,p),n.lineTo(i,p),n.stroke();let o=1/0,r=-1/0,l=1/0,c=-1/0;for(const p of e.points)o=Math.min(o,p.x),r=Math.max(r,p.x),l=Math.min(l,p.z),c=Math.max(c,p.z);const d=18,u=Math.min((i-d*2)/(r-o||1),(a-d*2)/(c-l||1)),f=i/2-(o+r)/2*u,h=a/2-(l+c)/2*u,m=()=>{n.beginPath(),e.points.forEach((p,g)=>{const M=p.x*u+f,v=p.z*u+h;g===0?n.moveTo(M,v):n.lineTo(M,v)}),n.closePath()};m(),n.lineJoin="round",n.strokeStyle="rgba(0,0,0,0.7)",n.lineWidth=10,n.stroke(),m(),n.strokeStyle="#35e7ff",n.lineWidth=5,n.stroke(),m(),n.strokeStyle="#0a1220",n.lineWidth=2,n.stroke();const x=e.points[0];n.fillStyle="#ff3d81",n.fillRect(x.x*u+f-3,x.z*u+h-3,6,6)}briefing(t){let e=t.tyre,n=!1;const i=t.weather==="wet",a=u=>Qv(t.laps,t.trackLength,u,i,ke[u].wearRate).text;this.mount(`
      <div class="ui-screen briefing-screen">
        <div class="panel-wide briefing-panel">
          <div class="briefing-head">
            <div>
              <span class="mode-tag">${Co(t.mode)}</span>
              <h2>${se(t.track.name)}</h2>
              <div class="card-sub">${t.track.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"} · ${bc[t.difficulty]}</div>
            </div>
            <button class="btn primary brief-go" data-act="go">${t.mode==="qualifying"?"START QUALIFYING":t.mode==="practice"?"START PRACTICE":"LIGHTS OUT"}</button>
          </div>
          <div class="briefing-body">
            <canvas class="briefing-map" width="420" height="250" id="brief-map"></canvas>
            <div class="briefing-facts">
              <div class="fact"><span>LENGTH</span><b>${(t.trackLength/1e3).toFixed(2)} KM</b></div>
              <div class="fact"><span>${t.mode==="qualifying"?"SESSION":"LAPS"}</span><b>${t.mode==="qualifying"?"5 MIN":t.laps}</b></div>
              <div class="fact"><span>WEATHER</span><b>${_c[t.weather]}</b></div>
              <div class="fact"><span>TRACK</span><b>${i?"WET":"DRY"}</b></div>
              <div class="fact"><span>STRATEGY</span><b id="brief-strategy">${a(e)}</b></div>
            </div>
          </div>
          ${t.mode==="qualifying"?`<div class="quali-start-picker">
            <div class="field-label">QUALIFYING START</div>
            <div class="seg">
              <button class="segbtn active" data-quali-start="grid">GRID START</button>
              <button class="segbtn" data-quali-start="pit">PIT LANE · OUT LAP</button>
            </div>
            <div class="card-sub">PIT LANE START GIVES YOU AN UNTIMED OUT LAP BEFORE YOUR FIRST FLYING LAP.</div>
          </div>`:""}
          <div class="field-label">AVAILABLE TYRES · PICK YOUR STARTING SET</div>
          <div class="brief-tyres">
            ${Ho.map(u=>`<button class="brief-tyre${e===u?" active":""}" data-brief-tyre="${u}" style="--tyre:${ke[u].color}"><b>${ke[u].short}</b><span>${ke[u].label}</span><em>${ke[u].note}</em></button>`).join("")}
          </div>
          <div class="briefing-foot">
            <span class="card-sub">${t.mode==="qualifying"?"5 MIN SESSION · BEST LAP SETS THE STARTING GRID":"ENTER / LIGHTS OUT TO START · 1-5 CHANGES PIT TYRES DURING THE RACE"}</span>
            <button class="btn small" data-act="quit">BACK TO MENU</button>
          </div>
        </div>
      </div>
    `);const o=this.root.querySelector("#brief-map");o&&this.renderThumb(o,t.track);const r=u=>{e=u,this.root.querySelectorAll("[data-brief-tyre]").forEach(h=>{h.classList.toggle("active",h.dataset.briefTyre===u)});const f=this.root.querySelector("#brief-strategy");f&&(f.textContent=a(u)),t.onTyre(u)},l=u=>{if(u.code==="Enter"){u.preventDefault(),d();return}const f=["Digit1","Digit2","Digit3","Digit4","Digit5"].indexOf(u.code);f>=0&&r(Ho[f])},c=()=>window.removeEventListener("keydown",l),d=()=>{c(),t.onStart(n)};window.addEventListener("keydown",l),this.root.querySelectorAll("[data-brief-tyre]").forEach(u=>{u.addEventListener("click",()=>r(u.dataset.briefTyre))}),this.root.querySelectorAll("[data-quali-start]").forEach(u=>{u.addEventListener("click",()=>{n=u.dataset.qualiStart==="pit",this.root.querySelectorAll("[data-quali-start]").forEach(f=>{f.classList.toggle("active",f===u)})})}),this.root.querySelector('[data-act="go"]')?.addEventListener("click",d),this.root.querySelector('[data-act="quit"]')?.addEventListener("click",()=>{c(),t.onQuit()})}setup(t){const e={...t.settings};let n=t.difficulty;const i=t.mode==="time"||t.mode==="qualifying",a=t.mode==="qualifying"?"START QUALIFYING":t.mode==="practice"?"START PRACTICE":"START RACE",o=["daylight","sunset","night"],r=["dry","dynamic","wet"],l=["concrete","armco","tecpro","street"],c=["redwhite","bluewhite","yellowblack"];this.mount(`
      <div class="ui-screen">
        <div class="panel-wide setup-panel">
          <div class="screen-head">
            <h2>RACE SETUP</h2>
            <span class="mode-tag">${Co(t.mode)}</span>
          </div>
          <div class="setup-grid">
            <div class="setup-col">
              <div class="track-summary">
                <canvas class="thumb small-thumb" width="240" height="120" id="setup-thumb"></canvas>
                <div>
                  <div class="card-name">${se(t.track.name)}</div>
                  <div class="card-sub">${t.track.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"}</div>
                  <div class="card-sub">BEST LAP ${wn(t.bestLap==null?null:t.bestLap/1e3)}</div>
                  <div class="card-sub teamline">${se(t.livery.teamName)} · ${se(t.livery.driverName)} · #${se(t.livery.number)}</div>
                </div>
              </div>

              <div class="field-label">TIME OF DAY</div>
              <div class="theme-grid">
                ${o.map(h=>`<button class="theme-card theme-${h}${h===e.theme?" active":""}" data-theme="${h}"><span>${_c[h]}</span></button>`).join("")}
              </div>
              <div class="field-label">WEATHER SYSTEM</div>
              <div class="seg weather-mode-options">
                ${r.map(h=>`<button class="segbtn${(e.weatherMode??"dynamic")===h?" active":""}" data-weather="${h}">${h==="dynamic"?"DYNAMIC FORECAST":h==="dry"?"DRY":"WET START"}</button>`).join("")}
              </div>
              <div class="card-sub">DYNAMIC WEATHER CAN CHANGE MID-SESSION. THE FORECAST SHOWS RAIN PROBABILITY AND ETA.</div>

              <div class="field-label">KERB STYLE</div>
              <div class="seg">
                ${c.map(h=>`<button class="segbtn${h===e.kerb?" active":""}" data-kerb="${h}"><i style="background:${ty[h]}"></i>${Aa[h]}</button>`).join("")}
              </div>
              <div class="field-label">BARRIER SYSTEM</div>
              <div class="seg barrier-options">
                ${l.map(h=>`<button class="segbtn${(e.barrierStyle??"armco")===h?" active":""}" data-barrier="${h}">${h.toUpperCase()}</button>`).join("")}
              </div>
              <label class="field">
                <span class="field-label">RUNOFF BEFORE BARRIER <b id="val-runoff">${e.runoffWidth??6} M</b></span>
                <input class="range" type="range" min="2" max="22" step="1" value="${e.runoffWidth??6}" data-runoff />
              </label>
            </div>

            <div class="setup-col">
              <label class="field">
                <span class="field-label">TRACK WIDTH <b id="val-width">${e.width} M</b></span>
                <input class="range" type="range" min="14" max="24" step="1" value="${e.width}" data-range="width" />
              </label>
              ${t.mode==="qualifying"?`<div class="field qualifying-session-length">
                <span class="field-label">SESSION LENGTH <b>5 MINUTES</b></span>
                <div class="card-sub">TIMED SESSION · COMPLETE YOUR CURRENT FLYING LAP AFTER THE FLAG</div>
              </div>`:`<label class="field">
                <span class="field-label">RACE DISTANCE <b id="val-laps">${e.laps} LAPS</b></span>
                <input class="range" type="range" min="1" max="10" step="1" value="${e.laps}" data-range="laps" />
              </label>`}
              ${i?"":`<label class="field">
                <span class="field-label">STARTING GRID <b id="val-grid">P${e.grid??10} OF 10</b></span>
                <input class="range" type="range" min="1" max="10" step="1" value="${e.grid??10}" data-range="grid" />
              </label>`}

              <div class="field-label">START TYRES</div>
              <div class="seg">
                ${Ho.map(h=>`<button class="segbtn${e.tyre===h?" active":""}" data-tyre="${h}"><i class="tyredot" style="background:${ke[h].color}"></i>${ke[h].label}</button>`).join("")}
              </div>
              <div class="card-sub" id="tyre-note">${ke[e.tyre].note} · 1-5 IN RACE PICKS THE NEXT SET</div>

              <div class="field-label">DIFFICULTY</div>
              <div class="diff-row">
                ${["rookie","pro","ace"].map(h=>`<button class="diffbtn${h===n?" active":""}" data-diff="${h}">${bc[h]}</button>`).join("")}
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
    `);const d=this.root.querySelector("#setup-thumb");d&&this.renderThumb(d,t.track);const u=()=>t.onChange({...e},n);this.root.querySelectorAll("[data-theme]").forEach(h=>{h.addEventListener("click",()=>{e.theme=h.dataset.theme,this.root.querySelectorAll("[data-theme]").forEach(m=>m.classList.toggle("active",m===h)),u()})}),this.root.querySelectorAll("[data-kerb]").forEach(h=>{h.addEventListener("click",()=>{e.kerb=h.dataset.kerb,this.root.querySelectorAll("[data-kerb]").forEach(m=>m.classList.toggle("active",m===h)),u()})}),this.root.querySelectorAll("[data-range]").forEach(h=>{h.addEventListener("input",()=>{if(h.dataset.range==="width"){e.width=Number(h.value);const m=this.root.querySelector("#val-width");m&&(m.textContent=`${e.width} M`)}else if(h.dataset.range==="grid"){e.grid=Number(h.value);const m=this.root.querySelector("#val-grid");m&&(m.textContent=`P${e.grid} OF 10`)}else{e.laps=Number(h.value);const m=this.root.querySelector("#val-laps");m&&(m.textContent=`${e.laps} LAPS`)}u()})}),this.root.querySelectorAll("[data-tyre]").forEach(h=>{h.addEventListener("click",()=>{e.tyre=h.dataset.tyre,this.root.querySelectorAll("[data-tyre]").forEach(x=>x.classList.toggle("active",x===h));const m=this.root.querySelector("#tyre-note");m&&(m.textContent=`${ke[e.tyre].note} · 1·2·3 IN RACE PICKS THE NEXT SET`),u()})}),this.root.querySelectorAll("[data-diff]").forEach(h=>{h.addEventListener("click",()=>{n=h.dataset.diff,this.root.querySelectorAll("[data-diff]").forEach(x=>x.classList.toggle("active",x===h));const m=this.root.querySelector("#diff-note");m&&(m.textContent=this.diffNote(n)),u()})});const f={start:t.onStart,garage:t.onGarage,controls:t.onControls,back:t.onBack,qualify:()=>t.onQualify?.()};this.root.querySelectorAll("[data-act]").forEach(h=>{const m=h.dataset.act;m&&f[m]&&h.addEventListener("click",f[m])})}diffNote(t){return t==="rookie"?"More forgiving AI pace. Steering assist is controlled separately in Settings.":t==="ace"?"Maximum AI pace. Steering assist remains your choice in Settings.":"Balanced AI pace. Choose steering assist separately in Settings."}garage(t){const e=t.livery;this.mount(`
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
                ${["stripes","swoop","twotone","block"].map(f=>`<button class="patternbtn${f===e.pattern?" active":""}" data-pattern="${f}">${Ax[f]}</button>`).join("")}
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
    `);const n=this.root.querySelector("#g-team"),i=this.root.querySelector("#g-driver"),a=this.root.querySelector("#g-number"),o=this.root.querySelector("#g-primary"),r=this.root.querySelector("#g-secondary"),l=this.root.querySelector("#g-accent");let c=e.pattern;const d=()=>{const f=a.value.replace(/[^0-9]/g,"").slice(0,2)||"7";a.value=f,t.onChange({teamName:n.value.trim()||"Pixel Racing",driverName:(i.value.trim()||"YOU").toUpperCase(),number:f,primary:o.value,secondary:r.value,accent:l.value,pattern:c})};[n,i,a,o,r,l].forEach(f=>{f.addEventListener("input",d)}),this.root.querySelectorAll("[data-pattern]").forEach(f=>{f.addEventListener("click",()=>{c=f.dataset.pattern,this.root.querySelectorAll("[data-pattern]").forEach(h=>h.classList.toggle("active",h===f)),d()})});let u=t.autoRotate;this.root.querySelector('[data-act="zoom-in"]')?.addEventListener("click",()=>t.onZoom(-.15)),this.root.querySelector('[data-act="zoom-out"]')?.addEventListener("click",()=>t.onZoom(.15)),this.root.querySelector('[data-act="auto"]')?.addEventListener("click",f=>{u=!u;const h=f.currentTarget;h.classList.toggle("active",u),h.textContent=`TURNTABLE ${u?"ON":"OFF"}`,t.onAutoRotate(u)}),this.root.querySelectorAll('[data-act="back"]').forEach(f=>{f.addEventListener("click",t.onBack)})}results(t){const e=t.result,n=e.standings.find(f=>f.isPlayer),i=e.mode==="qualifying",a=i?"QUALIFYING CLASSIFICATION · BEST LAP SETS THE GRID":e.earlyFinalized?"EARLY FINALIZED · PROJECTED CLASSIFICATION · NO POINTS":e.provisional?"PROVISIONAL CLASSIFICATION · NO POINTS AWARDED":"FINAL CLASSIFICATION",o=e.standings[0]?.bestLap??null,r=e.standings.map(f=>`
        <tr class="${f.isPlayer?"me":""}">
          <td class="pos">P${f.position}${!i&&f.penalty>0&&f.positionBeforePenalty!==void 0&&f.positionBeforePenalty!==f.position?`<small class="pos-change">WAS P${f.positionBeforePenalty}</small>`:""}</td>
          <td><span class="dot" style="background:${this.teamColor(e,f)}"></span>${se(f.name)}</td>
          <td class="team">${se(f.team)}</td>
          ${i?`<td class="total">${f.bestLap!=null?wn(f.bestLap):"NO TIME"}</td>
          <td>${f.bestLap==null?"—":o!=null&&f.bestLap>o?`+${(f.bestLap-o).toFixed(3)}`:"POLE"}</td>`:`<td>${f.laps}</td>
          <td class="total">${f.totalTime!=null?`${f.finished?"":"~"}${wn(f.totalTime)}`:"DNF"}${f.penalty>0?`<em class="pen">+${f.penalty}S</em>`:""}</td>
          <td>${f.bestLap?wn(f.bestLap):"—"}</td>`}
          ${t.championship?`<td class="pts">${e.provisional?"—":`+${lh[f.position-1]??0}`}</td>`:""}
        </tr>`).join("");this.mount(`
      <div class="ui-screen">
        <div class="panel-wide results-panel">
          <div class="screen-head">
            <h2>${i?"QUALIFYING RESULT":e.mode==="practice"?"PRACTICE RESULT":"RACE RESULT"}</h2>
            <span class="mode-tag${e.provisional?" provisional":""}">${a} · ${Co(e.mode)} · ${i?"5 MINUTES":`${e.laps} LAPS`}</span>
          </div>
          <div class="result-hero">
            <div class="hero-pos">P${n?.position??1}</div>
            <div class="hero-meta">
              <div class="hero-title">${se(e.trackName).toUpperCase()}</div>
              <div class="hero-sub">${se(n?.team??"")} · FASTEST LAP ${e.fastestLap?`${se(e.fastestLap.name)} ${wn(e.fastestLap.time)}`:"—"}</div>
              ${n&&n.penalty>0?`<div class="hero-sub pen">TRACK LIMIT PENALTY +${n.penalty}S · ${n.positionBeforePenalty!==void 0&&n.positionBeforePenalty!==n.position?`POSITION REVISED P${n.positionBeforePenalty} → P${n.position}`:`FINAL POSITION P${n.position}`}</div>`:""}
              ${t.roundInfo?`<div class="hero-sub">ROUND ${t.roundInfo.round+1} / ${t.roundInfo.total}</div>`:""}
            </div>
          </div>
          <div class="table-wrap">
            <table class="standings">
              <thead>
                <tr><th>POS</th><th>DRIVER</th><th>TEAM</th>${i?"<th>BEST LAP</th><th>GAP</th>":"<th>LAPS</th><th>TOTAL</th><th>BEST</th>"}${t.championship?"<th>PTS</th>":""}</tr>
              </thead>
              <tbody>${r}</tbody>
            </table>
          </div>
          ${!i&&e.standings.some(f=>!f.finished&&!f.retired)?'<div class="hero-sub">~ STILL RUNNING · TIME PROJECTED · PROVISIONAL</div>':""}
          ${i?"":`<div class="race-stats hidden" id="race-stats">
            <div class="stats-head">
              <span class="field-label">RACE STATISTICS</span>
              <select class="textin stats-select" id="stats-driver">
                ${e.standings.map(f=>`<option value="${f.position}">${f.isPlayer?"YOU · ":""}${se(f.name)}</option>`).join("")}
              </select>
            </div>
            <div id="stats-body"></div>
          </div>`}
          ${t.championship&&t.drivers&&!e.provisional?`<div class="champ-mini"><span>DRIVERS' STANDINGS</span>${t.drivers.slice(0,5).map((f,h)=>`<b>${h+1}. ${se(f.name)} ${f.points}</b>`).join("")}</div>`:""}
          <div class="screen-actions">
            <button class="btn small" data-act="menu">MENU</button>
            ${i?"":'<button class="btn small" data-act="stats">RACE STATS</button>'}
            <button class="btn small" data-act="restart">${i?"RETRY QUALIFYING":"RESTART"}</button>
            <button class="btn primary" data-act="continue">${i?"START RACE":t.championship?"STANDINGS / NEXT ROUND":"CONTINUE"}</button>
          </div>
        </div>
      </div>
    `);const l=this.root.querySelector("#race-stats"),c=this.root.querySelector("#stats-body"),d=this.root.querySelector("#stats-driver"),u=()=>{const f=Number(d?.value??n?.position??1),h=e.standings.find(b=>b.position===f)??n??e.standings[0];if(!c||!h)return;const m=h.lapTimes.length?h.lapTimes.map((b,P)=>`<div class="stat-lap"><span>LAP ${P+1}</span><b>${wn(b)}</b></div>`).join(""):'<div class="card-sub">NO COMPLETED LAPS</div>',x=b=>b.map((P,T)=>`<span>S${T+1} ${P==null?"—":P.toFixed(3)}</span>`).join(""),p=h.pitStops.length?h.pitStops.map(b=>`<span>L${b.lap} ${ke[b.from].short}→${ke[b.to].short}</span>`).join(""):"<span>NO STOPS</span>",g=h.stints.map(b=>`<span>${ke[b.tyre].label} L${b.fromLap}–${b.toLap}</span>`).join(""),M=h.penalties.length?h.penalties.map(b=>`<span>+${b.seconds}S ${se(b.reason)}</span>`).join(""):"<span>NONE</span>",v=h.positionsGained>0?`+${h.positionsGained}`:String(h.positionsGained);c.innerHTML=`
        <div class="stats-grid">
          <div class="stat-block"><h4>${se(h.name)} · P${h.position}</h4>
            <div class="stat-line"><span>GRID</span><b>P${h.gridPosition}</b></div>
            <div class="stat-line"><span>POSITIONS GAINED</span><b>${v}</b></div>
            <div class="stat-line"><span>BEST LAP</span><b>${h.bestLap?wn(h.bestLap):"—"}</b></div>
            <div class="stat-line"><span>FASTEST LAP OF RACE</span><b>${e.fastestLap?`${se(e.fastestLap.name)} ${wn(e.fastestLap.time)}`:"—"}</b></div>
            <div class="stat-line"><span>BEST SECTORS</span><b class="stat-sectors">${x(h.bestSectors)}</b></div>
            <div class="stat-line"><span>WORST SECTORS</span><b class="stat-sectors">${x(h.worstSectors)}</b></div>
          </div>
          <div class="stat-block"><h4>PIT STOPS</h4><div class="stat-tags">${p}</div>
            <h4>TYRE USAGE</h4><div class="stat-tags">${g}</div>
            <h4>PENALTIES</h4><div class="stat-tags">${M}</div>
          </div>
          <div class="stat-block"><h4>LAP BY LAP</h4><div class="stat-laps">${m}</div></div>
        </div>`};d?.addEventListener("change",u),this.root.querySelector('[data-act="stats"]')?.addEventListener("click",()=>{const f=l?.classList.toggle("hidden")===!1,h=this.root.querySelector('[data-act="stats"]');h&&(h.textContent=f?"HIDE STATS":"RACE STATS"),f&&u()}),this.root.querySelector('[data-act="menu"]')?.addEventListener("click",t.onMenu),this.root.querySelector('[data-act="restart"]')?.addEventListener("click",t.onRestart),this.root.querySelector('[data-act="continue"]')?.addEventListener("click",t.onContinue)}finishChoice(t){this.finishRunning=t.running,this.mount(`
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
            ${t.drivers.map(a=>`<option value="${a.id}" ${a.id===t.selectedDriverId?"selected":""}>P${a.position} · ${a.isPlayer?"YOU · ":""}${se(a.name)}${a.finished?" · FINISHED":""}</option>`).join("")}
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
    `);const e=this.root.querySelector("#spectate-confirm"),n=this.root.querySelector('[data-act="results"]'),i=this.root.querySelector("#spectate-driver");i?.addEventListener("change",()=>{const a=Number(i.value);Number.isFinite(a)&&t.onSelectDriver(a)}),this.root.querySelector('[data-act="driver-prev"]')?.addEventListener("click",t.onPreviousDriver),this.root.querySelector('[data-act="driver-next"]')?.addEventListener("click",t.onNextDriver),n?.addEventListener("click",()=>{this.finishRunning>0?(e?.classList.remove("hidden"),n.classList.add("hidden")):t.onResults()}),this.root.querySelector('[data-act="wait"]')?.addEventListener("click",()=>{e?.classList.add("hidden"),n?.classList.remove("hidden")}),this.root.querySelector('[data-act="confirm-early"]')?.addEventListener("click",t.onFinalizeEarly)}setSpectateDrivers(t,e){const n=this.root.querySelector("#spectate-driver");if(!n||document.activeElement===n)return;const i=t.map(a=>[a.id,a.position,a.finished?1:0].join(":")).join("|");n.dataset.signature!==i&&(n.innerHTML=t.map(a=>`<option value="${a.id}">P${a.position} · ${a.isPlayer?"YOU · ":""}${se(a.name)}${a.finished?" · FINISHED":""}</option>`).join(""),n.dataset.signature=i),e!==null&&n.value!==String(e)&&(n.value=String(e))}setFinishLive(t,e){typeof e=="number"&&(this.finishRunning=e);const n=this.root.querySelector("#finish-live");n&&n.textContent!==t&&(n.textContent=t)}teamColor(t,e){if(e.isPlayer)return"#ff3d81";const n=t.standings.findIndex(a=>a.name===e.name),i=["#ff5a3c","#f0f0f5","#2158e0","#2f7dff","#1fa564","#b7e86b","#ffc02e","#f2762c","#7a4ddb","#35e7ff"];return i[n%i.length]}championship(t){const e=t.drivers.map((a,o)=>`<tr class="${a.isPlayer?"me":""}"><td class="pos">${o+1}</td><td>${se(a.name)}</td><td class="team">${se(a.team)}</td><td class="pts">${a.points}</td><td>${a.wins??0}</td></tr>`).join(""),n=t.constructors.map((a,o)=>`<tr><td class="pos">${o+1}</td><td>${se(a.team)}</td><td class="pts">${a.points}</td></tr>`).join(""),i=t.state.season.map((a,o)=>{const r=o<t.state.round?"done":o===t.state.round?"next":"upcoming";return`<div class="cal-row ${r}">
          <span class="cal-round">R${o+1}</span>
          <span class="cal-name">${se(a.name)}</span>
          <span class="cal-tag">${r==="done"?"COMPLETED":r==="next"?"NEXT":"UPCOMING"}</span>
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
    `),this.root.querySelector('[data-act="start"]')?.addEventListener("click",t.onStart),this.root.querySelector('[data-act="reset"]')?.addEventListener("click",t.onReset),this.root.querySelector('[data-act="back"]')?.addEventListener("click",t.onBack)}seasonBuilder(t){const e=[...t.presets,...t.customs],n=new Map(e.map(o=>[o.id,o]));let i=t.initial.map(o=>o.id).filter(o=>n.has(o));i.length||(i=e.map(o=>o.id));const a=()=>{const o=e.map(r=>{const l=i.indexOf(r.id),c=l>=0;return`<div class="cal-pick${c?" on":""}">
            <button class="btn small${c?" primary":""}" data-toggle="${se(r.id)}">${c?`R${l+1}`:"+"}</button>
            <span class="cal-name">${se(r.name)}</span>
            <span class="cal-tag">${r.builtin?"OFFICIAL":"CUSTOM"}</span>
            <button class="btn small" data-up="${se(r.id)}" ${!c||l===0?"disabled":""}>↑</button>
            <button class="btn small" data-down="${se(r.id)}" ${!c||l===i.length-1?"disabled":""}>↓</button>
          </div>`}).join("");this.mount(`
        <div class="ui-screen">
          <div class="panel-wide season-builder">
            <div class="screen-head">
              <h2>NEW SEASON CALENDAR</h2>
              <span class="mode-tag">${i.length} ROUND${i.length===1?"":"S"}</span>
            </div>
            <div class="card-sub">CHOOSE CIRCUITS AND SET THE ROUND ORDER · CUSTOM CIRCUITS ARE INCLUDED</div>
            <div class="cal-picks">${o}</div>
            <div class="screen-actions">
              <button class="btn small" data-act="cancel">CANCEL</button>
              <button class="btn primary" data-act="confirm" ${i.length?"":"disabled"}>START SEASON</button>
            </div>
          </div>
        </div>
      `),this.root.querySelectorAll("[data-toggle]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.toggle,c=i.indexOf(l);c>=0?i.splice(c,1):i.push(l),a()})}),this.root.querySelectorAll("[data-up]").forEach(r=>{r.addEventListener("click",()=>{const l=i.indexOf(r.dataset.up);l>0&&([i[l-1],i[l]]=[i[l],i[l-1]]),a()})}),this.root.querySelectorAll("[data-down]").forEach(r=>{r.addEventListener("click",()=>{const l=i.indexOf(r.dataset.down);l>=0&&l<i.length-1&&([i[l+1],i[l]]=[i[l],i[l+1]]),a()})}),this.root.querySelector('[data-act="cancel"]')?.addEventListener("click",t.onCancel),this.root.querySelector('[data-act="confirm"]')?.addEventListener("click",()=>{t.onConfirm(i.map(r=>n.get(r)).filter(Boolean))})};a()}settings(t){const e={...t.graphics},n={...t.audio},i={...t.controller},a=Ra,o=Math.round(e.steer*100);this.mount(`
      <div class="ui-screen">
        <div class="panel-narrow settings-panel">
          <div class="screen-head">
            <h2>SETTINGS</h2>
            <span class="mode-tag">GAMEPLAY &amp; DISPLAY</span>
          </div>

          <section class="set-section">
            <div class="set-head"><span class="set-kicker">DRIVING</span><span class="set-value" id="val-steer">${o}%</span></div>
            <span class="field-label">STEERING SENSITIVITY</span>
            <input class="range" type="range" min="30" max="200" step="5" value="${o}" data-steer />
            <div class="set-scale"><span>SOFT</span><span>BALANCED</span><span>SHARP</span></div>
            <div class="card-sub">HIGHER TURNS THE WHEELS FASTER · APPLIES IN RACE INSTANTLY</div>
          </section>

          <section class="set-section">
            <div class="set-head"><span class="set-kicker">STEERING ASSIST</span></div>
            <div class="seg steering-assist-options">
              ${["off","light","high"].map(h=>`<button class="segbtn${e.steerAssist===h?" active":""}" data-assist="${h}">${h.toUpperCase()}</button>`).join("")}
            </div>
            <div class="card-sub">GENTLE HEADING / CENTRE-LINE CORRECTION · NEVER BRAKES OR CUTS THROTTLE</div>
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
              ${a.map(h=>`<button class="segbtn${e.res===h?" active":""}" data-res="${h}">${h.replace("x"," × ")}</button>`).join("")}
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
    `);const r=this.root.querySelector("[data-steer]"),l=this.root.querySelector("#val-steer");r?.addEventListener("input",()=>{const h=Number(r.value)/100;e.steer=h,l&&(l.textContent=`${Math.round(h*100)}%`),t.onSteer(h),t.onChange({...e})}),this.root.querySelectorAll("[data-assist]").forEach(h=>{h.addEventListener("click",()=>{e.steerAssist=h.dataset.assist,this.root.querySelectorAll("[data-assist]").forEach(m=>{m.classList.toggle("active",m===h)}),t.onChange({...e})})}),this.root.querySelectorAll("[data-res]").forEach(h=>{h.addEventListener("click",()=>{e.res=h.dataset.res,this.root.querySelectorAll("[data-res]").forEach(m=>{m.classList.toggle("active",m===h)}),t.onChange({...e})})}),this.bindOpt("crt",(h,m)=>{e.crt=m,t.onChange({...e})}),this.root.querySelectorAll("[data-audio]").forEach(h=>{h.addEventListener("input",()=>{const m=h.dataset.audio,x=Number(h.value)/100;n[m]=x;const p=this.root.querySelector(`#val-audio-${m}`);p&&(p.textContent=`${Math.round(x*100)}%`),t.onAudio({[m]:x})})});const c=this.root.querySelector("[data-mute]");c?.addEventListener("click",()=>{n.muted=!n.muted,c.classList.toggle("active",!n.muted);const h=c.querySelector("span");h&&(h.textContent=n.muted?"ON":"OFF"),t.onAudio({muted:n.muted})});const d=this.root.querySelector("[data-pad]");d?.addEventListener("click",()=>{i.enabled=!i.enabled,d.classList.toggle("active",i.enabled);const h=d.querySelector("span");h&&(h.textContent=i.enabled?"ON":"OFF"),t.onController({...i})});const u=this.root.querySelector("[data-pad-dead]");u?.addEventListener("input",()=>{i.deadzone=Number(u.value)/100;const h=this.root.querySelector("#val-pad-dead");h&&(h.textContent=`${Math.round(i.deadzone*100)}%`),t.onController({...i})});const f=this.root.querySelector("[data-pad-sens]");f?.addEventListener("input",()=>{i.sensitivity=Number(f.value)/100;const h=this.root.querySelector("#val-pad-sens");h&&(h.textContent=`${Math.round(i.sensitivity*100)}%`),t.onController({...i})}),this.root.querySelector('[data-act="back"]')?.addEventListener("click",t.onBack)}bindOpt(t,e){this.root.querySelectorAll(`[data-${t}]`).forEach(n=>{n.addEventListener("click",()=>{const i=!n.classList.contains("active");n.classList.toggle("active",i);const a=n.querySelector("span");a&&(a.textContent=i?"ON":"OFF"),e(n.dataset[t]??"",i)})})}pause(t){const e=Math.round(t.steer*100),n=$v({penalties:t.penalties,collisions:t.collisions}),i=Object.keys(Ca);this.mount(`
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
            ${i.map(r=>`<button class="segbtn${n===r?" active":""}" data-rule-preset="${r}">${Ca[r].label}</button>`).join("")}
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
    `);const a=this.root.querySelector("[data-steer]"),o=this.root.querySelector("#val-steer");a?.addEventListener("input",()=>{const r=Number(a.value)/100;o&&(o.textContent=`${Math.round(r*100)}%`),t.onSteer(r)}),this.bindOpt("opt",(r,l)=>{r==="penalties"?t.onPenalties(l):r==="collisions"&&t.onCollisions(l)}),this.root.querySelectorAll("[data-rule-preset]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.rulePreset,c=Ca[l];c&&t.onRules({...c.rules})})}),this.root.querySelector('[data-act="resume"]')?.addEventListener("click",t.onResume),this.root.querySelector('[data-act="controls"]')?.addEventListener("click",t.onControls),this.root.querySelector('[data-act="restart"]')?.addEventListener("click",t.onRestart),this.root.querySelector('[data-act="quit"]')?.addEventListener("click",t.onQuit)}controls(t){const e={...t.keybinds};let n=null,i="",a=!1;const o=()=>{this.mount(`
        <div class="ui-screen">
          <div class="panel-narrow controls-panel">
            <div class="screen-head">
              <h2>CONTROLS</h2>
              <span class="mode-tag">KEYBOARD</span>
            </div>
            <div class="ctrl-grid">
              ${Hs.map(l=>`
                <div class="ctrl-row">
                  <span class="ctrl-name">${Mc[l]}</span>
                  <button class="keybtn${n===l?" listening":""}" data-bind="${l}">
                    ${n===l?"PRESS A KEY":ti(e[l])}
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
      `),this.root.querySelectorAll("[data-bind]").forEach(l=>{l.addEventListener("click",()=>{n=l.dataset.bind,i="",a=!1,o()})}),this.root.querySelector('[data-act="reset"]')?.addEventListener("click",()=>{Object.assign(e,ih),n=null,i="DEFAULTS RESTORED",a=!1,t.onChange({...e}),o()}),this.root.querySelector('[data-act="back"]')?.addEventListener("click",()=>{window.removeEventListener("keydown",r,!0),t.onBack()})},r=l=>{if(!n)return;if(l.preventDefault(),l.stopPropagation(),l.code==="Escape"){n=null,i="REBIND CANCELLED",a=!1,o();return}const c=n,d=Px(c,l.code,e);if(!d.ok){i=d.reason??"KEY UNAVAILABLE",a=!0,o();return}e[c]=l.code,t.onChange({...e}),n=null,i=`${Mc[c]} → ${ti(l.code)}`,a=!1,o()};window.addEventListener("keydown",r,!0),o()}static fmtKm(t){return`${t/1e3}`.padStart(4,"0").slice(0,4)+" KM"}static meterTag(t){return`${Math.round(t)} M`}static bankDeg(t){return t.toFixed(t%1?1:0)}static zoneTag(t,e){return`<span>T${t} → T${e}</span>`}}class ny{constructor(t){this.canvas=t;const e=t.getContext("2d");if(!e)throw new Error("minimap 2d context unavailable");this.ctx=e,this.base=document.createElement("canvas"),this.base.width=t.width,this.base.height=t.height}canvas;ctx;base;scale=1;ox=0;oy=0;setPath(t){const e=this.canvas.width,n=this.canvas.height,i=t.bounds(),a=14,o=Math.max(1,i.maxX-i.minX),r=Math.max(1,i.maxZ-i.minZ);this.scale=Math.min((e-a*2)/o,(n-a*2)/r),this.ox=e/2-(i.minX+i.maxX)/2*this.scale,this.oy=n/2-(i.minZ+i.maxZ)/2*this.scale,this.base.width=e,this.base.height=n;const l=this.base.getContext("2d");l.clearRect(0,0,e,n),l.lineJoin="round",l.lineCap="round";const c=(h,m)=>{l.beginPath();for(let x=0;x<=t.count;x+=2){const p=t.sample(x),g=p.pos.x*this.scale+this.ox,M=p.pos.z*this.scale+this.oy;x===0?l.moveTo(g,M):l.lineTo(g,M)}l.closePath(),l.strokeStyle=m,l.lineWidth=h,l.stroke()};c(8,"rgba(0,0,0,0.55)"),c(5.5,"#33415a"),c(2.4,"#88a2c2");const d=t.sample(0),u=d.pos.x*this.scale+this.ox,f=d.pos.z*this.scale+this.oy;l.strokeStyle="#ffffff",l.lineWidth=2.5,l.beginPath(),l.moveTo(u-d.right.x*7,f-d.right.z*7),l.lineTo(u+d.right.x*7,f+d.right.z*7),l.stroke(),l.fillStyle="rgba(255,255,255,0.5)",l.fillRect(u-2,f-2,4,4)}draw(t){const e=this.canvas.width,n=this.canvas.height;this.ctx.clearRect(0,0,e,n),this.ctx.drawImage(this.base,0,0);for(const i of t){const a=i.x*this.scale+this.ox,o=i.z*this.scale+this.oy;i.isPlayer?(this.ctx.save(),this.ctx.translate(a,o),this.ctx.rotate(Math.atan2(Math.sin(i.yaw),Math.cos(i.yaw))),this.ctx.fillStyle="#ffffff",this.ctx.beginPath(),this.ctx.moveTo(0,-6),this.ctx.lineTo(4.5,5),this.ctx.lineTo(-4.5,5),this.ctx.closePath(),this.ctx.fill(),this.ctx.fillStyle="#ff3d81",this.ctx.beginPath(),this.ctx.moveTo(0,-3.5),this.ctx.lineTo(2.8,3),this.ctx.lineTo(-2.8,3),this.ctx.closePath(),this.ctx.fill(),this.ctx.restore()):(this.ctx.fillStyle=i.color,this.ctx.beginPath(),this.ctx.arc(a,o,2.6,0,Math.PI*2),this.ctx.fill(),this.ctx.strokeStyle="rgba(0,0,0,0.6)",this.ctx.lineWidth=1,this.ctx.stroke())}}}function zd(s){return s.replace(/[&<>"']/g,t=>t==="&"?"&amp;":t==="<"?"&lt;":t===">"?"&gt;":t==='"'?"&quot;":"&#39;")}const iy=5;function sy(s){if(s<60)return s.toFixed(1);const t=Math.floor(s/60),e=s-t*60;return`${t}:${e.toFixed(1).padStart(4,"0")}`}class ay{root;els={};minimap;lights=[];lightsHost=null;tyreChips=new Map;lastTiming=null;lastCount="";toastTimer=0;extraBase="";constructor(t){this.root=t,this.root.classList.add("hud-root"),this.root.innerHTML=`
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
        <div class="panel hud-weather">
          <span class="lbl">WEATHER RADAR</span>
          <span class="weather-state" id="h-weather-state">DRY</span>
          <span class="sub" id="h-weather-forecast">NO RAIN FORECAST</span>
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
          <div class="ersbar" role="meter" aria-label="ERS charge" aria-valuemin="0" aria-valuemax="100"><span id="h-ers"></span></div>
          <span class="sub" id="h-boost">BOOST</span>
        </div>
        <div class="panel hud-tyre">
          <span class="lbl">TYRE</span>
          <span class="tyrebig" id="h-tyre">M</span>
          <div class="tyrebar" role="meter" aria-label="Tyre life" aria-valuemin="0" aria-valuemax="100"><span id="h-tyrewear"></span></div>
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
    `;const e=["h-pos","h-total","h-lap","h-time","h-best","h-sectors","h-mode","h-track","h-extra","h-weather-state","h-weather-forecast","h-warning","h-limits","h-flag","h-race-msg","h-countdown","h-gear","h-speed","h-ers","h-boost","h-tyre","h-tyrewear","h-tyrenext","h-pit","h-toast","h-help","h-pitbox","h-pit-box","h-pit-dist","h-pit-tyres","h-pit-hint","h-tower","h-tower-rows","h-air","h-air-label","h-air-tow","h-air-dirty"];for(const o of e){const r=this.root.querySelector(`#${o}`);r&&(this.els[o]=r)}const n=this.root.querySelector("#h-minimap");if(!n)throw new Error("minimap canvas missing");this.minimap=new ny(n);const i=this.root.querySelector("#h-pit-tyres");i&&Ho.forEach((o,r)=>{const l=document.createElement("div");l.className="pchip",l.style.setProperty("--tyre",ke[o].color),l.innerHTML=`<b>${r+1}</b><span>${ke[o].short}</span><em>${ke[o].label}</em>`,i.appendChild(l),this.tyreChips.set(o,l)});const a=this.root.querySelector("#h-lights");if(this.lightsHost=a,a)for(let o=0;o<iy;o++){const r=document.createElement("span");r.className="startlight",a.appendChild(r),this.lights.push(r)}this.root.classList.add("hidden")}setControls(t){const e=this.els["h-help"];e&&(e.textContent=`${ti(t.throttle)} / ${ti(t.brake)} DRIVE · ${ti(t.left)} / ${ti(t.right)} STEER · ${ti(t.handbrake)} HANDBRAKE · ${ti(t.ers)} ERS · 1-5 PIT TYRES · T TIMING · C CAMERA · M SOUND · R RESET · ESC PAUSE`)}setTrack(t,e,n,i){this.minimap.setPath(t),this.els["h-track"]&&(this.els["h-track"].textContent=e.toUpperCase()),this.els["h-mode"]&&(this.els["h-mode"].textContent=n),this.extraBase=i,this.els["h-extra"]&&(this.els["h-extra"].textContent=i)}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}toast(t){const e=this.els["h-toast"];e&&(e.textContent=t,e.classList.remove("hidden"),this.toastTimer=2)}tickToast(t){this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&this.els["h-toast"]?.classList.add("hidden"))}update(t){const e=(T,_)=>{const A=this.els[T];A&&A.textContent!==_&&(A.textContent=_)};e("h-pos",`P${t.position}`),e("h-total",`/ ${t.total}`),e("h-lap",t.mode==="qualifying"?t.lap===0?"OUT LAP":`LAP ${t.lap}`:`${Math.min(t.totalLaps,Math.max(1,t.lap))}/${t.totalLaps}`);const n=Math.max(0,Math.ceil(t.sessionTimeRemaining));e("h-time",t.mode==="qualifying"?`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`:wn(t.lapTime));const i=t.mode==="qualifying"?"QUALIFYING · 5 MIN":t.mode==="time"?"TIME TRIAL":t.mode==="championship"?"CHAMPIONSHIP":t.mode==="practice"?"PRACTICE":"QUICK RACE";e("h-mode",i),t.mode==="qualifying"&&e("h-extra",t.lap===0?"OUT LAP · LINE STARTS FLYING LAP":"TIMED SESSION · BEST LAP SETS THE GRID");const a=t.weather,o=a.condition==="rain"?"RAINING":a.condition==="drizzle"?"DRIZZLE":a.condition==="clearing"?"TRACK DRYING":"DRY";e("h-weather-state",o);const r=a.rainIntensity>.02?"INTENSITY "+Math.round(a.rainIntensity*100)+"% · TRACK "+Math.round(a.wetness*100)+"% WET":a.etaSeconds!=null?"RAIN "+a.rainChance+"% · ETA "+Math.floor(a.etaSeconds/60)+":"+String(a.etaSeconds%60).padStart(2,"0"):a.rainChance>0?"NO RAIN IMMINENT · "+a.rainChance+"% CHANCE":"NO RAIN FORECAST";e("h-weather-forecast",r),e("h-best",wn(t.bestLap)),e("h-speed",String(Math.round(t.speed))),e("h-gear",t.speed<1?"N":String(t.gear));const l=this.els["h-ers"];if(l){const T=Number.isFinite(t.ers)?Math.max(0,Math.min(1,t.ers)):0,_=Math.round(T*100),A=l.parentElement;A?.setAttribute("aria-valuenow",String(_)),A&&(A.style.background=`linear-gradient(90deg, var(--lime) 0%, var(--lime) ${_}%, #28332d ${_}%, #28332d 100%)`),l.style.width="0%",e("h-boost",`${t.boostActive?"DEPLOY":"CHARGE"} · ${_}%`),l.classList.toggle("active",t.boostActive),l.classList.toggle("low",t.ers<.2)}const c=this.els["h-tyre"];c&&(c.textContent!==t.tyre.short&&(c.textContent=t.tyre.short),c.style.color=t.tyre.color);const d=this.els["h-tyrewear"];if(d){const T=Number.isFinite(t.tyreWear)?Math.max(0,Math.min(1,1-t.tyreWear)):1,_=Math.round(T*100),A=d.parentElement;A?.setAttribute("aria-valuenow",String(_)),A&&(A.style.background=`linear-gradient(90deg, ${t.tyre.color} 0%, ${t.tyre.color} ${_}%, #28332d ${_}%, #28332d 100%)`),d.style.width="0%",d.classList.toggle("worn",t.tyreWear>.72)}e("h-tyrenext",`NEXT ${t.nextTyre.short} · ${Math.round((1-t.tyreWear)*100)}% LIFE${t.stops?` · ${t.stops} STOP${t.stops>1?"S":""}`:""}`);const u=this.els["h-pit"];u&&(u.classList.toggle("hidden",!t.pitMessage),u.textContent!==t.pitMessage&&(u.textContent=t.pitMessage));const f=this.els["h-pitbox"];if(f&&(f.classList.toggle("hidden",!t.pit.inLane),t.pit.inLane)){e("h-pit-box",`BOX ${t.pit.box}`),e("h-pit-dist",t.pit.serving?"CREW":t.pit.atBox?"STOP":`${Math.round(t.pit.toBox)} M`);for(const[T,_]of this.tyreChips)_.classList.toggle("sel",T===t.nextTyre.id);e("h-pit-hint",t.pit.serving?"1-5 CHANGES TYRES":"AUTO STOP · 1-5 TYRES")}const h=this.els["h-sectors"];if(h){const T=h.querySelectorAll("span"),_=t.sectorSplits??t.sectors;for(let A=0;A<3;A++){const I=_[A],y=T[A];if(!y)continue;const E=`S${A+1} ${I==null?"--":I.toFixed(2)}`;y.textContent!==E&&(y.textContent=E);const B=t.sectorSplits?.[A]??null,N=t.sectorBest?.[A]??null,V=t.sessionSectorBest?.[A]??null,$=B!=null&&V!=null&&Math.abs(B-V)<5e-4,W=B!=null&&N!=null&&Math.abs(B-N)<5e-4;y.classList.toggle("sb",$),y.classList.toggle("pb",W&&!$),y.title=$?"SESSION BEST SECTOR":W?"PERSONAL BEST SECTOR":N!=null?`PERSONAL BEST ${N.toFixed(2)}`:""}}const m=this.els["h-tower"];if(m){m.classList.toggle("hidden",!t.showTiming);const T=m.querySelector(".tower-live");if(T&&(T.textContent=t.mode==="qualifying"?"LIVE · 0.5 S":"LIVE · 2 S"),t.timing!==this.lastTiming){this.lastTiming=t.timing;const _=this.els["h-tower-rows"];_&&(_.innerHTML=t.timing.map(A=>{const I=ke[A.tyre],y=t.mode==="qualifying"?A.bestLap==null?"NO TIME":A.position===1?"POLE":`+${(A.gap??0).toFixed(3)}`:A.finishTime!=null?wn(A.finishTime):A.position===1?"LEADER":A.lapped?`+${A.lapped}L`:A.gap!=null?`+${sy(A.gap)}`:"—",E=A.penalty>0?`<em class="tower-pen">+${A.penalty}</em>`:"",B=A.bestLap==null?"—":wn(A.bestLap),N=(A.sectorBest??[null,null,null]).map((V,$)=>{const W=t.sessionSectorBest?.[$]??null;return`<span class="tower-sector${V!=null&&W!=null&&Math.abs(V-W)<5e-4?" fastest":""}">S${$+1} ${V==null?"—":V.toFixed(3)}</span>`}).join("");return`<div class="tower-row${A.isPlayer?" me":""}${t.mode==="qualifying"?" quali":""}"><span class="tower-pos">P${A.position}</span><span class="tower-num">#${zd(A.number)}</span><span class="tower-name">${zd(A.name)}${E}</span>${t.mode==="qualifying"?`<span class="tower-best">${B}</span>`:""}<span class="tower-gap">${y}</span>${t.mode==="qualifying"?"":`<span class="tower-tyre" style="color:${I.color}">${I.short}</span>`}</div>${t.mode==="qualifying"?`<div class="tower-sector-row">${N}</div>`:""}`}).join(""))}}const x=this.els["h-warning"];x&&x.classList.toggle("hidden",!t.wrongWay);const p=this.els["h-limits"];p&&p.classList.toggle("hidden",!t.limitsWarning);const g=this.els["h-race-msg"];if(g){const T=t.raceMessage||"";g.classList.toggle("hidden",!T),g.textContent!==T&&(g.textContent=T)}const M=this.els["h-flag"];if(M){const T=t.flag==="red",_=t.flag==="yellow"||t.flag==="double-yellow",A=t.flag==="vsc",I=t.scPhase==="ending",y=T||_||A||I||t.blueFlag;M.classList.toggle("hidden",!y),M.classList.toggle("yellow",!T&&_),M.classList.toggle("red",T),M.classList.toggle("blue",!T&&!_&&t.blueFlag),M.classList.toggle("sc",!T&&(t.scActive||A||I)&&!t.blueFlag);const E=T?t.phase==="suspended"?"RED FLAG · RACE SUSPENDED":"RED FLAG":I?"SAFETY CAR IN · NO OVERTAKING UNTIL THE LINE":t.scActive?t.scPhase==="in-lap"?"SAFETY CAR · IN THIS LAP":"SAFETY CAR · NO OVERTAKING":A?"VIRTUAL SAFETY CAR · STAY UNDER THE LIMIT":t.blueFlag&&!_?"BLUE FLAG · LET LEADER THROUGH":t.flag==="double-yellow"?`DOUBLE YELLOW · SECTOR ${t.flagSector}`:t.flag==="yellow"?`YELLOW · SECTOR ${t.flagSector}`:"";M.textContent!==E&&(M.textContent=E)}const v=this.els["h-air"];if(v){const T=Math.max(0,Math.min(1,t.tow)),_=Math.max(0,Math.min(1,t.dirtyAir)),A=this.els["h-air-tow"],I=this.els["h-air-dirty"];A&&(A.style.width=`${Math.round(T*50)}%`),I&&(I.style.width=`${Math.round(_*50)}%`),v.classList.toggle("active",Math.max(T,_)>.06),v.classList.toggle("tow",T>_+.06),v.classList.toggle("dirty",_>T+.06);const y=this.els["h-air-label"];if(y){const E=_>T+.06?`DIRTY AIR ${Math.round(_*100)}%`:T>_+.06?`SLIPSTREAM ${Math.round(T*100)}%`:T>.06?"IN THE WAKE":"CLEAN AIR";y.textContent!==E&&(y.textContent=E)}}const b=this.els["h-countdown"];if(b){const T=t.phase==="countdown";if(b.classList.toggle("hidden",!T),T){const _=t.countdown>0?String(Math.ceil(t.countdown)):"GO";_!==this.lastCount&&(b.textContent=_,this.lastCount=_,b.classList.remove("pop"),b.offsetWidth,b.classList.add("pop"))}else this.lastCount=""}this.lightsHost?.classList.toggle("hidden",t.phase!=="countdown"),this.lights.forEach((T,_)=>{T.classList.toggle("on",t.phase==="countdown"&&_<t.lightsOn)});const P=this.els["h-extra"];P&&(P.textContent=t.offTrack?"OFF TRACK":t.penalty>0?`PENALTY +${t.penalty}S`:t.message||this.extraBase),this.minimap.draw(t.cars)}}function gn(s,t=s){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function bn(s){const t=s.getContext("2d");if(!t)throw new Error("2D canvas unavailable");return t.imageSmoothingEnabled=!1,t}function ta(s){let t=s>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function xn(s,t=!0){const e=new Js(s);return e.magFilter=Te,e.minFilter=Te,e.generateMipmaps=!1,e.colorSpace=Tn,t&&(e.wrapS=ss,e.wrapT=ss),e.needsUpdate=!0,e}function oy(s){const t=gn(64),e=bn(t),n=ta(s?991:17);e.fillStyle=s?"#23262f":"#3d3d47",e.fillRect(0,0,64,64);for(let i=0;i<2200;i++){const a=Math.floor(n()*64),o=Math.floor(n()*64);n()<.5?e.fillStyle=s?"rgba(10,12,18,0.55)":"rgba(20,20,26,0.5)":e.fillStyle=s?"rgba(90,110,140,0.22)":"rgba(150,150,164,0.28)",e.fillRect(a,o,1,1)}for(let i=0;i<14;i++){const a=Math.floor(n()*64),o=Math.floor(n()*64),r=2+Math.floor(n()*4),l=2+Math.floor(n()*4);e.fillStyle=s?"rgba(70,86,112,0.20)":"rgba(120,120,132,0.18)",e.fillRect(a,o,r,l)}if(s)for(let i=0;i<10;i++){const a=Math.floor(n()*64);e.fillStyle="rgba(140,180,220,0.18)",e.fillRect(0,a,64,1)}return e.fillStyle=s?"rgba(6,8,12,0.6)":"rgba(22,22,28,0.5)",e.fillRect(0,31,64,1),e.fillRect(31,0,1,64),xn(t)}function Bd(s){const t=gn(32),e=bn(t),n=ta(s?733:29);e.fillStyle=s?"#b08a50":"#35682f",e.fillRect(0,0,32,32);for(let i=0;i<620;i++){const a=Math.floor(n()*32),o=Math.floor(n()*32);if(s){const r=n();e.fillStyle=r<.4?"#c09a5c":r<.75?"#9c7843":"#cba869"}else{const r=n();e.fillStyle=r<.35?"#3f7b37":r<.7?"#2b5727":"#4b8d40"}e.fillRect(a,o,1,1)}for(let i=0;i<6;i++)e.fillStyle=s?"rgba(215,190,140,0.35)":"rgba(120,170,90,0.25)",e.fillRect(Math.floor(n()*30),Math.floor(n()*30),2,1);return xn(t)}const ry={redwhite:["#e02020","#f4f4f4","#3c1010"],bluewhite:["#1b52e0","#f4f4f4","#101d3c"],yellowblack:["#e8c11a","#1a1a1a","#3c3210"]};function ly(s){const t=gn(32,32),e=bn(t),[n,i,a]=ry[s];e.fillStyle=n,e.fillRect(0,0,32,16),e.fillStyle=i,e.fillRect(0,16,32,16),e.fillStyle=a,e.fillRect(0,15,32,1),e.fillRect(0,31,32,1);const o=ta(51);for(let r=0;r<120;r++)e.fillStyle=o()<.5?"rgba(0,0,0,0.14)":"rgba(255,255,255,0.14)",e.fillRect(Math.floor(o()*32),Math.floor(o()*32),1,1);return xn(t)}function cy(){const s=gn(32,32),t=bn(s);for(let e=0;e<8;e++)for(let n=0;n<8;n++)t.fillStyle=(e+n)%2===0?"#f2f2f2":"#15151b",t.fillRect(e*4,n*4,4,4);return xn(s)}function hy(){const s=gn(64,24),t=bn(s),e=ta(404);t.fillStyle="#1a1f2a",t.fillRect(0,0,64,24),t.fillStyle="#2a3242";for(let i=0;i<64;i+=8)t.fillRect(i,0,1,24);const n=["#ff5f6d","#ffd166","#5ee0c0","#6ea8ff","#ffffff","#ff9f43","#c084fc"];for(let i=0;i<260;i++)t.fillStyle=n[Math.floor(e()*n.length)],t.globalAlpha=.65+e()*.35,t.fillRect(Math.floor(e()*64),Math.floor(e()*22),1+Math.floor(e()*2),2);return t.globalAlpha=1,xn(s)}const Gd=["PIXEL","TURBO","APEX","NITRO","OCTANE","GRID","VOLT","DRIFT"];function Hd(s=1){const t=gn(64,32),e=bn(t),n=ta(s*977+13),i=["#ff3355","#1e6bff","#ffd23f","#22d3a5","#f97316","#f5f5fa"],a=i[Math.floor(n()*i.length)];e.fillStyle=a,e.fillRect(0,0,64,32),e.fillStyle="rgba(0,0,0,0.25)",e.fillRect(0,28,64,4);const o=a==="#ffd23f"||a==="#f5f5fa"?"#101018":"#ffffff";return e.fillStyle=o,e.font="bold 14px monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(Gd[Math.floor(n()*Gd.length)],32,15),e.fillStyle="rgba(255,255,255,0.55)",e.fillRect(3,3,6,2),xn(t)}function dy(){const s=gn(64,28),t=bn(s);return t.fillStyle="#0b1220",t.fillRect(0,0,64,28),t.fillStyle="#22d47a",t.fillRect(0,0,64,4),t.fillRect(0,24,64,4),t.font="bold 16px monospace",t.textAlign="center",t.textBaseline="middle",t.fillText("DRS",32,14),xn(s)}function uy(){const s=gn(32,32),t=bn(s);t.fillStyle="#e6ecf5",t.fillRect(0,0,32,32),t.fillStyle="#2159c9";for(let e=-32;e<64;e+=16)t.beginPath(),t.moveTo(e,32),t.lineTo(e+8,32),t.lineTo(e+24,0),t.lineTo(e+16,0),t.closePath(),t.fill();return t.fillStyle="#c33",t.fillRect(0,0,32,3),t.fillRect(0,29,32,3),xn(s)}function Vd(){const s=gn(32),t=bn(s),e=ta(88);t.fillStyle="#9a9aa6",t.fillRect(0,0,32,32);for(let n=0;n<500;n++)t.fillStyle=e()<.5?"rgba(70,70,80,0.25)":"rgba(210,210,220,0.25)",t.fillRect(Math.floor(e()*32),Math.floor(e()*32),1,1);return t.fillStyle="rgba(60,60,70,0.5)",t.fillRect(0,15,32,1),t.fillRect(15,0,1,32),xn(s)}function fy(){const s=gn(64,64),t=bn(s);t.clearRect(0,0,64,64),t.fillStyle="rgba(255,255,255,0.10)",t.fillRect(0,0,64,64),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=4,t.strokeRect(5,5,54,54),t.fillStyle="rgba(255,255,255,0.9)",t.fillRect(28,8,8,8);const e=xn(s,!1);return e.wrapS=e.wrapT=pi,e}function Wd(s){const t=gn(64),e=bn(t);e.fillStyle=s.primary,e.fillRect(0,0,64,64);const n=s.secondary,i=s.accent;if(s.pattern==="stripes")e.fillStyle=n,e.fillRect(0,0,14,64),e.fillRect(50,0,14,64),e.fillStyle=i,e.fillRect(16,0,4,64),e.fillRect(44,0,4,64),e.fillStyle="rgba(255,255,255,0.55)",e.fillRect(30,0,2,64);else if(s.pattern==="swoop")e.fillStyle=n,e.beginPath(),e.moveTo(0,36),e.quadraticCurveTo(26,6,64,22),e.lineTo(64,64),e.lineTo(0,64),e.closePath(),e.fill(),e.strokeStyle=i,e.lineWidth=3,e.beginPath(),e.moveTo(0,32),e.quadraticCurveTo(26,3,64,18),e.stroke(),e.fillStyle=i,e.fillRect(0,46,64,3);else if(s.pattern==="twotone")e.fillStyle=n,e.beginPath(),e.moveTo(0,0),e.lineTo(64,0),e.lineTo(64,30),e.lineTo(0,52),e.closePath(),e.fill(),e.fillStyle=i,e.beginPath(),e.moveTo(0,52),e.lineTo(64,30),e.lineTo(64,36),e.lineTo(0,58),e.closePath(),e.fill();else{e.fillStyle=n;for(let o=8;o<64;o+=16)for(let r=4;r<64;r+=16)e.fillRect(r,o,10,8);e.fillStyle=i,e.fillRect(4,0,56,4),e.fillRect(30,4,4,58)}e.fillStyle="rgba(0,0,0,0.35)";for(let o=12;o<60;o+=10)e.fillRect(4,o,2,4);return e.fillStyle="rgba(255,255,255,0.18)",e.fillRect(0,3,64,1),e.fillRect(0,60,64,1),xn(t)}function qd(s,t="#ffffff"){const e=gn(32),n=bn(e);return n.clearRect(0,0,32,32),n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(2,6,28,20),n.fillStyle=t,n.font="bold 19px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(s.slice(0,2),16,17),xn(e,!1)}function py(s,t){const e=gn(32,64),n=bn(e);n.clearRect(0,0,32,64),n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(0,0,32,64),n.strokeStyle="rgba(245,245,250,0.95)",n.lineWidth=3,n.strokeRect(3,3,26,58),n.fillStyle=s,n.fillRect(6,6,20,12),n.fillStyle="#0a0d14",n.font="bold 11px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(t,16,12.5),n.fillStyle="rgba(10,12,18,0.22)",n.fillRect(9,40,4,18),n.fillRect(19,40,4,18);const i=xn(e,!1);return i.wrapS=i.wrapT=pi,i}function my(){const s=gn(4,16),t=bn(s);return t.clearRect(0,0,4,16),t.fillStyle="rgba(200,225,255,0.85)",t.fillRect(1,0,2,16),xn(s,!1)}const vl=.35,$d=.41;function Wo(s){const t=new Zt,e=new Zt;t.add(e);let n=Wd(s);const i=new vt({map:n,flatShading:!0,shininess:60,specular:5592422}),a=new vt({color:s.secondary,flatShading:!0}),o=new vt({color:s.accent,flatShading:!0,emissive:new Wt(s.accent).multiplyScalar(.18)}),r=new vt({color:1315866,flatShading:!0}),l=new vt({color:2302764,flatShading:!0,shininess:40}),c=new vt({color:1315864,flatShading:!0,shininess:8}),d=new vt({color:s.accent,flatShading:!0,emissive:new Wt(s.accent).multiplyScalar(.25)}),u=new vt({color:15790325,flatShading:!0}),f=new vt({color:1778736,flatShading:!0,shininess:100}),h=[i,a,o,r,l,c,d,u,f],m=[],x=(N,V,$,W)=>{m.push(N);const J=new G(N,V);return J.position.set(...$),W&&J.rotation.set(...W),e.add(J),J};x(new _t(1.55,.1,4.4),l,[0,.3,-.1]),x(new _t(.95,.42,2.4),i,[0,.57,.2]),x(new _t(.5,.28,1.55),i,[0,.55,1.85]),x(new In(.24,.62,4),a,[0,.52,2.72],[Math.PI/2,Math.PI/4,0]),x(new _t(2,.06,.52),l,[0,.24,2.3]),x(new _t(1.78,.05,.28),o,[0,.33,2.52]),x(new _t(.06,.32,.66),o,[.97,.28,2.4]),x(new _t(.06,.32,.66),o,[-.97,.28,2.4]),x(new _t(.46,.4,1.6),i,[.63,.55,-.1]),x(new _t(.46,.4,1.6),i,[-.63,.55,-.1]),x(new _t(.4,.28,.16),r,[.63,.6,.72]),x(new _t(.4,.28,.16),r,[-.63,.6,.72]),x(new _t(.56,.5,1.6),i,[0,.74,-.95]),x(new _t(.4,.3,.44),r,[0,1.02,-.36]),x(new _t(.06,.34,1.05),o,[0,1.06,-1.35]);const p=new $n(.38,.05,4,10,Math.PI*1.4);x(p,l,[0,1.02,.12],[-Math.PI/2,0,.5]),x(new _t(.07,.34,.07),l,[0,.86,.58]),x(new _t(.6,.18,.55),r,[0,.82,.28]),x(new vi(.235,8,5),u,[0,.94,.3]),x(new _t(.28,.08,.14),f,[0,.96,.49]),x(new _t(1.42,.06,.44),a,[0,1.18,-2]),x(new _t(1.3,.05,.26),o,[0,1.3,-1.98]),x(new _t(.05,.52,.56),i,[.72,1.05,-2]),x(new _t(.05,.52,.56),i,[-.72,1.05,-2]),x(new _t(1.05,.05,.24),l,[0,.66,-2.06]),x(new _t(1.15,.18,.4),r,[0,.32,-2.24]),x(new _t(.12,.06,.06),o,[.34,.94,.62]),x(new _t(.12,.06,.06),o,[-.34,.94,.62]);let g=qd(s.number);const M=new ve({map:g,transparent:!0,depthWrite:!1});h.push(M);const v=new Le(.34,.34);m.push(v);for(const N of[1,-1]){const V=new G(v,M);V.position.set(N*.285,.82,-.9),V.rotation.y=N*Math.PI*.5,e.add(V)}const b=[],P=[],T=(N,V,$,W,J)=>{const X=new Zt;X.position.set(N,$,V),t.add(X);const ct=new Zt;X.add(ct);const ut=new _e($,$,W,10);m.push(ut);const ft=new G(ut,c);ft.rotation.z=Math.PI/2,ct.add(ft);const $t=new _e($*.56,$*.56,W+.02,8);m.push($t);const Yt=new G($t,d);Yt.rotation.z=Math.PI/2,ct.add(Yt),J&&b.push(X),P.push(ct)};T(.88,1.55,vl,.32,!0),T(-.88,1.55,vl,.32,!0),T(.9,-1.6,$d,.44,!1),T(-.9,-1.6,$d,.44,!1);for(const N of[1,-1])x(new _t(.4,.04,.04),l,[N*.66,.42,1.55],[0,0,N*.2]),x(new _t(.4,.04,.04),l,[N*.66,.42,-1.6],[0,0,N*.2]);const _=(()=>{const N=document.createElement("canvas");N.width=N.height=32;const V=N.getContext("2d"),$=V.createRadialGradient(16,16,2,16,16,16);$.addColorStop(0,"rgba(0,0,0,0.55)"),$.addColorStop(1,"rgba(0,0,0,0)"),V.fillStyle=$,V.fillRect(0,0,32,32);const W=new Js(N);return W.magFilter=Te,W.minFilter=Te,W.generateMipmaps=!1,W})(),A=new ve({map:_,transparent:!0,depthWrite:!1}),I=new Le(3.2,6.2);m.push(I);const y=new G(I,A);return y.rotation.x=-Math.PI/2,y.position.y=.03,t.add(y),{group:t,frontSteer:b,wheelSpins:P,setLivery:N=>{n.dispose(),n=Wd(N),i.map=n,i.needsUpdate=!0,a.color.set(N.secondary),o.color.set(N.accent),o.emissive.set(N.accent).multiplyScalar(.18),d.color.set(N.accent),d.emissive.set(N.accent).multiplyScalar(.25),g.dispose(),g=qd(N.number),M.map=g,M.needsUpdate=!0},setGhost:N=>{for(const V of h)V.transparent=N,V.opacity=N?.35:1,V.depthWrite=!N,V.needsUpdate=!0;y.visible=!N},wheelRadius:vl,dispose(){for(const N of m)N.dispose();for(const N of h)N.dispose();i.map?.dispose(),M.map?.dispose(),M.dispose(),A.dispose(),_.dispose()}}}class gy{scene=new dr;camera;car;turntable=new Zt;time=0;autoRotate=!0;zoom=1;dragging=!1;lastPointerX=0;basePos=new C(4.6,2.9,7.6);lookTarget=new C(0,.85,0);constructor(t){this.scene.background=new Wt(461588),this.camera=new pn(48,16/9,.1,120),this.camera.position.copy(this.basePos),this.camera.lookAt(this.lookTarget);const e=new nh(8300799,658968,1.1);this.scene.add(e),this.scene.add(new lf(3359846,.9));const n=new Gs(16770760,2.2);n.position.set(6,9,5),this.scene.add(n);const i=new Gs(3532799,1.6);i.position.set(-7,4,-6),this.scene.add(i);const a=new Gs(16727425,1.2);a.position.set(3,2,-8),this.scene.add(a);const o=gn(64),r=o.getContext("2d");r.fillStyle="#0b1220",r.fillRect(0,0,64,64),r.strokeStyle="rgba(53,231,255,0.35)",r.lineWidth=1,r.strokeRect(.5,.5,63,63),r.strokeStyle="rgba(53,231,255,0.1)";for(let g=16;g<64;g+=16)r.beginPath(),r.moveTo(g,0),r.lineTo(g,64),r.stroke(),r.beginPath(),r.moveTo(0,g),r.lineTo(64,g),r.stroke();const l=xn(o);l.repeat.set(24,24);const c=new G(new Le(60,60),new vt({map:l,color:8366280}));c.rotation.x=-Math.PI/2,c.position.y=-.02,this.scene.add(c);const d=new G(new _e(4.6,5,.36,24),new vt({color:1252396,flatShading:!0,shininess:60}));d.position.y=.05,this.scene.add(d);const u=new G(new $n(4.7,.07,4,28),new ve({color:3532799}));u.rotation.x=-Math.PI/2,u.position.y=.25,this.scene.add(u),[3532799,16727425,10354524].forEach((g,M)=>{const v=new G(new _t(.16,9,.16),new ve({color:g}));v.position.set(-9+M*9,4.2,-10),this.scene.add(v)}),this.car=Wo(t),this.car.group.scale.setScalar(1.75),this.car.group.position.y=.15,this.turntable.add(this.car.group),this.scene.add(this.turntable),this.turntable.rotation.y=-.6;const h=document.createElement("canvas");h.width=256,h.height=64;const m=h.getContext("2d");m.fillStyle="#070b14",m.fillRect(0,0,256,64),m.fillStyle="#35e7ff",m.font="bold 30px monospace",m.textAlign="center",m.textBaseline="middle",m.fillText("APEX PIXELS F1",128,34);const x=new Js(h);x.magFilter=Te,x.minFilter=Te,x.generateMipmaps=!1;const p=new G(new Le(11,2.75),new ve({map:x}));p.position.set(0,3.3,-11),this.scene.add(p)}setLivery(t){this.car.setLivery(t)}setAutoRotate(t){this.autoRotate=t}get isAutoRotating(){return this.autoRotate}setZoom(t){this.zoom=Math.max(.55,Math.min(1.8,t));const e=this.basePos.clone().sub(this.lookTarget).multiplyScalar(this.zoom);this.camera.position.copy(this.lookTarget).add(e),this.camera.lookAt(this.lookTarget)}zoomBy(t){this.setZoom(this.zoom+t)}rotateBy(t){this.turntable.rotation.y+=t}attachControls(t,e){t.addEventListener("pointerdown",i=>{if(!(!e()||i.button>0)){this.dragging=!0,this.lastPointerX=i.clientX;try{t.setPointerCapture(i.pointerId)}catch{}}}),t.addEventListener("pointermove",i=>{if(!this.dragging||!e())return;const a=i.clientX-this.lastPointerX;this.lastPointerX=i.clientX,this.rotateBy(a*.012)});const n=()=>{this.dragging=!1};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",i=>{e()&&(i.preventDefault(),this.zoomBy(i.deltaY>0?.12:-.12))},{passive:!1})}update(t){this.time+=t,this.autoRotate&&!this.dragging&&(this.turntable.rotation.y+=t*.4),this.turntable.position.y=Math.sin(this.time*.8)*.015}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}}const xy=2.8,vy=8.5,yy=24,Xd=55,by=.86;function _y(s,t){const e=s.count;if(e<2||s.length<=0||s.spacing<=0)return[];const n=new Float64Array(e);for(let d=0;d<e;d++){const u=Math.abs(s.sample(d).curvature),f=u>1e-5?Math.sqrt(9.81*xy/u):Xd;n[d]=Math.max(yy,Math.min(Xd,f))*by}for(let d=0;d<2;d++)for(let u=e-1;u>=0;u--){const f=(u+1)%e,h=Math.sqrt(n[f]*n[f]+2*vy*s.spacing);n[u]=Math.min(n[u],h)}const i=new Float64Array(e+1);for(let d=0;d<e;d++){const u=(d+1)%e,f=Math.max(1,(n[d]+n[u])*.5);i[d+1]=i[d]+s.spacing/f}const a=i[e],o=typeof t=="number"&&Number.isFinite(t)&&t>0?t/a:1,r=Math.max(1,Math.floor(e/1600)),l=[];for(let d=0;d<e;d+=r){const u=s.sample(d);l.push({t:i[d]*o,x:u.pos.x,y:u.pos.y,z:u.pos.z,yaw:s.yawAt(d)})}const c=s.sample(0);return l.push({t:a*o,x:c.pos.x,y:c.pos.y,z:c.pos.z,yaw:s.yawAt(0)}),l}const My={daylight:{id:"daylight",name:"Daylight GP",sky:7976680,fog:10472426,fogDensity:.0016,hemiSky:12575999,hemiGround:4872762,hemiIntensity:1.05,sunColor:16774102,sunIntensity:2.1,sunPos:[180,260,120],ambient:8425640,ambientIntensity:.5,ground:"grass",wet:!1,grip:1,lights:!1,rain:!1,kerbGlow:0,sunDisc:16774084},sunset:{id:"sunset",name:"Sunset Desert",sky:15764043,fog:14252626,fogDensity:.0021,hemiSky:16757370,hemiGround:6964006,hemiIntensity:.9,sunColor:16761466,sunIntensity:2.3,sunPos:[-260,110,-160],ambient:11037258,ambientIntensity:.55,ground:"sand",wet:!1,grip:1,lights:!1,rain:!1,kerbGlow:.05,sunDisc:16767392},night:{id:"night",name:"Night Street",sky:593182,fog:857128,fogDensity:.0032,hemiSky:3361402,hemiGround:658968,hemiIntensity:.7,sunColor:10467583,sunIntensity:.7,sunPos:[-120,220,90],ambient:2767462,ambientIntensity:.6,ground:"grass",wet:!1,grip:1,lights:!0,rain:!1,kerbGlow:.55,sunDisc:14674175},wet:{id:"wet",name:"Wet Rain",sky:5925500,fog:6583434,fogDensity:.0042,hemiSky:11058383,hemiGround:3358794,hemiIntensity:1,sunColor:14082798,sunIntensity:.85,sunPos:[60,180,40],ambient:8031908,ambientIntensity:.7,ground:"grass",wet:!0,grip:.78,lights:!1,rain:!0,kerbGlow:.08,sunDisc:13622246}};function Sy(){const t=new Float32Array(4200),e=new Float32Array(1400);for(let r=0;r<1400;r++)t[r*3]=(Math.random()-.5)*90,t[r*3+1]=Math.random()*45,t[r*3+2]=(Math.random()-.5)*90,e[r]=26+Math.random()*22;const n=new Ie;n.setAttribute("position",new yn(t,3));const i=new of({map:my(),color:13624575,size:.55,sizeAttenuation:!0,transparent:!0,opacity:.6,depthWrite:!1,alphaTest:.02}),a=new gx(n,i);a.frustumCulled=!1;const o=new C;return{object:a,setIntensity(r){const l=Math.max(0,Math.min(1,r));i.opacity=.62*l,a.visible=l>.02},update(r,l){o.copy(l.position);for(let c=0;c<1400;c++)t[c*3+1]-=e[c]*r,t[c*3]+=r*5,t[c*3+1]<-2&&(t[c*3+1]=42+Math.random()*12,t[c*3]=(Math.random()-.5)*90,t[c*3+2]=(Math.random()-.5)*90);n.attributes.position.needsUpdate=!0,a.position.set(o.x,o.y-12,o.z)},dispose(){n.dispose(),i.map?.dispose(),i.dispose()}}}function Ey(s){const t=new vi(1200,16,10),e=[],n=new Wt(s.sky),i=new Wt(s.fog),a=t.attributes.position,o=new Wt;for(let c=0;c<a.count;c++){const d=a.getY(c)/1200,u=de.clamp(d*.5+.55,0,1);o.copy(i).lerp(n,u),e.push(o.r,o.g,o.b)}t.setAttribute("color",new te(e,3));const r=new ve({vertexColors:!0,side:mn,fog:!1,depthWrite:!1}),l=new G(t,r);return l.frustumCulled=!1,l.renderOrder=-10,l}class wy{elapsed=0;rainChance;rainAt;rainDuration;mode;constructor(t="dynamic",e=1){if(this.mode=t,t==="dynamic"){let n=(Math.abs(Math.trunc(e))||1)>>>0;const i=()=>{n+=1831565813;let a=n;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};this.rainChance=Math.round(10+i()*80),this.rainAt=this.rainChance>=28?45+i()*150:null,this.rainDuration=65+i()*115}else this.rainChance=t==="wet"?100:0,this.rainAt=t==="wet"?0:null,this.rainDuration=0}advance(t){return Number.isFinite(t)&&t>0&&this.mode!=="dry"&&this.mode!=="wet"&&(this.elapsed+=t),this.snapshot()}snapshot(){if(this.mode==="dry")return{condition:"dry",wetness:0,rainIntensity:0,rainChance:0,etaSeconds:null};if(this.mode==="wet")return{condition:"rain",wetness:1,rainIntensity:.65,rainChance:100,etaSeconds:0};if(this.rainAt===null)return{condition:"dry",wetness:0,rainIntensity:0,rainChance:this.rainChance,etaSeconds:null};const t=this.rainAt+this.rainDuration;if(this.elapsed<this.rainAt)return{condition:"dry",wetness:0,rainIntensity:0,rainChance:this.rainChance,etaSeconds:Math.ceil(this.rainAt-this.elapsed)};if(this.elapsed<t){const n=Math.min(1,(this.elapsed-this.rainAt)/24),i=.25+n*.75,a=Math.min(1,n*.92);return{condition:i<.58?"drizzle":"rain",wetness:a,rainIntensity:i,rainChance:this.rainChance,etaSeconds:0}}const e=Math.max(0,1-(this.elapsed-t)/135);return{condition:e>.02?"clearing":"dry",wetness:e*.92,rainIntensity:0,rainChance:this.rainChance,etaSeconds:null}}}const Yd=6.4;function Ty(s,t,e,n,i,a,o,r,l=1e-9){const c=e-s,d=n-t,u=o-i,f=r-a,h=c*f-d*u,m=Math.max(1e-12,Math.hypot(c,d)*Math.hypot(u,f));if(Math.abs(h)<=l*m)return null;const x=i-s,p=a-t,g=(x*f-p*u)/h,M=(x*d-p*c)/h,v=1e-7;return g<-v||g>1+v||M<-v||M>1+v?null:{t:Math.max(0,Math.min(1,g)),u:Math.max(0,Math.min(1,M)),x:s+c*g,z:t+d*g}}function Ay(s,t,e={}){const n=s.length;if(n<4)return[];const i=Math.max(2,Math.ceil((e.minGapMetres??24)/Math.max(.5,t))),a=e.mergeRadius??4,o=a*a,r=e.maxCrossings??64,l=[];for(let u=0;u<n;u++){const f=s[u],h=s[(u+1)%n],m=Math.min(f.x,h.x),x=Math.max(f.x,h.x),p=Math.min(f.z,h.z),g=Math.max(f.z,h.z);for(let M=u+i;M<n;M++){if(n-(M-u)<i)continue;const v=s[M],b=s[(M+1)%n];if(Math.max(v.x,b.x)<m||Math.min(v.x,b.x)>x||Math.max(v.z,b.z)<p||Math.min(v.z,b.z)>g)continue;const P=Ty(f.x,f.z,h.x,h.z,v.x,v.z,b.x,b.z);P&&l.push({i:u,j:M,t:P.t,u:P.u,x:P.x,z:P.z})}}l.sort((u,f)=>u.i-f.i||u.j-f.j);const c=[],d=(u,f)=>{const h=Math.abs(f-u);return Math.min(h,n-h)};for(const u of l){let f=!1;for(const h of c){const m=Math.min(Math.abs(h.j-u.j),n-Math.abs(h.j-u.j))<=3&&Math.min(Math.abs(h.i-u.i),n-Math.abs(h.i-u.i))<=3,x=h.x-u.x,p=h.z-u.z;if(m||x*x+p*p<=o){const g=d(u.i,u.j);g>h.separation&&(h.i=u.i,h.j=u.j,h.x=u.x,h.z=u.z,h.separation=g),f=!0;break}}if(!f&&(c.push({i:u.i,j:u.j,x:u.x,z:u.z,separation:d(u.i,u.j)}),c.length>=r))break}return c.map(u=>({index:u.j,lower:u.i,x:u.x,z:u.z}))}function Ry(s){return s<45?0:s<90?3:s<160?4.5:s<260?6:7.5}const Py=new C(0,1,0),Cy=-.45,Di=-.92,Ly=.35;class Mf{curve;samples=[];count;length;halfWidth;spacing;bridges=[];corners;drsZones;bankSlopes;baseHeights;bridgeRaised;terrainRadius;terrainSamples=[];terrainBins=new Map;terrainCell=64;constructor(t,e,n=0,i=2,a=[],o=[]){t.length;const r=o.length>=2?o:null;this.curve=new vx(t.map(b=>new C(b.x,0,b.z)),!0,"catmullrom",.5);const l=this.curve.getLength();this.length=l,this.halfWidth=e;const c=Math.max(240,Math.min(1600,Math.round(l/2.6)));this.count=c,this.spacing=l/c;const u=this.curve.getSpacedPoints(c).slice(0,c),f=new Float32Array(c),h=new Float32Array(c),m=new Uint8Array(c);for(let b=0;b<c;b++){const P=b/c;f[b]=r?Iy(r,P):n*Math.sin(P*Math.PI*2*i),h[b]=f[b]}const x=Math.max(10,Math.min(70,Math.round(80/this.spacing))),p=Ay(u,this.spacing,{minGapMetres:24,maxCrossings:8});for(const b of p){const P={index:this.wrap(b.index),lower:this.wrap(b.lower),ramp:x,height:Yd};this.bridges.push(P);for(let T=-x;T<=x;T++){const _=Math.min(1,Math.abs(T)/x),A=.5+.5*Math.cos(Math.PI*_),I=this.wrap(P.index+T);f[I]+=Yd*A,A>.08&&(m[I]=1)}}let g=1/0;for(let b=0;b<c;b++)g=Math.min(g,f[b]);const M=Math.max(0,Cy-g);if(M>0)for(let b=0;b<c;b++)f[b]+=M,h[b]+=M;this.baseHeights=h,this.bridgeRaised=m;let v=-1/0;for(let b=0;b<c;b++)v=Math.max(v,h[b]);this.terrainRadius=Math.max(125,100+(v-Di)*4);for(let b=0;b<c;b++){const P={x:u[b].x,z:u[b].z,y:h[b]},T=this.terrainSamples.length;this.terrainSamples.push(P);const _=this.terrainBinKey(Math.floor(P.x/this.terrainCell),Math.floor(P.z/this.terrainCell));let A=this.terrainBins.get(_);A||(A={indices:[]},this.terrainBins.set(_,A)),A.indices.push(T)}for(let b=0;b<c;b++){const P=u[b].clone();P.y=f[b];const T=(b-1+c)%c,_=(b+1)%c,A=u[T],I=u[_],y=new C(I.x-A.x,f[_]-f[T],I.z-A.z).normalize(),E=new C().crossVectors(y,Py).normalize();this.samples.push({pos:P,tangent:y,right:E,curvature:0,dist:b*this.spacing})}for(let b=0;b<c;b++){const P=this.samples[(b-3+c)%c].tangent,T=this.samples[(b+3)%c].tangent,_=P.x*T.z-P.z*T.x,A=Math.max(-1,Math.min(1,P.dot(T))),I=Math.atan2(_,A);this.samples[b].curvature=I/(this.spacing*6)}this.corners=Uy(this.samples,this.spacing),this.bankSlopes=new Float32Array(c);for(let b=0;b<this.corners.length;b++){const P=this.corners[b],T=Math.max(0,Math.min(12,a[b]??Ry(P.radius)));if(T<.25)continue;const _=P.dir>0?-1:1,A=Math.tan(T*Math.PI/180)*_,I=(P.end-P.start+c)%c,y=Math.max(2,Math.min(Math.round(30/this.spacing),Math.floor(Math.max(6,I)/2)));for(let E=-y;E<=I+y;E++){const B=Math.max(0,Math.min(1,(E+y)/y,(I+y-E)/y)),N=B*B*(3-2*B),V=this.wrap(P.start+E),$=A*N;Math.abs($)>Math.abs(this.bankSlopes[V])&&(this.bankSlopes[V]=$)}}this.drsZones=ky(this.samples,this.corners,this.spacing)}wrap(t){return(t%this.count+this.count)%this.count}isBridgeRaised(t){return this.bridgeRaised[this.wrap(t)]===1}terrainBinKey(t,e){return(t+4096)*8192+(e+4096)}terrainY(t,e){const n=this.terrainCell,i=Math.floor(t/n),a=Math.floor(e/n),o=this.terrainRadius,r=Math.min(12,Math.ceil(o/n)+1);let l=1/0,c=null;for(let x=-r;x<=r;x++)for(let p=-r;p<=r;p++){const g=this.terrainBins.get(this.terrainBinKey(i+x,a+p));if(g)for(const M of g.indices){const v=this.terrainSamples[M],b=v.x-t,P=v.z-e,T=b*b+P*P;T<l&&(l=T,c=v)}}if(!c)return Di;const d=Math.sqrt(l);if(d>=o)return Di;const u=this.halfWidth+3,f=Math.max(Di,c.y-Ly);if(d<=u)return f;const h=Math.min(1,Math.max(0,(d-u)/Math.max(1,o-u))),m=1-h*h*(3-2*h);return Di+(f-Di)*m}slopeAt(t){const e=this.sample(t).tangent,n=Math.hypot(e.x,e.z);return n>1e-6?e.y/n:0}roadPitch(t,e){const i=this.sample(t).tangent,a=Math.hypot(i.x,i.z);if(a<1e-5)return 0;const o=i.y/a,r=Math.cos(e-Math.atan2(i.x,i.z));return Math.atan(o*r)}bankHeight(t,e){return this.bankSlopes[this.wrap(t)]*de.clamp(e,-this.halfWidth,this.halfWidth)}bankAngleAt(t){return Math.atan(this.bankSlopes[this.wrap(t)])}sample(t){return this.samples[this.wrap(t)]}offsetPoint(t,e,n=0){const i=this.sample(t);return new C(i.pos.x+i.right.x*e,i.pos.y+n,i.pos.z+i.right.z*e)}yawAt(t){const e=this.sample(t).tangent;return Math.atan2(e.x,e.z)}nearest(t,e=-1){let n=-1,i=1/0,a=1/0;const o=c=>{const d=this.wrap(c),u=this.samples[d].pos,f=t.x-u.x,h=t.y-u.y,m=t.z-u.z,x=f*f+h*h+m*m;x<i&&(i=x,a=Math.abs(h),n=d)};if(e>=0){for(let c=-30;c<=30;c++)o(e+c);(i>3600||this.bridges.length>0&&a>2.5)&&(n=-1,i=1/0,a=1/0)}if(n<0)for(let c=0;c<this.count;c++)o(c);const r=this.samples[n],l=(t.x-r.pos.x)*r.right.x+(t.z-r.pos.z)*r.right.z;return{index:n,lateral:l,distSq:i}}distTo(t,e){let n=e-t;return n>this.count/2&&(n-=this.count),n<-this.count/2&&(n+=this.count),n*this.spacing}pointAtDist(t){const n=(t%this.length+this.length)%this.length/this.spacing,i=Math.floor(n)%this.count,a=(i+1)%this.count,o=n-Math.floor(n);return new C().lerpVectors(this.samples[i].pos,this.samples[a].pos,o)}bounds(){let t=1/0,e=-1/0,n=1/0,i=-1/0;for(const a of this.samples)t=Math.min(t,a.pos.x),e=Math.max(e,a.pos.x),n=Math.min(n,a.pos.z),i=Math.max(i,a.pos.z);return{minX:t,maxX:e,minZ:n,maxZ:i}}}function Iy(s,t){const e=s.length;if(e===0)return 0;if(e===1)return s[0];const i=(t%1+1)%1*e,a=Math.floor(i)%e,o=(a+1)%e,r=i-Math.floor(i),l=e>32?r:r*r*(3-2*r);return s[a]+(s[o]-s[a])*l}const jd=new WeakMap,os=.5;function fn(s,t,e,n,i=.3){const a=s.wrap(e);let o=Number.isFinite(t)?t*.5-i*.5:1/0;const r=s.samples[a].curvature;return r*n>1e-6&&(o=Math.min(o,1/Math.abs(r)-.75)),o}function Hn(s,t,e,n=.3,i=1/0){const a=Math.min(Number.isFinite(s)?s*.5-n*.5:1/0,i);return Math.max(t,Math.min(e,a))}function pr(s,t,e=t+9.2,n=1/0){const i=Math.min(Number.isFinite(s)?s*.5-os*.5:1/0,n);return Math.max(t+.2,Math.min(e,i))}function Sf(s,t,e,n=1/0){const i=pr(s,t),a=Math.min(Number.isFinite(s)?s-t-.6:1/0,Number.isFinite(s)?s-i-os:1/0,n);return Math.max(t+.2,Math.min(e+2.4,a))}function Dy(s,t){if(!Number.isFinite(s))return t+22;const e=pr(s,t),n=s-e-os-.8;return Math.max(t+5.5,Math.min(t+22,n))}function Na(s,t=26){const e=jd.get(s),n=e?.get(t);if(n)return n;const i=s.count,a=Math.max(10,Math.round(t/s.spacing)),o=new Float32Array(i);for(let l=0;l<i;l++){const c=s.samples[l].pos;let d=1/0;for(let u=0;u<i;u++){const f=Math.abs(l-u);if(Math.min(f,i-f)<a)continue;const h=s.samples[u].pos,m=Math.hypot(c.x-h.x,c.z-h.z);m<d&&(d=m)}o[l]=d}const r=e??new Map;return r.set(t,o),e||jd.set(s,r),o}function Ny(s,t){const e=s.length,n=new Float32Array(e),i=Math.max(3,Math.min(22,Math.round(20/Math.max(.5,t)))),a=(i+1)*(i+1);for(let o=0;o<e;o++){let r=0;for(let l=-i;l<=i;l++){const c=i+1-Math.abs(l);r+=s[(o+l+e)%e].curvature*c}n[o]=r/a}return n}function Oy(s,t){const e=t.length;let n=s[0],i=-1;for(let a=s[0];a<=s[1];a++){const o=Math.abs(t[(a%e+e)%e]);o>i&&(i=o,n=a)}return(n%e+e)%e}function Uy(s,t){const e=s.length,n=Ny(s,t),i=.0042,a=.002,o=Math.max(8,Math.round(48/t)),r=Math.max(8,Math.round(38/t)),l=.22,c=[];let d=-1,u=0;for(let m=0;m<e;m++){const x=n[m],p=Math.abs(x),g=Math.sign(x);if(d<0){p>=i&&(d=m,u=g);continue}(p<a||g!==u&&p>=i)&&(c.push([d,m-1]),p>=i?(d=m,u=g):(d=-1,u=0))}if(d>=0&&c.push([d,e-1]),c.length>1&&c[0][0]===0&&c[c.length-1][1]===e-1){const m=c.shift(),x=c[c.length-1];c[c.length-1]=[x[0],m[1]+e]}const f=[];for(const m of c){const x=f[f.length-1];if(x&&m[0]-x[1]<=o){x[1]=m[1];continue}f.push([...m])}const h=[];for(const[m,x]of f){if(x-m+1<r)continue;const g=Oy([m,x],n),M=Math.abs(n[g]);if(M<i)continue;let v=0;for(let _=m;_<=x;_++)v+=Math.abs(n[(_%e+e)%e])*t;if(v<l)continue;const b=Math.sign(n[g])||1;let P=m,T=x;for(let _=0;_<e;_++){const A=n[((P-1)%e+e)%e];if(Math.sign(A)!==b||Math.abs(A)<M*.28)break;P--}for(let _=0;_<e;_++){const A=n[(T+1)%e];if(Math.sign(A)!==b||Math.abs(A)<M*.28)break;T++}if(h.push({apex:g,start:(P%e+e)%e,end:(T%e+e)%e,dir:b,radius:1/M}),h.length>=18)break}return h}function ky(s,t,e){const n=s.length;if(!t.length)return[];const i=[];for(let o=0;o<t.length;o++){const r=t[o].end,l=t[(o+1)%t.length],c=(l.start-r+n)%n;if(c*e<170)continue;let u=0;for(let h=0;h<c;h++)u+=Math.abs(s[(r+h)%n].curvature);if(u/c>.0026)continue;const f=Math.round(14/e);c<=f*2+4||i.push({start:(r+f)%n,end:(l.start-f+n)%n,from:o+1,to:(o+1)%t.length+1})}const a=o=>(o.end-o.start+n)%n;return i.sort((o,r)=>a(r)-a(o)).slice(0,3).sort((o,r)=>o.start-r.start)}function _a(s){for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s}function Ac(s,t=10){const e=[],n=new Set;for(let i=0;i<t;i++){const a=Math.floor(i/2),o=i%2,r=11+a*11+o*3,l=o===0?-3.2:3.2,c=((s.length-r)%s.length+s.length)%s.length;let d=s.wrap(Math.round(c/s.spacing));for(;n.has(d);)d=s.wrap(d-1);n.add(d);const u=s.sample(d);e.push({pos:new C(u.pos.x+u.right.x*l,u.pos.y,u.pos.z+u.right.z*l),yaw:Math.atan2(u.tangent.x,u.tangent.z),index:d})}return e}const Oi=80/3.6,Kd=2.1,ir=34,Oa=14,Ef=ir+4,yl=1.15,Zd=.55,wf=5,Rc=10,Qd=4;function Dn(s,t,e){return(t-s.entry+e)%e<s.span}function Tf(s,t,e){const n=(t-s.entry+e)%e;return n>=ir&&n<=s.span-Oa}function Pc(s,t,e){return(s.boxIndex+wf*t)%e}function Ma(s,t,e){const n=(s-e+t)%t;return n>t/2?n-t:n}const sr=Ef+(Rc-1)*wf+Oa+2;function ar(s,t){return t<=0?0:(s%t+t)%t}function Af(s){const{count:t,spacing:e,halfWidth:n,clearance:i,lapLength:a}=s;let o,r;s.pit?(o=Math.floor(ar(s.pit.entry,a)/e)%t,r=Math.floor(ar(s.pit.exit,a)/e)%t):(o=((s.defaultEntry??t-78)%t+t)%t,r=((s.defaultExit??24)%t+t)%t);let l=(r-o+t)%t;l===0&&(l=t),l<sr&&(l=sr);let c=1/0;for(let x=o;x<=o+l;x++)c=Math.min(c,i[(x%t+t)%t]);let d,u;if(s.pit){d=Math.max(n+1.5,s.pit.inner??n+2.2);const x=Math.max(n+6,c-n-2.5);u=Math.max(n+4,Math.min(s.pit.outer,x))}else u=Dy(c,n),d=n+2.2;const f=u-d,h=d+Math.min(3.6,f*.24),m=Math.min(u-.8,Math.max(h+3.6,u-3));return{entry:o,span:l,boxIndex:(o+Ef)%t,inner:d,outer:u,fastLane:h,serviceLane:m}}function Fy(s){const{pit:t,count:e,spacing:n,halfWidth:i,clearance:a,lapLength:o}=s,r=[],l=[],c=ar(t.entry,o),d=ar(t.exit,o),u=Math.floor(c/n)%e,h=(Math.floor(d/n)%e-u+e)%e;h<sr&&r.push(`Pit lane is too short (${h} samples, needs at least ${sr}). Move the exit further from the entry.`);const m=Math.max(i+1.5,t.inner??i+2.2);t.outer-m<3&&r.push("Pit lane is too narrow. Move the pit lane further outside the circuit."),t.outer<=i+3&&r.push("Pit lane needs to sit outside the track edge.");let x=1/0;for(let p=u;p<=u+Math.max(h,1);p++)x=Math.min(x,a[(p%e+e)%e]);if(t.outer>x-i-1.5&&r.push("Pit lane extends into the barrier or another part of the circuit."),t.outer<=0&&r.push("Pit lane cannot be on the inside of the circuit."),s.curvature&&h>0){let p=0;for(let g=0;g<Math.min(h,e);g++)p=Math.max(p,Math.abs(s.curvature((u+g)%e)));p>.012&&l.push("Pit lane passes through a tight corner.")}return{ok:r.length===0,errors:r,warnings:l}}const zy=Math.PI*2;function gi(s,t){return Math.hypot(t.x-s.x,t.z-s.z)}function Lt(s,t){return t<=0?0:(s%t+t)%t}function ni(s,t){const e=s.length,n=s[(t%e+e)%e],i=s[((t-1)%e+e)%e],a=s[((t+1)%e+e)%e],o=Math.max(1e-6,gi(i,n)),r=Math.max(1e-6,gi(n,a)),l=(n.x-i.x)/o,c=(n.z-i.z)/o,d=(a.x-n.x)/r,u=(a.z-n.z)/r;let f=l+d,h=c+u;const m=Math.hypot(f,h);m<1e-5?(f=d,h=u):(f/=m,h/=m);const x={x:-f*(o/3),z:-h*(o/3)},p={x:f*(r/3),z:h*(r/3)};if(n.broken)return{hIn:n.hIn?{...n.hIn}:x,hOut:n.hOut?{...n.hOut}:p};if(n.hOut&&!n.hIn){const g=Math.hypot(n.hOut.x,n.hOut.z)||1,M=o/3/g;return{hIn:{x:-n.hOut.x*M,z:-n.hOut.z*M},hOut:{...n.hOut}}}if(n.hIn&&!n.hOut){const g=Math.hypot(n.hIn.x,n.hIn.z)||1,M=r/3/g;return{hIn:{...n.hIn},hOut:{x:-n.hIn.x*M,z:-n.hIn.z*M}}}return{hIn:n.hIn?{...n.hIn}:x,hOut:n.hOut?{...n.hOut}:p}}function Ua(s,t,e,n,i){const a=1-i,o=a*a*a,r=3*a*a*i,l=3*a*i*i,c=i*i*i;return{x:o*s.x+r*t.x+l*e.x+c*n.x,z:o*s.z+r*t.z+l*e.z+c*n.z}}function By(s,t,e,n,i){const a=1-i,o=3*a*a,r=6*a*i,l=3*i*i;return{x:o*(t.x-s.x)+r*(e.x-t.x)+l*(n.x-e.x),z:o*(t.z-s.z)+r*(e.z-t.z)+l*(n.z-e.z)}}const bl=28;function Rf(s){const t=s.length,e=[];let n=0;if(t<2)return{segments:e,length:0};for(let i=0;i<t;i++){const a=s[i],o=s[(i+1)%t],r=ni(s,i),l=ni(s,i+1),c={x:a.x,z:a.z},d={x:a.x+r.hOut.x,z:a.z+r.hOut.z},u={x:o.x+l.hIn.x,z:o.z+l.hIn.z},f={x:o.x,z:o.z};let h=0,m=c.x,x=c.z;for(let p=1;p<=bl;p++){const g=Ua(c,d,u,f,p/bl);h+=Math.hypot(g.x-m,g.z-x),m=g.x,x=g.z}e.push({p0:c,c1:d,c2:u,p3:f,startLen:n,len:h,steps:bl}),n+=h}return{segments:e,length:n}}function ka(s){return Rf(s).length}function Gy(s,t,e){const n=Lt(e,t);let i=0,a=s.length-1;for(;i<a;){const g=i+a+1>>1;s[g].startLen<=n?i=g:a=g-1}const o=s[i],r=Math.min(o.len,Math.max(0,n-o.startLen));let l=o.len>1e-9?r/o.len:0,c=1/o.steps,d=0,u=o.p0.x,f=o.p0.z,h=!1;for(let g=0;g<o.steps;g++){const M=(g+1)/o.steps,v=Ua(o.p0,o.c1,o.c2,o.p3,M),b=Math.hypot(v.x-u,v.z-f);if(d+b>=r||g===o.steps-1){const P=b>1e-9?(r-d)/b:0;l=g*c+Math.min(1,Math.max(0,P))*c,h=!0;break}d+=b,u=v.x,f=v.z}h||(l=0);const m=Ua(o.p0,o.c1,o.c2,o.p3,l),x=By(o.p0,o.c1,o.c2,o.p3,l),p=Math.hypot(x.x,x.z)||1;return{x:m.x,z:m.z,tx:x.x/p,tz:x.z/p,segment:i,t:l}}function hh(s,t){const e=t?.spacing??5.5,n=t?.startOffset??0,i=t?.minCount??96,a=t?.maxCount??900,{segments:o,length:r}=Rf(s);if(!o.length||r<1e-6)return{samples:[],length:0,count:0,spacing:1};const l=Math.max(i,Math.min(a,Math.round(r/e))),c=r/l,d=[];for(let u=0;u<l;u++){const f=Gy(o,r,n+u*c);d.push({x:f.x,z:f.z,dist:u*c,tx:f.tx,tz:f.tz,curvature:0})}for(let u=0;u<l;u++){const f=d[(u-2+l)%l],h=d[(u+2)%l],m=f.tx*h.tz-f.tz*h.tx,x=Math.max(-1,Math.min(1,f.tx*h.tx+f.tz*h.tz)),p=Math.atan2(m,x);d[u].curvature=p/(c*4)}return{samples:d,length:r,count:l,spacing:c}}function Hy(s,t=0,e=5.5){return hh(s,{spacing:e,startOffset:t}).samples.map(n=>({x:n.x,z:n.z}))}function La(s,t,e){if(!s.length)return null;let n=0,i=1/0;for(let u=0;u<s.length;u++){const f=s[u],h=t-f.x,m=e-f.z,x=h*h+m*m;x<i&&(i=x,n=u)}const a=s[n],o=-a.tz,r=a.tx,l=(t-a.x)*a.tx+(e-a.z)*a.tz,c=(t-a.x)*o+(e-a.z)*r,d=s.length>1?s[1].dist-s[0].dist:1;return{x:a.x+a.tx*l,z:a.z+a.tz*l,dist:Lt(a.dist+l,s.length*d),lateral:c,tx:a.tx,tz:a.tz}}function Ln(s,t){if(!s.length)return null;const e=s.length,n=s.length>1?s[1].dist-s[0].dist:1,i=e*n,a=Lt(t,i)/n,o=Math.floor(a)%e,r=(o+1)%e,l=a-Math.floor(a),c=s[o],d=s[r],u=c.tx+(d.tx-c.tx)*l,f=c.tz+(d.tz-c.tz)*l,h=Math.hypot(u,f)||1;return{x:c.x+(d.x-c.x)*l,z:c.z+(d.z-c.z)*l,dist:Lt(t,i),tx:u/h,tz:f/h,curvature:c.curvature+(d.curvature-c.curvature)*l}}function _l(s,t,e){const n=s.length;if(n<2)return[...s,{x:t,z:e}];let i=0,a=0,o=1/0;for(let g=0;g<n;g++){const M=s[g],v=s[(g+1)%n],b=ni(s,g),P=ni(s,g+1),T={x:M.x,z:M.z},_={x:M.x+b.hOut.x,z:M.z+b.hOut.z},A={x:v.x+P.hIn.x,z:v.z+P.hIn.z},I={x:v.x,z:v.z};for(let y=0;y<=24;y++){const E=y/24,B=Ua(T,_,A,I,E),N=(B.x-t)*(B.x-t)+(B.z-e)*(B.z-e);N<o&&(o=N,i=g,a=E)}}const r=s[i],l=s[(i+1)%n],c=ni(s,i),d=ni(s,i+1),u={x:r.x,z:r.z},f={x:r.x+c.hOut.x,z:r.z+c.hOut.z},h={x:l.x+d.hIn.x,z:l.z+d.hIn.z},m={x:l.x,z:l.z},x=Ua(u,f,h,m,a),p=s.slice();return p.splice(i+1,0,{x:x.x,z:x.z}),p}function Vy(s,t,e,n,i,a){const o=s.length,r=s.map(d=>({...d})),l=r[(t%o+o)%o],c=ni(r,t);if(e==="out")if(l.hOut={x:n,z:i},a)l.hIn={...c.hIn},l.broken=!0;else{const d=Math.hypot(n,i)||1,u=Math.hypot(c.hIn.x,c.hIn.z)||d;l.hIn={x:-n/d*u,z:-i/d*u},l.broken=!1}else if(l.hIn={x:n,z:i},a)l.hOut={...c.hOut},l.broken=!0;else{const d=Math.hypot(n,i)||1,u=Math.hypot(c.hOut.x,c.hOut.z)||d;l.hOut={x:-n/d*u,z:-i/d*u},l.broken=!1}return r}function Wy(s,t){const e=s.map(i=>({...i})),n=e[(t%e.length+e.length)%e.length];return delete n.hIn,delete n.hOut,n.broken=!1,e}function Pf(s,t){if(s.length<3)return s.slice();const e=new Uint8Array(s.length);e[0]=1,e[s.length-1]=1;const n=[[0,s.length-1]],i=t*t;for(;n.length;){const[o,r]=n.pop();if(r-o<2)continue;const l=s[o],c=s[r],d=c.x-l.x,u=c.z-l.z,f=d*d+u*u;let h=-1,m=-1;for(let x=o+1;x<r;x++){const p=s[x];let g=f>1e-12?((p.x-l.x)*d+(p.z-l.z)*u)/f:0;g=Math.max(0,Math.min(1,g));const M=l.x+d*g,v=l.z+u*g,b=(p.x-M)*(p.x-M)+(p.z-v)*(p.z-v);b>h&&(h=b,m=x)}h>i&&m>0&&(e[m]=1,n.push([o,m],[m,r]))}const a=[];for(let o=0;o<s.length;o++)e[o]&&a.push({...s[o]});return a}function qy(s,t=8){if(s.length<2)return s.slice();const e=[{...s[0]}];let n=0;for(let o=1;o<s.length;o++){const r=s[o-1],l=s[o],c=gi(r,l);if(c<1e-9)continue;let d=t-n;for(;d<=c;){const u=d/c;e.push({x:r.x+(l.x-r.x)*u,z:r.z+(l.z-r.z)*u}),d+=t}n=c-(d-t)}const i=s[s.length-1],a=e[e.length-1];return gi(a,i)>t*.35&&e.push({...i}),e}function $y(s,t){let e=s.filter((l,c)=>c===0||gi(l,s[c-1])>1e-4);if(e.length<3)return[];const n=e.reduce((l,c,d)=>l+gi(c,e[(d+1)%e.length]),0);if(n<20)return[];const i=qy([...e,e[0]],Math.max(3,Math.min(9,n/140))),a=Math.max(2.5,Math.min(12,n/230));let o=Pf(i,a);if(o.length>1&&gi(o[0],o[o.length-1])<a&&o.pop(),o.length<4){const l=Math.min(10,Math.max(4,Math.round(n/35)));o=[];for(let c=0;c<l;c++){const d=c/l*n;let u=0;for(let f=0;f<e.length;f++){const h=e[f],m=e[(f+1)%e.length],x=gi(h,m);if(u+x>=d){const p=x>1e-9?(d-u)/x:0;o.push({x:h.x+(m.x-h.x)*p,z:h.z+(m.z-h.z)*p});break}u+=x}}}const r=22;if(o.length>r){const l=o.length/r,c=[];for(let d=0;d<r;d++)c.push(o[Math.floor(d*l)]);o=c}return o.map(l=>({x:l.x,z:l.z}))}function Xy(s){const t=s.length;if(t<2)return 0;let e=0;for(let n=0;n<t;n++){const i=ni(s,n),a=Math.atan2(-i.hIn.z,-i.hIn.x),o=Math.atan2(i.hOut.z,i.hOut.x);let r=Math.abs(o-a);r=Math.min(r,zy-r),r>e&&(e=r)}return e}function Jd(s,t,e){let n=-1,i=1/0;for(let a=0;a<s.length;a++){const o=(s[a].x-t)**2+(s[a].z-e)**2;o<i&&(i=o,n=a)}return n}function Yy(s){let t=1/0,e=-1/0,n=1/0,i=-1/0;for(const a of s)t=Math.min(t,a.x),e=Math.max(e,a.x),n=Math.min(n,a.z),i=Math.max(i,a.z);return{minX:t,maxX:e,minZ:n,maxZ:i}}function jy(s){if(!s||s.length<3)return[];const t=[...s,s[0]],e=Math.max(2,Math.min(14,Ky(s)/150));let n=Pf(t,e);if(n.length>1&&gi(n[0],n[n.length-1])<e&&n.pop(),n.length>36){const i=n.length/36,a=[];for(let o=0;o<36;o++)a.push(n[Math.floor(o*i)]);n=a}return n.length<3?s.slice(0,8).map(i=>({x:i.x,z:i.z})):n.map(i=>({x:i.x,z:i.z}))}function Ky(s){let t=0;for(let e=0;e<s.length;e++){const n=s[e],i=s[(e+1)%s.length];t+=Math.hypot(i.x-n.x,i.z-n.z)}return t}const On=-.9,Cc=[{type:"grandstand",label:"Grandstand",category:"Structures",supportsSpan:!0,defaults:{width:14,length:42,height:10}},{type:"building",label:"Building",category:"Structures",supportsSpan:!1,defaults:{width:16,length:12,height:9}},{type:"hotel",label:"Hotel",category:"Structures",supportsSpan:!1,defaults:{width:18,length:16,height:34}},{type:"bridge",label:"Bridge",category:"Structures",supportsSpan:!0,defaults:{width:16,length:60,height:6.5}},{type:"tunnel",label:"Tunnel",category:"Structures",supportsSpan:!0,defaults:{width:18,length:70,height:6.5}},{type:"adboard",label:"Ad board",category:"Track furniture",supportsSpan:!1,defaults:{width:9,length:1,height:2.4}},{type:"marshal",label:"Marshal post",category:"Track furniture",supportsSpan:!1,defaults:{width:4,length:4,height:5}},{type:"tree",label:"Tree",category:"Nature",supportsSpan:!1,defaults:{width:5,length:5,height:9}},{type:"water",label:"Water feature",category:"Nature",supportsSpan:!1,defaults:{width:26,length:20,height:.4}}];function Ds(s){return Cc.find(t=>t.type===s)??Cc[0]}function en(s,t=8,e=!1){return new vt({color:s,flatShading:!0,shininess:t,side:e?ce:yi})}function rn(s,t,e,n,i,a,o,r){const l=new G(new _t(t,e,n),typeof i=="number"?en(i):i);return l.position.set(a,o,r),s.add(l),l}function Cf(s,t,e){const n=new Zt,i=Math.max(2,Math.min(8,Math.round(e/1.35))),a=t/i,o=en(10134450),r=en(3818324),l=en(13620962,2,!0);for(let d=0;d<i;d++){rn(n,s,.95,a,o,0,.48+d*.95,-d*a);const u=new G(new Le(s*.96,.8),l);u.position.set(0,.5+d*.95,-d*a+a*.5+.02),n.add(u)}const c=i*.95;rn(n,s+1,.2,t+1.4,r,0,c+2.2,-t/2+.5);for(const d of[-s/2+.6,s/2-.6])rn(n,.22,2.4,.22,r,d,c+1.1,.4);return n}function Zy(s,t,e){const n=new Zt,i=en(14212582);rn(n,s,t,e,i,0,t/2,0),rn(n,s+.6,.4,e+.6,2831170,0,t+.2,0);const a=en(3493998,70);for(let o=0;o<Math.max(1,Math.floor(t/3));o++)rn(n,s*.86,Math.min(1.4,t*.18),.15,a,0,1.6+o*3,e/2+.08);return rn(n,s*.36,Math.min(3,t*.35),.18,1711914,0,Math.min(1.7,t*.2),e/2+.1),n}function Qy(s,t,e){const n=new Zt,i=en(15001839),a=en(4882344,80);rn(n,s,t,e,i,0,t/2,0);const o=Math.max(3,Math.floor(t/3.2));for(let r=1;r<o;r++)rn(n,s*.9,1.25,e+.12,a,0,r*(t/o)+.4,0);return rn(n,s+1.4,.6,e+1.4,2831170,0,t+.3,0),rn(n,s*.36,1.6,e*.36,2831170,0,t+1.4,0),n}function Jy(s,t){const e=new Zt,n=new G(new _e(.32,.46,t*.45,5),en(5256479));n.position.y=t*.225,e.add(n);const i=new G(new In(Math.max(1.4,s*.46),t*.68,7),en(3107636));return i.position.y=t*.64,e.add(i),e}function tb(s,t){const e=new Zt,n=t*.68,i=t*.52;rn(e,s,i,.24,15922424,0,n,0),rn(e,s*.82,i*.56,.28,15088430,0,n,.02);for(const a of[-s*.36,s*.36])rn(e,.18,t*.5,.18,5989751,a,t*.25,0);return e}function eb(s,t){const e=new Zt,n=s*.62;rn(e,n,t*.45,n,14278376,0,t*.225,0),rn(e,n*1.25,t*.06,n*1.25,2831170,0,t*.48,0);const i=new G(new _e(.06,.08,t*.9,4),en(12174032));i.position.set(s*.32,t*.45,0),e.add(i);const a=new G(new Le(s*.4,t*.2),new ve({color:16766023,side:ce}));return a.position.set(s*.52,t*.82,0),e.add(a),e}function nb(s,t){const e=new Zt,n=new G(new Jc(.5,28),new vt({color:2789336,shininess:120,transparent:!0,opacity:.88,side:ce}));n.rotation.x=-Math.PI/2,n.scale.set(s,t,1),n.position.y=.08,e.add(n);const i=new G(new eh(.49,.54,28),new ve({color:9414077,side:ce}));return i.rotation.x=-Math.PI/2,i.scale.set(s,t,1),i.position.y=.06,e.add(i),e}function Lf(s){switch(s.type){case"grandstand":return Cf(s.length,s.width,s.height);case"building":return Zy(s.width,s.height,s.length);case"hotel":return Qy(s.width,s.height,s.length);case"tree":return Jy(s.width,s.height);case"adboard":return tb(s.width,s.height);case"marshal":return eb(s.width,s.height);case"water":return nb(s.width,s.length);case"tunnel":case"bridge":return Lf({...s,type:"building"});default:return new Zt}}function dh(s,t){const e=t.span,n=s.length,i=Lt(e.from,n);let o=Lt(e.to,n)-i;o<=0&&(o+=n);const r=Math.max(1,Math.round(4/Math.max(.1,s.spacing))),l=Math.round(i/s.spacing)%s.count,c=Math.max(2,Math.ceil(o/s.spacing/r)+1),d=[];for(let u=0;u<c;u++)d.push(s.sample(l+u*r));return d}function Lc(s,t,e,n,i){const a=[],o=[];for(let l=0;l<s.length;l++){const c=s[l],d=t-e/2,u=t+e/2,f=n(c);a.push(c.pos.x+c.right.x*d,f,c.pos.z+c.right.z*d),a.push(c.pos.x+c.right.x*u,f,c.pos.z+c.right.z*u)}for(let l=0;l<s.length-1;l++){const c=l*2,d=c+1,u=c+2,f=c+3;o.push(c,d,u,d,f,u)}const r=new Ie;return r.setAttribute("position",new te(a,3)),r.setIndex(o),r.computeVertexNormals(),new G(r,i)}function Ic(s,t,e,n,i){const a=[],o=[];for(let l=0;l<s.length;l++){const c=s[l],d=c.pos.x+c.right.x*t,u=c.pos.z+c.right.z*t;a.push(d,e(c),u),a.push(d,n(c),u)}for(let l=0;l<s.length-1;l++){const c=l*2,d=c+1,u=c+2,f=c+3;o.push(c,d,u,d,f,u)}const r=new Ie;return r.setAttribute("position",new te(a,3)),r.setIndex(o),r.computeVertexNormals(),new G(r,i)}function ib(s,t){const e=new Zt,n=s.span,i=dh(t,s),a=en(9081503,5,!0),o=en(2831170,10,!0),r=en(12042444),l=n.lateral,c=s.width/2,d=Math.max(2.5,s.height),u=h=>Math.min(On,h.pos.y-.2),f=h=>h.pos.y+d;e.add(Ic(i,l-c,u,f,a)),e.add(Ic(i,l+c,u,f,a)),e.add(Lc(i,l,s.width+.6,f,o));for(let h=0;h<i.length;h+=Math.max(1,Math.floor(18/Math.max(1,t.spacing*2)))){const m=i[h],x=Math.atan2(m.tangent.x,m.tangent.z),p=m.pos.y+d;for(const M of[-1,1]){const v=new G(new _t(.7,p-On,.9),r);v.position.set(m.pos.x+m.right.x*(l+M*(c+.2)),(p+On)/2,m.pos.z+m.right.z*(l+M*(c+.2))),v.rotation.y=x,e.add(v)}const g=new G(new _t(s.width+1.1,.7,.9),r);g.position.set(m.pos.x+m.right.x*l,p+.15,m.pos.z+m.right.z*l),g.rotation.y=x,e.add(g)}return e}function sb(s,t){const e=new Zt,n=s.span,i=dh(t,s),a=n.lateral,o=s.width/2,r=en(9081503,12),l=en(14169131),c=en(11055293),d=f=>f.pos.y+Math.max(3,s.height);e.add(Lc(i,a,s.width,f=>d(f)+.45,r)),e.add(Lc(i,a,s.width,f=>d(f)-.45,r));for(const f of[-1,1])e.add(Ic(i,a+f*(o-.15),h=>d(h)+.45,h=>d(h)+1.55,l));const u=Math.max(1,Math.round(22/Math.max(1,t.spacing*2)));for(let f=0;f<i.length;f+=u){const h=i[f],m=d(h)-.45,x=Math.max(1,m-On);for(const p of[-1,1]){const g=new G(new _t(1.4,x,1.4),c);g.position.set(h.pos.x+h.right.x*(a+p*(o+.5)),On+x/2,h.pos.z+h.right.z*(a+p*(o+.5))),g.rotation.y=Math.atan2(h.tangent.x,h.tangent.z),e.add(g)}}return e}function ab(s,t){const e=new Zt,n=s.span,i=dh(t,s),a=Math.max(1,Math.round(18/Math.max(1,t.spacing*2)));for(let o=0;o<i.length;o+=a){const r=i[o],l=n.lateral>=0?1:-1,c=Cf(s.length?Math.min(s.length,24):20,s.width,s.height),d=n.lateral+l*(s.width*.35);c.position.set(r.pos.x+r.right.x*d,On,r.pos.z+r.right.z*d),c.rotation.y=Math.atan2(-r.right.x*l,-r.right.z*l),e.add(c)}return e}function qo(s,t){if(s.span&&(s.type==="tunnel"||s.type==="bridge"||s.type==="grandstand")&&t)return s.type==="tunnel"?ib(s,t):s.type==="bridge"?sb(s,t):ab(s,t);const e=Lf(s);return e.position.set(s.x,On+(s.y??0),s.z),e.rotation.y=s.rotY,e.scale.set(s.sx||1,s.sy||1,s.sz||1),e}function Ml(s){s.traverse(t=>{const e=t;e.geometry&&e.geometry.dispose();const n=e.material;Array.isArray(n)?n.forEach(i=>i.dispose()):n?.dispose()})}function ob(s,t,e){const n=e.x-t.x,i=e.z-t.z,a=n*n+i*i;if(a<=1e-9){const u=s.x-t.x,f=s.z-t.z;return u*u+f*f}const o=Math.max(0,Math.min(1,((s.x-t.x)*n+(s.z-t.z)*i)/a)),r=t.x+n*o,l=t.z+i*o,c=s.x-r,d=s.z-l;return c*c+d*d}function rb(s,t,e,n=0){if(t.length<2)return!1;const i=Math.max(0,e+n),a=i*i;for(let o=0;o<t.length-1;o++)if(ob(s,t[o],t[o+1])<=a)return!0;return!1}const lb={"builtin-singapore":[{kind:"water",at:.03,side:1,scale:2.1},{kind:"building",at:.1,side:-1,scale:2.8},{kind:"hotel",at:.18,side:1,scale:2.1},{kind:"building",at:.28,side:-1,scale:3.2},{kind:"billboard",at:.35,side:1,scale:1.5},{kind:"building",at:.47,side:1,scale:2.4},{kind:"hotel",at:.61,side:-1,scale:2.7},{kind:"building",at:.72,side:1,scale:2.8},{kind:"building",at:.87,side:-1,scale:2.2}],"builtin-monaco":[{kind:"water",at:.03,side:1,scale:3},{kind:"hotel",at:.12,side:-1,scale:2.2},{kind:"building",at:.24,side:1,scale:2.4},{kind:"tunnel",at:.56,side:1,scale:1.15},{kind:"hotel",at:.67,side:-1,scale:2.7},{kind:"building",at:.78,side:1,scale:2.4},{kind:"water",at:.92,side:-1,scale:2.2}],"builtin-monza":[{kind:"grandstand",at:.03,side:1,scale:1.6},{kind:"tree",at:.12,side:-1,scale:2.1},{kind:"tree",at:.22,side:1,scale:1.9},{kind:"billboard",at:.36,side:-1,scale:1.3},{kind:"tree",at:.47,side:-1,scale:2.3},{kind:"grandstand",at:.62,side:1,scale:1.3},{kind:"tree",at:.77,side:1,scale:2.1}],"builtin-silverstone":[{kind:"grandstand",at:.04,side:1,scale:1.5},{kind:"billboard",at:.15,side:-1,scale:1.1},{kind:"tree",at:.26,side:1,scale:2},{kind:"building",at:.43,side:-1,scale:1.6},{kind:"grandstand",at:.58,side:-1,scale:1.35},{kind:"tree",at:.75,side:1,scale:2},{kind:"billboard",at:.9,side:1,scale:1.15}],"builtin-spa":[{kind:"tree",at:.04,side:1,scale:2.3},{kind:"tree",at:.16,side:-1,scale:2.4},{kind:"grandstand",at:.31,side:1,scale:1.3},{kind:"tree",at:.44,side:1,scale:2.7},{kind:"tree",at:.58,side:-1,scale:2.1},{kind:"hotel",at:.72,side:1,scale:1.4},{kind:"tree",at:.86,side:-1,scale:2.1}],"builtin-suzuka":[{kind:"tree",at:.07,side:-1,scale:2.1},{kind:"grandstand",at:.18,side:1,scale:1.25},{kind:"billboard",at:.3,side:1,scale:1.2},{kind:"tree",at:.42,side:-1,scale:2.5},{kind:"hotel",at:.59,side:1,scale:1.4},{kind:"tree",at:.74,side:1,scale:2.2},{kind:"grandstand",at:.9,side:-1,scale:1.2}],"builtin-bahrain":[{kind:"building",at:.06,side:-1,scale:2},{kind:"billboard",at:.17,side:1,scale:1.5},{kind:"hotel",at:.29,side:-1,scale:2.5},{kind:"building",at:.43,side:1,scale:1.8},{kind:"grandstand",at:.57,side:1,scale:1.25},{kind:"building",at:.71,side:-1,scale:2.2},{kind:"billboard",at:.84,side:1,scale:1.3}],"builtin-interlagos":[{kind:"tree",at:.03,side:1,scale:1.8},{kind:"building",at:.17,side:-1,scale:2.3},{kind:"grandstand",at:.28,side:1,scale:1.3},{kind:"hotel",at:.45,side:-1,scale:1.9},{kind:"tree",at:.61,side:1,scale:2},{kind:"building",at:.78,side:-1,scale:1.9},{kind:"billboard",at:.9,side:1,scale:1.25}]};function cb(s){return(lb[s]??[{kind:"grandstand",at:.06,side:1,scale:1.1},{kind:"billboard",at:.24,side:-1,scale:1},{kind:"tree",at:.42,side:1,scale:1.5},{kind:"building",at:.65,side:-1,scale:1.2},{kind:"tree",at:.83,side:1,scale:1.4}]).map(t=>({...t}))}const Ki=Di;function Vn(s,t){const e=[],n=[],i=[];let a=0;for(let l=0;l<s.length;l++){const c=s[l];l>0&&(a+=c.pos.distanceTo(s[l-1].pos));const d=t.sampleIndexAt?t.sampleIndexAt(l):l,u=typeof t.aOff=="function"?t.aOff(d):t.aOff,f=typeof t.bOff=="function"?t.bOff(d):t.bOff,h=c.pos.x+c.right.x*u,m=c.pos.z+c.right.z*u,x=c.pos.x+c.right.x*f,p=c.pos.z+c.right.z*f,g=t.lift?t.lift(d,u):0,M=t.lift?t.lift(d,f):0;e.push(h,t.aY(c.pos,l)+g,m),e.push(x,t.bY(c.pos,l)+M,p),t.along==="v"?(n.push(t.acrossMin,a*t.alongScale),n.push(t.acrossMax,a*t.alongScale)):(n.push(a*t.alongScale,t.acrossMin),n.push(a*t.alongScale,t.acrossMax))}const o=t.closed?s.length:s.length-1;for(let l=0;l<o;l++){const c=(l+1)%s.length,d=l*2,u=l*2+1,f=c*2,h=c*2+1;i.push(d,u,f,u,h,f)}const r=new Ie;return r.setAttribute("position",new te(e,3)),r.setAttribute("uv",new te(n,2)),r.setIndex(i),r.computeVertexNormals(),r}function Sl(s,t,e){const n=[];for(let i=t;i<e;i++)n.push(s.sample(i));return n}function tu(s){const t=s.count,e=s.samples.map(a=>Math.abs(a.curvature)>.0072),n=[];let i=-1;for(let a=0;a<t;a++)e[a]&&i<0&&(i=a),!e[a]&&i>=0&&(n.push([i,a-1]),i=-1);if(i>=0&&n.push([i,t-1]),e[0]&&e[t-1]&&n.length>1){const a=n.shift(),o=n[n.length-1];o[1]=a[1]+t}return n.map(([a,o])=>[a-5,o+5]).filter(([a,o])=>o-a>6)}function eu(s,t,e){const n=new Zt,i=e.step,a=e.roof,o=e.crowd;for(let d=0;d<t;d++){const u=new G(new _t(s,.95,1.7),i);u.position.set(0,.48+d*.95,-d*1.7),n.add(u);const f=new G(new Le(s*.96,.85),o);f.position.set(0,.5+d*.95,-d*1.7+.86),n.add(f)}const r=t*.95,l=new G(new _t(s+1,.18,t*1.7+1.5),a);l.position.set(0,r+2.4,-(t*1.7)/2+.4),n.add(l);const c=new _t(.22,2.5,.22);for(const d of[-s/2+.6,s/2-.6]){const u=new G(c,a);u.position.set(d,r+1.2,.4),n.add(u)}return n}function hb(s,t){const e=new Zt,n=["#e63b2e","#1e6bff","#22d3a5","#ffd23f","#c084fc","#f97316"],i=new vt({color:14212582,flatShading:!0}),a=new vt({color:2831170,flatShading:!0}),o=new vt({color:1711914,flatShading:!0}),r=new G(new _t(s,4,t),i);r.position.y=2,e.add(r);const l=new G(new Le(s*.36,3.2),o);l.position.set(0,1.7,t/2+.02),e.add(l);const c=new G(new _t(s,.5,.2),new vt({color:n[Math.floor(Math.random()*n.length)],flatShading:!0}));c.position.set(0,4.1,t/2),e.add(c);const d=new G(new _t(s+.8,.3,t+.8),a);return d.position.y=4.3,e.add(d),e}function nu(s,t,e,n,i,a){const o=s.count,r=Math.max(1,Math.floor(o/180)),l=n*n;for(let c=0;c<o;c+=r){if(Math.min(Math.abs(c-i),o-Math.abs(c-i))<a)continue;const u=s.samples[c].pos,f=u.x-t,h=u.z-e;if(f*f+h*h<l)return!1}return!0}function Cs(s,t,e,n,i,a,o,r,l,c,d,u){const f=s.count,h=c*c,m=Math.max(2,Math.ceil(r/2)),x=Math.max(2,Math.ceil(l/2));for(let p=0;p<=m;p++){const g=(p/m-.5)*2*r;for(let M=0;M<=x;M++){const v=(M/x-.5)*2*l,b=t+n*g+a*v,P=e+i*g+o*v;for(let T=0;T<f;T++){if(Math.min(Math.abs(T-d),f-Math.abs(T-d))<u)continue;const A=s.samples[T].pos,I=A.x-b,y=A.z-P;if(I*I+y*y<h)return!1}}}return!0}function ga(s,t,e){let n=1/0;for(let i=0;i<s.count;i+=4){const a=s.samples[i].pos,o=a.x-t,r=a.z-e,l=o*o+r*r;l<n&&(n=l)}return Math.sqrt(n)}function db(s){const t=new Zt,e=new G(new _t(2.4,2.1,2.4),new vt({color:14278376,flatShading:!0}));e.position.y=1.05,t.add(e);const n=new G(new _t(3.1,.3,3.1),new vt({color:2831170,flatShading:!0}));n.position.y=2.24,t.add(n);const i=new G(new _e(.07,.09,5.2,4),new vt({color:12174032,flatShading:!0}));i.position.set(1.6,2.6,.5),t.add(i);const a=new G(new Le(2.1,1.1),new ve({color:s,side:ce}));return a.position.set(2.7,4.6,.5),a.rotation.y=Math.PI/2,t.add(a),t}function ub(s,t,e){const n=new Zt,i=s.environment??{},a=s.id==="builtin-singapore"||s.id==="builtin-monaco",o=Math.max(0,Math.min(.98,i.startOffset??0)),r=(R,z)=>{if(!R.length||z<=0)return R.slice();const D=z%R.length;return R.slice(D).concat(R.slice(0,D))},l=Math.floor(o*s.points.length),c=Math.max(.35,Math.min(2.5,i.elevationScale??1)),d=r(s.points,l),u=s.elevationProfile?r(s.elevationProfile,l).map(R=>R*c):void 0,f=s.banking?r(s.banking,l):void 0,h=new Mf(d,t.width/2,s.elevation*c,2,f,u),m=h.halfWidth,x=h.count,p=Na(h),g=Na(h,90),M=h.bounds(),v=Math.max(300,Math.abs(M.minX),Math.abs(M.maxX),Math.abs(M.minZ),Math.abs(M.maxZ)),b=Math.max(1250,v*2.6),P=(R,z)=>h.bankHeight(R,z),T=[],_=R=>(T.push(R),R),A={concrete:_(new vt({color:9015963,flatShading:!0})),building:_(new vt({color:9017768,flatShading:!0})),hotel:_(new vt({color:13813424,flatShading:!0})),window:_(new vt({color:2375768,emissive:e.id==="night"?1583938:462874,flatShading:!0})),steel:_(new vt({color:5463401,flatShading:!0})),foliage:_(new vt({color:e.ground==="sand"?10256723:4287309,flatShading:!0})),trunk:_(new vt({color:6309426,flatShading:!0})),board:_(new vt({color:13357272,flatShading:!0})),water:_(new vt({color:1925758,emissive:665912,shininess:90,specular:10470632,side:ce})),roof:_(new vt({color:3357770,flatShading:!0}))},I=(R,z,D,j,q,it,st,dt)=>{const Pt=new G(_(new _t(z,D,j)),q);Pt.position.set(it,st,dt),R.add(Pt)},y=(R,z,D)=>{const j=new Zt,q=Math.max(.45,Math.min(4.5,z));if(R==="grandstand"){const it={step:A.concrete,roof:A.roof,crowd:A.board};j.add(eu(35*q,4,it))}else if(R==="building"||R==="hotel"){const it=(R==="hotel"?18:15)*q,st=(R==="hotel"?17:24)*q,dt=(R==="hotel"?15:12)*q;I(j,it,st,dt,R==="hotel"?A.hotel:A.building,0,st/2,0);const Pt=Math.max(3,Math.floor(st/(2.8*q))),lt=Math.max(3,Math.floor(it/(2.4*q)));for(let Xt=0;Xt<Pt;Xt++)for(let Kt=0;Kt<lt;Kt++){const Ee=-it/2+(Kt+.5)*it/lt,ze=1.3*q+Xt*(st-2.6*q)/Math.max(1,Pt-1);I(j,it/lt*.58,.75*q,.12*q,A.window,Ee,ze,dt/2+.07*q)}R==="hotel"&&(I(j,it*.4,.55*q,dt*.65,A.water,0,st+.28*q,0),I(j,it+.6*q,.35*q,dt+.6*q,A.roof,0,st+.08*q,0))}else if(R==="tree"){const it=7.2*q,st=new G(_(new _e(.32*q,.48*q,it*.46,6)),A.trunk);st.position.y=it*.23,j.add(st);const dt=new G(_(new In(2.5*q,it*.58,7)),A.foliage);dt.position.y=it*.62,j.add(dt);const Pt=new G(_(new In(1.8*q,it*.46,7)),A.foliage);Pt.position.y=it*.87,j.add(Pt)}else if(R==="billboard")I(j,.45*q,4.8*q,.45*q,A.steel,-4.6*q,2.4*q,0),I(j,.45*q,4.8*q,.45*q,A.steel,4.6*q,2.4*q,0),I(j,10*q,3.1*q,.38*q,A.board,0,5.4*q,0),I(j,10*q,.24*q,.42*q,A.roof,0,7.05*q,0);else if(R==="tunnel"){const it=D+7*q,st=8.8*q,dt=34*q;I(j,it,1.7*q,dt,A.concrete,0,st,0),I(j,2.2*q,st,dt,A.concrete,-it/2+1.1*q,st/2,0),I(j,2.2*q,st,dt,A.concrete,it/2-1.1*q,st/2,0),I(j,it-2.2*q,.35*q,1.4*q,A.roof,0,st-.95*q,dt/2)}else if(R==="water"){const it=new G(_(new Le(130*q,185*q)),A.water);it.rotation.x=-Math.PI/2,it.position.y=.18,j.add(it)}return j},E=(R,z,D,j,q,it,st=m*2)=>{const dt=y(R,q,st);dt.position.set(z,j,D),dt.rotation.y=it,n.add(dt)},B=_(Bd(e.ground==="sand"));B.repeat.set(90,90);const N=_(new vt({map:B,color:e.id==="night"?5922928:16777215,flatShading:!1,shininess:e.wet?20:2})),V=new G(new Le(Math.max(2400,b*1.8),Math.max(2400,b*1.8)),N);V.rotation.x=-Math.PI/2,V.position.y=Di-.06,n.add(V);const $=h.terrainRadius+24,W=M.minX-$,J=M.maxX+$,X=M.minZ-$,ct=M.maxZ+$,ut=Math.max(1,J-W),ft=Math.max(1,ct-X),$t=Math.max(7,Math.min(16,Math.max(ut,ft)/150)),Yt=Math.max(2,Math.ceil(ut/$t)),nt=Math.max(2,Math.ceil(ft/$t)),rt=[],At=[],St=[];for(let R=0;R<=nt;R++){const z=X+R/nt*ft;for(let D=0;D<=Yt;D++){const j=W+D/Yt*ut;rt.push(j,h.terrainY(j,z),z),At.push((j-W)/ut,(z-X)/ft)}}for(let R=0;R<nt;R++)for(let z=0;z<Yt;z++){const D=R*(Yt+1)+z,j=D+1,q=D+(Yt+1),it=q+1;St.push(D,q,j,j,q,it)}const zt=_(new Ie);zt.setAttribute("position",new te(rt,3)),zt.setAttribute("uv",new te(At,2)),zt.setIndex(St),zt.computeVertexNormals();const Ot=new G(zt,N);Ot.name="terrain",Ot.receiveShadow=!1,n.add(Ot);const Ut=(R,z)=>h.terrainY(R,z),kt=_(oy(e.wet)),ee=_(new vt({map:kt,flatShading:!0,side:ce,shininess:e.wet?110:14,specular:e.wet?10470632:2763312}));ee.name="road-asphalt";const O=new G(Vn(h.samples,{aOff:-m,bOff:m,aY:R=>R.y,bY:R=>R.y,along:"v",alongScale:1/6,acrossMin:0,acrossMax:t.width/6,closed:!0,lift:P}),ee);n.add(O);const je=_(new vt({color:15921906,flatShading:!0})),ne=[];for(const R of[-1,1]){const z=Vn(h.samples,{aOff:R*(m-.55),bOff:R*(m-.2),aY:D=>D.y+.02,bY:D=>D.y+.02,along:"v",alongScale:.25,acrossMin:0,acrossMax:1,closed:!0,lift:P});ne.push(z),n.add(new G(z,je))}T.push(...ne);const ae=_(Bd(e.ground==="sand")),Gt=_(new vt({map:ae,color:e.ground==="sand"?16777215:14279887,flatShading:!0,side:ce}));for(const R of[-1,1]){const z=j=>R*Hn(p[j],m,m+13,.25,fn(h,p[j],j,R,.25)),D=Vn(h.samples,{aOff:R*m,bOff:z,aY:j=>j.y-.02,bY:(j,q)=>{const it=h.sample(q),st=z(q);return h.isBridgeRaised(q)?j.y-.45:Ut(j.x+it.right.x*st,j.z+it.right.z*st)-.03-P(q,st)},along:"v",alongScale:.125,acrossMin:0,acrossMax:2,closed:!0,lift:P});T.push(D),n.add(new G(D,Gt))}const me=new Map,Ht=R=>{let z=me.get(R);if(!z){const D=_(ly(R));z=_(new vt({map:D,flatShading:!0,side:ce,emissive:new Wt(0).setScalar(e.kerbGlow),shininess:e.wet?90:30})),z.name="road-kerb",me.set(R,z)}return z},L=_(Vd()),S=_(new vt({map:L,color:13154197,flatShading:!0,side:ce})),U=[];if(s.kerbs&&s.kerbs.length)for(const R of s.kerbs){const z=(R.from%1+1)%1,D=(R.to%1+1)%1,j=Math.floor(z*x)%x,it=(Math.floor(D*x)%x-j+x)%x;it<2||U.push({a:j,b:j+it,sides:R.sides==="left"?[-1]:R.sides==="right"?[1]:[-1,1],style:R.style,width:Math.max(.5,Math.min(4,R.width))})}else for(const[R,z]of tu(h))U.push({a:R,b:z,sides:[-1,1],style:t.kerb,width:1.65});for(const R of U){const{a:z,b:D}=R,j=[];for(let st=z;st<=D;st++)j.push(h.sample(st));if(j.length<3)continue;const q=Ht(R.style),it=R.width;for(const st of R.sides){const dt=new G(Vn(j,{aOff:st*(m-.05),bOff:lt=>st*Hn(p[h.wrap(lt)],m,m+it,.3,fn(h,p[h.wrap(lt)],lt,st,.3)),aY:lt=>lt.y+.05,bY:lt=>lt.y+.03,along:"v",alongScale:.5,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:lt=>h.wrap(z+lt),lift:P}),q);n.add(dt);const Pt=new G(Vn(j,{aOff:lt=>st*Hn(p[h.wrap(lt)],m,m+it,.25,fn(h,p[h.wrap(lt)],lt,st,.25)),bOff:lt=>st*Hn(p[h.wrap(lt)],m,m+it+6.8,.25,fn(h,p[h.wrap(lt)],lt,st,.25)),aY:lt=>lt.y+.01,bY:lt=>lt.y+.005,along:"v",alongScale:1/7,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:lt=>h.wrap(z+lt),lift:P}),S);n.add(Pt)}}const tt=i.pitEntryPosition==null?x-78:h.wrap(Math.round(Math.max(.72,Math.min(.96,i.pitEntryPosition))*x)),Z=Af({count:x,spacing:h.spacing,halfWidth:m,clearance:g,lapLength:h.length,pit:s.pit,defaultEntry:tt,defaultExit:24}),et=Z.entry,wt=Sl(h,et,et+Z.span+1),pt=wt.map(R=>({x:R.pos.x,z:R.pos.z})),xt=(R,z,D)=>rb({x:R,z},pt,Z.outer,D),oe=_(uy()),ot=i.barrierStyle??t.barrierStyle??"armco",Rt=ot==="concrete"?10790825:ot==="tecpro"?15049293:ot==="street"?5594468:9413802,Vt=_(new vt({map:ot==="concrete"?void 0:oe,color:Rt,flatShading:!0,side:ce,shininess:ot==="tecpro"?28:12})),qt=Math.max(2,Math.min(22,i.runoffWidth??t.runoffWidth??6)),Tt=(R,z)=>{const D=h.wrap(z);if(R>0&&Dn(Z,D,x)){const q=fn(h,g[D],D,R,os);return Sf(g[D],m,Z.outer,q)}const j=fn(h,p[D],D,R,os);return pr(p[D],m,m+qt,j)},ie=(R,z)=>({aOff:D=>R*Tt(R,D),bOff:D=>R*Tt(R,D),aY:D=>ot==="street"?Math.max(Ki+.05,D.y-1.25):ot==="concrete"?Math.max(Ki+.05,D.y-1.05):ot==="tecpro"?Math.max(Ki+.05,D.y-.35):D.y+.08,bY:D=>D.y+(ot==="street"?3.15:ot==="concrete"?1.35:ot==="tecpro"?.95:.9),along:"u",alongScale:1/9,acrossMin:0,acrossMax:1,closed:!0,sampleIndexAt:z,lift:P});n.add(new G(Vn(h.samples,ie(-1)),Vt)),n.add(new G(Vn(h.samples,ie(1)),Vt));const jt=new _t(8,2.2,.25);for(let R=0;R<20;R++){const z=Math.floor(R/20*x)+20,D=h.sample(z),j=R%2===0?1:-1,q=Hn(p[h.wrap(z)],m,m+10.6,.5,fn(h,p[h.wrap(z)],z,j,.5));if(q<m+10.6-.01)continue;const it=_(new vt({map:Hd(R+3),flatShading:!0})),st=new G(jt,it);st.position.set(D.pos.x+D.right.x*j*q,D.pos.y+1.6,D.pos.z+D.right.z*j*q),st.rotation.y=Math.atan2(-D.right.x*j,-D.right.z*j),n.add(st)}const be=_(new ve({color:2872442})),k=_(new vt({map:_(dy()),flatShading:!0}));for(const R of h.drsZones){const z=(R.end-R.start+x)%x;if(z<6)continue;const D=[];for(let Pt=0;Pt<=z;Pt++)D.push(h.sample(R.start+Pt));for(const Pt of[-1,1])n.add(new G(Vn(D,{aOff:Pt*(m-.72),bOff:Pt*(m-.28),aY:lt=>lt.y+.035,bY:lt=>lt.y+.035,along:"u",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:lt=>h.wrap(R.start+lt),lift:P}),be));const j=h.wrap(R.start+Math.min(z,Math.round(8/h.spacing))),q=h.sample(j),it=h.sample(R.start).curvature>0?-1:1,st=Hn(p[j],m,m+11.5,.5,fn(h,p[j],j,it,.5));if(st<m+11.5-.01)continue;const dt=new G(new _t(4.2,1.5,.22),k);dt.position.set(q.pos.x+q.right.x*it*st,q.pos.y+2.4,q.pos.z+q.right.z*it*st),dt.rotation.y=Math.atan2(-q.right.x*it,-q.right.z*it),n.add(dt)}const mt=h.sample(0),Q=new Zt;Q.position.set(mt.pos.x,mt.pos.y+.035,mt.pos.z);const at=Math.atan2(mt.tangent.x,mt.tangent.z);Q.rotation.order="YXZ",Q.rotation.set(-h.roadPitch(0,at),at,0);const yt=_(cy());yt.repeat.set(t.width/4,1);const Mt=new G(new Le(t.width,3.2),_(new vt({map:yt,flatShading:!0})));Mt.rotation.x=-Math.PI/2,Q.add(Mt),n.add(Q);const re=_(fy()),Ue=_(new ve({map:re,transparent:!0,depthWrite:!1}));for(const R of Ac(h,10)){const z=new Zt;z.position.set(R.pos.x,R.pos.y+.04,R.pos.z),z.rotation.order="YXZ",z.rotation.set(-h.roadPitch(R.index,R.yaw),R.yaw,0);const D=new G(new Le(3.2,6),Ue);D.rotation.x=-Math.PI/2,z.add(D),n.add(z)}const Fe=new Zt;Fe.position.set(mt.pos.x,mt.pos.y,mt.pos.z),Fe.rotation.y=Math.atan2(mt.tangent.x,mt.tangent.z);const le=_(new vt({color:2896964,flatShading:!0})),Ke=t.width+6;for(const R of[-Ke/2,Ke/2]){const z=new G(new _t(.55,7.6,.55),le);z.position.set(R,3.8,0),Fe.add(z)}const An=new G(new _t(Ke+.6,.75,.75),le);An.position.set(0,7.6,0),Fe.add(An);const Ha=new vi(.3,6,4),ea=[];for(let R=0;R<5;R++){const z=_(new ve({color:3804434})),D=new G(Ha,z);D.position.set((R-2)*.95,6.95,.45),Fe.add(D),ea.push({mat:z})}n.add(Fe);const jn=_(Vd()),hs=_(new vt({map:jn,flatShading:!0,side:ce})),Va=new G(Vn(wt,{aOff:Z.inner+.2,bOff:Z.outer+.4,aY:R=>R.y+.015,bY:R=>R.y+.015,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1.3,closed:!1}),hs);jn.repeat.set(2,1),n.add(Va);for(const[R,z]of[[et,et+ir],[et+Z.span-Oa,et+Z.span]])n.add(new G(Vn(Sl(h,R,z+1),{aOff:m-.4,bOff:Z.inner+.3,aY:D=>D.y+.012,bY:D=>D.y+.012,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:D=>h.wrap(R+D)}),hs));const na=_(new ve({color:16054010}));for(const R of[Z.inner+.55,Z.fastLane+(Z.serviceLane-Z.fastLane)*.5,Z.outer-1.15])n.add(new G(Vn(wt,{aOff:R,bOff:R+.3,aY:z=>z.y+.03,bY:z=>z.y+.03,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1}),na));for(let R=4;R<wt.length-4;R+=6){const z=wt[R],D=new G(new Le(.28,3.2),na);D.position.set(z.pos.x+z.right.x*(Z.inner+Z.outer)*.5,z.pos.y+.03,z.pos.z+z.right.z*(Z.inner+Z.outer)*.5),D.rotation.x=-Math.PI/2,D.rotation.z=-Math.atan2(z.tangent.x,z.tangent.z),n.add(D)}const ds=_(new vt({color:14169131,flatShading:!0})),Wa=(R,z,D)=>{const j=new Zt,q=Math.max(1,R.length-1),it=new Zn(_(new _t(Zd,yl,1)),D,q),st=new Zn(_(new _t(Zd+.16,.14,1)),ds,q),dt=new Ae;for(let Pt=0;Pt<q;Pt++){const lt=R[Pt],Xt=R[Pt+1],Kt=lt.pos.x+lt.right.x*z,Ee=lt.pos.z+lt.right.z*z,ze=Xt.pos.x+Xt.right.x*z,Be=Xt.pos.z+Xt.right.z*z,Kn=(lt.pos.y+Xt.pos.y)*.5;dt.position.set((Kt+ze)/2,Kn+yl/2,(Ee+Be)/2),dt.rotation.set(0,Math.atan2(ze-Kt,Be-Ee),0),dt.scale.set(1,1,Math.hypot(ze-Kt,Be-Ee)+.08),dt.updateMatrix(),it.setMatrixAt(Pt,dt.matrix),dt.position.y=Kn+yl+.07,dt.updateMatrix(),st.setMatrixAt(Pt,dt.matrix)}return j.add(it,st),j},us=_(new vt({color:15002098,flatShading:!0}));n.add(Wa(Sl(h,et+ir,et+Z.span-Oa+1),Z.inner,us));const ia=Z.outer+8.5;for(let R=0;R<Rc;R++){const z=Pc(Z,R,x),D=h.sample(z),j=D.pos.x+D.right.x*ia,q=D.pos.z+D.right.z*ia;if(!Cs(h,j,q,D.tangent.x,D.tangent.z,D.right.x,D.right.z,6,4.2,m+2.5,z,12))continue;const it=hb(11.5,8);it.position.set(j,Ut(j,q),q),it.rotation.y=Math.atan2(-D.right.x,-D.right.z),n.add(it)}const Rn=new Zt;{const R=h.sample(Z.boxIndex),z=_(new vt({color:16763176,emissive:9063680,emissiveIntensity:.8,shininess:90})),D=_(new ve({color:16726832,side:ce})),j=new Zt,q=new G(new _e(.12,.55,2.1,8,1,!0),_(new ve({color:16763176,transparent:!0,opacity:.3,side:ce,depthWrite:!1})));q.position.y=1.25,j.add(q);const it=new G(new $n(2.25,.24,8,24),z);it.rotation.x=Math.PI/2,it.position.y=.28,j.add(it);const st=new G(new $n(1.55,.1,6,24),D);st.rotation.x=Math.PI/2,st.position.y=.32,j.add(st);const dt=new G(new In(.9,1.9,6),z);dt.rotation.x=Math.PI,dt.position.y=3.25,j.add(dt),Rn.add(j);const Pt=document.createElement("canvas");Pt.width=256,Pt.height=64;const lt=Pt.getContext("2d");lt.fillStyle="#17100a",lt.fillRect(0,0,256,64),lt.strokeStyle="#ffc928",lt.lineWidth=5,lt.strokeRect(3,3,250,58),lt.fillStyle="#fff4c2",lt.font="bold 30px monospace",lt.textAlign="center",lt.textBaseline="middle",lt.fillText("YOUR BOX",128,33);const Xt=_(new Js(Pt));Xt.magFilter=Te,Xt.minFilter=Te,Xt.generateMipmaps=!1;const Kt=new G(new Le(6.4,1.6),_(new ve({map:Xt,side:ce,transparent:!0,depthWrite:!1})));Kt.position.y=4.65,Rn.add(Kt),Rn.position.set(R.pos.x+R.right.x*Z.serviceLane,R.pos.y+.15,R.pos.z+R.right.z*Z.serviceLane),Rn.userData.baseY=R.pos.y+.15,Rn.userData.spinner=j,Rn.rotation.y=Math.atan2(-R.right.x,-R.right.z),Rn.visible=!1,n.add(Rn)}const gr={step:_(new vt({color:10134450,flatShading:!0})),roof:_(new vt({color:3818324,flatShading:!0})),crowd:_(new vt({map:_(hy()),flatShading:!0,side:ce}))},xr=a?[.04,.28,.67,.91]:[.02,.07,.12,.17,.225,.28,.335,.39,.445,.5,.555,.61,.665,.72,.775,.83,.885,.94,.975],qa=(s.objects?.length??0)>0;qa||xr.forEach((R,z)=>{const D=Math.floor(R*x),j=h.sample(D),q=z===0,it=q?76:40+z%3*7,st=q?6:4,dt=m+(q?23:27),Pt=z%2===0?[-1,1]:[1,-1];for(const lt of Pt){const Xt=j.pos.x+j.right.x*lt*dt,Kt=j.pos.z+j.right.z*lt*dt;let Ee=!0;const ze=Math.max(7,Math.ceil(it/5)),Be=st*1.7+1.5,Kn=Math.max(3,Math.ceil(Be/3));for(let Ar=0;Ar<=ze&&Ee;Ar++){const vh=(Ar/ze-.5)*it;for(let Rr=0;Rr<=Kn;Rr++){const yh=-1.2+Rr/Kn*(Be+1.2),Kf=Xt+j.tangent.x*vh-j.right.x*lt*yh,Zf=Kt+j.tangent.z*vh-j.right.z*lt*yh;if(ga(h,Kf,Zf)<m+9){Ee=!1;break}}}if(!Ee||!nu(h,Xt,Kt,21,D,30))continue;const aa=eu(it,st,gr);aa.position.set(Xt,Ut(Xt,Kt),Kt),aa.rotation.y=Math.atan2(-j.right.x*lt,-j.right.z*lt),n.add(aa);break}});const w=_(new _t(1,1,1)),F=_(new vt({color:11055293,flatShading:!0})),Y=_(new vt({color:9081503,flatShading:!0}));for(const R of h.bridges){const z=Math.max(5,Math.round(17/h.spacing)),D=Math.round(R.ramp*.62);for(let j=-D;j<=D;j+=z){const q=h.wrap(R.index+j),it=h.sample(q),st=it.pos;if(p[q]-m<5)continue;for(const Pt of[-1,1]){const lt=Hn(p[q],m,m+9.5,1.4,fn(h,p[q],q,Pt,1.4)),Xt=st.x+it.right.x*Pt*lt,Kt=st.z+it.right.z*Pt*lt,Ee=Ut(Xt,Kt),ze=st.y-Ee;if(ze<2.6)continue;const Be=new G(w,F);Be.scale.set(1.6,ze,1.6),Be.position.set(Xt,Ee+ze/2,Kt),Be.rotation.y=Math.atan2(it.tangent.x,it.tangent.z),n.add(Be)}const dt=new G(w,Y);dt.scale.set(m*2+21,.75,1.5),dt.position.set(st.x,st.y-.62,st.z),dt.rotation.y=Math.atan2(it.tangent.x,it.tangent.z),n.add(dt)}}const K=[16766023,16727425,3532799,11992893];for(let R=0;R<12;R++){const z=Math.floor((R+.5)/12*x),D=h.sample(z),j=m+12.4;for(const q of R%2===0?[1,-1]:[-1,1]){const it=D.pos.x+D.right.x*q*j,st=D.pos.z+D.right.z*q*j;if(!Cs(h,it,st,D.tangent.x,D.tangent.z,D.right.x,D.right.z,3.4,2.8,m+2.5,z,16))continue;const dt=db(K[R%K.length]);dt.position.set(it,Ut(it,st),st),dt.rotation.y=Math.atan2(-D.right.x*q,-D.right.z*q),n.add(dt);break}}const H=_(new _t(.14,1.1,.14)),ht=_(new _t(.09,.13,1)),bt=_(new vt({color:10003636,flatShading:!0})),Et=Math.max(3,Math.round(7/h.spacing)),Ct=[],Ft=[],Dt=new Ae;for(let R=0;R<x;R+=Et){if(Dn(Z,R,x)||p[R]-m<22)continue;const z=h.sample(R),D=h.sample(R+Et),j=m+13.5;for(const q of[-1,1]){const it=Hn(p[R],m,j,.5,fn(h,p[R],R,q,.5)),st=Hn(p[h.wrap(R+Et)],m,j,.5,fn(h,p[h.wrap(R+Et)],R+Et,q,.5));if(it<j-.01||st<j-.01)continue;const dt=it*q,Pt=st*q,lt=z.pos.x+z.right.x*dt,Xt=z.pos.z+z.right.z*dt,Kt=D.pos.x+D.right.x*Pt,Ee=D.pos.z+D.right.z*Pt,ze=Math.hypot(Kt-lt,Ee-Xt);if(ze<2)continue;const Be=Ut(lt,Xt),Kn=Ut(Kt,Ee);Dt.position.set(lt,Be+.55,Xt),Dt.rotation.set(0,Math.atan2(z.tangent.x,z.tangent.z),0),Dt.scale.setScalar(1),Dt.updateMatrix(),Ct.push(Dt.matrix.clone());for(const aa of[.42,.84])Dt.position.set((lt+Kt)/2,(Be+Kn)/2+aa,(Xt+Ee)/2),Dt.rotation.set(0,Math.atan2(Kt-lt,Ee-Xt),0),Dt.scale.set(1,1,ze+.12),Dt.updateMatrix(),Ft.push(Dt.matrix.clone())}}if(Ct.length){const R=new Zn(H,bt,Ct.length);Ct.forEach((D,j)=>R.setMatrixAt(j,D)),n.add(R);const z=new Zn(ht,bt,Ft.length);Ft.forEach((D,j)=>z.setMatrixAt(j,D)),n.add(z)}const It=_(new _e(.62,.62,.42,8)),ge=_(new vt({color:1776418,flatShading:!0})),xe=[],ue=new Ae,cn=[...tu(h)].sort((R,z)=>z[1]-z[0]-(R[1]-R[0])).slice(0,12);for(const[R,z]of cn){const D=Math.round((R+z)/2),j=h.sample(D).curvature>0?-1:1;for(let q=0;q<6;q++){const it=h.wrap(R+Math.round((q+.5)/5*(z-R))),st=h.sample(it),dt=m+10.4,Pt=Hn(p[it],m,dt,.5,fn(h,p[it],it,j,.5));if(!(Pt<dt-.01))for(let lt=0;lt<3;lt++){const Xt=st.pos.x+st.right.x*j*Pt,Kt=st.pos.z+st.right.z*j*Pt;ue.position.set(Xt,Ut(Xt,Kt)+.21+lt*.42,Kt),ue.rotation.set(0,0,0),ue.scale.setScalar(1),ue.updateMatrix(),xe.push(ue.matrix.clone())}}}const he=["#e63b2e","#1e6bff","#22d3a5","#ffd23f","#c084fc","#f97316","#35e7ff"],Nt=_(new Le(4.6,7)),Ve=_(new _t(.46,.95,.34)),fe=_(new vi(.22,6,4)),_n=_(new _t(.9,.55,.55)),Mi=_(new vt({color:14262379,flatShading:!0}));for(let R=0;R<Rc;R++){const z=Pc(Z,R,x),D=h.sample(z),j=he[R%he.length],q=Math.atan2(D.tangent.x,D.tangent.z),it=_(py(j,`P${R+1}`)),st=new Zt;st.position.set(D.pos.x+D.right.x*Z.serviceLane,D.pos.y+.04,D.pos.z+D.right.z*Z.serviceLane),st.rotation.y=q;const dt=new G(Nt,_(new ve({map:it,transparent:!0,depthWrite:!1})));dt.rotation.x=-Math.PI/2,st.add(dt),n.add(st);const Pt=_(new vt({color:j,flatShading:!0})),lt=_(new vt({color:2765378,flatShading:!0}));for(let Kt=0;Kt<3;Kt++){const Ee=(Kt-1)*1.9,ze=Z.outer-2.6,Be=new G(Ve,Pt);Be.position.set(D.pos.x+D.right.x*ze+D.tangent.x*Ee,D.pos.y+.48,D.pos.z+D.right.z*ze+D.tangent.z*Ee),Be.rotation.y=q;const Kn=new G(fe,Mi);Kn.position.set(Be.position.x,D.pos.y+1.16,Be.position.z),n.add(Be,Kn)}const Xt=new G(_n,lt);Xt.position.set(D.pos.x+D.right.x*(Z.outer-3.2)-D.tangent.x*3.2,D.pos.y+.28,D.pos.z+D.right.z*(Z.outer-3.2)-D.tangent.z*3.2),Xt.rotation.y=q,n.add(Xt);for(let Kt=0;Kt<3;Kt++)ue.position.set(D.pos.x+D.right.x*(Z.outer-3.2)+D.tangent.x*3.2,D.pos.y+.2+Kt*.42,D.pos.z+D.right.z*(Z.outer-3.2)+D.tangent.z*3.2),ue.rotation.set(0,0,0),ue.updateMatrix(),xe.push(ue.matrix.clone())}if(xe.length){const R=new Zn(It,ge,xe.length);xe.forEach((z,D)=>R.setMatrixAt(D,z)),n.add(R)}const tn=_(new vt({color:5989751,flatShading:!0})),ii=_(new vt({color:2831170,flatShading:!0})),Ne=_(new ve({color:1778736}));for(let R=0;R<7;R++){const z=Math.floor((R+.5)/7*x),D=h.sample(z),j=R%2===0?1:-1,q=m+15.5,it=D.pos.x+D.right.x*j*q,st=D.pos.z+D.right.z*j*q;if(!Cs(h,it,st,D.tangent.x,D.tangent.z,D.right.x,D.right.z,2.1,2.1,m+2.5,z,10))continue;const dt=new Zt;for(const Xt of[-1,1])for(const Kt of[-1,1]){const Ee=new G(w,tn);Ee.scale.set(.34,9,.34),Ee.position.set(Xt*1.05,4.5,Kt*1.05),dt.add(Ee)}const Pt=new G(w,ii);Pt.scale.set(3.4,2.1,3.4),Pt.position.y=10,dt.add(Pt);const lt=new G(w,Ne);lt.scale.set(.8,.8,.8),lt.position.set(0,10,2.05),dt.add(lt),dt.position.set(it,Ut(it,st),st),dt.rotation.y=Math.atan2(-D.right.x*j,-D.right.z*j),n.add(dt)}for(let R=0;R<5;R++){const z=h.wrap(Math.floor((.18+R*.15)*x));if(p[z]-m<3.5)continue;const D=h.sample(z);let j=!0;for(const Pt of[-1,1]){const lt=D.pos.x+D.right.x*Pt*(m+1.4),Xt=D.pos.z+D.right.z*Pt*(m+1.4);nu(h,lt,Xt,m+1.4,z,8)||(j=!1)}if(!j)continue;const q=new Zt;q.position.set(D.pos.x,D.pos.y,D.pos.z),q.rotation.y=Math.atan2(D.tangent.x,D.tangent.z);for(const Pt of[-(m+1.4),m+1.4]){const lt=new G(w,ii);lt.scale.set(.5,7.2,.5),lt.position.set(Pt,3.6,0),q.add(lt)}const it=new G(w,ii);it.scale.set(m*2+3.2,.62,.62),it.position.y=7.2,q.add(it);const st=_(new vt({map:Hd(R+1),flatShading:!0})),dt=new G(new Le(m*2+1.6,1.9),st);dt.position.set(0,6.15,.42),q.add(dt),n.add(q)}const Fn=_(new vt({color:15001839,flatShading:!0})),fs=_(new vt({color:4882344,flatShading:!0,shininess:80}));for(let R=0;R<4;R++){const z=et+8+R*10,D=h.sample(z),j=D.pos.x+D.right.x*(Z.outer+22),q=D.pos.z+D.right.z*(Z.outer+22);if(!Cs(h,j,q,D.tangent.x,D.tangent.z,D.right.x,D.right.z,8.5,4.2,m+2.5,z,20))continue;const it=new Zt,st=new G(w,Fn);st.scale.set(16,4.6,7),st.position.y=2.3;const dt=new G(w,fs);dt.scale.set(16.2,1.5,7.2),dt.position.y=3.3;const Pt=new G(w,ii);Pt.scale.set(17,.5,8),Pt.position.y=5.05;const lt=new G(w,tn);lt.scale.set(17,.35,.3),lt.position.set(0,5.6,4),it.add(st,dt,Pt,lt),it.position.set(j,Ut(j,q),q),it.rotation.y=Math.atan2(-D.right.x,-D.right.z),n.add(it)}for(let R=0;R<6;R++){const z=et+6+R*11,D=h.sample(z),j=D.pos.x+D.right.x*(Z.outer+16),q=D.pos.z+D.right.z*(Z.outer+16);if(!Cs(h,j,q,D.tangent.x,D.tangent.z,D.right.x,D.right.z,5.6,1.6,m+2.5,z,15))continue;const it=new Zt,st=new G(w,Fn);st.scale.set(7.5,2.6,2.6),st.position.y=1.7;const dt=new G(w,fs);dt.scale.set(2.2,2.1,2.5),dt.position.set(4.4,1.3,0),it.add(st,dt),it.position.set(j,Ut(j,q),q),it.rotation.y=Math.atan2(-D.right.x,-D.right.z),n.add(it)}const hn=[15088430,1993727,2282405,16765503].map(R=>_(new vt({color:R,flatShading:!0,side:ce})));let Gi=0,$a=0;for(;!qa&&Gi<10&&$a<500;){$a++;const R=Math.floor(Math.random()*x),z=h.sample(R),D=Math.random()<.5?1:-1,j=m+24+Math.random()*24,q=z.pos.x+z.right.x*D*j,it=z.pos.z+z.right.z*D*j;if(!Cs(h,q,it,z.tangent.x,z.tangent.z,z.right.x,z.right.z,4.5,4.5,m+2.5,R,16)||ga(h,q,it)<m+15)continue;const st=new Zt,dt=new G(new In(4.4,2.6,4),hn[Gi%hn.length]);dt.position.y=2.9,dt.rotation.y=Math.PI/4,st.add(dt);for(const lt of[-1,1])for(const Xt of[-1,1]){const Kt=new G(w,tn);Kt.scale.set(.16,2.4,.16),Kt.position.set(lt*2.6,1.2,Xt*2.6),st.add(Kt)}const Pt=new G(w,ii);Pt.scale.set(3.4,.9,1.6),Pt.position.set(0,.45,0),st.add(Pt),st.position.set(q,Ut(q,it),it),st.rotation.y=Math.random()*Math.PI,n.add(st),Gi++}const Xa=_(new _e(.34,.48,3,5)),zf=_(new In(2.3,5.4,6)),Bf=_(new vt({color:5256479,flatShading:!0})),Gf=_(new vt({color:e.id==="night"?1849898:e.ground==="sand"?5077562:3107636,flatShading:!0})),Ya=Math.max(1,Math.min(2.4,(b/1250)**2)),vr=Math.round(340*Ya),yr=new Zn(Xa,Bf,vr),br=new Zn(zf,Gf,vr),We=new Ae;let ps=0,sa=0;for(;ps<vr&&sa<7e3;){sa++;const R=(Math.random()-.5)*b,z=(Math.random()-.5)*b;if(ga(h,R,z)<26||xt(R,z,8))continue;const D=.7+Math.random()*1.3,j=Ut(R,z);We.position.set(R,j+1.5*D,z),We.scale.setScalar(D),We.rotation.y=Math.random()*Math.PI,We.updateMatrix(),yr.setMatrixAt(ps,We.matrix),We.position.y=j+5.2*D,We.updateMatrix(),br.setMatrixAt(ps,We.matrix),ps++}yr.count=ps,br.count=ps,n.add(yr,br);const Hf=_(new er(2.6,0)),Vf=_(new vt({color:e.id==="night"?2048048:e.ground==="sand"?6589502:3963452,flatShading:!0})),gh=Math.round(170*Ya),_r=new Zn(Hf,Vf,gh);let Mr=0,xh=0;for(;Mr<gh&&xh<8e3;){xh++;const R=(Math.random()-.5)*b,z=(Math.random()-.5)*b;if(ga(h,R,z)<22||xt(R,z,8))continue;const D=.7+Math.random()*1.2;We.position.set(R,Ut(R,z)+3.1*D,z),We.scale.set(D*1.12,D*.92,D*1.12),We.rotation.y=Math.random()*Math.PI,We.updateMatrix(),_r.setMatrixAt(Mr++,We.matrix)}_r.count=Mr,n.add(_r);const Wf=_(new er(1,0)),qf=_(new vt({color:e.id==="night"?1585695:e.ground==="sand"?6060602:2908721,flatShading:!0})),Sr=Math.round(250*Ya),Er=new Zn(Wf,qf,Sr),$f=_(new th(1,0)),Xf=_(new vt({color:e.id==="night"?2765378:e.ground==="sand"?10123861:7304056,flatShading:!0})),wr=Math.round(110*Ya),Tr=new Zn($f,Xf,wr);let ja=0,Ka=0;for(sa=0;(ja<Sr||Ka<wr)&&sa<16e3;){sa++;const R=(Math.random()-.5)*b*.75,z=(Math.random()-.5)*b*.75;if(ga(h,R,z)<20||xt(R,z,6))continue;const D=.6+Math.random()*1.5,j=Ka<wr&&Math.random()<.25;We.position.set(R,Ut(R,z)+(j?.4:.5)*D,z),We.scale.setScalar(j?D*1.5:D),We.rotation.set(0,Math.random()*Math.PI,0),We.updateMatrix(),j?Tr.setMatrixAt(Ka++,We.matrix):ja<Sr&&Er.setMatrixAt(ja++,We.matrix)}Er.count=ja,Tr.count=Ka,n.add(Er,Tr);const Yf=_(new vt({color:e.ground==="sand"?10254924:e.id==="night"?1320477:4158272,flatShading:!0}));for(let R=0;R<9;R++){const z=R/9*Math.PI*2+.4,D=Math.max(520,v+220)+R%3*80,j=32+R*17%42,q=new G(new In(110+R*23%60,j,6),Yf);q.position.set(Math.cos(z)*D,Ki+j/2-6,Math.sin(z)*D),q.rotation.y=z,n.add(q)}const jf=_(new vt({color:e.ground==="sand"?9068348:e.id==="night"?1055276:4874059,flatShading:!0,fog:!0}));for(let R=0;R<12;R++){const z=R/12*Math.PI*2+Math.random()*.3,D=Math.max(720,v+420)+Math.random()*260,j=110+Math.random()*180,q=new G(new In(90+Math.random()*80,j,5),jf);q.position.set(Math.cos(z)*D,Ki+j/2-20,Math.sin(z)*D),q.rotation.y=Math.random()*Math.PI,n.add(q)}if(e.lights){const R=_(new vt({color:2765378,flatShading:!0})),z=_(new ve({color:16770728})),D=_(new _e(.16,.22,8.5,5)),j=_(new vi(.42,6,4));for(let q=0;q<(a?6:32);q++){const it=Math.floor(q/32*x);if(Dn(Z,it,x)||p[h.wrap(it)]-m<12.5)continue;const st=h.sample(it),dt=q%2===0?1:-1,Pt=Hn(p[h.wrap(it)],m,m+11.5,.5,fn(h,p[h.wrap(it)],it,dt,.5));if(Pt<m+11.5-.01)continue;const lt=st.pos.x+st.right.x*dt*Pt,Xt=st.pos.z+st.right.z*dt*Pt,Kt=Ut(lt,Xt),Ee=new G(D,R);Ee.position.set(lt,Kt+4.25,Xt),n.add(Ee);const ze=new G(j,z);ze.position.set(lt,Kt+8.5,Xt),n.add(ze)}for(let q=0;q<5;q++){const it=h.sample(Math.floor(q/5*x)),st=new bx(16768168,55,90,2);st.position.set(it.pos.x,it.pos.y+7,it.pos.z),n.add(st)}}for(const R of cb(s.id)){const z=h.wrap(Math.round(R.at*x)),D=h.sample(z),j=Math.atan2(D.tangent.x,D.tangent.z)+(R.rotation??0),q=R.kind==="tunnel"?0:R.kind==="water"?m+105*R.scale:(a?m+27:m+42)*R.scale,it=D.pos.x+D.right.x*R.side*q,st=D.pos.z+D.right.z*R.side*q,dt=R.kind==="water"?Ki+.22:h.terrainY(it,st);E(R.kind,it,st,dt,R.scale,j,m*2)}for(const R of i.objects??[]){if(!Number.isFinite(R.x)||!Number.isFinite(R.z))continue;const z=R.kind==="water"?Ki+.22:h.terrainY(R.x,R.z);E(R.kind,R.x,R.z,z,Math.max(.4,Math.min(5,R.scale||1)),R.rotation||0,m*2)}if(s.objects&&s.objects.length)for(const R of s.objects){const z=qo(R,h);R.span||(z.position.y=h.terrainY(R.x,R.z)+(R.y??0)),n.add(z)}return{group:n,path:h,startLights:ea,pitLane:Z,authoredObjects:s.objects?.length??0,pitMarker:Rn,dispose(){n.traverse(R=>{const z=R;z.geometry&&z.geometry.dispose();const D=z.material;Array.isArray(D)?D.forEach(j=>j.dispose()):D?.dispose()});for(const R of T)R.dispose()}}}const fb=7,If=18,pb=6,iu={phase:"none",offset:null,cap:null,hold:!1};function mb(s){return s*s/(2*If)}function gb(s){const{pit:t,count:e,spacing:n,state:i}=s;if(i.pitPhase==="service")return{phase:"service",offset:t.serviceLane,cap:0,hold:!0};const a=((s.index-t.entry)%e+e)%e;if(!(a<t.span)){i.pitPhase="none";const c=((t.entry-s.index)%e+e)%e*n;return!i.pitRequest||c>mb(s.speed)+40?iu:(i.pitPhase="approach",{phase:"approach",offset:c<45?t.fastLane:null,cap:Math.max(Oi,Math.sqrt(2*If*c)),hold:!1})}if(i.pitPhase==="out")return{phase:"out",offset:a>t.span-Oa?0:t.fastLane,cap:Oi,hold:!1};if(!i.pitRequest)return i.pitPhase="none",iu;const r=-Ma(s.index,e,s.box)*n;return r<-Math.max(pb,s.bayMetres)?(i.pitRequest=!1,i.pitPhase="out",{phase:"out",offset:t.fastLane,cap:Oi,hold:!1}):(i.pitPhase="stopping",r<=.7?{phase:"stopping",offset:t.serviceLane,cap:0,hold:!0}:{phase:"stopping",offset:t.serviceLane,cap:Math.min(Oi,Math.sqrt(2*fb*r)+.5),hold:!1})}const xb=.2,vb=.15,yb=.064,bb=.012;function _b(s,t,e){const n=Math.max(0,Math.min(1,s));if(e<=0)return n;if(t.deploy&&n>.02&&t.throttle>.1)return Math.max(0,n-xb*e);const i=t.brake>0&&t.speed>6?vb:t.throttle<.2?yb:bb;return Math.min(1,n+i*e)}const Cn=780,Mb=3.55,uh=9.81,Dc=28;function or(s){return Math.min(Dc,Math.max(.1,s*uh*.9))}function rr(s,t=0){const e=1-.1*de.clamp(t,0,1);return Math.max(0,s*uh*5.2*e)}function Sb(s){return .72/(1+Math.max(0,s)*.015)}class Eb{pos=new C;vel=new C;yaw=0;speed=0;steerSmooth=0;boost=1;gear=1;wheelDistance=0;wallImpact=0;boostActive=!1;draft=0;dirtyAir=0;maxSpeed;power;yawRate=0;slipAngle=0;damage=0;lateralLoad=0;wheelspin=0;locking=0;vLong=0;vLat=0;lastAx=0;constructor(t=88,e=27){this.maxSpeed=t,this.power=e}reset(t,e){this.pos.copy(t),this.yaw=e,this.vel.set(0,0,0),this.speed=0,this.vLong=0,this.vLat=0,this.yawRate=0,this.slipAngle=0,this.lastAx=0,this.steerSmooth=0,this.gear=1,this.wallImpact=0,this.draft=0,this.dirtyAir=0,this.lateralLoad=0,this.wheelspin=0,this.locking=0}syncBodyVelocity(){const t=Math.sin(this.yaw),e=Math.cos(this.yaw),n=Math.cos(this.yaw),i=-Math.sin(this.yaw);this.vLong=this.vel.x*t+this.vel.z*e,this.vLat=this.vel.x*n+this.vel.z*i,this.speed=Math.hypot(this.vel.x,this.vel.z)}applyImpulse(t,e,n=0,i=0){this.vel.x+=t,this.vel.z+=e,this.yawRate+=(i*t*Cn-n*e*Cn)/1180,this.yawRate=de.clamp(this.yawRate,-3,3),this.syncBodyVelocity()}addDamage(t){this.damage=de.clamp(this.damage+t,0,1)}limitSpeed(t){const e=Math.hypot(this.vel.x,this.vel.z);if(e<=t||e<1e-4)return;const n=Math.max(0,t)/e;this.vel.x*=n,this.vel.z*=n,this.syncBodyVelocity()}halt(){this.vel.set(0,0,0),this.yawRate=0,this.syncBodyVelocity()}step(t,e,n){this.syncBodyVelocity();const i={wall:!1,kerb:e.onKerb,offTrack:!e.onTrack,boostActive:!1,slide:0};this.steerSmooth+=(t.steer-this.steerSmooth)*Math.min(1,n*14);const a=this.speed,o=!e.onTrack,r=t.ers&&this.boost>.02&&t.throttle>.1;i.boostActive=r,this.boostActive=r,this.boost=_b(this.boost,{deploy:t.ers,throttle:t.throttle,brake:t.brake,speed:a},n);const l=Math.max(.3,e.grip*(1-.16*this.damage)*(o?.85:1)),c=this.steerSmooth*Sb(a),d=this.topSpeed,u=Math.max(0,1-Math.pow(Math.min(1,Math.abs(this.vLong)/Math.max(8,d)),2)),f=t.throttle*Cn*this.power*u*(r?1.5:1),h=l*Cn*uh*1;this.wheelspin=t.throttle>.05&&h>0?de.clamp((f-h)/h,0,1):0;let m=Math.min(f,h),x=0;if(t.brake>0){const J=or(l),X=t.brake*Dc;this.locking=a>2&&X>J?de.clamp((X-J)/Math.max(1,J),0,1):0,x=Math.min(t.brake*Cn*Dc,Cn*J)}else this.locking=0;t.throttle<.05&&t.brake>.5&&a<2&&(m=0,x=-t.brake*Cn*6);const p=Math.abs(this.vLong)<.15?0:Math.sign(this.vLong),g=.4*this.vLong*Math.abs(this.vLong)+2*this.vLong,M=t.throttle<.1&&t.brake<.1?p*Cn*1.2:p*Cn*.3,v=o?p*Cn*(e.onGravel?1.6:1):0;let P=(m-Math.sign(this.vLong||1)*Math.abs(x)-g-M-v)/Cn;t.brake>0&&a>.5&&(P=Math.min(P,-or(l)*t.brake)),t.brake>0&&a<.5&&t.throttle<.05&&(P=x/Cn),t.handbrake&&a>3&&(this.vLong*=.995,P-=.5);const T=this.vLong/Mb*Math.tan(c),_=Math.abs(this.vLong*T),A=rr(l,this.damage);let I=T;_>A&&Math.abs(this.vLong)>.5&&(I=Math.sign(T)*(A/Math.abs(this.vLong))),this.yawRate+=(I-this.yawRate)*Math.min(1,n*8),this.yawRate-=this.yawRate*.5*n,this.yawRate=de.clamp(this.yawRate,-2.6,2.6),this.vLong+=P*n,this.vLong=de.clamp(this.vLong,-12,d),this.vLat*=Math.max(0,1-1.8*n),this.vLat=de.clamp(this.vLat,-6,6),this.yaw+=this.yawRate*n,this.slipAngle=Math.atan2(this.vLat,Math.abs(this.vLong)+.6);const y=rr(l,this.damage);this.lateralLoad=y>.01?de.clamp(Math.abs(this.vLong*this.yawRate)/y,0,1.2):0;const E=Math.sin(this.yaw),B=Math.cos(this.yaw),N=Math.cos(this.yaw),V=-Math.sin(this.yaw);this.vel.set(E*this.vLong+N*this.vLat,0,B*this.vLong+V*this.vLat),this.speed=Math.hypot(this.vel.x,this.vel.z),this.pos.x+=this.vel.x*n,this.pos.z+=this.vel.z*n,this.wheelDistance+=this.speed*n,this.wallImpact=Math.max(0,this.wallImpact-n*3);const $=this.maxSpeed/8;this.gear=this.speed<.8?1:Math.min(8,Math.floor(this.speed/$)+1);const W=Math.min(1,Math.abs(this.yawRate)/2.6+Math.abs(this.vLat)/6);return i.slide=W,i}get topSpeed(){return this.maxSpeed*(this.boostActive?1.13:1)*(1+.055*this.draft)*(1-.02*this.dirtyAir)*(1-.12*this.damage)}get forward(){return su.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),su}}const su=new C;function wb(s,t,e,n){const i=El(s,-1,1);if(n==="off")return i;const a=n==="high"?.28:.16,o=El(t*2.2-e*.68,-.55,.55);return El(i*(1-a)+o*a,-1,1)}function El(s,t,e){return Math.max(t,Math.min(e,s))}function Tb(s,t,e=null){const n=t==="wet"?.8:1,i=Na(s),a=e?Na(s,90):i;return{barrierOffsetAt(o,r=1){const l=s.halfWidth,c=s.wrap(o),d=r<0?-1:1;if(e&&d>0&&Dn(e,c,s.count)){const f=fn(s,a[c],c,d,os);return Sf(a[c],l,e.outer,f)}const u=fn(s,i[c],c,d,os);return pr(i[c],l,l+9.2,u)},resolve(o,r){const l=s.nearest(o,r),c=s.halfWidth,d=s.sample(l.index).right,u=e&&Tf(e,l.index,s.count)?e.inner:c+.3;if(!!e&&Dn(e,l.index,s.count)&&l.lateral>u&&l.lateral<=e.outer+1.2)return{index:l.index,lateral:l.lateral,bankAngle:s.bankAngleAt(l.index),rightX:d.x,rightZ:d.z,onTrack:!0,onKerb:!1,onGravel:!1,onPitLane:!0,grip:n*.98};const h=Math.abs(l.lateral),m=h<=c,x=h>c&&h<=c+1.7,p=h>c+1.7&&h<=c+7;let g=n;return m||(g*=x?.92:.64),{index:l.index,lateral:l.lateral,bankAngle:s.bankAngleAt(l.index),rightX:d.x,rightZ:d.z,onTrack:m,onKerb:x,onGravel:p,onPitLane:!1,grip:g}}}}const Ab={aggressive:{aggression:1,defense:.65,consistency:.72,tyreCare:1.12,braking:.045,lineBias:.15},defensive:{aggression:.5,defense:1,consistency:.86,tyreCare:.97,braking:-.02,lineBias:-.15},balanced:{aggression:.7,defense:.7,consistency:.85,tyreCare:1,braking:0,lineBias:0},smooth:{aggression:.55,defense:.6,consistency:.95,tyreCare:.82,braking:-.025,lineBias:.1},opportunistic:{aggression:.85,defense:.6,consistency:.78,tyreCare:.98,braking:.015,lineBias:-.1}},au=["aggressive","defensive","balanced","smooth","opportunistic"];function Rb(s){const t=Math.abs(Math.trunc(s));return au[(t*7+3)%au.length]}const Df=.86,Pb=11.5,wl=108,Nc=new WeakMap;function $o(s){const t=Nc.get(s);if(t)return t;const e=s.count,n=s.spacing,i=s.halfWidth,a=new Float32Array(e);for(let I=0;I<e;I++)a[I]=s.samples[I].curvature;const o=Math.max(1,Math.min(9,Math.round(8/n))),r=new Float32Array(e);let l=0;for(let I=-o;I<=o;I++)l+=o+1-Math.abs(I);for(let I=0;I<e;I++){let y=0;for(let E=-o;E<=o;E++)y+=a[((I+E)%e+e)%e]*(o+1-Math.abs(E));r[I]=y/l}const c=Math.max(.6,i-(i<=6?2.35:i<=8?2.3:2.4)),d=new Float32Array(e);for(let I=0;I<e;I++){const y=Math.max(-1,Math.min(1,r[I]*145));d[I]=y*c}const u=Math.max(18,Math.min(70,Math.round(2600/Math.max(1,n))));for(let I=0;I<u;I++){const y=d.slice();for(let E=0;E<e;E++){const B=y[(E-1+e)%e],N=y[E],V=y[(E+1)%e];d[E]=N+(B+V-2*N)*.28}}for(let I=0;I<e;I++)d[I]=Math.max(-c,Math.min(c,d[I]));const f=new Float32Array(e),h=new Float32Array(e);for(let I=0;I<e;I++){const y=s.samples[I],E=d[I];f[I]=y.pos.x+y.right.x*E,h[I]=y.pos.z+y.right.z*E}const m=new Float32Array(e),x=Math.max(1,Math.round(8/Math.max(.5,n)));for(let I=0;I<e;I++){const y=(I-x+e)%e,E=I,B=(I+x)%e,N=f[y],V=h[y],$=f[E],W=h[E],J=f[B],X=h[B],ct=Math.atan2($-N,W-V);let ft=Math.atan2(J-$,X-W)-ct;for(;ft>Math.PI;)ft-=Math.PI*2;for(;ft<-Math.PI;)ft+=Math.PI*2;const $t=Math.hypot($-N,W-V),Yt=Math.hypot(J-$,X-W),nt=Math.max(.1,($t+Yt)*.5);m[I]=ft/nt}const p=new Float32Array(e),g=Math.max(1,Math.min(9,Math.round(8/n)));let M=0;for(let I=-g;I<=g;I++)M+=g+1-Math.abs(I);for(let I=0;I<e;I++){let y=0;for(let E=-g;E<=g;E++)y+=m[((I+E)%e+e)%e]*(g+1-Math.abs(E));p[I]=y/M}const v=new Float32Array(e),b=rr(1,0)*Df;for(let I=0;I<e;I++){const y=Math.abs(p[I]);v[I]=y>1e-5?Math.sqrt(b/y):wl,v[I]=Math.min(v[I],wl)}const T=2*or(1)*n,_=2*Pb*n;for(let I=0;I<2;I++){for(let y=e-1;y>=0;y--){const E=v[(y+1)%e];v[y]=Math.min(v[y],Math.sqrt(E*E+T))}for(let y=0;y<e;y++){const E=v[(y-1+e)%e];v[y]=Math.min(v[y],Math.min(wl,Math.sqrt(E*E+_)))}}const A={offset:d,curvature:r,lineCurvature:p,speed:v};return Nc.set(s,A),A}function Cb(s){return Nc.get(s)??$o(s)}function Lb(s,t,e,n){const i=Math.max(.2,s),a=1-.1*Math.max(0,Math.min(1,t)),o=Math.max(.52,Math.min(1.01,.66+.18*Math.max(0,Math.min(1,e))+n.braking));return Math.sqrt(i*a*o/Df)}const Ib={rookie:.55,pro:1,ace:1.3};function Db(s){return s==="rookie"?93.5:s==="pro"?96:s==="ace"?98:96}function Nb(s,t,e=.5){const n=de.clamp(s,0,1),i=Math.abs(Math.trunc(t))%7*.0012,a=de.clamp(e,0,1)*.004;return 1+n*.032+i+a}function Ob(s){return s==="rookie"?.35:s==="pro"?.68:.96}function Ub(s){let t=null;for(const e of s)!Number.isFinite(e.gap)||e.gap<=.05||(!t||e.gap<t.gap)&&(t=e);return t}function kb(s,t,e,n){const i=Math.max(0,s),o=4+Math.max(0,e)*.36,r=Math.max(0,t-o);return Math.sqrt(i*i+2*Math.max(.1,n)*r)}class Fb{offset;phase=Math.random()*Math.PI*2;formPhase=Math.random()*Math.PI*2;formRate=.05+Math.random()*.08;clock=0;skill;pace;seed;reliability;personality;traits;tyreWearFactor;lastTargetSpeed=0;mistakeRisk=0;mistake=null;constructor(t,e=0,n=0,i){this.skill=t,this.seed=e,this.personality=i??Rb(e),this.traits=Ab[this.personality],this.tyreWearFactor=this.traits.tyreCare,this.reliability=.993+Math.random()*.006,this.offset=n,this.pace=Nb(t,e,Math.random())}update(t,e,n){const{path:i,phys:a}=t,o=i.halfWidth,r=i.spacing,l=i.count,c=S=>(S%l+l)%l,d=a.speed,u=c(t.index),f=Cb(i),h=this.traits;this.phase+=n*(1.3+this.skill),this.clock+=n;const m=t.launch===!0,x=t.pit??null,p=Math.max(.2,(t.grip??1)*(1-.1*Math.min(1,a.dirtyAir))),g=Lb(p,a.damage,this.skill,h),M=Math.round((4+d*.16)/r);let v=f.offset[c(u+M)]*(.96+Math.abs(this.seed)%5*.012)+h.lineBias;m&&(v=de.clamp(t.lateral,-o+1.8,o-1.8));const b=Math.abs(t.lateral),P=b>o-.25;!x&&P&&(v=Math.sign(t.lateral||1)*Math.max(0,o-2.1));const T=[];for(const S of t.cars){const U=(S.progress-t.progress)*i.length;U>-28&&U<170&&T.push({gap:U,lat:S.lateral,speed:S.speed})}const _=Ub(T),A=de.clamp(h.aggression*(.75+.35*Ib[e]),.2,1.3);let I=!1;const y=o<6.3;let E=0;if(y){const S=Math.max(6,Math.round(75/r));for(let U=1;U<=S;U++)E=Math.max(E,Math.abs(i.sample(u+U).curvature))}if(!m&&!x&&!t.noOvertake&&_&&!(y&&E>.0035)){const S=d-_.speed,U=24+A*30+this.skill*8,tt=Math.abs(_.lat-v)<4||Math.abs(_.lat-t.lateral)<3.8,Z=S>.4||_.speed<22||_.gap<Math.max(8,d*.32);if(_.gap<U&&tt&&Z){const et=Math.abs(_.lat)>.5?_.lat>0?-1:1:this.seed%2===0?-1:1,wt=3.05;for(const pt of[et,-et]){const xt=de.clamp(_.lat+pt*wt,-o+1.55,o-1.55);if(!(Math.abs(xt-_.lat)<2.55||Math.abs(xt)>o-1.25||T.some(ot=>Math.abs(ot.lat-xt)<2.6&&ot.gap>-9&&ot.gap<_.gap+18))){v=xt,I=!0;break}}}}if(!m&&!x&&!I&&h.defense>.62){let S=null;for(const U of T)U.gap>=-.5||U.gap<-20||U.speed<d+.4||Math.abs(U.lat-v)>3.4||(!S||U.gap>S.gap)&&(S=U);if(S){const U=Math.sign(f.curvature[c(u+M)])||0;U!==0&&(v=de.clamp(v+U*h.defense*.9,-o+1.55,o-1.55))}}let B=!1,N=!1;const V=3.25,$=-o+1.55,W=o-1.55;if(!x)for(const S of T){if(Math.abs(S.gap)>7||Math.abs(S.lat-t.lateral)>6.6)continue;N=!0;const U=t.lateral>=S.lat?1:-1;if(U>0){const tt=Math.min(W,S.lat+V);v<tt&&(tt<=W?v=tt:v=W)}else{const tt=Math.max($,S.lat-V);v>tt&&(tt>=$?v=tt:v=$)}if(Math.abs(S.lat-t.lateral)<2.2&&Math.abs(S.gap)<5){const tt=U*1.4;v=de.clamp(v+tt,$,W),(v===$||v===W)&&(B=!0)}}x?.offset!==void 0&&(v=x.offset);const J=x?3.4:P?4.2:B?4:m?4.5:N?1.35:2.6;this.offset+=(v-this.offset)*Math.min(1,n*J),this.offset=de.clamp(this.offset,-o+1.35,o-1.35);let X=0;const ct=Math.max(8,Math.round(60/r));for(let S=1;S<=ct;S++)X=Math.max(X,Math.abs(i.sample(u+S).curvature));const ut=Math.min(1,X*160),ft=_&&_.gap>-1&&_.gap<12?1:0,$t=Math.max(0,1-(t.grip??1)),Yt=(.0045+.032*(1-this.skill))*(.55+(1-h.consistency)*.6+.18*h.aggression)*(ut*.7+$t*1.6+ft*.25);if(this.mistake)this.mistake.timer-=n,this.mistake.timer<=0&&(this.mistake=null);else if(!t.cruise&&!m&&(this.mistakeRisk+=Yt*n,this.mistakeRisk>=1)){this.mistakeRisk=0;const S=Math.random(),U=S<.2&&d>12?"spin":S<.58?"wide":"lift";this.mistake={kind:U,timer:U==="lift"?1:2},U==="spin"&&(a.yawRate+=(Math.random()<.5?-1:1)*(.12+.18*(1-this.skill)))}if(this.mistake?.kind==="wide"){const S=this.offset>=0?1:-1;v=de.clamp(v+S*3,-o+1.3,o-1.3)}const nt=Math.min(1,.86+o*.0225),rt=f.speed[u]*g*nt,At=a.topSpeed*(.965+.03*this.skill),zt=1+(.006+(1-this.skill)*.008)*Math.sin(this.formPhase+this.clock*this.formRate);let Ot=this.pace*zt;if(t.leaderProgress!==void 0){const S=t.leaderProgress-t.progress;S>.02&&(Ot*=1+Math.min(.018,(S-.02)*.22))}const Ut=t.playerProgress-t.progress;Ot*=1+de.clamp(Ut*.45,-.012,.012),Ot*=1+.038*a.draft;let kt=Math.min(At*Ot,rt);const ee=Math.abs(f.lineCurvature[u]??f.curvature[u]);if(ee>1e-5){const S=Math.max(.52,Math.min(1,.66+.18*de.clamp(this.skill,0,1)+h.braking)),U=Math.sqrt(rr(p,a.damage)*S/ee)*nt;kt=Math.min(kt,U)}if(this.mistake&&(kt*=.92),P){const S=Math.max(0,b-(o-.25));kt*=Math.max(.62,1-S*.08)}if(x&&(kt=Math.min(kt,x.targetSpeed)),t.speedLimit!==void 0&&(kt=Math.min(kt,t.speedLimit)),t.cruise&&(kt=Math.min(kt,16)),kt=Math.max(x||t.cruise?0:15,kt),!x){const S=or(p);for(const U of T){if(U.gap<=.05||U.gap>Math.max(45,d*3.2))continue;const tt=Math.abs(U.lat-t.lateral)<2.75,Z=Math.abs(U.lat-this.offset)<2.7,et=Math.abs(U.lat-v)<2.55;if(!tt&&!Z&&!(et&&!I)||I&&!tt&&!Z)continue;const wt=m?3.5:0,pt=kb(U.speed,Math.max(0,U.gap-wt),d,S);kt=Math.min(kt,pt)}B&&_&&_.gap>0&&_.gap<12&&(kt=Math.min(kt,Math.max(0,_.speed-1)))}this.lastTargetSpeed=kt;const O=x?.offset!==void 0?6+d*.16:5.5+d*.24,je=i.offsetPoint(c(u+Math.round(O/r)),this.offset),ne=Math.atan2(je.x-a.pos.x,je.z-a.pos.z),ae=_a(ne-a.yaw),Gt=de.clamp(ae*2.2-a.yawRate*.68,-1,1);let me=d<kt?1:0;this.mistake?.kind==="lift"&&(me*=.25);const Ht=d>kt*1.02?de.clamp((d-kt)/7,0,1):0,L=!x&&d<kt-4&&d>28&&a.boost>.45&&Math.abs(f.curvature[u])<.004;return{throttle:me,brake:Ht,steer:Gt,ers:L,handbrake:!1}}}const ou=1.8,zb=6,ru=9,Bb=45,Gb=60,lu=32,Hb=3,Vb=20,Wb=40,qb=12,$b=3.5,Xb=6,cu=190,Yb=45,hu=7,jb=.62,Kb=.55,Zb=.3,Qb=.72,Jb=.5,t_=.17,du=.16,Tl=40,e_=2;class n_{flag="none";zones=[];scPhase="none";scTimer=0;suspended=!1;redPhase="none";redTimer=0;vscPhase="none";vscTimer=0;incidents=[];spacing=5;blue=new Set;hazard=new Map;scCount=0;redCount=0;deployCooldown=0;redCooldown=0;clearTime=0;pending=[];sinceUpdate=0;setBlue(t,e){e?this.blue.add(t):this.blue.delete(t)}isBlue(t){return this.blue.has(t)}notifyCollision(t,e){if(t<9||this.suspended||this.redPhase!=="none")return;const n=this.incidents.find(a=>Math.abs(a.index-e)*this.spacing<60),i=t>15;n?(n.life=hu,n.double=n.double||i):this.incidents.push({index:e,life:hu,double:i})}forget(t){this.hazard.delete(t),this.blue.delete(t)}takeEvents(){const t=this.pending;return this.pending=[],t}update(t,e,n){this.sinceUpdate+=t,this.spacing=n.spacing,this.deployCooldown=Math.max(0,this.deployCooldown-t),this.redCooldown=Math.max(0,this.redCooldown-t);for(const p of this.incidents)p.life-=t;if(this.incidents=this.incidents.filter(p=>p.life>0),this.redPhase==="slowing"&&(this.redTimer+=t),!n.racing||this.suspended||this.sinceUpdate<.12)return;const i=this.sinceUpdate;this.sinceUpdate=0;const a=new Set;let o=0,r=0,l=0,c=null;for(const p of e){if(a.add(p.id),p.retired||p.finished){this.hazard.delete(p.id);continue}if(p.inPit){const b=this.hazard.get(p.id);b&&(b.time=Math.max(0,b.time-i*2));continue}const M=n.raceTime>6&&(p.speed<1.2||p.offTrack&&p.speed<3.5||p.damage>.9&&p.speed<8);let v=this.hazard.get(p.id);M?(v||(v={time:0,sector:uu(p.index,n.count),index:p.index,onTrack:p.onTrack&&!p.offTrack},this.hazard.set(p.id,v)),v.index=p.index,v.time+=i,v.time>ou&&(o++,v.onTrack&&r++,v.time>l&&(l=v.time,c=p))):v&&(v.time=Math.max(0,v.time-i*1.8),v.time<=0&&this.hazard.delete(p.id))}for(const p of[...this.hazard.keys()])a.has(p)||this.hazard.delete(p);const d=Math.ceil(cu/n.spacing),u=Math.ceil(Yb/n.spacing),f=[];for(const p of this.hazard.values()){if(p.time<=ou)continue;const g=p.time>zb||p.onTrack?"double-yellow":"yellow";f.push({sector:p.sector,level:g,index:p.index,behind:d,ahead:u})}for(const p of this.incidents)f.push({sector:uu(p.index,n.count),level:p.double?"double-yellow":"yellow",index:p.index,behind:d,ahead:u});this.zones=f,o>0?this.clearTime=0:this.clearTime+=i,this.redPhase!=="none"?this.flag="red":this.scPhase!=="none"&&this.scPhase!=="ending"?this.flag="yellow":this.vscPhase!=="none"?this.flag="vsc":f.some(p=>p.level==="double-yellow")?this.flag="double-yellow":f.length?this.flag="yellow":this.scPhase==="none"&&(this.flag="green");const h=this.redPhase!=="none",m=this.scPhase!=="none",x=this.scCount<Hb&&n.lapsLeft>2;if(!m&&!h&&x&&this.deployCooldown<=0){const p=c!==null&&c.onTrack&&l>ru,g=r>=2||o>=3;(p||g)&&(this.scPhase="deploying",this.scTimer=0,this.scCount++,this.deployCooldown=Gb,this.vscPhase="none",this.pending.push({kind:"sc-deploy",reason:p?"STRANDED CAR":"MULTIPLE INCIDENTS"}))}if(!this.scLiveNow()&&!h)if(this.vscPhase==="none"){const p=c!==null&&l>qb,g=c!==null&&c.onTrack&&l>ru&&!x;(p||g)&&(this.vscPhase="active",this.vscTimer=0,this.pending.push({kind:"vsc",on:!0}))}else this.vscPhase==="active"?(this.vscTimer+=i,o===0&&this.clearTime>4&&this.vscTimer>6&&(this.vscPhase="ending",this.vscTimer=0)):(this.vscTimer+=i,o>0?this.vscPhase="active":this.vscTimer>$b&&(this.vscPhase="none",this.flag="green",this.pending.push({kind:"vsc",on:!1})));if(this.scPhase==="deploying"||this.scPhase==="leading"){this.scTimer+=i;const p=n.queueFormed||this.scTimer>Wb;this.scTimer>Vb&&o===0&&this.clearTime>5&&p&&(this.scPhase="in-lap",this.pending.push({kind:"sc-in"}))}else(this.scPhase==="in-lap"||this.scPhase==="ending")&&(this.scTimer+=i);if(!this.suspended&&this.redPhase==="none"&&this.redCount<e_&&this.redCooldown<=0&&n.lapsLeft>0&&n.raceTime>20){const p=c!==null&&c.onTrack&&l>Bb,g=r>=4&&l>10;(p||g)&&(this.redCount++,this.redCooldown=lu,this.redPhase="slowing",this.redTimer=0,this.flag="red",this.scPhase="none",this.vscPhase="none",this.pending.push({kind:"red-flag",reason:"CIRCUIT BLOCKED"}))}}scLiveNow(){return this.scPhase!=="none"}get redSlowDone(){return this.redPhase==="slowing"&&this.redTimer>=Xb}onRedStopped(){this.redPhase="stopped",this.suspended=!0,this.zones=[],this.incidents=[],this.hazard.clear(),this.flag="red"}onRestarted(){this.suspended=!1,this.redPhase="none",this.redTimer=0,this.hazard.clear(),this.zones=[],this.incidents=[],this.flag="green",this.clearTime=0,this.redCooldown=lu}finish(){this.flag="chequered",this.zones=[],this.scPhase="none",this.vscPhase="none",this.redPhase="none",this.suspended=!1}markLeading(){this.scPhase==="deploying"&&(this.scPhase="leading")}scPulledIn(){this.scPhase==="in-lap"&&(this.scPhase="ending",this.scTimer=0)}scEnded(){this.scPhase!=="none"&&(this.scPhase="none",this.scTimer=0,this.deployCooldown=Math.max(this.deployCooldown,18),this.flag="green",this.pending.push("green"),this.pending.push("sc-ended"))}speedFactorAt(t,e){if(this.suspended)return 0;if(this.redPhase==="slowing")return Math.max(Zb,1-t_*this.redTimer);if(this.scPhase==="ending")return 1;if(this.scPhase!=="none")return Math.max(jb,1-du*this.scTimer);if(this.vscPhase!=="none")return Math.max(Kb,1-du*(this.vscPhase==="active"?this.vscTimer:9));const n=this.zoneAt(t,e);if(!n)return 1;const i=n.level==="double-yellow"?Jb:Qb;let a=(t-n.index+e)%e;a>e/2&&(a-=e);const o=-a*this.spacing;if(o<=Tl)return i;const r=Math.min(1,(o-Tl)/(cu-Tl));return i+(1-i)*r}zoneAt(t,e){let n=null;for(const i of this.zones){let a=(t-i.index+e)%e;a>e/2&&(a-=e),!(a<-i.behind||a>i.ahead)&&(!n||i.level==="double-yellow")&&(n=i)}return n}overtakingAllowed(t,e){return this.suspended||this.redPhase!=="none"||this.scPhase!=="none"||this.vscPhase!=="none"?!1:!this.zoneAt(t,e)}get neutralised(){return this.scPhase!=="none"||this.vscPhase!=="none"||this.redPhase!=="none"}get busy(){return this.neutralised||this.suspended||this.zones.length>0}}function uu(s,t){return Math.max(1,Math.min(3,Math.floor(s/Math.max(1,t)*3)+1))}function i_(s){return s.slice().sort((t,e)=>t.bestLap==null&&e.bestLap==null?t.name.localeCompare(e.name):t.bestLap==null?1:e.bestLap==null?-1:t.bestLap-e.bestLap||t.name.localeCompare(e.name))}function fu(s){const t={x:Math.sin(s.yaw),z:Math.cos(s.yaw)};return{forward:t,right:{x:t.z,z:-t.x}}}function pu(s,t,e,n,i){return n*Math.abs(s.x*t.x+s.z*t.z)+i*Math.abs(s.x*e.x+s.z*e.z)}function mu(s,t,e,n,i,a){const o=n.x*t.x+n.z*t.z,r=n.x*e.x+n.z*e.z,l=Math.abs(o)<1e-6?0:Math.sign(o),c=Math.abs(r)<1e-6?0:Math.sign(r);return{x:s.pos.x+t.x*l*i+e.x*c*a,z:s.pos.z+t.z*l*i+e.z*c*a}}function s_(s,t,e,n){const i=fu(s),a=fu(t),o=t.pos.x-s.pos.x,r=t.pos.z-s.pos.z;let l=Number.POSITIVE_INFINITY,c=null;for(const f of[i.forward,i.right,a.forward,a.right]){const h=o*f.x+r*f.z,m=pu(f,i.forward,i.right,e,n),x=pu(f,a.forward,a.right,e,n),p=m+x-Math.abs(h);if(p<=0)return null;if(p<l){const g=h===0?1:Math.sign(h);l=p,c={x:f.x*g,z:f.z*g}}}if(!c)return null;const d=mu(s,i.forward,i.right,c,e,n),u=mu(t,a.forward,a.right,{x:-c.x,z:-c.z},e,n);return{normal:c,penetration:l,pointX:(d.x+u.x)*.5,pointZ:(d.z+u.z)*.5}}function a_(s,t,e=2.1,n=.95){const i=s_(s,t,e,n);if(!i)return{collided:!1,penetration:0,closingSpeed:0};const{normal:a,penetration:o}=i,r=Math.max(0,o-.025)*.52;s.pos.x-=a.x*r,s.pos.z-=a.z*r,t.pos.x+=a.x*r,t.pos.z+=a.z*r;const l=t.vel.x-s.vel.x,c=t.vel.z-s.vel.z,d=l*a.x+c*a.z,u=Math.max(0,-d);if(d>=0)return{collided:!0,penetration:o,closingSpeed:0};const h=(1+(u<5?.025:.07))*u/2,m=l-a.x*d,x=c-a.z*d,p=Math.hypot(m,x),g=p>1e-6?{x:m/p,z:x/p}:{x:-a.z,z:a.x},M=p>1e-6?Math.max(-h*.18,Math.min(h*.18,-p/2)):0,v=a.x*h+g.x*M,b=a.z*h+g.z*M,P=(i.pointX-s.pos.x)*.24,T=(i.pointZ-s.pos.z)*.24,_=(i.pointX-t.pos.x)*.24,A=(i.pointZ-t.pos.z)*.24;s.applyImpulse(-v,-b,P,T),t.applyImpulse(v,b,_,A);const I=Math.max(0,u-6)**2/5200;return s.addDamage(I),t.addDamage(I),{collided:!0,penetration:o,closingSpeed:u}}function o_(s,t){return s.map(e=>({car:e,totalTime:e.retired?null:e.finished?e.finishTime:t(e)+e.penalty})).sort((e,n)=>{if(e.car.retired!==n.car.retired)return e.car.retired?1:-1;const i=e.totalTime??Number.POSITIVE_INFINITY,a=n.totalTime??Number.POSITIVE_INFINITY;return i!==a?i-a:n.car.progress-e.car.progress})}function r_(s){return s.filter(t=>!t.retired).slice().sort((t,e)=>t.position-e.position)}function l_(s){return s.filter(t=>!t.finished&&!t.retired).slice().sort((t,e)=>t.position-e.position)[0]??null}function c_(s,t,e){const n=r_(s);if(!n.length)return null;const i=n.findIndex(o=>o.id===t);if(i<0)return e<0?n[n.length-1]:n[0];const a=e<0?-1:1;return n[(i+a+n.length)%n.length]}const h_=95,Al=.95,gu=24,xu=18,vu=8,d_=2,u_=120;class f_{scene=new dr;cameraRig;path;circuit;theme;trackId;trackName;mode;difficulty;totalLaps;cars=[];player;phase="countdown";countdown=4.2;lightsOn=0;time=0;finishTimer=0;spectating=!1;resultSent=!1;finishNoticeSent=!1;spectateTarget=null;lastViewCar=null;acc=0;resolver;rain=null;sky;ghostVisual=null;ghostTimeMs;storedGhostFrames=null;referenceGhost=!1;onPlayerFinished;camPos=new C;playerInPit=!1;playerAtBox=!1;lastGear=1;wasInPit=!1;briefing=!0;showTiming=!0;timing=[];sessionSectorBest=[null,null,null];timingClock=0;historyClock=0;penaltiesEnabled=!0;collisionsEnabled=!0;steerSensitivity=1;autopilotControls=null;weatherDirector;weatherSnapshot;lastWetnessApplied=-1;steerAssist="light";qualifyingTimeLeft=300;qualifyingExpired=!1;originalPlayerSlot=null;control=new n_;scVisual=null;scIndex=0;scIndexF=0;scSpeed=0;scActive=!1;scLaneTimer=0;message="";messageTimer=0;suspendedFor=0;resuming=!1;endingPrev=-1;restartLeader=null;queueHeld=new Map;constructor(t){this.trackId=t.trackDef.id,this.trackName=t.trackDef.name,this.mode=t.mode,this.difficulty=t.difficulty,this.totalLaps=Math.max(1,Math.min(10,t.settings.laps));const e=t.settings.theme==="wet"?"daylight":t.settings.theme;this.theme={...My[e],wet:!1,rain:!1,grip:1};const n=t.settings.weatherMode??(t.settings.theme==="wet"?"wet":"dynamic");this.weatherDirector=new wy(n,Math.random()*4294967295>>>0),this.weatherSnapshot=this.weatherDirector.snapshot(),this.syncWeatherTheme(),this.onPlayerFinished=t.onPlayerFinished,this.penaltiesEnabled=t.penalties??!0,this.collisionsEnabled=t.collisions??!0,an().setActive(!0),this.ghostTimeMs=t.ghostTimeMs;const i=this.theme.wet,a=t.settings.tyre??"medium",o=i?this.weatherSnapshot.wetness>.62?"wet":"inter":a,r=this.theme;this.scene.background=new Wt(r.sky),this.scene.fog=new Kc(r.fog,r.fogDensity),this.sky=Ey(r),this.scene.add(this.sky),this.scene.add(new nh(r.hemiSky,r.hemiGround,r.hemiIntensity)),this.scene.add(new lf(r.ambient,r.ambientIntensity));const l=new Gs(r.sunColor,r.sunIntensity);l.position.set(...r.sunPos),this.scene.add(l);const c={...t.settings};this.circuit=ub(t.trackDef,c,r),this.path=this.circuit.path,$o(this.path),this.scene.add(this.circuit.group),this.resolver=Tb(this.path,e,this.circuit.pitLane),this.syncWeatherVisuals(!0);const d=Ac(this.path,10),u=t.mode==="time";let f=0,h=1,m=[];if(!u&&t.gridOrder&&t.gridOrder.length){const p=[ki,...Vo.map(v=>Ks(v.name,v.team))],g=Xv(p,t.gridOrder),M=new Map(g.map((v,b)=>[v,b]));f=M.get(ki)??0,h=f+1,m=Vo.map((v,b)=>{const P=M.get(Ks(v.name,v.team))??b;return{slot:P,grid:P+1}})}else{const p=Kv(u?1:t.settings.grid??10,u);f=p.playerSlot,h=p.playerGrid,m=p.aiSlots}const x=d[f];if(this.originalPlayerSlot=x,this.player=this.makeCar({isPlayer:!0,name:t.livery.driverName.toUpperCase()||"YOU",team:t.livery.teamName,number:t.livery.number,livery:t.livery,maxSpeed:h_,power:38,skill:1,slot:x,tyre:o,pitLap:1/0,pitBox:this.circuit.pitLane.boxIndex,pitSlot:0,gridPosition:h}),this.cars.push(this.player),u||Vo.forEach((p,g)=>{const M=Ob(t.difficulty),v=Math.min(1.05,M*(.93+g*13%9*.018)),b=m[g]??{slot:g,grid:g+1};this.cars.push(this.makeCar({isPlayer:!1,name:p.name,team:p.team,number:p.number,livery:p.livery,maxSpeed:Db(t.difficulty)*(.994+g*7%10*9e-4),power:33,skill:v,slot:d[b.slot],tyre:this.weatherSnapshot.wetness>.62?"wet":this.weatherSnapshot.wetness>.24?"inter":g%3===0?"soft":g%3===1?"medium":"hard",pitLap:1/0,pitBox:Pc(this.circuit.pitLane,g+1,this.path.count),pitSlot:g+1,gridPosition:b.grid,personality:p.personality}))}),t.mode==="time"){const p=t.ghostFrames&&t.ghostFrames.length>1?t.ghostFrames:null;if(this.referenceGhost=!p,this.storedGhostFrames=p??_y(this.path,this.ghostTimeMs==null?null:this.ghostTimeMs/1e3),this.ghostTimeMs==null){const g=this.storedGhostFrames[this.storedGhostFrames.length-1];this.ghostTimeMs=g?g.t*1e3:null}this.storedGhostFrames.length>1&&(this.ghostVisual=Wo(t.livery),this.ghostVisual.setGhost(!0),this.ghostVisual.group.visible=!1,this.scene.add(this.ghostVisual.group))}this.scVisual=Wo({number:"SC",primary:"#e8ebf1",secondary:"#161a22",accent:"#ff8a00",pattern:"twotone"}),this.scVisual.group.visible=!1,this.scene.add(this.scVisual.group),this.cameraRig=new Ga(16/9),this.cameraRig.snap(this.camPosOf(this.player),this.player.phys.yaw),this.updatePositions(),this.refreshTiming(),this.applyStartLights(),this.refreshCamPos(),this.cameraRig.snap(this.camPos,this.player.phys.yaw)}camPosOf(t){return new C(t.phys.pos.x,t.visY,t.phys.pos.z)}refreshCamPos(){const t=this.viewCar;this.camPos.set(t.phys.pos.x,t.visY,t.phys.pos.z),this.spectating&&t!==this.lastViewCar&&(this.lastViewCar=t,this.cameraRig.snap(this.camPos,t.phys.yaw))}get viewCar(){return this.spectating?((!this.spectateTarget||this.spectateTarget.retired)&&(this.spectateTarget=this.pickSpectate()),this.spectateTarget??this.player):this.player}getSpectateOptions(){return this.cars.filter(t=>!t.retired).slice().sort((t,e)=>t.position-e.position).map(t=>({id:t.id,name:t.name,position:t.position,isPlayer:t.isPlayer,finished:t.finished}))}get spectateDriverId(){return this.spectateTarget?.id??null}selectSpectateDriver(t){if(!this.spectating)return!1;const e=this.cars.find(n=>n.id===t&&!n.retired);return e?(this.spectateTarget=e,this.refreshCamPos(),this.cameraRig.snap(this.camPosOf(e),e.phys.yaw),!0):!1}cycleSpectateDriver(t){if(!this.spectating)return!1;const e=c_(this.cars,this.spectateTarget?.id??null,t);return e?this.selectSpectateDriver(e.id):!1}startSpectate(){this.spectating=!0,this.spectateTarget=this.pickSpectate(),this.cameraRig.mode=3,this.lastViewCar=null;const t=this.spectateTarget??this.player;this.refreshCamPos(),this.cameraRig.snap(this.camPosOf(t),t.phys.yaw)}pickSpectate(){return l_(this.cars)}get fieldDone(){return this.finishTimer>u_?!0:this.cars.every(t=>t.finished||t.retired)}liveSummary(){return{running:this.cars.filter(t=>!t.finished&&!t.retired).length,total:this.cars.length}}takeResult(t=!1){this.resultSent=!0,this.spectating=!1;const e=this.cars.some(i=>!i.finished&&!i.retired),n=!e;return this.buildResult(n,t&&e)}cruiseFinished(t,e){if(t.retired)return;const n=this.resolver.resolve(t.phys.pos,t.hint);t.hint=n.index,t.lateral=n.lateral;const i=Math.round((8+t.phys.speed*.4)/this.path.spacing),a=this.path.offsetPoint(this.path.wrap(n.index+i),0),o=Math.atan2(a.x-t.phys.pos.x,a.z-t.phys.pos.z),r=_a(o-t.phys.yaw),l=de.clamp(r*2-t.phys.yawRate*.6,-1,1),c=13,d={throttle:t.phys.speed<c-1?.45:0,brake:t.phys.speed>c+3?.4:0,steer:l,ers:!1,handbrake:!1};t.phys.step(d,n,e),t.phys.limitSpeed(c+4),this.handleWalls(t,e),t.index=n.index,t.visX=t.phys.pos.x,t.visZ=t.phys.pos.z;const u=this.path.nearest(t.phys.pos,n.index),f=this.path.sample(u.index).pos.y+this.path.bankHeight(u.index,u.lateral);t.visY+=(f-t.visY)*Math.min(1,e*12),t.visual.group.position.set(t.visX,t.visY,t.visZ),t.visual.group.rotation.order="YXZ",t.visual.group.rotation.set(-this.roadPitch(u.index,t.phys.yaw),t.phys.yaw,-this.path.bankAngleAt(u.index));const h=t.phys.wheelDistance/.37;for(const m of t.visual.wheelSpins)m.rotation.x=h;for(const m of t.visual.frontSteer)m.rotation.y=t.phys.steerSmooth*.42}makeCar(t){const e=Wo(t.livery);e.group.position.set(t.slot.pos.x,t.slot.pos.y,t.slot.pos.z),e.group.rotation.order="YXZ",e.group.rotation.set(-this.roadPitch(t.slot.index,t.slot.yaw),t.slot.yaw,0),this.scene.add(e.group);const n=new Eb(t.maxSpeed,t.power);n.reset(t.slot.pos,t.slot.yaw);const i=this.path.nearest(t.slot.pos,t.slot.index).lateral;return{id:this.cars.length,isPlayer:t.isPlayer,name:t.name,team:t.team,number:t.number,color:t.livery.primary,visual:e,phys:n,lastThrottle:0,lastBrake:0,ai:t.isPlayer?null:new Fb(t.skill,this.cars.length,i,t.personality),hint:t.slot.index,index:t.slot.index,lateral:0,crossings:0,lapStart:0,lastLap:null,bestLap:null,sectors:[null,null,null],finished:!1,finishTime:0,position:this.cars.length+1,progress:-1+t.slot.index/this.path.count,history:[{t:0,progress:-1+t.slot.index/this.path.count}],offTrack:!1,wrongWay:0,shake:0,stuck:0,startDelay:0,visX:t.slot.pos.x,visY:t.slot.pos.y,visZ:t.slot.pos.z,lapTrace:[],traceClock:0,lapTimes:[],sectorBest:[null,null,null],sectorWorst:[null,null,null],gridPosition:t.gridPosition,pitHistory:[],stints:[{tyre:t.tyre,fromLap:1,toLap:null}],penaltyLog:[],tyre:t.tyre,nextTyre:this.weatherSnapshot.wetness>.62?"wet":this.weatherSnapshot.wetness>.24?"inter":t.tyre==="medium"?"soft":"medium",pitBox:t.pitBox,pitSlot:t.pitSlot,tyreWear:0,tyreTemp:.64,stops:0,pitService:0,pitPhase:"none",pitRequest:!1,pitExit:!1,pitLap:t.pitLap,penalty:0,offTimer:0,limitsCooldown:0,incident:0,recoveries:0,retired:!1,damage:0,restartPending:!1,offProgress:null,yellowTime:0,yellowPenalised:!1,giveBack:null,lastPlace:0}}syncWeatherTheme(){const t=this.weatherSnapshot.wetness;this.theme.wet=t>.32,this.theme.grip=1-t*.22,this.theme.rain=this.weatherSnapshot.rainIntensity>.02}syncWeatherVisuals(t=!1){const e=this.weatherSnapshot.wetness;this.weatherSnapshot.rainIntensity>.02?(this.rain||(this.rain=Sy(),this.scene.add(this.rain.object)),this.rain.setIntensity(this.weatherSnapshot.rainIntensity)):this.rain&&this.rain.setIntensity(0),!(!t&&Math.abs(e-this.lastWetnessApplied)<.025)&&(this.lastWetnessApplied=e,this.circuit.group.traverse(n=>{if(!(n instanceof G))return;const i=Array.isArray(n.material)?n.material:[n.material];for(const a of i)a instanceof vt&&(a.name==="road-asphalt"||a.name==="road-kerb")&&(a.shininess=a.name==="road-asphalt"?14+e*105:30+e*48,a.specular.setHex(e>.2?10470632:2763312),a.needsUpdate=!0)}))}applyStartLights(){this.circuit.startLights.forEach((t,e)=>{t.mat.color.setHex(e<this.lightsOn?16720944:3804434)})}update(t,e){if(this.briefing){this.refreshCamPos(),this.cameraRig.update(Math.min(t,.05),this.camPos,this.player.phys.yaw,0,0,null);return}e.consume("KeyC")&&this.cameraRig.cycle(),this.phase==="racing"&&e.consume("KeyR")&&this.resetPlayer(),e.consume("KeyT")&&(this.showTiming=!this.showTiming),(this.phase==="racing"||this.phase==="suspended")&&(e.consume("Digit1")?this.player.nextTyre="soft":e.consume("Digit2")?this.player.nextTyre="medium":e.consume("Digit3")?this.player.nextTyre="hard":e.consume("Digit4")?this.player.nextTyre="inter":e.consume("Digit5")&&(this.player.nextTyre="wet"));const n=Math.min(t,.05);this.acc+=n;const i=1/120;let a=0;for(;this.acc>=i&&a<8;)this.step(i,e),this.acc-=i,a++;this.refreshCamPos();const o=this.viewCar;this.cameraRig.update(n,this.camPos,o.phys.yaw,o.phys.speed,this.spectating?0:o.shake,null),this.updateGhost(),this.updatePitMarker(),this.updateAudio(e),this.rain&&this.rain.update(n,this.cameraRig.camera)}updatePitMarker(){const t=this.circuit.pitMarker,e=Math.abs(Ma(this.player.index,this.path.count,this.player.pitBox))*this.path.spacing,n=this.phase==="racing"&&!this.player.pitExit&&this.player.pitService<=0&&(this.playerInPit||e<=220);if(t.visible=n,!n)return;const i=t.userData.spinner;i&&(i.rotation.y=this.time*.85);const a=Number(t.userData.baseY??-.75);t.position.y=a+Math.sin(this.time*3.2)*.22,t.scale.setScalar(1+.045*Math.sin(this.time*5.5))}updateAudio(t){const e=an(),n=this.spectating?this.viewCar:this.player;n.phys.gear!==this.lastGear&&(e.shift(n.phys.gear>this.lastGear),this.lastGear=n.phys.gear);const i=Math.min(1,n.phys.speed/n.phys.maxSpeed),a=!this.spectating&&t.handbrake&&n.phys.speed>4?.65:0;e.update({speed:n.phys.speed,maxSpeed:n.phys.maxSpeed,gear:n.phys.gear,throttle:this.spectating?n.lastThrottle:this.phase==="racing"?t.throttle:0,brake:this.spectating?n.lastBrake:t.brake,boost:n.phys.boostActive,slip:Math.min(1,Math.abs(n.phys.steerSmooth)*i*1.7+a),offTrack:n.offTrack}),!this.spectating&&this.playerInPit!==this.wasInPit&&(e.limiter(this.playerInPit),this.wasInPit=this.playerInPit)}step(t,e){if(this.weatherSnapshot=this.weatherDirector.advance(t),this.syncWeatherTheme(),this.syncWeatherVisuals(),this.phase==="countdown"){this.countdown=Math.max(0,this.countdown-t);const i=4.2-this.countdown,a=this.lightsOn;if(this.lightsOn=Math.min(5,Math.floor(i/.7)),this.applyStartLights(),this.lightsOn>a&&an().countdown(!1),this.countdown<=0){const o=this.resuming;this.resuming=!1,this.phase="racing",this.lightsOn=0,this.applyStartLights(),an().countdown(!0);for(const r of this.cars)r.startDelay=0,r.stuck=0,r.lapStart=o?this.time:0;o?(this.control.onRestarted(),this.message="GREEN FLAG · RACE RESUMED",this.messageTimer=4):this.time=0}return}if(this.phase==="finished"&&(this.finishTimer+=t,!this.finishNoticeSent&&this.finishTimer>=d_&&(this.mode!=="qualifying"||this.fieldDone)&&(this.finishNoticeSent=!0,this.onPlayerFinished(this.buildResult(!1)))),this.resultSent)return;if(this.phase==="suspended"){this.tickSuspension(t);return}if(this.time+=t,this.mode==="qualifying"&&this.phase==="racing"&&(this.qualifyingTimeLeft=Math.max(0,this.qualifyingTimeLeft-t),this.qualifyingTimeLeft<=0&&!this.qualifyingExpired&&(this.qualifyingExpired=!0,this.message="CHEQUERED FLAG · COMPLETE CURRENT LAP",this.messageTimer=8)),this.messageTimer=Math.max(0,this.messageTimer-t),this.messageTimer<=0&&(this.message=""),this.updateSafetyCar(t),this.updateProgresses(),this.historyClock+=t,this.historyClock>=.4){this.historyClock=0;for(const i of this.cars)i.history.push({t:this.time,progress:i.progress}),i.history.length>900&&i.history.shift()}let n=-1/0;for(const i of this.cars)i.retired||(n=Math.max(n,i.progress));Number.isFinite(n)||(n=0);for(const i of this.cars){if(i.shake=Math.max(0,i.shake-t*2.2),i.startDelay>0){i.startDelay=Math.max(0,i.startDelay-t);continue}if(i.finished){this.phase==="finished"&&!i.retired&&this.cruiseFinished(i,t);continue}const a=this.resolver.resolve(i.phys.pos,i.hint);i.hint=a.index,i.lateral=a.lateral,i.phys.pos.y=this.path.sample(a.index).pos.y;const o=this.airFor(i);i.phys.draft=o.tow,i.phys.dirtyAir=o.dirty,!this.theme.wet&&!this.control.neutralised&&this.inDrsZone(a.index)&&this.cars.some(c=>{if(c===i||c.finished)return!1;const d=this.path.distTo(i.index,c.index);return d>0&&d<Math.max(8,i.phys.speed*1.1)})&&(i.phys.draft=Math.max(i.phys.draft,1));const r=this.controlCapFor(i,a.index);if(i.pitService>0)this.tickPitService(i,t);else{!i.isPlayer&&i.pitRequest===!1&&i.stops===0&&this.aiWantsPit(i)&&(i.pitRequest=!0,i.nextTyre=this.aiNextTyre(i)),i.isPlayer&&!i.pitRequest&&i.pitPhase==="none"&&!i.pitExit&&a.onPitLane&&a.lateral>this.circuit.pitLane.inner+.6&&-Ma(a.index,this.path.count,i.pitBox)*this.path.spacing>-Qd&&(i.pitRequest=!0);const l=gb({pit:this.circuit.pitLane,count:this.path.count,spacing:this.path.spacing,index:a.index,speed:i.phys.speed,onLane:a.onPitLane,box:i.pitBox,bayMetres:this.bayHalf*this.path.spacing,state:i});let c;if(i.isPlayer){if(c=this.autopilotControls?{throttle:this.autopilotControls.throttle,brake:this.autopilotControls.brake,steer:this.autopilotControls.steer,ers:!1,handbrake:!1}:{throttle:e.throttle,brake:e.brake,steer:Math.max(-1,Math.min(1,e.steer*this.steerSensitivity)),ers:e.ers,handbrake:e.handbrake},!this.autopilotControls&&this.steerAssist!=="off"){const g=Math.round(Math.max(7,i.phys.speed*.2)/this.path.spacing),M=this.path.wrap(a.index+g),v=$o(this.path),b=this.path.offsetPoint(M,v.offset[M]),P=Math.atan2(b.x-i.phys.pos.x,b.z-i.phys.pos.z),T=_a(P-i.phys.yaw);c.steer=wb(c.steer,T,i.phys.yawRate,this.steerAssist)}this.difficulty==="rookie"&&i.offTrack&&(c.throttle=Math.min(c.throttle,.75)),l.offset!==null&&this.pitSteerAssist(i,a,l.offset,c)}else c=i.ai.update({path:this.path,phys:i.phys,index:i.index,lateral:a.lateral,progress:i.progress,playerProgress:this.player.progress,grip:a.grip*this.tyreGripOf(i)*(1-this.weatherSnapshot.wetness*.18),pit:this.aiPitTarget(l),speedLimit:r,noOvertake:!this.control.overtakingAllowed(a.index,this.path.count),launch:this.time<3,leaderProgress:n,cars:this.cars.filter(g=>g.id!==i.id).map(g=>({progress:g.progress,lateral:g.lateral,speed:g.phys.speed}))},this.difficulty,t);this.time<1.2&&(c.throttle*=Math.min(1,.42+this.time*.55));const d=this.control.busy&&i.phys.speed>r,u=i.isPlayer&&this.penaltiesEnabled&&!this.control.neutralised;d&&!u&&(c.throttle=0,c.brake=Math.max(c.brake,Math.min(1,(i.phys.speed-r)/7+.2))),i.isPlayer&&this.policeYellow(i,d&&u,t),this.control.isBlue(i.id)&&i.phys.speed>14&&(c.throttle=Math.min(c.throttle,.7));const f=this.control.scPhase;(this.scActive&&f!=="in-lap"||f==="ending"&&i!==this.restartLeader)&&this.holdBehindSafetyCar(i,c),i.lastThrottle=c.throttle,i.lastBrake=c.brake;const h=i.isPlayer&&this.difficulty==="rookie"?1.06:1,m=this.tyreGripOf(i),x=i.phys.step(c,{...a,grip:Math.min(1.12,a.grip*h*m)},t),p=i.phys.topSpeed*Lv(ke[i.tyre],i.tyreWear);i.phys.speed>p&&i.phys.limitSpeed(p),this.applyPitLimit(i,a),l.cap!==null&&i.phys.limitSpeed(l.cap),this.wearTyres(i,a,t),l.hold&&this.beginPitService(i,a),i.isPlayer&&(this.playerInPit=a.onPitLane,this.playerAtBox=a.onPitLane&&i.pitRequest&&this.atPitBox(i,a.index),i.pitExit&&!Dn(this.circuit.pitLane,a.index,this.path.count)&&(i.pitExit=!1)),this.handleWalls(i,t),this.trackCar(i,a.index,x),i.offTrack=x.offTrack,i.isPlayer&&this.applyTrackLimits(i,t),i.shake=Math.max(i.shake,x.wall?1:0,x.offTrack?.5:x.kerb?.28:0),i.phys.damage>=1&&this.retire(i),i.isPlayer||(this.tickReliability(i,t),i.phys.speed<1.2&&!i.finished&&!a.onPitLane&&this.time>4?i.stuck+=t*(this.queueHeld.get(i.id)??1):i.stuck=0,i.stuck>4&&(i.recoveries++,i.stuck=0,i.recoveries>=3||i.phys.damage>.85?this.retire(i):this.recoverCar(i)))}}this.resolveCarCollisions(),this.updateControl(t);for(const i of this.cars){if(i.retired)continue;const a=this.path.sample(i.index);i.phys.vel.x*a.tangent.x+i.phys.vel.z*a.tangent.z<-2&&i.phys.speed>3?i.wrongWay+=t:i.wrongWay=Math.max(0,i.wrongWay-t*3),i.visX=i.phys.pos.x,i.visZ=i.phys.pos.z;const r=this.path.nearest(i.phys.pos,i.index),c=this.path.sample(r.index).pos.y+this.path.bankHeight(r.index,r.lateral);i.visY+=(c-i.visY)*Math.min(1,t*20),i.visual.group.position.set(i.visX,i.visY,i.visZ),i.visual.group.rotation.order="YXZ",i.visual.group.rotation.set(-this.roadPitch(r.index,i.phys.yaw),i.phys.yaw,-this.path.bankAngleAt(r.index));const d=i.phys.wheelDistance/.37;for(const u of i.visual.wheelSpins)u.rotation.x=d;for(const u of i.visual.frontSteer)u.rotation.y=i.phys.steerSmooth*.42}this.timingClock+=t,this.timingClock>=(this.mode==="qualifying"?.5:2)&&(this.timingClock=0,this.refreshTiming()),this.recordGhostTrace(t)}roadPitch(t,e){return this.path.roadPitch(t,e)}inDrsZone(t){const e=this.path.count;for(const n of this.path.drsZones){const i=(n.end-n.start+e)%e;if((t-n.start+e)%e<=i)return!0}return!1}airFor(t){if(t.phys.speed<xu)return{tow:0,dirty:0};let e=0,n=0;for(const i of this.cars){if(i===t||i.finished||i.phys.speed<xu)continue;const a=this.path.distTo(t.index,i.index);if(a<1||a>gu)continue;const o=Math.abs(i.lateral-t.lateral);if(!(o>5)){if(a>=2.5){const r=(1-(a-2.5)/(gu-2.5))*Math.max(.25,1-o/5);e=Math.max(e,r)}if(a<9&&o<3.4){const r=(1-a/9)*(1-o/3.4)*1.15;n=Math.max(n,r)}}}return{tow:Math.min(1,e),dirty:Math.min(1,n)}}wearTyres(t,e,n){const i=ke[t.tyre],a=Math.min(1,t.phys.speed/Math.max(10,t.phys.maxSpeed)),o=Math.min(1.4,t.phys.lateralLoad),r=Dv({lateralLoad:o,wheelspin:t.phys.wheelspin,locking:t.phys.locking,wet:this.theme.wet,speedRatio:a});t.tyreTemp=Uv(t.tyreTemp,r,n,5);const l=t.ai?t.ai.tyreWearFactor:.94+.18*Math.min(1,o),c={lateralLoad:o,wheelspin:t.phys.wheelspin,locking:t.phys.locking,temperature:t.tyreTemp,offTrack:!e.onTrack,kerb:e.onKerb,wet:this.theme.wet,damage:t.phys.damage,style:l};t.tyreWear=Ov(t.tyreWear,i,c,n)}aiWantsPit(t){if(t.isPlayer||t.stops>=2||Dn(this.circuit.pitLane,t.index,this.path.count))return!1;const e=Math.max(0,t.crossings-1);if(e>=this.totalLaps-1)return!1;const n=this.totalLaps-e,i=this.weatherSnapshot.wetness,a=i>.62&&t.tyre!=="wet",o=i>.24&&i<=.62&&t.tyre!=="inter"&&t.tyre!=="wet",r=i<.12&&(t.tyre==="inter"||t.tyre==="wet");return a||o||r||e+1>=t.pitLap||t.tyreWear>.82&&n>=3}aiPitTarget(t){return t.cap===null&&t.offset===null?null:{offset:t.offset??void 0,targetSpeed:t.cap??Oi}}pitApproach(){const t=this.player;if(t.finished||t.retired)return"";const e=this.path.count,a=((this.circuit.pitLane.entry-t.index)%e+e)%e*this.path.spacing,o=t.tyreWear>.72;return a>150?o&&!t.pitExit&&this.totalLaps>1?`PIT WINDOW OPEN · TYRES ${Math.round(t.tyreWear*100)}% WORN · 1-5 SELECTS TYRE`:"":o?`PIT ENTRY IN ${Math.round(a)} M · KEEP RIGHT · PIT WINDOW OPEN`:`PIT ENTRY IN ${Math.round(a)} M · KEEP RIGHT`}applyPitLimit(t,e){e.onPitLane&&(e.lateral<this.circuit.pitLane.inner-.1||t.phys.speed>Oi&&t.phys.limitSpeed(Oi))}get bayHalf(){return Math.max(3,Math.round(Qd/this.path.spacing))}atPitBox(t,e){return Math.abs(Ma(e,this.path.count,t.pitBox))<=this.bayHalf}pitSteerAssist(t,e,n,i){const a=Math.round((6+t.phys.speed*.3)/this.path.spacing),o=this.path.offsetPoint(this.path.wrap(e.index+a),n),r=Math.atan2(o.x-t.phys.pos.x,o.z-t.phys.pos.z),l=_a(r-t.phys.yaw),c=de.clamp(l*2.2-t.phys.yawRate*.5,-1,1);i.steer=de.clamp(i.steer*.28+c*.72,-1,1)}beginPitService(t,e){t.pitService>0||!this.atPitBox(t,e.index)||t.phys.speed>2.2||(t.phys.halt(),t.pitService=Kd,t.pitPhase="service",t.pitRequest=!1,t.isPlayer&&an().pitStop())}tickPitService(t,e){if(t.phys.halt(),t.pitService=Math.max(0,t.pitService-e),t.pitService>0)return;const n=t.tyre,i=t.nextTyre,a=Math.min(this.totalLaps,Math.max(1,t.crossings));t.tyre=i,t.tyreWear=0,t.tyreTemp=.64,t.stops++,t.pitHistory.push({lap:a,from:n,to:i,serviceTime:Kd,raceTime:this.time});const o=t.stints[t.stints.length-1];o&&(o.toLap=a),t.stints.push({tyre:i,fromLap:a,toLap:null}),t.pitExit=!0,t.pitPhase="out",t.isPlayer?an().pitDone():t.nextTyre=this.aiNextTyre(t)}aiNextTyre(t){if(this.weatherSnapshot.wetness>.62)return"wet";if(this.weatherSnapshot.wetness>.24)return"inter";if(t.tyre==="inter"||t.tyre==="wet")return"medium";const e=this.totalLaps-Math.max(0,t.crossings-1);return e>=4?"hard":e>=2?"medium":"soft"}tyreGripOf(t){const e=ke[t.tyre];return Cv(e,t.tyreWear)*Pv(e,this.weatherSnapshot.wetness>.32)}handleWalls(t,e){const n=this.path.nearest(t.phys.pos,t.hint),i=this.path.sample(n.index),a=Math.sign(n.lateral)||1,o=this.resolver.barrierOffsetAt(n.index,a)-Al,l=Math.abs(n.lateral)-o;if(l>0){t.phys.pos.x-=i.right.x*a*l,t.phys.pos.z-=i.right.z*a*l;const c=t.phys.vel.x*i.right.x+t.phys.vel.z*i.right.z;if(c*a>0){t.phys.vel.x-=i.right.x*c*1.25,t.phys.vel.z-=i.right.z*c*1.25;const d=Math.max(.45,1-(.3+Math.abs(c)*1.2)*e);t.phys.vel.multiplyScalar(d);const u=Math.abs(c);if(u>6){t.phys.addDamage(Math.max(0,u-6)/240);const f=i.right.x+i.right.z>=0?1:-1;t.phys.yawRate=de.clamp(t.phys.yawRate+f*Math.min(.5,u*.02),-2.4,2.4)}t.shake=Math.min(1,t.shake+(t.isPlayer?Math.min(1,.35+Math.abs(c)*.14):.35)),t.isPlayer&&an().impact(.35+Math.abs(c)*.14),u>9&&this.control.notifyCollision(u,n.index)}}this.handlePitWall(t,n,e)}handlePitWall(t,e,n){const i=this.circuit.pitLane;if(!Tf(i,e.index,this.path.count))return;const a=e.lateral-i.inner;if(Math.abs(a)>=Al)return;const o=this.path.sample(e.index),r=a>=0?1:-1,l=i.inner+r*Al-e.lateral;t.phys.pos.x+=o.right.x*l,t.phys.pos.z+=o.right.z*l;const c=t.phys.vel.x*o.right.x+t.phys.vel.z*o.right.z;if(c*r<0){t.phys.vel.x-=o.right.x*c*1.15,t.phys.vel.z-=o.right.z*c*1.15;const d=Math.max(.5,1-(.25+Math.abs(c)*1.1)*n);t.phys.vel.multiplyScalar(d),t.shake=Math.min(1,t.shake+(t.isPlayer?.35:.25)),t.isPlayer&&an().impact(.3+Math.abs(c)*.12)}}applyTrackLimits(t,e){Jv(t,this.penaltiesEnabled,this.phase==="racing",t.offTrack,t.phys.speed,t.progress,t.position,e)&&(t.penalty+=5,t.penaltyLog.push({reason:"TRACK LIMITS · GAINED ADVANTAGE",seconds:5}),t.limitsCooldown=3,this.message=`${t.name} · 5s PENALTY · GAINED ADVANTAGE`,this.messageTimer=4)}gapAhead(t,e){const n=this.path.count;let i=(e-t+n)%n;return i>n/2&&(i-=n),i*this.path.spacing}leader(){let t=this.player;for(const e of this.cars)e.finished||e.progress>t.progress&&(t=e);return t}updateControl(t){for(const e of this.cars){if(e.finished){this.control.setBlue(e.id,!1);continue}let n=!1;for(const i of this.cars){if(i===e||i.finished||i.progress-e.progress<.9)continue;const a=this.gapAhead(e.index,i.index);if(a>-320&&a<-2){n=!0;break}}this.control.setBlue(e.id,n)}this.mode!=="time"&&this.mode!=="qualifying"&&this.control.update(t,this.cars.map(e=>({id:e.id,index:e.index,speed:e.phys.speed,progress:e.progress,offTrack:e.offTrack,onTrack:!e.offTrack,inPit:e.isPlayer?this.playerInPit:Dn(this.circuit.pitLane,e.index,this.path.count),retired:e.retired,finished:e.finished,damage:e.phys.damage})),{count:this.path.count,lapsLeft:this.totalLaps-Math.max(0,this.player.crossings-1),racing:this.phase==="racing",raceTime:this.time,spacing:this.path.spacing,queueFormed:this.queueFormed()});for(const e of this.control.takeEvents())e==="green"||e==="sc-ended"||(e.kind==="red-flag"?(this.message="RED FLAG · SLOW DOWN · RETURN TO PIT LANE",this.messageTimer=6,an().impact(.4)):e.kind==="vsc"&&(this.message=e.on?"VIRTUAL SAFETY CAR · STAY UNDER THE LIMIT":"VSC ENDED · GREEN",this.messageTimer=4));this.control.redSlowDone&&this.suspendRace(),!this.control.neutralised&&this.queueHeld.size&&this.queueHeld.clear(),this.policeOvertake(t)}controlCapFor(t,e){const n=t.phys.maxSpeed;return this.control.scPhase==="ending"&&t===this.restartLeader?(this.path.count-e)*this.path.spacing>260?n*.5:n:this.control.speedFactorAt(e,this.path.count)*n}queueFormed(){if(!this.scActive)return!1;const t=this.leader(),e=this.cars.filter(o=>!o.retired&&!o.finished&&o.progress>t.progress-.9&&!Dn(this.circuit.pitLane,o.index,this.path.count)).sort((o,r)=>r.progress-o.progress);let n=this.scIndex,i=95,a=0;for(const o of e){if(o.offTrack||o.phys.speed<2)continue;const r=this.gapAhead(o.index,n);if(r>i||r<-12){a++;continue}n=o.index,i=70}return a<=1}policeYellow(t,e,n){if(!e||this.phase!=="racing"){t.yellowTime=0,this.control.zoneAt(t.index,this.path.count)||(t.yellowPenalised=!1);return}t.yellowTime+=n,t.yellowTime>.4&&this.messageTimer<1&&(this.message="YELLOW FLAG · LIFT",this.messageTimer=1.2),t.yellowTime>1.6&&!t.yellowPenalised&&(t.yellowPenalised=!0,t.penalty+=5,t.penaltyLog.push({reason:"YELLOW FLAG · SPEEDING",seconds:5}),this.message=`${t.name} · 5s PENALTY · IGNORED YELLOW FLAG`,this.messageTimer=4)}policeOvertake(t){const e=this.player;if(!this.penaltiesEnabled||this.phase!=="racing"||e.finished){e.giveBack=null,e.lastPlace=e.position;return}if(e.giveBack)e.giveBack.timer-=t,e.position>=e.giveBack.place?(e.giveBack=null,this.message="POSITION RETURNED",this.messageTimer=2.5):e.giveBack.timer<=0&&(e.giveBack=null,e.penalty+=5,e.penaltyLog.push({reason:"OVERTAKING UNDER FLAG",seconds:5}),this.message=`${e.name} · 5s PENALTY · OVERTAKING UNDER FLAG`,this.messageTimer=4);else if(e.lastPlace>0&&e.position<e.lastPlace&&!this.control.overtakingAllowed(e.index,this.path.count)){const n=this.cars.find(a=>a.position===e.position+1);!n||n.retired||n.finished||n.phys.speed<6||Dn(this.circuit.pitLane,n.index,this.path.count)||this.playerInPit||(e.giveBack={place:e.lastPlace,timer:8},this.message="NO OVERTAKING · GIVE THE POSITION BACK",this.messageTimer=5)}e.lastPlace=e.position}updateSafetyCar(t){const e=this.control;if(!this.scActive&&e.scPhase==="deploying"){const l=this.leader();this.scIndexF=l.index+Math.round(55/this.path.spacing),this.scIndex=this.path.wrap(Math.round(this.scIndexF)),this.scSpeed=Math.max(10,l.phys.speed*.45),this.scActive=!0,this.scLaneTimer=0,this.scVisual&&(this.scVisual.group.visible=!0),this.message="SAFETY CAR DEPLOYED · NO OVERTAKING",this.messageTimer=5}if(e.scPhase==="ending"){const l=this.leader();this.restartLeader=l;const c=this.path.count,d=this.endingPrev>=0&&this.endingPrev-l.index>c/2;this.endingPrev=l.index,(d||e.scTimer>45)&&(this.endSafetyCar(),this.message="GREEN FLAG · RACING",this.messageTimer=3);return}if(!this.scActive)return;let n=0;for(let l=1;l<=12;l++){const c=this.path.sample(this.scIndex+Math.round(l*8/this.path.spacing));n=Math.max(n,Math.abs(c.curvature))}const i=n>.002?Math.sqrt(15/n):99,a=e.scPhase==="in-lap"?de.clamp(i,14,42):de.clamp(i,12,28);this.scSpeed=Math.max(0,this.scSpeed+Math.max(-7*t,Math.min(3*t,a-this.scSpeed))),this.scIndexF+=this.scSpeed*t/this.path.spacing;const o=this.path.count;this.scIndexF=(this.scIndexF%o+o)%o,this.scIndex=this.path.wrap(Math.round(this.scIndexF));const r=this.path.sample(this.scIndex);if(this.scVisual){const l=this.scVisual.group;l.position.set(r.pos.x,r.pos.y+.02,r.pos.z),l.rotation.order="YXZ",l.rotation.set(-this.roadPitch(this.scIndex,Math.atan2(r.tangent.x,r.tangent.z)),Math.atan2(r.tangent.x,r.tangent.z),-this.path.bankAngleAt(this.scIndex));for(const c of this.scVisual.wheelSpins)c.rotation.x+=this.scSpeed*t/.37}if(e.scPhase==="deploying"&&e.scTimer>2.5&&e.markLeading(),e.scPhase==="in-lap"){this.scLaneTimer+=t;const l=this.gapAhead(this.scIndex,this.circuit.pitLane.entry);(this.scLaneTimer>.5&&l<=0&&l>-90||this.scLaneTimer>70)&&(this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1),this.endingPrev=-1,e.scPulledIn(),this.message="SAFETY CAR IN · GREEN AT THE LINE",this.messageTimer=5)}}endSafetyCar(){this.scActive=!1,this.scIndexF=0,this.endingPrev=-1,this.restartLeader=null,this.scVisual&&(this.scVisual.group.visible=!1),this.control.scEnded()}holdBehindSafetyCar(t,e){const n=this.control.scPhase==="ending";if(t.offTrack){this.queueHeld.delete(t.id);return}let i=1/0,a=99;if(this.scActive){const l=this.gapAhead(t.index,this.scIndex);l>-8&&l<160&&(i=l)}for(const l of this.cars){if(l===t||l.finished||l.retired||l.offTrack||Math.abs(l.lateral-t.lateral)>5.5)continue;const c=this.gapAhead(t.index,l.index);c>1.5&&c<i&&(i=c,a=l.phys.speed)}if(!Number.isFinite(i))return;const o=t.phys.speed;i<22&&o<4?this.queueHeld.set(t.id,a>1.5?0:.35):this.queueHeld.delete(t.id);const r=n?7+o*.28:10+o*.5;if(i<r){const l=1-Math.max(0,i)/r;i<r*.55&&o>3?(e.throttle=0,e.brake=Math.max(e.brake,Math.min(1,.1+l*.95))):e.throttle=Math.min(e.throttle,.5)}i<3&&o>this.scSpeed+2&&!n&&t.phys.limitSpeed(Math.max(this.scSpeed,o-.07))}suspendRace(){if(this.phase==="racing"){this.phase="suspended",this.suspendedFor=0,this.resuming=!1,this.scActive=!1,this.restartLeader=null,this.scVisual&&(this.scVisual.group.visible=!1),this.control.scPhase="none",this.control.onRedStopped();for(const t of this.cars)if(!t.finished){if(!t.isPlayer&&t.phys.damage>.7){this.retire(t);continue}t.phys.halt(),t.phys.steerSmooth=0,t.stuck=0,t.incident=0,t.pitService=0,t.pitPhase="none",t.pitRequest=!1,t.giveBack=null,t.phys.damage*=.25}this.playerInPit=!1,this.playerAtBox=!1,this.message="RED FLAG · RACE SUSPENDED · PICK YOUR TYRES (1-5)",this.messageTimer=8,an().impact(.6)}}tickSuspension(t){this.suspendedFor+=t;for(const e of this.cars)e.finished||e.phys.halt();this.suspendedFor>vu&&!this.resuming&&this.gridRestart()}gridRestart(){const t=this.cars.filter(n=>!n.retired&&!n.finished).sort((n,i)=>i.progress-n.progress),e=Ac(this.path,10);t.forEach((n,i)=>{const a=e[Math.min(i,e.length-1)];n.phys.reset(a.pos,a.yaw),n.hint=a.index,n.index=a.index,n.lateral=0,n.crossings=Math.max(1,n.crossings),n.restartPending=!0,n.lapStart=this.time,n.sectors=[null,null,null],n.lapTrace=[],n.history=[{t:this.time,progress:n.progress}],n.pitService=0,n.pitExit=!1,n.pitPhase="none",n.pitRequest=!1,n.stuck=0,n.incident=0,n.offTimer=0,n.offProgress=null,n.giveBack=null,n.lastPlace=0,n.yellowTime=0,n.yellowPenalised=!1,n.tyre=n.isPlayer?n.nextTyre:this.aiNextTyre(n),n.tyreWear=0,n.tyreTemp=.64,n.isPlayer||(n.nextTyre=this.aiNextTyre(n),n.pitLap=1/0),n.visual.group.position.copy(a.pos),n.visual.group.rotation.order="YXZ",n.visual.group.rotation.set(-this.roadPitch(a.index,a.yaw),a.yaw,0)}),this.playerInPit=!1,this.playerAtBox=!1,this.updatePositions(),this.refreshTiming(),this.refreshCamPos(),this.cameraRig.snap(this.camPosOf(this.player),this.player.phys.yaw),this.phase="countdown",this.resuming=!0,this.suspendedFor=0,this.countdown=4.2,this.lightsOn=0,this.applyStartLights(),this.message="RESTART · GRID FORMATION",this.messageTimer=4}tickReliability(t,e){if(this.phase!=="racing"||t.retired||!t.ai)return;const n=(1-t.ai.reliability)*.02*(1+t.phys.damage*6)*e;Math.random()<n&&(t.phys.addDamage(1),this.message=`${t.name} · MECHANICAL FAILURE`,this.messageTimer=4,this.control.forget(t.id))}retire(t){if(t.retired)return;t.retired=!0,t.finished=!0,t.finishTime=Number.POSITIVE_INFINITY,t.phys.vel.set(0,0,0),t.phys.speed=0,t.phys.yawRate=0;const e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=e.lateral>=0?1:-1,a=this.path.halfWidth+3.4;t.phys.pos.set(n.pos.x+n.right.x*i*a,n.pos.y,n.pos.z+n.right.z*i*a),t.visual.group.position.set(t.phys.pos.x,t.visY,t.phys.pos.z),this.control.forget(t.id),this.message=t.isPlayer?"RETIRED · DNF":`${t.name} · RETIRED`,this.messageTimer=4,t.isPlayer&&(this.phase="finished",this.finishTimer=0,this.resultSent=!1,this.control.finish(),this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1))}setPenalties(t){this.penaltiesEnabled=t,t||(this.player.offTimer=0)}setCollisions(t){this.collisionsEnabled=t}setAutopilotControls(t){this.autopilotControls=t?{steer:Math.max(-1,Math.min(1,t.steer)),throttle:Math.max(0,Math.min(1,t.throttle)),brake:Math.max(0,Math.min(1,t.brake))}:null}setTestQualifyingDuration(t){this.mode!=="qualifying"||this.phase!=="racing"||(this.qualifyingTimeLeft=Math.max(1,Math.min(60,t)),this.qualifyingExpired=!1)}getAutopilotTelemetry(){const t=this.player,e=this.path.wrap(t.index),n=Math.max(8,Math.round((7+t.phys.speed*.2)/this.path.spacing)),i=this.path.wrap(e+n),a=$o(this.path),o=this.path.offsetPoint(i,a.offset[i]),r=Math.atan2(o.x-t.phys.pos.x,o.z-t.phys.pos.z),l=a.speed[e]??0;return{headingError:_a(r-t.phys.yaw),yawRate:t.phys.yawRate,speedKmh:t.phys.speed*3.6,targetSpeedKmh:Math.max(45,Math.min(310,l*3.6*.84)),lap:t.crossings,offTrack:t.offTrack,racing:this.phase==="racing"}}setSteerSensitivity(t){this.steerSensitivity=Math.max(.3,Math.min(2,t))}setSteerAssist(t){this.steerAssist=t}setQualifyingPitStart(t){if(this.mode!=="qualifying"||this.phase!=="countdown"||!this.originalPlayerSlot)return;const e=t?(()=>{const i=this.circuit.pitLane,a=this.path.wrap(i.entry+i.span-8),o=this.path.sample(a);return{index:a,yaw:Math.atan2(o.tangent.x,o.tangent.z),pos:new C(o.pos.x+o.right.x*i.fastLane,o.pos.y,o.pos.z+o.right.z*i.fastLane)}})():this.originalPlayerSlot,n=this.player;n.phys.reset(e.pos,e.yaw),n.hint=e.index,n.index=e.index,n.progress=-1+e.index/this.path.count,n.history=[{t:0,progress:n.progress}],n.visX=e.pos.x,n.visY=e.pos.y,n.visZ=e.pos.z,n.visual.group.position.copy(e.pos),n.visual.group.rotation.set(-this.roadPitch(e.index,e.yaw),e.yaw,0),n.crossings=0,n.lapStart=0,n.lastLap=null,n.bestLap=null,n.lapTimes=[],n.sectors=[null,null,null],n.sectorBest=[null,null,null],n.sectorWorst=[null,null,null],this.updatePositions(),this.refreshTiming(),this.refreshCamPos(),this.cameraRig.snap(this.camPosOf(n),n.phys.yaw)}resolveCarCollisions(){if(this.collisionsEnabled)for(let t=0;t<this.cars.length;t++){const e=this.cars[t];if(e.finished)continue;const n=Dn(this.circuit.pitLane,e.index,this.path.count);for(let i=t+1;i<this.cars.length;i++){const a=this.cars[i];if(a.finished)continue;const o=Dn(this.circuit.pitLane,a.index,this.path.count);if((n||o)&&(Math.abs(e.lateral-a.lateral)>2.2||e.pitService>0||a.pitService>0))continue;const r=a.phys.pos.x-e.phys.pos.x,l=a.phys.pos.z-e.phys.pos.z;if(r*r+l*l>7.2*7.2)continue;const c=a_(e.phys,a.phys);if(c.collided&&c.closingSpeed>6){const d=c.closingSpeed,u=Math.min(1,d/22);e.shake=Math.max(e.shake,u),a.shake=Math.max(a.shake,u),(e.isPlayer||a.isPlayer)&&(this.player.shake=Math.max(this.player.shake,Math.min(1,.3+d/18)),an().impact(Math.min(1,.2+d/20))),this.control.notifyCollision(d,e.index)}}}}trackCar(t,e,n){const i=this.path.count,a=t.index,o=e,r=Yv(a,o,i);if(t.progress+=r.signed*this.path.spacing/this.path.length,r.crossedLine){if(t.restartPending)t.restartPending=!1,t.lapStart=this.time;else{if(t.crossings++,t.crossings>1){const u=this.time-t.lapStart;t.lastLap=u,t.lapTimes.push(u),(!t.bestLap||u<t.bestLap)&&(t.bestLap=u);const f=t.sectors[1]!=null?Math.max(0,u-t.sectors[1]):u;this.recordSector(t,2,f),t.isPlayer&&this.onPlayerLap(u,t)}t.lapStart=this.time;const c=this.mode!=="qualifying"&&jv(t.crossings,this.totalLaps),d=this.mode==="qualifying"&&this.qualifyingExpired;(c||d)&&(t.finished=!0,t.finishTime=this.time+t.penalty,t.isPlayer&&(this.phase="finished",this.finishTimer=0,t.visual.group.visible=!0,this.control.finish(),this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1),this.message=this.mode==="qualifying"?"CHEQUERED FLAG · SESSION COMPLETE":"CHEQUERED FLAG",this.messageTimer=6))}t.sectors=[null,null,null],t.lapTrace=[],t.traceClock=0}for(let c=0;c<2;c++)if(r.crossedSectors[c]){const d=this.time-t.lapStart,u=d-(c>0?t.sectors[c-1]??0:0);t.sectors[c]=d,u>0&&this.recordSector(t,c,u)}t.index=o,this.updatePositions()}recordSector(t,e,n){if(!Number.isFinite(n)||n<=0)return;const i=t.sectorBest[e];(i==null||n<i)&&(t.sectorBest[e]=n);const a=t.sectorWorst[e];(a==null||n>a)&&(t.sectorWorst[e]=n);const o=this.sessionSectorBest[e];(o==null||n<o)&&(this.sessionSectorBest[e]=n),this.mode==="qualifying"&&this.refreshTiming()}onPlayerLap(t,e){if(this.mode==="time"){const n=this.ghostTimeMs;(!n||t*1e3<n)&&e.lapTrace.length>8&&(gv(this.trackId,e.lapTrace),this.ghostTimeMs=t*1e3,this.storedGhostFrames=e.lapTrace,this.referenceGhost=!1)}e.sectors[2]=t}recordGhostTrace(t){if(this.mode!=="time"||this.phase!=="racing")return;const e=this.player;if(e.finished||(e.traceClock+=t,e.traceClock<.04))return;e.traceClock=0;const n=this.path.sample(e.index);e.lapTrace.push({t:this.time-e.lapStart,x:e.phys.pos.x,y:n.pos.y,z:e.phys.pos.z,yaw:e.phys.yaw}),e.lapTrace.length>4e3&&e.lapTrace.shift()}updateGhost(){if(!this.ghostVisual)return;const t=this.storedGhostFrames;if(!t||t.length<2||this.phase!=="racing"){this.ghostVisual.group.visible=!1;return}const e=this.time-this.player.lapStart;if(e>t[t.length-1].t+.1){this.ghostVisual.group.visible=!1;return}let n=0,i=t.length-1;for(;n<i-1;){const c=n+i>>1;t[c].t<=e?n=c:i=c}const a=t[n],o=t[i],r=Math.max(0,Math.min(1,(e-a.t)/Math.max(.001,o.t-a.t)));let l=o.yaw-a.yaw;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;this.ghostVisual.group.position.set(a.x+(o.x-a.x)*r,a.y+(o.y-a.y)*r,a.z+(o.z-a.z)*r),this.ghostVisual.group.rotation.y=a.yaw+l*r,this.ghostVisual.group.visible=!0}updateProgresses(){this.updatePositions()}updatePositions(){[...this.cars].sort((e,n)=>{if(this.mode==="qualifying"&&!e.retired&&!n.retired){if(e.bestLap==null&&n.bestLap!=null)return 1;if(n.bestLap==null&&e.bestLap!=null)return-1;if(e.bestLap!=null&&n.bestLap!=null&&e.bestLap!==n.bestLap)return e.bestLap-n.bestLap}return e.retired&&n.retired?n.progress-e.progress:e.retired?1:n.retired?-1:e.finished&&n.finished?e.finishTime-n.finishTime:e.finished?-1:n.finished?1:n.progress-e.progress}).forEach((e,n)=>{e.position=n+1})}resetPlayer(){const t=this.player,e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=de.clamp(e.lateral,-this.path.halfWidth*.6,this.path.halfWidth*.6),a=new C(n.pos.x+n.right.x*i,n.pos.y,n.pos.z+n.right.z*i);t.phys.reset(a,Math.atan2(n.tangent.x,n.tangent.z)),t.hint=e.index,t.index=e.index,t.shake=0,this.cameraRig.snap(this.camPosOf(t),t.phys.yaw)}recoverCar(t){const e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=de.clamp(e.lateral,-this.path.halfWidth*.5,this.path.halfWidth*.5);t.phys.reset(new C(n.pos.x+n.right.x*i,n.pos.y,n.pos.z+n.right.z*i),Math.atan2(n.tangent.x,n.tangent.z)),t.hint=e.index,t.index=e.index}hudFlagState(){const t=this.control,e=this.spectating?this.viewCar:this.player;if(t.flag!=="yellow"&&t.flag!=="double-yellow")return{flag:t.flag,sector:1};if(t.neutralised)return{flag:t.flag,sector:t.zones[0]?.sector??1};const n=Math.round(300/this.path.spacing),i=t.zoneAt(e.index,this.path.count)??t.zoneAt(e.index+n,this.path.count);return i?{flag:i.level,sector:i.sector}:{flag:"green",sector:1}}getHudState(){const t=this.player,e=this.spectating?this.viewCar:t,n=this.hudFlagState(),i=e.bestLap??(this.ghostTimeMs?this.ghostTimeMs/1e3:null);return{weather:this.weatherSnapshot,mode:this.mode,sessionTimeRemaining:this.mode==="qualifying"?this.qualifyingTimeLeft:0,position:e.position,total:this.cars.length,lap:this.mode==="qualifying"?e.crossings:Math.min(this.totalLaps,Math.max(1,e.crossings)),totalLaps:this.totalLaps,lapTime:this.phase==="countdown"?0:this.time-e.lapStart,bestLap:i,lastLap:e.lastLap,speed:e.phys.speed*3.6,gear:e.phys.gear,ers:e.phys.boost,boostActive:e.phys.boostActive,countdown:this.countdown,lightsOn:this.lightsOn,phase:this.phase,offTrack:e.offTrack,penalty:e.penalty,flag:n.flag,flagSector:n.sector,redCountdown:this.phase==="suspended"?Math.max(0,vu-this.suspendedFor):0,scActive:this.scActive,scPhase:this.control.scPhase,blueFlag:this.control.isBlue(e.id),raceMessage:this.message,limitsWarning:this.phase==="racing"&&e.offTrack&&e.offTimer>.9,tow:e.phys.draft,dirtyAir:e.phys.dirtyAir,wrongWay:e.wrongWay>.55,sectors:e.sectors,sectorSplits:[0,1,2].map(a=>{const o=e.sectors[a];if(o==null)return null;const r=a>0?e.sectors[a-1]:0;return r==null?null:Math.max(0,o-r)}),sectorBest:e.sectorBest.slice(),sessionSectorBest:this.sessionSectorBest.slice(),tyre:ke[e.tyre],nextTyre:ke[e.nextTyre],timing:this.timing,showTiming:this.showTiming,tyreWear:e.tyreWear,stops:e.stops,pitMessage:t.pitService>0?`FITTING ${ke[t.nextTyre].label} · ${t.pitService.toFixed(1)}`:this.playerAtBox?"STOP IN BOX":this.playerInPit?`PIT LANE · LIMITER ${Math.round(Oi*3.6)}`:this.pitApproach(),pit:{inLane:this.playerInPit,atBox:this.playerAtBox,serving:t.pitService>0,box:t.pitSlot+1,toBox:this.playerInPit?Math.max(0,-Ma(t.index,this.path.count,t.pitBox)*this.path.spacing):0},cars:this.cars.map(a=>({x:a.visX,z:a.visZ,yaw:a.phys.yaw,color:a.color,isPlayer:a.isPlayer||this.spectating&&a===e})),message:this.phase==="finished"?this.player.retired?"RETIRED · DNF":this.spectating?"SPECTATING · FIELD STILL RUNNING":"CHEQUERED FLAG":this.message||(this.mode==="time"?i?`${this.referenceGhost?"PACE GHOST":"GHOST"} ${wn(i)}`:"NO GHOST YET":this.mode==="qualifying"?"QUALIFYING · BEST LAP SETS THE GRID":"")}}buildQualifyingResult(){const t=i_(this.cars.map(i=>({car:i,name:i.name,bestLap:i.bestLap}))),e=t.map(({car:i},a)=>({name:i.name,team:i.team,number:i.number,isPlayer:i.isPlayer,position:a+1,laps:i.lapTimes.length,bestLap:i.bestLap,totalTime:i.bestLap,finished:i.finished||i.bestLap!=null,penalty:i.penalty,retired:i.retired,disqualified:!1,lapTimes:i.lapTimes.slice(),bestSectors:i.sectorBest.slice(),worstSectors:i.sectorWorst.slice(),gridPosition:i.gridPosition,positionsGained:0,pitStops:i.pitHistory.map(o=>({...o})),stints:i.stints.map(o=>({tyre:o.tyre,fromLap:o.fromLap,toLap:o.toLap??Math.max(1,i.lapTimes.length)})),penalties:i.penaltyLog.map(o=>({...o}))})),n=t.find(i=>i.bestLap!=null);return{trackId:this.trackId,trackName:this.trackName,mode:this.mode,difficulty:this.difficulty,laps:this.totalLaps,standings:e,bestLap:this.player.bestLap,fastestLap:n?.bestLap!=null?{name:n.name,time:n.bestLap}:null,playerFinished:this.player.bestLap!=null,provisional:!1,earlyFinalized:!1}}buildResult(t=!0,e=!1){if(this.mode==="qualifying")return this.buildQualifyingResult();const n=o_(this.cars,l=>this.projectFinish(l)),i=new Map([...n].sort((l,c)=>{if(l.car.retired!==c.car.retired)return l.car.retired?1:-1;const d=l.totalTime===null?Number.POSITIVE_INFINITY:l.totalTime-l.car.penalty,u=c.totalTime===null?Number.POSITIVE_INFINITY:c.totalTime-c.car.penalty;return d!==u?d-u:c.car.progress-l.car.progress}).map(({car:l},c)=>[l,c+1])),a=n.map(({car:l,totalTime:c},d)=>({name:l.name,team:l.team,number:l.number,isPlayer:l.isPlayer,position:d+1,positionBeforePenalty:i.get(l)??d+1,laps:Math.max(0,l.crossings-1),bestLap:l.bestLap,totalTime:l.retired?null:c,finished:l.finished&&!l.retired,penalty:l.penalty,retired:l.retired,disqualified:!1,lapTimes:l.lapTimes.slice(),bestSectors:l.sectorBest.slice(),worstSectors:l.sectorWorst.slice(),gridPosition:l.gridPosition,positionsGained:l.gridPosition-(d+1),pitStops:l.pitHistory.map(u=>({...u})),stints:l.stints.map(u=>({tyre:u.tyre,fromLap:u.fromLap,toLap:u.toLap??Math.max(1,l.lapTimes.length)})),penalties:l.penaltyLog.map(u=>({...u}))}));let o=null;for(const l of this.cars)l.bestLap&&(!o||l.bestLap<o.time)&&(o={name:l.name,time:l.bestLap});const r=this.player;return t&&r.bestLap&&pv(this.trackId,r.bestLap*1e3),{trackId:this.trackId,trackName:this.trackName,mode:this.mode,difficulty:this.difficulty,laps:this.totalLaps,standings:a,bestLap:r.bestLap,fastestLap:o,playerFinished:r.finished&&!r.retired,provisional:!t,earlyFinalized:e}}setPaused(t){an().setPaused(t)}setBriefing(t){this.briefing=t,this.acc=0,an().setPaused(t)}setStartTyre(t){this.phase==="countdown"&&(this.player.tyre=t,this.player.tyreWear=0,this.player.tyreTemp=.64,this.player.stints.length&&(this.player.stints[0].tyre=t))}projectFinish(t){const e=Math.max(0,this.totalLaps-t.progress)*this.path.length,n=t.lastLap?this.path.length/t.lastLap:Math.max(20,t.phys.speed);return this.time+e/Math.max(15,n)}gapTo(t,e){const n=(t.progress-e.progress)*this.path.length;if(n<=.5)return 0;const i=t.history;for(let o=i.length-1;o>0;o--){const r=i[o-1],l=i[o];if(r.progress<=e.progress&&e.progress<=l.progress){const c=(e.progress-r.progress)/Math.max(1e-9,l.progress-r.progress);return Math.max(0,this.time-(r.t+(l.t-r.t)*c))}}const a=t.lastLap?this.path.length/t.lastLap:Math.max(15,t.phys.speed);return n/Math.max(15,a)}refreshTiming(){const t=[...this.cars].sort((n,i)=>n.position-i.position),e=t.find(n=>n.bestLap!=null)?.bestLap??null;this.timing=t.map((n,i)=>{const a=i>0?t[i-1]:null;let o=null,r=0;if(this.mode==="qualifying")o=n.bestLap!=null&&e!=null&&n.bestLap!==e?n.bestLap-e:null;else if(a){const l=(a.progress-n.progress)*this.path.length;r=Math.max(0,Math.floor(l/this.path.length)),r||(o=this.gapTo(a,n))}return{position:n.position,name:n.name,number:n.number,isPlayer:n.isPlayer,gap:o,lapped:r,lastLap:n.lastLap,bestLap:n.bestLap,sectorBest:n.sectorBest.slice(),tyre:n.tyre,stops:n.stops,penalty:n.penalty,finishTime:n.finished&&!n.retired?n.finishTime:null}})}dispose(){an().setActive(!1),this.circuit.dispose();for(const t of this.cars)t.visual.dispose();this.ghostVisual?.dispose(),this.rain?.dispose(),this.sky.geometry.dispose(),this.sky.material.dispose(),this.scene.clear()}setAspect(t){this.cameraRig.setAspect(t)}}function p_(s,t,e,n){const i=(r,l,c)=>Math.max(l,Math.min(c,r)),a=i(s*1.9-t*.62,-1,1),o=n-e;return{steer:a,throttle:o>4?i(o/18,.25,1):0,brake:o<-8?i((-o-8)/24,.18,.85):0}}const Nf=2;let yu=0;function Of(s="obj"){return yu++,`${s}-${Date.now().toString(36)}-${yu.toString(36)}`}function Vs(s){return JSON.parse(JSON.stringify(s))}function mr(s,t=18){const e=Math.max(2.3,Math.min(3.2,s/Math.max(240,Math.round(s/2.6))));return{entry:Lt(s-78*e,s),exit:Lt(24*e,s),outer:t/2+5.5}}const m_={grandstand:"grandstand",billboard:"adboard",building:"building",hotel:"hotel",tree:"tree",tunnel:"tunnel",water:"water"};function g_(s,t=18){const e=Array.isArray(s.points)?s.points:[];let n;s.nodes&&s.nodes.length>=3?n=s.nodes.map(h=>({...h,hIn:h.hIn?{...h.hIn}:void 0,hOut:h.hOut?{...h.hOut}:void 0})):n=jy(e),n.length<3&&(n=Uf(160));const i=ka(n),a=s.environment?{...s.environment}:void 0,o=a?.startOffset,r=Lt(s.startOffset??(typeof o=="number"?o*i:0),i);a&&delete a.startOffset;const l=s.width??t,c=Math.max(2.3,Math.min(3.2,i/Math.max(240,Math.round(i/2.6))));let d;s.pit?d={...s.pit}:a&&typeof a.pitEntryPosition=="number"?(d={entry:Lt(a.pitEntryPosition*i,i),exit:Lt(24*c,i),outer:l/2+5.5},delete a.pitEntryPosition):(d=mr(i,l),a&&delete a.pitEntryPosition);const u=s.objects?s.objects.map(h=>({...h,span:h.span?{...h.span}:void 0})):[];if(a?.objects?.length){for(const h of a.objects){const m=m_[h.kind];if(!m)continue;const x=Math.max(.4,Math.min(5,h.scale||1));u.push(ph(m,h.x,h.z,{rotY:h.rotation||0,sx:x,sy:x,sz:x,...h.length?{length:h.length}:{},...h.width?{width:h.width}:{}}))}delete a.objects}const f=a&&Object.keys(a).length?a:void 0;return{id:s.id,name:s.name,nodes:n,elevation:s.elevation??.55,width:l,banking:s.banking?s.banking.slice():[],elevationProfile:Array.isArray(s.elevationProfile)?s.elevationProfile.slice():void 0,kerb:s.kerb,environment:f,startOffset:r,pit:d,kerbs:s.kerbs?s.kerbs.map(h=>({...h})):[],objects:u}}function Uf(s=150){const t=[];for(let n=0;n<8;n++){const i=n/8*Math.PI*2,a=s*1.35;t.push({x:Math.cos(i)*a,z:Math.sin(i)*s})}return t}function x_(s="MY CIRCUIT"){const t=Uf(150),e=ka(t);return{id:`custom-${Date.now().toString(36)}`,name:s,nodes:t,elevation:.55,width:18,banking:[],startOffset:0,pit:mr(e,18),kerbs:[],objects:[]}}function v_(s){if(!s.environment)return;const t={...s.environment,objects:s.environment.objects?.map(e=>({...e}))};return delete t.startOffset,delete t.pitEntryPosition,delete t.objects,Object.keys(t).length?t:void 0}function fh(s){const t=Hy(s.nodes,s.startOffset);return{id:s.id,name:s.name.trim().slice(0,28)||"My Circuit",points:t,elevation:s.elevation,builtin:!1,banking:s.banking.length?s.banking.slice():void 0,elevationProfile:s.elevationProfile?.length?s.elevationProfile.slice():void 0,kerb:s.kerb,environment:v_(s),nodes:s.nodes.map(e=>({...e,hIn:e.hIn?{...e.hIn}:void 0,hOut:e.hOut?{...e.hOut}:void 0})),width:s.width,startOffset:s.startOffset,kerbs:s.kerbs.map(e=>({...e})),pit:{...s.pit},objects:s.objects.map(e=>({...e,span:e.span?{...e.span}:void 0})),version:Nf}}function y_(s,t="redwhite"){const e=fh(s);return{id:e.id,name:e.name,points:e.points,width:e.width??s.width,kerb:s.kerb??t,updated:Date.now(),banking:e.banking,elevation:e.elevation,elevationProfile:e.elevationProfile,environment:e.environment,nodes:e.nodes,startOffset:e.startOffset,kerbs:e.kerbs,pit:e.pit,objects:e.objects,version:Nf}}function b_(s,t=18){return{id:s.id,name:s.name,points:Array.isArray(s.points)?s.points:[],elevation:s.elevation??.55,builtin:!1,banking:s.banking,elevationProfile:s.elevationProfile,kerb:s.kerb,environment:s.environment?{...s.environment,objects:s.environment.objects?.map(e=>({...e}))}:void 0,nodes:s.nodes,width:s.width??t,startOffset:s.startOffset,kerbs:s.kerbs,pit:s.pit,objects:s.objects,version:s.version}}function Ii(s){const t=hh(s.nodes,{spacing:5.5,startOffset:s.startOffset});let e=1/0,n=0,i=!1;for(const a of t.samples){const o=Math.abs(a.curvature);o>.004?(i||n++,i=!0,o>1e-6&&(e=Math.min(e,1/o))):o<.002&&(i=!1)}return{length:t.length,nodes:s.nodes.length,corners:n,width:s.width,minRadius:Number.isFinite(e)?e:0,smoothBreak:Xy(s.nodes),closed:s.nodes.length>=3,samples:t.samples,spacing:t.spacing}}function __(s,t){const e=ka(s.nodes),n=s.startOffset,i=Lt(t,e);let a=i-n;a>e/2&&(a-=e),a<-e/2&&(a+=e);const o=r=>Lt(r-a,e);for(const r of s.kerbs){const l=Lt(r.from*e-a,e)/e,c=Lt(r.to*e-a,e)/e;r.from=l,r.to=c}for(const r of s.objects)r.span&&(r.span.from=o(r.span.from),r.span.to=o(r.span.to));s.pit={...s.pit,entry:o(s.pit.entry),exit:o(s.pit.exit)},s.startOffset=i}function Ls(s,t){const e=t??Ii(s),n=[],i=[];s.nodes.length<3&&n.push("Add at least 3 control points to close the circuit."),e.length<450&&n.push("Circuit is too short (minimum 450 m)."),e.minRadius>0&&e.minRadius<10?n.push(`A corner is too tight (radius ${Math.round(e.minRadius)} m, minimum 10 m).`):e.minRadius>0&&e.minRadius<18&&i.push(`Tight corner (radius ${Math.round(e.minRadius)} m).`),e.smoothBreak>.05&&i.push("Some control points have broken tangent handles."),(s.width<8||s.width>40)&&n.push("Track width must be between 8 m and 40 m.");for(const d of s.kerbs)Math.abs(d.from-d.to)<1e-4&&n.push("A kerb section has zero length."),(d.width<.4||d.width>4)&&n.push("Kerb width must be between 0.4 m and 4 m.");for(const d of s.objects)d.span&&(Math.abs(d.span.to-d.span.from)<2&&n.push("A track span (tunnel/bridge) is shorter than 2 m."),(d.width<4||d.height<1)&&n.push("A track span is too small."));const a=Math.max(240,Math.min(1600,Math.round(e.length/2.6))),o=e.length/a,r=hh(s.nodes,{spacing:o,startOffset:s.startOffset,minCount:a,maxCount:a}).samples,l=M_(r,o,90),c=S_(s,e,r,o,l);return n.push(...c.errors),i.push(...c.warnings),{ok:n.length===0,errors:n,warnings:i}}function M_(s,t,e=26){const n=s.length,i=Math.max(10,Math.round(e/Math.max(.1,t))),a=new Float32Array(n);for(let o=0;o<n;o++){const r=s[o];let l=1/0;for(let c=0;c<n;c++){const d=Math.abs(o-c);if(Math.min(d,n-d)<i)continue;const u=s[c],f=Math.hypot(r.x-u.x,r.z-u.z);f<l&&(l=f)}a[o]=l}return a}function S_(s,t,e,n,i){const a=Math.max(1,e.length),o=[],r=[],l=Fy({pit:s.pit,count:a,spacing:n,halfWidth:s.width/2,clearance:i,lapLength:t.length,curvature:c=>e[(c%a+a)%a]?.curvature??0});for(const c of l.errors)o.includes(c)||o.push(c);for(const c of l.warnings)r.push(c);return{ok:o.length===0,errors:o,warnings:r}}function E_(s,t,e){return{id:Of("kerb"),from:Lt(t,1),to:Lt(e,1),sides:"both",style:"redwhite",width:1.5}}function ph(s,t,e,n){return{...{id:Of(s),type:s,x:t,z:e,y:0,rotY:0,sx:1,sy:1,sz:1,width:12,length:20,height:8},...{grandstand:{width:14,length:42,height:10},building:{width:16,length:12,height:9},hotel:{width:18,length:16,height:34},tree:{width:5,length:5,height:9},adboard:{width:9,length:1,height:2.4},bridge:{width:16,length:60,height:6.5},tunnel:{width:18,length:70,height:6.5},water:{width:26,length:20,height:.4},marshal:{width:4,length:4,height:5}}[s],...n}}function w_(s,t,e,n=0){const i=s==="bridge"||s==="tunnel"?s:"grandstand",a=ph(i,0,0,{span:{from:t,to:e,lateral:n}});return i==="grandstand"&&(a.width=12,a.height=9),a}function Rl(s){return s.span?Math.abs(s.span.to-s.span.from):0}function T_(s){return`${(s/1e3).toFixed(2)} KM`}class A_{undoStack=[];redoStack=[];pending=null;begin(t,e){this.pending={doc:Vs(t),selection:e??null}}commit(t,e){if(!this.pending)return!1;const n=this.pending;return this.pending=null,JSON.stringify(n.doc)===JSON.stringify(t)&&n.selection===(e??null)?!1:(this.undoStack.push(n),this.undoStack.length>80&&this.undoStack.shift(),this.redoStack.length=0,!0)}cancel(){this.pending=null}undo(t,e){const n=this.undoStack.pop();return n?(this.redoStack.push({doc:Vs(t),selection:e??null}),n):null}redo(t,e){const n=this.redoStack.pop();return n?(this.undoStack.push({doc:Vs(t),selection:e??null}),n):null}canUndo(){return this.undoStack.length>0}canRedo(){return this.redoStack.length>0}reset(){this.undoStack=[],this.redoStack=[],this.pending=null}}const kf={redwhite:["#e02020","#f4f4f4"],bluewhite:["#1b52e0","#f4f4f4"],yellowblack:["#e8c11a","#1a1a1a"]},R_={grandstand:"#f26745",building:"#98a59b",hotel:"#c8f36a",tree:"#7ecb7e",adboard:"#f3f0e8",bridge:"#e6e2d6",tunnel:"#c8f36a",water:"#7fb6d9",marshal:"#f2c14e"};class P_{canvas;g;cb;w=800;h=600;scale=1.4;cx=0;cz=0;dpr=1;dirty=!1;raf=0;drag=null;pitStage=0;spaceDown=!1;hover=null;tool="select";constructor(t,e){this.canvas=t,this.cb=e;const n=t.getContext("2d");if(!n)throw new Error("2D canvas not available");this.g=n,this.canvas.tabIndex=0,this.bind(),this.resize(),this.fit()}setTool(t){this.tool=t,this.drag=null,this.pitStage=0,this.cb.toolChanged(t),this.canvas.style.cursor=t==="select"?"default":"crosshair",this.requestRender()}resize(){const t=this.canvas.parentElement?.getBoundingClientRect();!t||t.width<2||t.height<2||(this.dpr=Math.min(2,window.devicePixelRatio||1),this.w=t.width,this.h=t.height,this.canvas.width=Math.round(this.w*this.dpr),this.canvas.height=Math.round(this.h*this.dpr),this.g.setTransform(this.dpr,0,0,this.dpr,0,0),this.requestRender())}fit(){const t=this.cb.getStats(),e=this.cb.getDoc();if(!t.samples.length)return;const n=Yy(t.samples);let i=n.minX,a=n.maxX,o=n.minZ,r=n.maxZ;for(const u of e.objects)u.span||(i=Math.min(i,u.x-u.width),a=Math.max(a,u.x+u.width),o=Math.min(o,u.z-u.length),r=Math.max(r,u.z+u.length));const l=Math.max(e.width+12,26);i-=l,a+=l,o-=l,r+=l,this.cx=(i+a)/2,this.cz=(o+r)/2;const c=Math.max(10,a-i),d=Math.max(10,r-o);this.scale=Math.max(.05,Math.min(20,Math.min(this.w/c,this.h/d)*.9)),this.requestRender()}zoomBy(t,e,n){const i=e!==void 0&&n!==void 0?this.toWorld(e,n):null;if(this.scale=Math.max(.08,Math.min(30,this.scale*t)),i&&e!==void 0&&n!==void 0){const a=this.toWorld(e,n);this.cx+=i.x-a.x,this.cz+=i.z-a.z}this.requestRender()}toWorld(t,e){return{x:this.cx+(t-this.w/2)/this.scale,z:this.cz+(e-this.h/2)/this.scale}}toScreen(t,e){return{x:this.w/2+(t-this.cx)*this.scale,y:this.h/2+(e-this.cz)*this.scale}}snap(t,e=!0){const n=this.cb.getSnap();if(!e||!n.enabled)return t;const i=Math.max(1,n.size);return{x:Math.round(t.x/i)*i,z:Math.round(t.z/i)*i}}requestRender(){this.dirty||(this.dirty=!0,this.raf=requestAnimationFrame(()=>{this.dirty=!1,this.cb.is3D()||this.render()}))}render(){const t=this.g,e=this.cb.getDoc(),n=this.cb.getStats(),i=this.cb.getSelected(),a=this.w,o=this.h;if(t.clearRect(0,0,a,o),t.fillStyle="#080d0c",t.fillRect(0,0,a,o),this.drawGrid(),!n.samples.length){this.drawCenteredHint("Draw a loop to start.");return}const r=n.samples,l=e.width/2,c=r.length;this.drawPit(e,n);const d=f=>({x:-r[f].tz,z:r[f].tx});t.beginPath();for(let f=0;f<c;f++){const h=r[f],m=d(f),x=this.toScreen(h.x-m.x*l,h.z-m.z*l);f===0?t.moveTo(x.x,x.y):t.lineTo(x.x,x.y)}for(let f=c-1;f>=0;f--){const h=r[f],m=d(f),x=this.toScreen(h.x+m.x*l,h.z+m.z*l);t.lineTo(x.x,x.y)}t.closePath(),t.fillStyle="#2a332f",t.fill(),t.lineWidth=1.5,t.strokeStyle="#f3f0e8",t.stroke(),t.beginPath();for(let f=0;f<=c;f++){const h=r[f%c],m=this.toScreen(h.x,h.z);f===0?t.moveTo(m.x,m.y):t.lineTo(m.x,m.y)}t.strokeStyle="rgba(220,234,221,0.28)",t.lineWidth=1,t.setLineDash([5,7]),t.stroke(),t.setLineDash([]);for(const f of e.kerbs)this.drawKerbSection(e,n,f,i===`kerb:${f.id}`);this.drag?.kind==="kerb"&&this.drawKerbPreview(e,n,this.drag),this.drawStartLine(e,n,i==="start");for(const f of e.objects)this.drawObject2D(e,n,f,i===`obj:${f.id}`);const u=i?.startsWith("node:")?Number(i.slice(5)):-1;for(let f=0;f<e.nodes.length;f++){const h=e.nodes[f],m=this.toScreen(h.x,h.z),x=f===u;t.beginPath(),t.arc(m.x,m.y,x?6.5:4.5,0,Math.PI*2),t.fillStyle=x?"#c8f36a":"#f0eee3",t.fill(),t.lineWidth=1.5,t.strokeStyle="#0a1110",t.stroke()}u>=0&&e.nodes[u]&&this.drawNodeHandles(e,u),this.drag?.kind==="freehand"&&this.drag.stroke.length>1&&(t.beginPath(),this.drag.stroke.forEach((f,h)=>{const m=this.toScreen(f.x,f.z);h===0?t.moveTo(m.x,m.y):t.lineTo(m.x,m.y)}),t.strokeStyle="#c8f36a",t.lineWidth=3,t.stroke()),this.drawPitMarkers(e,n,i),this.drawHint(e,n)}drawGrid(){const t=this.g;let n=10;for(;n*this.scale<16;)n*=5;const i=this.cx-this.w/2/this.scale,a=this.cx+this.w/2/this.scale,o=this.cz-this.h/2/this.scale,r=this.cz+this.h/2/this.scale;t.lineWidth=1;for(let c=Math.floor(i/n)*n;c<=a;c+=n){const d=this.toScreen(c,0),u=Math.round(c/(n*5))*(n*5)===c;t.strokeStyle=u?"rgba(220,234,221,0.14)":"rgba(220,234,221,0.06)",t.beginPath(),t.moveTo(Math.round(d.x)+.5,0),t.lineTo(Math.round(d.x)+.5,this.h),t.stroke()}for(let c=Math.floor(o/n)*n;c<=r;c+=n){const d=this.toScreen(0,c),u=Math.round(c/(n*5))*(n*5)===c;t.strokeStyle=u?"rgba(220,234,221,0.14)":"rgba(220,234,221,0.06)",t.beginPath(),t.moveTo(0,Math.round(d.y)+.5),t.lineTo(this.w,Math.round(d.y)+.5),t.stroke()}const l=this.toScreen(0,0);t.strokeStyle="rgba(200,243,106,0.35)",t.beginPath(),t.moveTo(l.x,0),t.lineTo(l.x,this.h),t.stroke(),t.strokeStyle="rgba(200,243,106,0.35)",t.beginPath(),t.moveTo(0,l.y),t.lineTo(this.w,l.y),t.stroke()}pathPoint(t,e,n){const i=t[e%t.length];return{x:i.x-i.tz*n,z:i.z+i.tx*n}}strokeRibbon(t,e,n,i){const a=this.g;if(t.length<2)return;const o=[],r=[];for(let l=0;l<t.length;l++){const c=t[Math.max(0,l-1)],d=t[Math.min(t.length-1,l+1)],u=d.x-c.x,f=d.z-c.z,h=Math.hypot(u,f)||1,m=-f/h,x=u/h;o.push({x:t[l].x+m*e,z:t[l].z+x*e}),r.push({x:t[l].x-m*e,z:t[l].z-x*e})}a.beginPath(),o.forEach((l,c)=>{const d=this.toScreen(l.x,l.z);c===0?a.moveTo(d.x,d.y):a.lineTo(d.x,d.y)});for(let l=r.length-1;l>=0;l--){const c=this.toScreen(r[l].x,r[l].z);a.lineTo(c.x,c.y)}a.closePath(),a.fillStyle=n,a.fill(),i&&(a.strokeStyle=i,a.lineWidth=1,a.stroke())}drawPit(t,e){const n=this.g,i=e.samples;if(!i.length)return;const a=t.width/2,o=e.length,r=t.pit.inner??a+2.2,l=Math.max(r+1,t.pit.outer),c=Lt(t.pit.entry,o);let u=Lt(t.pit.exit,o)-c;u<=0&&(u+=o);const f=Math.max(e.spacing,u/140),h=[],m=[];for(let x=0;x<=u+1e-6;x+=f){const p=Ln(i,c+x);if(!p)continue;const g=-p.tz,M=p.tx;h.push({x:p.x+g*r,z:p.z+M*r}),m.push({x:p.x+g*l,z:p.z+M*l})}if(h.length>=2){n.beginPath(),h.forEach((x,p)=>{const g=this.toScreen(x.x,x.z);p===0?n.moveTo(g.x,g.y):n.lineTo(g.x,g.y)});for(let x=m.length-1;x>=0;x--){const p=this.toScreen(m[x].x,m[x].z);n.lineTo(p.x,p.y)}n.closePath(),n.fillStyle="rgba(152,165,155,0.35)",n.fill(),n.strokeStyle="rgba(220,234,221,0.5)",n.lineWidth=1,n.stroke(),n.beginPath(),h.forEach((x,p)=>{const g=this.toScreen(x.x,x.z);p===0?n.moveTo(g.x,g.y):n.lineTo(g.x,g.y)}),n.strokeStyle="#d6d3ca",n.lineWidth=2,n.stroke()}}drawPitMarkers(t,e,n){const i=this.g,a=t.width/2,o=t.pit.inner??a+2.2,r=Math.max(o+1,t.pit.outer),l=(o+r)/2,c=e.length,d=[{which:"entry",d:Lt(t.pit.entry,c),color:"#f26745"},{which:"exit",d:Lt(t.pit.exit,c),color:"#c8f36a"}];for(const u of d){const f=Ln(e.samples,u.d);if(!f)continue;const h=-f.tz,m=f.tx,x=f.x+h*l,p=f.z+m*l,g=this.toScreen(x,p),M=n===`pit-${u.which}`;i.beginPath(),i.arc(g.x,g.y,M?8:6,0,Math.PI*2),i.fillStyle=u.color,i.fill(),i.lineWidth=2,i.strokeStyle="#080d0c",i.stroke(),i.fillStyle="#080d0c",i.font="bold 9px monospace",i.textAlign="center",i.textBaseline="middle",i.fillText(u.which==="entry"?"IN":"OUT",g.x,g.y+.5)}}drawStartLine(t,e,n){const i=this.g,a=Ln(e.samples,0);if(!a)return;const o=t.width/2,r=-a.tz,l=a.tx,c=this.toScreen(a.x-r*o,a.z-l*o),d=this.toScreen(a.x+r*o,a.z+l*o);i.beginPath(),i.moveTo(c.x,c.y),i.lineTo(d.x,d.y),i.lineWidth=n?6:4,i.strokeStyle="#ffffff",i.stroke(),i.lineWidth=2,i.setLineDash([4,4]),i.strokeStyle=n?"#c8f36a":"#f0eee3",i.stroke(),i.setLineDash([]);const u=this.toScreen(a.x,a.z);i.beginPath(),i.arc(u.x,u.y,n?7:5,0,Math.PI*2),i.fillStyle="#c8f36a",i.fill();const f=this.toScreen(a.x+a.tx*(o+7),a.z+a.tz*(o+7));i.beginPath(),i.moveTo(f.x,f.y),i.lineTo(f.x-a.tx*9*this.scale*.1-a.tz*5,f.y-a.tz*9*this.scale*.1+a.tx*5),i.lineTo(f.x-a.tx*9*this.scale*.1+a.tz*5,f.y-a.tz*9*this.scale*.1-a.tx*5),i.closePath(),i.fillStyle="#f0eee3",i.fill()}drawKerbSection(t,e,n,i){const a=this.g,o=e.samples.length;if(!o)return;const r=t.width/2,l=e.samples;let c=Math.floor((n.from%1+1)%1*o)%o,u=(Math.floor((n.to%1+1)%1*o)%o-c+o)%o;if(u<1)return;const f=kf[n.style],h=n.sides==="left"?[-1]:n.sides==="right"?[1]:[-1,1],m=Math.max(1,Math.round(4/Math.max(.1,e.spacing)));for(const x of h){for(let p=0;p<u;p+=m){const g=(c+p)%o,M=(c+Math.min(u,p+m))%o,v=l[g],b=l[M],P=-v.tz,T=v.tx,_=-b.tz,A=b.tx,I=x*(r+n.width/2),y=this.toScreen(v.x+P*I,v.z+T*I),E=this.toScreen(b.x+_*I,b.z+A*I);a.beginPath(),a.moveTo(y.x,y.y),a.lineTo(E.x,E.y),a.lineWidth=Math.max(3,n.width*this.scale),a.strokeStyle=i?"#ffffff":p/m%2===0?f[0]:f[1],a.lineCap="butt",a.stroke()}if(i){const p=l[c],g=l[(c+u)%o];for(const M of[p,g]){const v={x:-M.tz,z:M.tx},b=this.toScreen(M.x+v.x*x*(r+n.width/2),M.z+v.z*x*(r+n.width/2));a.beginPath(),a.arc(b.x,b.y,5,0,Math.PI*2),a.fillStyle="#c8f36a",a.fill()}}}}drawKerbPreview(t,e,n){const i=this.g,a=e.samples.length,o=t.width/2;let r=Math.floor(Lt(n.startDist,e.length)/e.length*a)%a;const c=(Math.floor(Lt(n.endDist,e.length)/e.length*a)%a-r+a)%a;i.beginPath();for(let d=0;d<=c;d++){const u=e.samples[(r+d)%a],f={x:-u.tz,z:u.tx},h=this.toScreen(u.x+f.x*(o+1),u.z+f.z*(o+1));d===0?i.moveTo(h.x,h.y):i.lineTo(h.x,h.y)}i.strokeStyle="#f26745",i.lineWidth=4,i.stroke()}drawObject2D(t,e,n,i){const a=this.g,o=R_[n.type]??"#98a59b";if(n.span){const x=e.samples;if(!x.length)return;const p=e.length,g=Lt(n.span.from,p),M=Lt(n.span.to,p);let v=M-g;v<=0&&(v+=p);const b=Math.max(e.spacing,v/80),P=[];for(let T=0;T<=v+1e-6;T+=b){const _=Ln(x,g+T);if(!_)continue;const A=-_.tz,I=_.tx;P.push({x:_.x+A*n.span.lateral,z:_.z+I*n.span.lateral})}if(P.length>=2){this.strokeRibbon(P,n.width/2,i?"rgba(200,243,106,0.55)":`${o}66`,i?"#ffffff":o);const T=Ln(x,g),_=Ln(x,M);for(const A of[T,_]){if(!A)continue;const I=-A.tz,y=A.tx,E=this.toScreen(A.x+I*n.span.lateral,A.z+y*n.span.lateral);a.beginPath(),a.arc(E.x,E.y,i?7:5,0,Math.PI*2),a.fillStyle=i?"#ffffff":o,a.fill(),a.lineWidth=2,a.strokeStyle="#080d0c",a.stroke()}}return}const r=Math.cos(n.rotY),l=Math.sin(n.rotY),c=n.width*n.sx/2,d=n.length*n.sz/2,f=[{x:-c,z:-d},{x:c,z:-d},{x:c,z:d},{x:-c,z:d}].map(x=>{const p=n.x+x.x*r+x.z*l,g=n.z-x.x*l+x.z*r;return this.toScreen(p,g)});a.beginPath(),f.forEach((x,p)=>p===0?a.moveTo(x.x,x.y):a.lineTo(x.x,x.y)),a.closePath(),a.fillStyle=i?"rgba(200,243,106,0.45)":`${o}55`,a.fill(),a.lineWidth=i?2.5:1.5,a.strokeStyle=i?"#ffffff":o,a.stroke();const h=this.toScreen(n.x,n.z);a.fillStyle="#f3f0e8",a.font="bold 9px monospace",a.textAlign="center",a.textBaseline="middle";const m=n.type==="water"?"WATER":n.type.slice(0,4).toUpperCase();(i||this.scale>.6)&&a.fillText(m,h.x,h.y)}drawNodeHandles(t,e){const n=this.g,i=t.nodes[e],a=t.nodes.length,o=t.nodes[(e-1+a)%a],r=t.nodes[(e+1)%a],l=this.handlesFor(e,i,o,r),c=this.toScreen(i.x,i.z);for(const d of["in","out"]){const u=d==="in"?l.in:l.out,f=this.toScreen(i.x+u.x,i.z+u.z);n.beginPath(),n.moveTo(c.x,c.y),n.lineTo(f.x,f.y),n.strokeStyle="rgba(242,103,69,0.65)",n.lineWidth=1.2,n.stroke(),n.beginPath(),n.arc(f.x,f.y,4.5,0,Math.PI*2),n.fillStyle="#f26745",n.fill(),n.strokeStyle="#0a1110",n.lineWidth=1.5,n.stroke()}}handlesFor(t,e,n,i){const a=ni(this.cb.getDoc().nodes,t);return{in:a.hIn,out:a.hOut}}drawHint(t,e){const n=this.g;n.save(),n.fillStyle="rgba(10,17,16,0.78)",n.fillRect(10,this.h-34,360,24),n.fillStyle="#98a59b",n.font="10px monospace",n.textAlign="left",n.textBaseline="middle";let i="WHEEL ZOOM · MIDDLE/RIGHT DRAG PAN · CLICK SELECT · DRAG NODES";this.tool==="freehand"&&(i="DRAG TO SKETCH A CLOSED LOOP · RELEASE TO BUILD SMOOTH CURVE"),this.tool==="pen"&&(i="CLICK TO ADD A CONTROL POINT · CLICK NEAR CURVE TO INSERT · DEL REMOVES"),this.tool==="insert"&&(i="CLICK THE CURVE TO INSERT A SMOOTH CONTROL POINT"),this.tool==="kerb"&&(i="DRAG ALONG THE TRACK TO AUTHOR A KERB SECTION"),this.tool==="start"&&(i="CLICK THE TRACK TO PLACE THE START / FINISH LINE"),this.tool==="pit"&&(i=this.pitStage===0?"CLICK THE TRACK TO SET PIT ENTRY":"CLICK THE TRACK TO SET PIT EXIT / REJOIN"),n.fillText(i,18,this.h-22),n.fillStyle="#f0eee3",n.textAlign="right",n.fillText(`${(e.length/1e3).toFixed(2)} KM · ${t.nodes.length} POINTS · ${t.objects.length} OBJECTS`,this.w-16,this.h-22),n.restore()}drawCenteredHint(t){const e=this.g;e.fillStyle="#98a59b",e.font="bold 14px monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(t,this.w/2,this.h/2)}localPointer(t){const e=this.canvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top;return{px:n,py:i,world:this.toWorld(n,i)}}hitNode(t){const e=this.cb.getDoc();let n=-1,i=121;for(let a=0;a<e.nodes.length;a++){const o=this.toScreen(e.nodes[a].x,e.nodes[a].z),r=this.toScreen(t.x,t.z),l=(o.x-r.x)**2+(o.y-r.y)**2;l<=i&&(i=l,n=a)}return n}hitHandle(t){const e=this.cb.getDoc(),n=this.cb.getSelected();if(!n?.startsWith("node:"))return null;const i=Number(n.slice(5));if(!e.nodes[i])return null;const a=e.nodes[i],o=this.handlesFor(i,a,e.nodes[0],e.nodes[0]),r=this.toScreen(t.x,t.z);for(const l of["in","out"]){const c=l==="in"?o.in:o.out,d=this.toScreen(a.x+c.x,a.z+c.z);if((d.x-r.x)**2+(d.y-r.y)**2<100)return{index:i,which:l}}return null}hitNearTrack(t,e=10){const n=this.cb.getStats(),i=La(n.samples,t.x,t.z);if(!i)return null;const a=this.cb.getDoc();return Math.abs(i.lateral)>a.width/2+e?null:i}hitObject(t){const e=this.cb.getDoc(),n=this.cb.getStats(),i=this.toScreen(t.x,t.z);for(let a=e.objects.length-1;a>=0;a--){const o=e.objects[a];if(o.span){const h=n.length,m=Lt(o.span.from,h),x=Lt(o.span.to,h);for(const v of[m,x]){const b=Ln(n.samples,v);if(!b)continue;const P=-b.tz,T=b.tx,_=this.toScreen(b.x+P*o.span.lateral,b.z+T*o.span.lateral);if((_.x-i.x)**2+(_.y-i.y)**2<=100)return o}La(n.samples,o.x,o.z);let p=1/0;const g=(x-m+h)%h||h,M=Math.max(n.spacing,g/60);for(let v=0;v<=g;v+=M){const b=Ln(n.samples,m+v);if(!b)continue;const P=-b.tz,T=b.tx,_=this.toScreen(b.x+P*o.span.lateral,b.z+T*o.span.lateral),A=(_.x-i.x)**2+(_.y-i.y)**2;A<p&&(p=A)}if(p<=(o.width*this.scale*.5+8)**2)return o;continue}const r=Math.cos(o.rotY),l=Math.sin(o.rotY),c=t.x-o.x,d=t.z-o.z,u=c*r-d*l,f=c*l+d*r;if(Math.abs(u)<=o.width*o.sx/2+2&&Math.abs(f)<=o.length*o.sz/2+2)return o}return null}hitKerb(t){const e=this.cb.getDoc(),n=this.cb.getStats(),i=this.hitNearTrack(t,8);if(!i)return null;const a=e.width/2,o=i.lateral;if(Math.abs(o)<a-.5)return null;const r=o<0?"left":"right",l=Lt(i.dist,n.length)/Math.max(1e-6,n.length);for(const c of e.kerbs){if(Math.abs(o)>a+c.width+1.5||r==="left"&&c.sides==="right"||r==="right"&&c.sides==="left")continue;const d=Lt(c.from,1),u=Lt(c.to,1);if(d<=u?l>=d&&l<=u:l>=d||l<=u)return c}return null}hitStart(t){const e=this.cb.getStats(),n=this.cb.getDoc(),i=Ln(e.samples,0);if(!i)return!1;const a=n.width/2,o=this.toScreen(i.x,i.z),r=this.toScreen(t.x,t.z),l=-i.tz,c=i.tx,d=(t.x-i.x)*l+(t.z-i.z)*c;return Math.abs(d)<=a+2&&(o.x-r.x)**2+(o.y-r.y)**2<=Math.max(a*this.scale,22)**2}hitPitMarker(t){const e=this.cb.getStats(),n=this.cb.getDoc(),i=n.width/2,a=n.pit.inner??i+2.2,o=Math.max(a+1,n.pit.outer),r=(a+o)/2,l=this.toScreen(t.x,t.z);for(const c of["entry","exit"]){const d=Lt(c==="entry"?n.pit.entry:n.pit.exit,e.length),u=Ln(e.samples,d);if(!u)continue;const f=-u.tz,h=u.tx,m=this.toScreen(u.x+f*r,u.z+h*r);if((m.x-l.x)**2+(m.y-l.y)**2<=100)return c}return null}hitSpanHandle(t){const e=this.cb.getDoc(),n=this.cb.getStats(),i=this.cb.getSelected();if(!i?.startsWith("obj:"))return null;const a=e.objects.find(r=>r.id===i.slice(4));if(!a?.span)return null;const o=this.toScreen(t.x,t.z);for(const r of["from","to"]){const l=Lt(r==="from"?a.span.from:a.span.to,n.length),c=Ln(n.samples,l);if(!c)continue;const d=-c.tz,u=c.tx,f=this.toScreen(c.x+d*a.span.lateral,c.z+u*a.span.lateral);if((f.x-o.x)**2+(f.y-o.y)**2<=121)return{obj:a,which:r}}return null}bind(){const t=this.canvas;t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("wheel",e=>{e.preventDefault();const{px:n,py:i}=this.localPointer(e);this.zoomBy(e.deltaY<0?1.12:1/1.12,n,i)},{passive:!1}),t.addEventListener("pointerdown",e=>this.onDown(e)),t.addEventListener("pointermove",e=>this.onMove(e)),t.addEventListener("pointerup",e=>this.onUp(e)),t.addEventListener("pointercancel",e=>this.onUp(e)),t.addEventListener("dblclick",e=>this.onDblClick(e)),window.addEventListener("keydown",e=>{e.code==="Space"&&(this.spaceDown=!0)}),window.addEventListener("keyup",e=>{e.code==="Space"&&(this.spaceDown=!1)})}onDown(t){this.canvas.focus();const{px:e,py:n,world:i}=this.localPointer(t);if(t.button===1||t.button===2||this.spaceDown){this.drag={kind:"pan",sx:e,sy:n,cx:this.cx,cz:this.cz};try{this.canvas.setPointerCapture(t.pointerId)}catch{}t.preventDefault();return}if(t.button!==0)return;const o=this.cb.getDoc(),r=this.cb.getStats();try{this.canvas.setPointerCapture(t.pointerId)}catch{}if(this.tool==="freehand"){this.drag={kind:"freehand",stroke:[i]},this.cb.status("Drawing freehand loop…");return}if(this.tool==="pen"){const h=this.snap(i),m=this.hitNode(h);if(m>=0){this.cb.select(`node:${m}`),this.cb.requestRefresh();return}const x=this.hitNearTrack(h,5);if(this.cb.beginEdit(),x){const p=La(r.samples,h.x,h.z);if(p){const g=_l(o.nodes,p.x,p.z),M=Math.min(g.length-1,o.nodes.length);o.nodes=g,this.cb.select(`node:${M}`)}}else o.nodes=[...o.nodes,{x:h.x,z:h.z}],this.cb.select(`node:${o.nodes.length-1}`);this.cb.commitEdit(),this.cb.requestRefresh(),this.requestRender();return}if(this.tool==="insert"){const h=this.hitNearTrack(i,8);if(!h){this.cb.status("Click closer to the track centreline.");return}const m=_l(o.nodes,h.x,h.z);this.cb.beginEdit(),o.nodes=m;let x=Jd(o.nodes,h.x,h.z);x<0&&(x=0),this.cb.commitEdit(),this.cb.select(`node:${x}`),this.cb.requestRefresh(),this.requestRender();return}if(this.tool==="start"){const h=this.hitNearTrack(i,20);if(!h){this.cb.status("Click on or near the track.");return}this.cb.beginEdit();const m=Lt(o.startOffset+h.dist,r.length);__(o,m),this.cb.commitEdit(),this.cb.select("start"),this.cb.requestRefresh(),this.requestRender();return}if(this.tool==="pit"){const h=this.hitNearTrack(i,20);if(!h){this.cb.status("Click on or near the track.");return}this.cb.beginEdit(),this.pitStage===0?(o.pit.entry=Lt(h.dist,r.length),this.pitStage=1,this.cb.status("Pit entry placed. Click the track to set the exit / rejoin."),this.cb.select("pit-entry")):(o.pit.exit=Lt(h.dist,r.length),this.pitStage=0,this.cb.status("Pit exit placed."),this.cb.select("pit-exit")),this.cb.commitEdit(),this.cb.requestRefresh(),this.requestRender();return}if(this.tool==="kerb"){const h=this.hitNearTrack(i,12);if(!h){this.cb.status("Start a kerb section on the track.");return}this.drag={kind:"kerb",startDist:h.dist,endDist:h.dist},this.requestRender();return}if(this.cb.getSelected()?.startsWith("node:")){const h=this.hitHandle(i);if(h){o.nodes[h.index],this.drag={kind:"handle",index:h.index,which:h.which,broken:t.altKey},this.cb.beginEdit();return}}const l=this.hitSpanHandle(i);if(l){this.drag={kind:"span",objId:l.obj.id,which:l.which},this.cb.beginEdit();return}const c=this.hitNode(i);if(c>=0){this.cb.select(`node:${c}`);const h=o.nodes[c];this.drag={kind:"node",index:c,ox:i.x-h.x,oz:i.z-h.z},this.cb.beginEdit();return}const d=this.hitPitMarker(i);if(d){this.cb.select(`pit-${d}`),this.drag={kind:"pit",which:d},this.cb.beginEdit();return}if(this.hitStart(i)){this.cb.select("start"),this.drag={kind:"start"},this.cb.beginEdit();return}const u=this.hitKerb(i);if(u){this.cb.select(`kerb:${u.id}`),this.cb.requestRefresh(),this.requestRender();return}const f=this.hitObject(i);if(f){this.cb.select(`obj:${f.id}`),this.cb.requestRefresh(),this.requestRender();return}this.cb.select(null),this.cb.requestRefresh(),this.requestRender()}onMove(t){const{px:e,py:n,world:i}=this.localPointer(t);this.hover=i;const a=this.drag;if(!a)return;const o=this.cb.getDoc(),r=this.cb.getStats();if(a.kind==="pan"){this.cx=a.cx-(e-a.sx)/this.scale,this.cz=a.cz-(n-a.sy)/this.scale,this.requestRender();return}if(a.kind==="node"){const l=this.snap(i,!t.altKey);o.nodes[a.index]={...o.nodes[a.index],x:l.x-a.ox,z:l.z-a.oz},this.afterLiveEdit();return}if(a.kind==="handle"){const l=o.nodes[a.index];if(!l)return;const c=i.x-l.x,d=i.z-l.z;o.nodes=Vy(o.nodes,a.index,a.which,c,d,t.altKey||a.broken),this.afterLiveEdit();return}if(a.kind==="start"){const l=this.hitNearTrack(i,40);if(!l)return;const c=Lt(o.startOffset+l.dist,r.length);this.moveStartLive(c),this.afterLiveEdit();return}if(a.kind==="pit"){const l=this.hitNearTrack(i,40);if(!l)return;let c=Lt(l.dist,r.length);const d=this.cb.getSnap();d.enabled&&(c=Math.round(c/d.size)*d.size),o.pit[a.which]=c,this.afterLiveEdit();return}if(a.kind==="span"){const l=o.objects.find(f=>f.id===a.objId);if(!l?.span)return;const c=this.hitNearTrack(i,50);if(!c)return;let d=Lt(c.dist,r.length);const u=this.cb.getSnap();u.enabled&&(d=Math.round(d/u.size)*u.size),l.span[a.which]=d,this.afterLiveEdit();return}if(a.kind==="kerb"){const l=this.hitNearTrack(i,25);l&&(a.endDist=l.dist),this.requestRender();return}if(a.kind==="freehand"){const l=a.stroke[a.stroke.length-1];(!l||Math.hypot(i.x-l.x,i.z-l.z)>1.5)&&(a.stroke.push(i),this.requestRender());return}}startDragBase=null;moveStartLive(t){const e=this.cb.getDoc();this.startDragBase||(this.startDragBase={startOffset:e.startOffset,kerbs:e.kerbs.map(o=>({...o})),objects:Vs(e).objects,pit:{...e.pit}}),e.startOffset=t;const n=this.startDragBase,i=ka(e.nodes);let a=t-n.startOffset;a>i/2&&(a-=i),a<-i/2&&(a+=i),e.kerbs=n.kerbs.map(o=>{const r=a/i;return{...o,from:Lt(o.from-r,1),to:Lt(o.to-r,1)}}),e.objects=n.objects.map(o=>o.span?{...o,span:{...o.span,from:Lt(o.span.from-a,i),to:Lt(o.span.to-a,i)}}:o),e.pit={...n.pit,entry:Lt(n.pit.entry-a,i),exit:Lt(n.pit.exit-a,i)}}afterLiveEdit(){this.cb.requestRefresh(),this.requestRender()}onUp(t){const e=this.drag;if(!e)return;this.drag=null,this.startDragBase=null;try{this.canvas.releasePointerCapture(t.pointerId)}catch{}if(e.kind==="pan")return;const n=this.cb.getDoc(),i=this.cb.getStats();if(e.kind==="freehand"){const a=e.stroke;if(a.length<4){this.cb.status("Stroke too short. Drag a longer loop."),this.requestRender();return}const o=$y(a);if(o.length<3){this.cb.status("Could not make a closed loop from that stroke."),this.requestRender();return}this.cb.beginEdit(),n.nodes=o,n.startOffset=0,n.banking=[],n.kerbs=[],n.objects=n.objects.filter(r=>!r.span),n.pit=mr(ka(o),n.width),this.cb.commitEdit(),this.cb.select("node:0"),this.cb.status("Closed loop created with smooth control points."),this.cb.requestRefresh(),this.requestRender();return}if(e.kind==="kerb"){const a=i.length;let o=Lt(e.startDist,a),r=Lt(e.endDist,a),l=r-o;if(l<0&&(l+=a),l<Math.max(18,a*.02)){this.cb.status("Kerb section too short. Drag a longer section."),this.requestRender();return}this.cb.beginEdit();const c=E_(n,o/a,r/a);n.kerbs.push(c),this.cb.commitEdit(),this.cb.select(`kerb:${c.id}`),this.cb.status("Kerb section added."),this.cb.requestRefresh(),this.requestRender();return}if(e.kind==="node"||e.kind==="handle"||e.kind==="start"||e.kind==="pit"||e.kind==="span"){this.cb.commitEdit(),this.cb.requestRefresh(),this.requestRender();return}}onDblClick(t){if(this.tool!=="select")return;const{world:e}=this.localPointer(t),n=this.hitNearTrack(e,8),i=this.cb.getDoc();if(!n)return;const a=_l(i.nodes,n.x,n.z);if(a.length===i.nodes.length)return;this.cb.beginEdit(),i.nodes=a,this.cb.commitEdit();const o=Jd(i.nodes,n.x,n.z);this.cb.select(`node:${Math.max(0,o)}`),this.cb.requestRefresh(),this.requestRender()}deleteSelected(){const t=this.cb.getSelected();if(!t)return!1;const e=this.cb.getDoc();if(t.startsWith("node:")){const n=Number(t.slice(5));return e.nodes.length<=3?(this.cb.status("A circuit needs at least 3 control points."),!1):(this.cb.beginEdit(),e.nodes.splice(n,1),this.cb.commitEdit(),this.cb.select(null),this.cb.requestRefresh(),this.requestRender(),!0)}if(t.startsWith("obj:")){const n=t.slice(4);return this.cb.beginEdit(),e.objects=e.objects.filter(i=>i.id!==n),this.cb.commitEdit(),this.cb.select(null),this.cb.requestRefresh(),this.requestRender(),!0}if(t.startsWith("kerb:")){const n=t.slice(5);return this.cb.beginEdit(),e.kerbs=e.kerbs.filter(i=>i.id!==n),this.cb.commitEdit(),this.cb.select(null),this.cb.requestRefresh(),this.requestRender(),!0}return!1}worldToPage(t,e){const n=this.canvas.getBoundingClientRect(),i=this.toScreen(t,e);return{x:n.left+i.x,y:n.top+i.y}}debugState(){return{tool:this.tool,scale:this.scale,cx:this.cx,cz:this.cz}}}const bu={type:"change"},mh={type:"start"},Ff={type:"end"},Lo=new za,_u=new ui,C_=Math.cos(70*de.DEG2RAD),qe=new C,vn=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Pl=1e-6;class L_ extends hf{constructor(t,e=null){super(t,e),this.state=Me.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ks.ROTATE,MIDDLE:ks.DOLLY,RIGHT:ks.PAN},this.touches={ONE:Ns.ROTATE,TWO:Ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Qe,this._lastTargetPosition=new C,this._quat=new Qe().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Pd,this._sphericalDelta=new Pd,this._scale=1,this._panOffset=new C,this._rotateStart=new Bt,this._rotateEnd=new Bt,this._rotateDelta=new Bt,this._panStart=new Bt,this._panEnd=new Bt,this._panDelta=new Bt,this._dollyStart=new Bt,this._dollyEnd=new Bt,this._dollyDelta=new Bt,this._dollyDirection=new C,this._mouse=new Bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=D_.bind(this),this._onPointerDown=I_.bind(this),this._onPointerUp=N_.bind(this),this._onContextMenu=G_.bind(this),this._onMouseWheel=k_.bind(this),this._onKeyDown=F_.bind(this),this._onTouchStart=z_.bind(this),this._onTouchMove=B_.bind(this),this._onMouseDown=O_.bind(this),this._onMouseMove=U_.bind(this),this._interceptControlDown=H_.bind(this),this._interceptControlUp=V_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bu),this.update(),this.state=Me.NONE}update(t=null){const e=this.object.position;qe.copy(e).sub(this.target),qe.applyQuaternion(this._quat),this._spherical.setFromVector3(qe),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=vn:n>Math.PI&&(n-=vn),i<-Math.PI?i+=vn:i>Math.PI&&(i-=vn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(qe.setFromSpherical(this._spherical),qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=qe.length();o=this._clampDistance(r*this._scale);const l=r-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const r=new C(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),o=qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Lo.origin.copy(this.object.position),Lo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lo.direction))<C_?this.object.lookAt(this.target):(_u.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lo.intersectPlane(_u,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Pl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Pl||this._lastTargetPosition.distanceToSquared(this.target)>Pl?(this.dispatchEvent(bu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?vn/60*this.autoRotateSpeed*t:vn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){qe.setFromMatrixColumn(e,0),qe.multiplyScalar(-t),this._panOffset.add(qe)}_panUp(t,e){this.screenSpacePanning===!0?qe.setFromMatrixColumn(e,1):(qe.setFromMatrixColumn(e,0),qe.crossVectors(this.object.up,qe)),qe.multiplyScalar(t),this._panOffset.add(qe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;qe.copy(i).sub(this.target);let a=qe.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/n.clientHeight,this.object.matrix),this._panUp(2*e*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,a=e-n.top,o=n.width,r=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(a/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,a=Math.sqrt(n*n+i*i);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._rotateEnd.set(i,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,a=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function I_(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function D_(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function N_(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ff),this.state=Me.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function O_(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ks.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Me.DOLLY;break;case ks.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Me.ROTATE}break;case ks.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(mh)}function U_(s){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function k_(s){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(s.preventDefault(),this.dispatchEvent(mh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Ff))}function F_(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function z_(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Me.TOUCH_ROTATE;break;case Ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case Ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Me.TOUCH_DOLLY_PAN;break;case Ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(mh)}function B_(s){switch(this._trackPointer(s),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Me.NONE}}function G_(s){this.enabled!==!1&&s.preventDefault()}function H_(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function V_(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Zi=new cf,on=new C,Li=new C,De=new Qe,Mu={X:new C(1,0,0),Y:new C(0,1,0),Z:new C(0,0,1)},Cl={type:"change"},Su={type:"mouseDown",mode:null},Eu={type:"mouseUp",mode:null},wu={type:"objectChange"};class W_ extends hf{constructor(t,e=null){super(void 0,e);const n=new K_(this);this._root=n;const i=new Z_;this._gizmo=i,n.add(i);const a=new Q_;this._plane=a,n.add(a);const o=this;function r(v,b){let P=b;Object.defineProperty(o,v,{get:function(){return P!==void 0?P:b},set:function(T){P!==T&&(P=T,a[v]=T,i[v]=T,o.dispatchEvent({type:v+"-changed",value:T}),o.dispatchEvent(Cl))}}),o[v]=b,a[v]=b,i[v]=b}r("camera",t),r("object",void 0),r("enabled",!0),r("axis",null),r("mode","translate"),r("translationSnap",null),r("rotationSnap",null),r("scaleSnap",null),r("space","world"),r("size",1),r("dragging",!1),r("showX",!0),r("showY",!0),r("showZ",!0);const l=new C,c=new C,d=new Qe,u=new Qe,f=new C,h=new Qe,m=new C,x=new C,p=new C,g=0,M=new C;r("worldPosition",l),r("worldPositionStart",c),r("worldQuaternion",d),r("worldQuaternionStart",u),r("cameraPosition",f),r("cameraQuaternion",h),r("pointStart",m),r("pointEnd",x),r("rotationAxis",p),r("rotationAngle",g),r("eye",M),this._offset=new C,this._startNorm=new C,this._endNorm=new C,this._cameraScale=new C,this._parentPosition=new C,this._parentQuaternion=new Qe,this._parentQuaternionInv=new Qe,this._parentScale=new C,this._worldScaleStart=new C,this._worldQuaternionInv=new Qe,this._worldScale=new C,this._positionStart=new C,this._quaternionStart=new Qe,this._scaleStart=new C,this._getPointer=q_.bind(this),this._onPointerDown=X_.bind(this),this._onPointerHover=$_.bind(this),this._onPointerMove=Y_.bind(this),this._onPointerUp=j_.bind(this),e!==null&&this.connect()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="auto"}getHelper(){return this._root}pointerHover(t){if(this.object===void 0||this.dragging===!0)return;t!==null&&Zi.setFromCamera(t,this.camera);const e=Ll(this._gizmo.picker[this.mode],Zi);e?this.axis=e.object.name:this.axis=null}pointerDown(t){if(!(this.object===void 0||this.dragging===!0||t!=null&&t.button!==0)&&this.axis!==null){t!==null&&Zi.setFromCamera(t,this.camera);const e=Ll(this._plane,Zi,!0);e&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(e.point).sub(this.worldPositionStart)),this.dragging=!0,Su.mode=this.mode,this.dispatchEvent(Su)}}pointerMove(t){const e=this.axis,n=this.mode,i=this.object;let a=this.space;if(n==="scale"?a="local":(e==="E"||e==="XYZE"||e==="XYZ")&&(a="world"),i===void 0||e===null||this.dragging===!1||t!==null&&t.button!==-1)return;t!==null&&Zi.setFromCamera(t,this.camera);const o=Ll(this._plane,Zi,!0);if(o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),n==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),a==="local"&&e!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),e.indexOf("X")===-1&&(this._offset.x=0),e.indexOf("Y")===-1&&(this._offset.y=0),e.indexOf("Z")===-1&&(this._offset.z=0),a==="local"&&e!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),i.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(a==="local"&&(i.position.applyQuaternion(De.copy(this._quaternionStart).invert()),e.search("X")!==-1&&(i.position.x=Math.round(i.position.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(i.position.y=Math.round(i.position.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(i.position.z=Math.round(i.position.z/this.translationSnap)*this.translationSnap),i.position.applyQuaternion(this._quaternionStart)),a==="world"&&(i.parent&&i.position.add(on.setFromMatrixPosition(i.parent.matrixWorld)),e.search("X")!==-1&&(i.position.x=Math.round(i.position.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(i.position.y=Math.round(i.position.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(i.position.z=Math.round(i.position.z/this.translationSnap)*this.translationSnap),i.parent&&i.position.sub(on.setFromMatrixPosition(i.parent.matrixWorld))));else if(n==="scale"){if(e.search("XYZ")!==-1){let r=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(r*=-1),Li.set(r,r,r)}else on.copy(this.pointStart),Li.copy(this.pointEnd),on.applyQuaternion(this._worldQuaternionInv),Li.applyQuaternion(this._worldQuaternionInv),Li.divide(on),e.search("X")===-1&&(Li.x=1),e.search("Y")===-1&&(Li.y=1),e.search("Z")===-1&&(Li.z=1);i.scale.copy(this._scaleStart).multiply(Li),this.scaleSnap&&(e.search("X")!==-1&&(i.scale.x=Math.round(i.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Y")!==-1&&(i.scale.y=Math.round(i.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Z")!==-1&&(i.scale.z=Math.round(i.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(n==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);const r=20/this.worldPosition.distanceTo(on.setFromMatrixPosition(this.camera.matrixWorld));let l=!1;e==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(on.copy(this.rotationAxis).cross(this.eye))*r):(e==="X"||e==="Y"||e==="Z")&&(this.rotationAxis.copy(Mu[e]),on.copy(Mu[e]),a==="local"&&on.applyQuaternion(this.worldQuaternion),on.cross(this.eye),on.length()===0?l=!0:this.rotationAngle=this._offset.dot(on.normalize())*r),(e==="E"||l)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),a==="local"&&e!=="E"&&e!=="XYZE"?(i.quaternion.copy(this._quaternionStart),i.quaternion.multiply(De.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),i.quaternion.copy(De.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),i.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(Cl),this.dispatchEvent(wu)}}pointerUp(t){t!==null&&t.button!==0||(this.dragging&&this.axis!==null&&(Eu.mode=this.mode,this.dispatchEvent(Eu)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this.traverse(function(t){t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}attach(t){return this.object=t,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(Cl),this.dispatchEvent(wu),this.pointStart.copy(this.pointEnd))}getRaycaster(){return Zi}getMode(){return this.mode}setMode(t){this.mode=t}setTranslationSnap(t){this.translationSnap=t}setRotationSnap(t){this.rotationSnap=t}setScaleSnap(t){this.scaleSnap=t}setSize(t){this.size=t}setSpace(t){this.space=t}}function q_(s){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:s.button};{const t=this.domElement.getBoundingClientRect();return{x:(s.clientX-t.left)/t.width*2-1,y:-(s.clientY-t.top)/t.height*2+1,button:s.button}}}function $_(s){if(this.enabled)switch(s.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(s));break}}function X_(s){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(s)),this.pointerDown(this._getPointer(s)))}function Y_(s){this.enabled&&this.pointerMove(this._getPointer(s))}function j_(s){this.enabled&&(this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(s)))}function Ll(s,t,e){const n=t.intersectObject(s,!0);for(let i=0;i<n.length;i++)if(n[i].object.visible||e)return n[i];return!1}const Io=new Yn,we=new C(0,1,0),Tu=new C(0,0,0),Au=new pe,Do=new Qe,Xo=new Qe,Qn=new C,Ru=new pe,Sa=new C(1,0,0),Ji=new C(0,1,0),Ea=new C(0,0,1),No=new C,xa=new C,va=new C;class K_ extends Ae{constructor(t){super(),this.isTransformControlsRoot=!0,this.controls=t,this.visible=!1}updateMatrixWorld(t){const e=this.controls;e.object!==void 0&&(e.object.updateMatrixWorld(),e.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):e.object.parent.matrixWorld.decompose(e._parentPosition,e._parentQuaternion,e._parentScale),e.object.matrixWorld.decompose(e.worldPosition,e.worldQuaternion,e._worldScale),e._parentQuaternionInv.copy(e._parentQuaternion).invert(),e._worldQuaternionInv.copy(e.worldQuaternion).invert()),e.camera.updateMatrixWorld(),e.camera.matrixWorld.decompose(e.cameraPosition,e.cameraQuaternion,e._cameraScale),e.camera.isOrthographicCamera?e.camera.getWorldDirection(e.eye).negate():e.eye.copy(e.cameraPosition).sub(e.worldPosition).normalize(),super.updateMatrixWorld(t)}}class Z_ extends Ae{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";const t=new ve({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),e=new ur({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),n=t.clone();n.opacity=.15;const i=e.clone();i.opacity=.5;const a=t.clone();a.color.setHex(16711680);const o=t.clone();o.color.setHex(65280);const r=t.clone();r.color.setHex(255);const l=t.clone();l.color.setHex(16711680),l.opacity=.5;const c=t.clone();c.color.setHex(65280),c.opacity=.5;const d=t.clone();d.color.setHex(255),d.opacity=.5;const u=t.clone();u.opacity=.25;const f=t.clone();f.color.setHex(16776960),f.opacity=.25,t.clone().color.setHex(16776960);const m=t.clone();m.color.setHex(7895160);const x=new _e(0,.04,.1,12);x.translate(0,.05,0);const p=new _t(.08,.08,.08);p.translate(0,.04,0);const g=new Ie;g.setAttribute("position",new te([0,0,0,1,0,0],3));const M=new _e(.0075,.0075,.5,3);M.translate(0,.25,0);function v($,W){const J=new $n($,.0075,3,64,W*Math.PI*2);return J.rotateY(Math.PI/2),J.rotateX(Math.PI/2),J}function b(){const $=new Ie;return $.setAttribute("position",new te([0,0,0,1,1,1],3)),$}const P={X:[[new G(x,a),[.5,0,0],[0,0,-Math.PI/2]],[new G(x,a),[-.5,0,0],[0,0,Math.PI/2]],[new G(M,a),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new G(x,o),[0,.5,0]],[new G(x,o),[0,-.5,0],[Math.PI,0,0]],[new G(M,o)]],Z:[[new G(x,r),[0,0,.5],[Math.PI/2,0,0]],[new G(x,r),[0,0,-.5],[-Math.PI/2,0,0]],[new G(M,r),null,[Math.PI/2,0,0]]],XYZ:[[new G(new Us(.1,0),u.clone()),[0,0,0]]],XY:[[new G(new _t(.15,.15,.01),d.clone()),[.15,.15,0]]],YZ:[[new G(new _t(.15,.15,.01),l.clone()),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new G(new _t(.15,.15,.01),c.clone()),[.15,0,.15],[-Math.PI/2,0,0]]]},T={X:[[new G(new _e(.2,0,.6,4),n),[.3,0,0],[0,0,-Math.PI/2]],[new G(new _e(.2,0,.6,4),n),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new G(new _e(.2,0,.6,4),n),[0,.3,0]],[new G(new _e(.2,0,.6,4),n),[0,-.3,0],[0,0,Math.PI]]],Z:[[new G(new _e(.2,0,.6,4),n),[0,0,.3],[Math.PI/2,0,0]],[new G(new _e(.2,0,.6,4),n),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new G(new Us(.2,0),n)]],XY:[[new G(new _t(.2,.2,.01),n),[.15,.15,0]]],YZ:[[new G(new _t(.2,.2,.01),n),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new G(new _t(.2,.2,.01),n),[.15,0,.15],[-Math.PI/2,0,0]]]},_={START:[[new G(new Us(.01,2),i),null,null,null,"helper"]],END:[[new G(new Us(.01,2),i),null,null,null,"helper"]],DELTA:[[new di(b(),i),null,null,null,"helper"]],X:[[new di(g,i.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new di(g,i.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new di(g,i.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},A={XYZE:[[new G(v(.5,1),m),null,[0,Math.PI/2,0]]],X:[[new G(v(.5,.5),a)]],Y:[[new G(v(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new G(v(.5,.5),r),null,[0,Math.PI/2,0]]],E:[[new G(v(.75,1),f),null,[0,Math.PI/2,0]]]},I={AXIS:[[new di(g,i.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]]},y={XYZE:[[new G(new vi(.25,10,8),n)]],X:[[new G(new $n(.5,.1,4,24),n),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new G(new $n(.5,.1,4,24),n),[0,0,0],[Math.PI/2,0,0]]],Z:[[new G(new $n(.5,.1,4,24),n),[0,0,0],[0,0,-Math.PI/2]]],E:[[new G(new $n(.75,.1,2,24),n)]]},E={X:[[new G(p,a),[.5,0,0],[0,0,-Math.PI/2]],[new G(M,a),[0,0,0],[0,0,-Math.PI/2]],[new G(p,a),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new G(p,o),[0,.5,0]],[new G(M,o)],[new G(p,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new G(p,r),[0,0,.5],[Math.PI/2,0,0]],[new G(M,r),[0,0,0],[Math.PI/2,0,0]],[new G(p,r),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new G(new _t(.15,.15,.01),d),[.15,.15,0]]],YZ:[[new G(new _t(.15,.15,.01),l),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new G(new _t(.15,.15,.01),c),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new G(new _t(.1,.1,.1),u.clone())]]},B={X:[[new G(new _e(.2,0,.6,4),n),[.3,0,0],[0,0,-Math.PI/2]],[new G(new _e(.2,0,.6,4),n),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new G(new _e(.2,0,.6,4),n),[0,.3,0]],[new G(new _e(.2,0,.6,4),n),[0,-.3,0],[0,0,Math.PI]]],Z:[[new G(new _e(.2,0,.6,4),n),[0,0,.3],[Math.PI/2,0,0]],[new G(new _e(.2,0,.6,4),n),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new G(new _t(.2,.2,.01),n),[.15,.15,0]]],YZ:[[new G(new _t(.2,.2,.01),n),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new G(new _t(.2,.2,.01),n),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new G(new _t(.2,.2,.2),n),[0,0,0]]]},N={X:[[new di(g,i.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new di(g,i.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new di(g,i.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function V($){const W=new Ae;for(const J in $)for(let X=$[J].length;X--;){const ct=$[J][X][0].clone(),ut=$[J][X][1],ft=$[J][X][2],$t=$[J][X][3],Yt=$[J][X][4];ct.name=J,ct.tag=Yt,ut&&ct.position.set(ut[0],ut[1],ut[2]),ft&&ct.rotation.set(ft[0],ft[1],ft[2]),$t&&ct.scale.set($t[0],$t[1],$t[2]),ct.updateMatrix();const nt=ct.geometry.clone();nt.applyMatrix4(ct.matrix),ct.geometry=nt,ct.renderOrder=1/0,ct.position.set(0,0,0),ct.rotation.set(0,0,0),ct.scale.set(1,1,1),W.add(ct)}return W}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=V(P)),this.add(this.gizmo.rotate=V(A)),this.add(this.gizmo.scale=V(E)),this.add(this.picker.translate=V(T)),this.add(this.picker.rotate=V(y)),this.add(this.picker.scale=V(B)),this.add(this.helper.translate=V(_)),this.add(this.helper.rotate=V(I)),this.add(this.helper.scale=V(N)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(t){const n=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:Xo;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let i=[];i=i.concat(this.picker[this.mode].children),i=i.concat(this.gizmo[this.mode].children),i=i.concat(this.helper[this.mode].children);for(let a=0;a<i.length;a++){const o=i[a];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let r;if(this.camera.isOrthographicCamera?r=(this.camera.top-this.camera.bottom)/this.camera.zoom:r=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(r*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(De.setFromEuler(Io.set(0,0,0)),o.quaternion.copy(n).multiply(De),Math.abs(we.copy(Sa).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(De.setFromEuler(Io.set(0,0,Math.PI/2)),o.quaternion.copy(n).multiply(De),Math.abs(we.copy(Ji).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(De.setFromEuler(Io.set(0,Math.PI/2,0)),o.quaternion.copy(n).multiply(De),Math.abs(we.copy(Ea).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(De.setFromEuler(Io.set(0,Math.PI/2,0)),we.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(Au.lookAt(Tu,we,Ji)),o.quaternion.multiply(De),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),on.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),on.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(on),o.visible=this.dragging):(o.quaternion.copy(n),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(n),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(we.copy(Sa).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(we.copy(Ji).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(we.copy(Ea).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(we.copy(Ea).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(we.copy(Sa).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(we.copy(Ji).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(Do.copy(n),we.copy(this.eye).applyQuaternion(De.copy(n).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(Au.lookAt(this.eye,Tu,Ji)),o.name==="X"&&(De.setFromAxisAngle(Sa,Math.atan2(-we.y,we.z)),De.multiplyQuaternions(Do,De),o.quaternion.copy(De)),o.name==="Y"&&(De.setFromAxisAngle(Ji,Math.atan2(we.x,we.z)),De.multiplyQuaternions(Do,De),o.quaternion.copy(De)),o.name==="Z"&&(De.setFromAxisAngle(Ea,Math.atan2(we.y,we.x)),De.multiplyQuaternions(Do,De),o.quaternion.copy(De))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis||this.axis.split("").some(function(l){return o.name===l}))&&(o.material.color.setHex(16776960),o.material.opacity=1)}super.updateMatrixWorld(t)}}class Q_ extends G{constructor(){super(new Le(1e5,1e5,2,2),new ve({visible:!1,wireframe:!0,side:ce,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(t){let e=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(e="local"),No.copy(Sa).applyQuaternion(e==="local"?this.worldQuaternion:Xo),xa.copy(Ji).applyQuaternion(e==="local"?this.worldQuaternion:Xo),va.copy(Ea).applyQuaternion(e==="local"?this.worldQuaternion:Xo),we.copy(xa),this.mode){case"translate":case"scale":switch(this.axis){case"X":we.copy(this.eye).cross(No),Qn.copy(No).cross(we);break;case"Y":we.copy(this.eye).cross(xa),Qn.copy(xa).cross(we);break;case"Z":we.copy(this.eye).cross(va),Qn.copy(va).cross(we);break;case"XY":Qn.copy(va);break;case"YZ":Qn.copy(No);break;case"XZ":we.copy(va),Qn.copy(xa);break;case"XYZ":case"E":Qn.set(0,0,0);break}break;default:Qn.set(0,0,0)}Qn.length()===0?this.quaternion.copy(this.cameraQuaternion):(Ru.lookAt(on.set(0,0,0),Qn,we),this.quaternion.setFromRotationMatrix(Ru)),super.updateMatrixWorld(t)}}class J_{container;renderer;scene=new dr;camera=new pn(50,1,.5,5e3);orbit;transform;cb;previewRoot=new Zt;objectsRoot=new Zt;helpersRoot=new Zt;ghostRoot=new Zt;grid;trackPath=null;pathSignature="";objectGroups=new Map;selectionBox=null;spanHandles=[];raycaster=new cf;pointer=new Bt;downPos=null;moved=!1;active=!1;raf=0;resizeObs=null;spanDrag=null;centeredOnce=!1;constructor(t,e){this.container=t,this.cb=e,this.renderer=new sf({antialias:!0,alpha:!1}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.outputColorSpace=Tn,this.renderer.setClearColor(527628,1),this.renderer.domElement.className="ed-3d-canvas",this.container.appendChild(this.renderer.domElement),this.scene.background=new Wt(527628),this.scene.fog=new Zc(857107,1400,3200),this.scene.add(new nh(15986920,2767402,1.15));const n=new Gs(16777215,2);n.position.set(240,360,180),this.scene.add(n);const i=new Gs(15328470,.5);i.position.set(-200,180,-220),this.scene.add(i);const a=new G(new Le(4e3,4e3),new vt({color:1517085,shininess:2}));a.rotation.x=-Math.PI/2,a.position.y=On-.05,this.scene.add(a),this.grid=new Mx(1600,80,3819071,1910563),this.grid.position.y=On-.01,this.grid.material.transparent=!0,this.grid.material.opacity=.7,this.scene.add(this.grid),this.scene.add(this.previewRoot,this.objectsRoot,this.helpersRoot,this.ghostRoot),this.orbit=new L_(this.camera,this.renderer.domElement),this.orbit.enableDamping=!1,this.orbit.screenSpacePanning=!0,this.orbit.minDistance=8,this.orbit.maxDistance=2400,this.orbit.target.set(0,0,0),this.orbit.update(),this.transform=new W_(this.camera,this.renderer.domElement),this.transform.setSize(.85),this.scene.add(this.transform.getHelper()),this.transform.addEventListener("dragging-changed",o=>{this.orbit.enabled=!o.value,o.value?this.cb.beginEdit():(this.syncSelectedGroupToDoc(),this.cb.commitEdit(),this.cb.requestRefresh())}),this.transform.addEventListener("objectChange",()=>{this.syncSelectedGroupToDoc(),this.cb.requestRefresh()}),this.renderer.domElement.addEventListener("contextmenu",o=>o.preventDefault()),this.renderer.domElement.addEventListener("pointerdown",o=>this.onPointerDown(o)),this.renderer.domElement.addEventListener("pointermove",o=>this.onPointerMove(o)),this.renderer.domElement.addEventListener("pointerup",o=>this.onPointerUp(o)),this.resizeObs=new ResizeObserver(()=>this.resize()),this.resizeObs.observe(this.container),this.resize()}setActive(t){if(this.active=t,t){this.resize(),this.centeredOnce||(this.frameCircuit(),this.centeredOnce=!0),window.cancelAnimationFrame(this.raf);const e=()=>{this.active&&(this.orbit.update(),this.renderer.render(this.scene,this.camera),this.raf=requestAnimationFrame(e))};this.raf=requestAnimationFrame(e)}else window.cancelAnimationFrame(this.raf)}resize(){const t=this.container.getBoundingClientRect();t.width<2||t.height<2||(this.renderer.setSize(t.width,t.height,!1),this.camera.aspect=t.width/t.height,this.camera.updateProjectionMatrix())}frameCircuit(){const t=this.cb.getStats();if(!t.samples.length)return;let e=1/0,n=-1/0,i=1/0,a=-1/0;for(const c of t.samples)e=Math.min(e,c.x),n=Math.max(n,c.x),i=Math.min(i,c.z),a=Math.max(a,c.z);const o=(e+n)/2,r=(i+a)/2,l=Math.max(n-e,a-i,120);this.orbit.target.set(o,0,r),this.camera.position.set(o+l*.65,l*.72+40,r+l*.85),this.camera.lookAt(o,0,r),this.orbit.update()}focusOn(t,e,n){const i=Math.max(25,Math.min(120,this.camera.position.distanceTo(this.orbit.target)*.5)),a=new C(.5,.65,.7).normalize();this.orbit.target.set(t,e,n),this.camera.position.copy(new C(t,e,n).add(a.multiplyScalar(i))),this.orbit.update()}setTransformMode(t){this.transform.setMode(t)}setSpace(t){this.transform.setSpace(t)}setSnap(t,e){this.transform.setTranslationSnap(t?Math.max(1,e):null),this.transform.setRotationSnap(t?Math.PI/12:null),this.transform.setScaleSnap(t?.1:null)}setGridVisible(t){this.grid.visible=t}rebuild(){const t=this.cb.getDoc(),e=JSON.stringify({n:t.nodes,w:t.width,s:t.startOffset,e:t.elevation,b:t.banking});if(e!==this.pathSignature){this.pathSignature=e;const a=fh(t);this.trackPath=new Mf(a.points,t.width/2,t.elevation,2,a.banking)}const i=this.trackPath;this.clearGroup(this.previewRoot),i&&(this.buildRoadPreview(t,i),this.buildKerbsPreview(t,i),this.buildPitPreview(t,i),this.buildStartPreview(t,i),this.rebuildObjects(),this.updateSelectionVisual())}rebuildObject(t){const n=this.cb.getDoc().objects.find(o=>o.id===t),i=this.objectGroups.get(t);if(i&&(this.objectsRoot.remove(i),Ml(i),this.objectGroups.delete(t)),!n)return;const a=qo(n,this.trackPath??void 0);a.userData.objId=n.id,this.objectsRoot.add(a),this.objectGroups.set(n.id,a),this.cb.getSelected()===`obj:${n.id}`&&this.attachTransform(n,a),this.updateSelectionVisual()}rebuildObjects(){for(const e of this.objectGroups.values())this.objectsRoot.remove(e),Ml(e);this.objectGroups.clear();const t=this.cb.getDoc();for(const e of t.objects){const n=qo(e,this.trackPath??void 0);n.userData.objId=e.id,this.objectsRoot.add(n),this.objectGroups.set(e.id,n)}this.syncTransformAttachment()}setSelected(t){this.syncTransformAttachment(),this.updateSelectionVisual()}syncTransformAttachment(){if(this.spanDrag)return;const t=this.cb.getSelected();if(!t?.startsWith("obj:")){this.transform.detach();return}const e=t.slice(4),i=this.cb.getDoc().objects.find(o=>o.id===e),a=this.objectGroups.get(e);if(!i||!a){this.transform.detach();return}if(i.span){this.transform.detach();return}this.attachTransform(i,a)}attachTransform(t,e){if(t.span){this.transform.detach();return}this.transform.object!==e&&this.transform.attach(e)}syncSelectedGroupToDoc(){const t=this.cb.getSelected();if(!t?.startsWith("obj:"))return;const e=t.slice(4),i=this.cb.getDoc().objects.find(o=>o.id===e),a=this.objectGroups.get(e);!i||!a||i.span||(i.x=a.position.x,i.z=a.position.z,i.y=a.position.y-On,i.rotY=a.rotation.y,i.sx=a.scale.x,i.sy=a.scale.y,i.sz=a.scale.z,this.selectionBox&&this.selectionBox.setFromObject(a))}clearGroup(t){for(;t.children.length;){const e=t.children[t.children.length-1];t.remove(e),Ml(e)}}stripGeometry(t,e,n,i,a){const o=[],r=[];for(let d=0;d<t.length;d++){const u=t[d],f=u.pos.x+u.right.x*e,h=u.pos.z+u.right.z*e,m=u.pos.x+u.right.x*n,x=u.pos.z+u.right.z*n;o.push(f,u.pos.y+i,h),o.push(m,u.pos.y+i,x)}const l=a?t.length:t.length-1;for(let d=0;d<l;d++){const u=(d+1)%t.length,f=d*2,h=f+1,m=u*2,x=m+1;r.push(f,h,m,h,x,m)}const c=new Ie;return c.setAttribute("position",new te(o,3)),c.setIndex(r),c.computeVertexNormals(),c}buildRoadPreview(t,e){const n=t.width/2,i=new vt({color:2766128,flatShading:!0,side:ce,shininess:12});this.previewRoot.add(new G(this.stripGeometry(e.samples,-n,n,.02,!0),i));const a=new ve({color:14078922,side:ce});for(const r of[-1,1])this.previewRoot.add(new G(this.stripGeometry(e.samples,r*(n-.5),r*(n-.12),.05,!0),a));const o=new ve({color:3532799,transparent:!0,opacity:.35,side:ce});this.previewRoot.add(new G(this.stripGeometry(e.samples,-.12,.12,.04,!0),o))}buildKerbsPreview(t,e){const n=e.count,i=t.width/2,a=new Map,o=r=>{let l=a.get(r);if(!l){const c=kf[r]??["#e02020","#f4f4f4"],d=tM(c[0],c[1]);l=new ve({map:d,side:ce}),a.set(r,l)}return l};for(const r of t.kerbs){const l=(r.from%1+1)%1,c=(r.to%1+1)%1,d=Math.floor(l*n)%n,f=(Math.floor(c*n)%n-d+n)%n;if(f<2)continue;const h=[];for(let x=0;x<=f;x++)h.push(e.sample(d+x));const m=r.sides==="left"?[-1]:r.sides==="right"?[1]:[-1,1];for(const x of m){const p=this.stripGeometry(h,x*(i-.05),x*(i+Math.max(.5,Math.min(4,r.width))),.06,!1),g=p.attributes.position,M=[];for(let v=0;v<g.count;v++)M.push(v%2,Math.floor(v/2)*.35);p.setAttribute("uv",new te(M,2)),this.previewRoot.add(new G(p,o(r.style)))}}}buildPitPreview(t,e){const n=e.count,i=t.width/2,a=Na(e,90),o=Af({count:n,spacing:e.spacing,halfWidth:i,clearance:a,lapLength:e.length,pit:t.pit}),r=o.inner,l=o.outer,c=[];for(let f=0;f<=o.span;f++)c.push(e.sample(o.entry+f));if(c.length<2)return;const d=new vt({color:2766128,side:ce,flatShading:!0});this.previewRoot.add(new G(this.stripGeometry(c,r,l,.05,!1),d));const u=new ve({color:14078922,side:ce});this.previewRoot.add(new G(this.stripGeometry(c,r,r+.3,.09,!1),u)),this.previewRoot.add(new G(this.stripGeometry(c,l-.3,l,.09,!1),u))}buildStartPreview(t,e){const n=e.sample(0),i=t.width/2,a=new Zt;a.position.set(n.pos.x,n.pos.y+.08,n.pos.z),a.rotation.y=Math.atan2(n.tangent.x,n.tangent.z);const o=new G(new Le(t.width,2.4),eM());o.rotation.x=-Math.PI/2,a.add(o);const r=new G(new In(1.4,5,3),new ve({color:13169514}));r.rotation.x=-Math.PI/2,r.rotation.z=Math.PI,r.position.set(0,.12,i+4),a.add(r),this.previewRoot.add(a)}updateSelectionVisual(){this.selectionBox&&(this.helpersRoot.remove(this.selectionBox),this.selectionBox.dispose(),this.selectionBox=null);for(const o of this.spanHandles)this.helpersRoot.remove(o.mesh),o.mesh.geometry.dispose(),o.mesh.material.dispose();this.spanHandles=[];const t=this.cb.getSelected();if(!t?.startsWith("obj:"))return this.ghostRoot.visible,void 0;const e=t.slice(4),i=this.cb.getDoc().objects.find(o=>o.id===e),a=this.objectGroups.get(e);if(!(!i||!a)&&(this.selectionBox=new Sx(a,13169514),this.helpersRoot.add(this.selectionBox),i.span&&this.trackPath)){const o=this.trackPath.length,r=this.trackPath;for(const l of["from","to"]){const c=Lt(l==="from"?i.span.from:i.span.to,o),d=r.wrap(Math.round(c/r.spacing)),u=r.sample(d),f=new C(u.pos.x+u.right.x*i.span.lateral,u.pos.y+Math.min(i.height,8)*.5+1,u.pos.z+u.right.z*i.span.lateral),h=new G(new vi(2.4,14,10),new ve({color:l==="from"?15886149:13169514,depthTest:!1,depthWrite:!1}));h.renderOrder=20,h.position.copy(f),h.userData.spanHandle=l,h.userData.objId=i.id,this.helpersRoot.add(h),this.spanHandles.push({mesh:h,which:l,objId:i.id})}}}updateGhost(){const t=this.cb.getPlacement();if(!t){this.ghostRoot.children.length&&this.clearGroup(this.ghostRoot),this.ghostRoot.visible=!1;return}if(this.ghostRoot.visible=!0,this.ghostRoot.children.length===0){const e=Ds(t),n={id:"ghost",type:t,x:0,z:0,rotY:0,sx:1,sy:1,sz:1,width:e.defaults.width,length:e.defaults.length,height:e.defaults.height},i=qo(n,this.trackPath??void 0);i.traverse(a=>{const o=a;if(o.material){const r=Array.isArray(o.material)?o.material:[o.material];for(const l of r)l.transparent=!0,l.opacity=.45}}),this.ghostRoot.add(i)}this.ghostRoot.position.set(this.ghostPos.x,On,this.ghostPos.z)}ghostPos=new C;setPointer(t){const e=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera)}groundIntersection(){const t=new ui(new C(0,1,0),-On),e=new C;return this.raycaster.ray.intersectPlane(t,e)?e:null}raycastObjectId(){const t=this.raycaster.intersectObjects(this.objectsRoot.children,!0);if(!t.length)return null;let e=t[0].object;for(;e;){if(e.userData.objId)return String(e.userData.objId);e=e.parent}return null}raycastSpanHandle(){const t=this.spanHandles.map(i=>i.mesh);if(!t.length)return null;const e=this.raycaster.intersectObjects(t,!1);if(!e.length)return null;const n=e[0].object.userData;return{objId:n.objId,which:n.spanHandle}}onPointerDown(t){if(!this.active||(this.setPointer(t),this.downPos={x:t.clientX,y:t.clientY},this.moved=!1,t.button!==0))return;const e=this.raycastSpanHandle();if(e){this.spanDrag=e,this.transform.detach(),this.orbit.enabled=!1,this.cb.beginEdit();try{this.renderer.domElement.setPointerCapture(t.pointerId)}catch{}}}onPointerMove(t){if(!this.active)return;if(this.setPointer(t),this.downPos){const n=t.clientX-this.downPos.x,i=t.clientY-this.downPos.y;n*n+i*i>16&&(this.moved=!0)}if(this.cb.getPlacement()){const n=this.groundIntersection();n&&(this.ghostPos.copy(n),this.updateGhost())}this.spanDrag&&this.dragSpanToPointer()}dragSpanToPointer(){if(!this.spanDrag||!this.trackPath)return;const t=this.groundIntersection();if(!t)return;const n=this.cb.getDoc().objects.find(l=>l.id===this.spanDrag.objId);if(!n?.span)return;const i=this.trackPath.nearest(t,-1),a=Lt(i.index*this.trackPath.spacing,this.trackPath.length),o=this.cb.getSnap(),r=o.enabled?Math.round(a/o.size)*o.size:a;n.span[this.spanDrag.which]=Lt(r,this.trackPath.length),this.rebuildObject(n.id),this.cb.requestRefresh()}onPointerUp(t){if(!this.active)return;this.setPointer(t);try{this.renderer.domElement.releasePointerCapture(t.pointerId)}catch{}if(this.spanDrag){this.spanDrag=null,this.orbit.enabled=!0,this.cb.commitEdit(),this.cb.requestRefresh(),this.updateSelectionVisual(),this.downPos=null;return}if(t.button!==0){this.downPos=null;return}const e=!!this.downPos&&!this.moved,n=this.downPos;if(this.downPos=null,!e||!n||this.transform.dragging||this.transform.axis)return;const i=this.cb.getPlacement();if(i){const o=this.groundIntersection();o&&(this.cb.placeObject(i,o.x,o.z),this.updateGhost());return}const a=this.raycastObjectId();a?(this.cb.select(`obj:${a}`),this.cb.requestRefresh()):(this.cb.select(null),this.cb.requestRefresh())}projectToScreen(t,e,n){const i=this.renderer.domElement.getBoundingClientRect(),a=new C(t,e,n).project(this.camera);return{x:i.left+(a.x+1)/2*i.width,y:i.top+(1-a.y)/2*i.height}}objectScreenPos(t){const e=this.objectGroups.get(t);if(!e)return null;const n=new C;return e.getWorldPosition(n),n.y+=1.5,this.projectToScreen(n.x,n.y,n.z)}spanHandleScreen(t,e){const n=this.spanHandles.find(i=>i.objId===t&&i.which===e);return n?this.projectToScreen(n.mesh.position.x,n.mesh.position.y,n.mesh.position.z):null}objectAxisScreenPositions(t){const e=this.objectGroups.get(t);if(!e)return null;const n=new C;e.getWorldPosition(n);const i=this.projectToScreen(n.x,n.y,n.z),o=this.camera.position.distanceTo(n)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360),7)*(this.transform.size/4),r=Math.max(1,o*.5),l=this.transform.mode==="scale"||this.transform.space==="local",c=(h,m,x)=>new C(h,m,x).applyQuaternion(l?e.quaternion:new Qe),d=c(1,0,0),u=c(0,1,0),f=c(0,0,1);return{origin:i,x:this.projectToScreen(n.x+d.x*r,n.y+d.y*r,n.z+d.z*r),y:this.projectToScreen(n.x+u.x*r,n.y+u.y*r,n.z+u.z*r),z:this.projectToScreen(n.x+f.x*r,n.y+f.y*r,n.z+f.z*r)}}dispose(){this.active=!1,window.cancelAnimationFrame(this.raf),this.resizeObs?.disconnect(),this.transform.detach(),this.orbit.dispose(),this.transform.disconnect();const t=this.transform.getHelper();this.scene.remove(t),t.traverse(e=>{const n=e;n.geometry?.dispose();const i=n.material;Array.isArray(i)?i.forEach(a=>a.dispose()):i?.dispose()}),this.renderer.dispose(),this.renderer.domElement.remove()}}function tM(s,t){const e=document.createElement("canvas");e.width=64,e.height=16;const n=e.getContext("2d");n.fillStyle=t,n.fillRect(0,0,64,16),n.fillStyle=s,n.fillRect(0,0,32,16);const i=new Js(e);return i.wrapS=ss,i.wrapT=ss,i.magFilter=Te,i.repeat.set(1,1),i}function eM(){const s=document.createElement("canvas");s.width=64,s.height=16;const t=s.getContext("2d"),e=16;for(let i=0;i<e;i++)for(let a=0;a<2;a++)t.fillStyle=(i+a)%2===0?"#ffffff":"#111111",t.fillRect(i/e*64,a/2*16,64/e,8);const n=new Js(s);return n.magFilter=Te,new ve({map:n,side:ce})}function He(s){return s.replace(/[&<>"']/g,t=>t==="&"?"&amp;":t==="<"?"&lt;":t===">"?"&gt;":t==='"'?"&quot;":"&#39;")}function Re(s,t=1){const e=10**t;return Math.round(s*e)/e}const nM=[{id:"select",label:"Select",key:"V",title:"Select and drag points, handles, objects and features"},{id:"freehand",label:"Freehand",key:"F",title:"Sketch a closed loop freehand"},{id:"pen",label:"Add point",key:"P",title:"Add control points and keep the curve smooth"},{id:"insert",label:"Insert",key:"I",title:"Insert a control point on the curve"},{id:"kerb",label:"Kerb",key:"K",title:"Drag along the track to author a kerb section"},{id:"start",label:"Start line",key:"S",title:"Place the start/finish line on the track"},{id:"pit",label:"Pit lane",key:"T",title:"Click entry then exit to position the pit lane"}];class iM{root;opts;el;doc;selected=null;mode="2d";tool="select";placement=null;transformMode="translate";space="world";snapEnabled=!0;snapSize=10;gridVisible=!0;history=new A_;stats;view2d;view3d;statusText="Ready";fieldEditOpen=!1;fieldEditKey="";keyHandler;disposed=!1;constructor(t){this.opts=t,this.root=t.root,this.doc=Vs(t.initial),this.stats=Ii(this.doc),this.el=document.createElement("div"),this.el.className="editor-root",this.el.innerHTML=this.shellHtml(),this.root.appendChild(this.el);const e=this.el.querySelector("#ed-2d-canvas");this.view2d=new P_(e,{getDoc:()=>this.doc,getStats:()=>this.stats,getSelected:()=>this.selected,getSnap:()=>({enabled:this.snapEnabled,size:this.snapSize}),is3D:()=>this.mode==="3d",beginEdit:()=>this.beginEdit(),commitEdit:()=>this.commitEdit(),cancelEdit:()=>this.history.cancel(),select:i=>this.select(i),requestRefresh:()=>this.onLiveChange(),toolChanged:i=>{this.tool=i,this.syncToolButtons()},status:i=>this.setStatus(i)});const n=this.el.querySelector("#ed-3d-view");this.view3d=new J_(n,{getDoc:()=>this.doc,getStats:()=>this.stats,getSelected:()=>this.selected,getSnap:()=>({enabled:this.snapEnabled,size:this.snapSize}),is3D:()=>this.mode==="3d",beginEdit:()=>this.beginEdit(),commitEdit:()=>this.commitEdit(),select:i=>this.select(i),requestRefresh:()=>this.onLiveChange(),getPlacement:()=>this.placement,placeObject:(i,a,o)=>this.placeObjectAt(i,a,o),status:i=>this.setStatus(i)}),this.bindToolbar(),this.bindProps(),this.keyHandler=i=>this.onKey(i),window.addEventListener("keydown",this.keyHandler),this.view2d.setTool("select"),this.view3d.setTransformMode(this.transformMode),this.view3d.setSpace(this.space),this.view3d.setSnap(this.snapEnabled,this.snapSize),this.refreshAll(),this.setStatus("Draw or edit the circuit, then switch to 3D to place scenery."),window.__trackEditor=this}shellHtml(){const t=nM.map(n=>`<button class="ed-btn ed-tool" data-tool="${n.id}" title="${He(n.title)}">${He(n.label)}<kbd>${n.key}</kbd></button>`).join(""),e=Cc.map(n=>`<button class="ed-lib-item" data-place="${n.type}" title="Place ${He(n.label)}">${He(n.label)}${n.supportsSpan?"<small>SPAN</small>":""}</button>`).join("");return`
      <header class="ed-top">
        <div class="ed-brand">
          <span class="ed-logo">TRACK STUDIO</span>
          <input class="ed-name" id="ed-name" maxlength="28" value="${He(this.doc.name)}" aria-label="Circuit name" />
        </div>
        <div class="ed-topgroup ed-viewgroup">
          <button class="ed-btn active" data-view="2d">2D</button>
          <button class="ed-btn" data-view="3d">3D</button>
        </div>
        <div class="ed-topgroup ed-2d-only">${t}</div>
        <div class="ed-topgroup ed-3d-only">
          <button class="ed-btn active" data-tmode="translate" title="Move (W)">Move</button>
          <button class="ed-btn" data-tmode="rotate" title="Rotate (E)">Rotate</button>
          <button class="ed-btn" data-tmode="scale" title="Scale (R)">Scale</button>
          <button class="ed-btn" data-space="world">Global</button>
          <button class="ed-btn" data-space="local">Local</button>
        </div>
        <div class="ed-topgroup ed-historygroup">
          <button class="ed-btn" data-action="undo" title="Undo (Ctrl+Z)">Undo</button>
          <button class="ed-btn" data-action="redo" title="Redo (Ctrl+Y)">Redo</button>
        </div>
        <div class="ed-topgroup">
          <button class="ed-btn active" data-action="grid" title="Show grid">Grid</button>
          <button class="ed-btn active" data-action="snap" title="Snap to grid (G)">Snap</button>
          <select class="ed-select" id="ed-snap-size" title="Snap size">
            <option value="5">5 m</option>
            <option value="10" selected>10 m</option>
            <option value="25">25 m</option>
            <option value="50">50 m</option>
          </select>
          <button class="ed-btn" data-action="fit" title="Frame circuit">Fit</button>
        </div>
        <div class="ed-topgroup ed-savegroup">
          <button class="ed-btn" data-action="back">Back</button>
          <button class="ed-btn" data-action="save">Save</button>
          <button class="ed-btn primary" data-action="save-race">Save &amp; Race</button>
        </div>
      </header>
      <div class="ed-body">
        <aside class="ed-left">
          <div class="ed-panel-title">OBJECT LIBRARY</div>
          <div class="ed-hintline">Pick an object, then click the 3D ground to place it.</div>
          <div class="ed-lib">${e}</div>
          <div class="ed-panel-title">KERB SECTIONS</div>
          <div id="ed-kerb-list" class="ed-list"></div>
          <div class="ed-hintline">Use the Kerb tool (K) in 2D and drag along a corner.</div>
          <div class="ed-panel-title">VIEW</div>
          <div class="ed-hintline">2D: wheel zoom, middle/right drag pan. 3D: drag orbit, right-drag pan, wheel zoom. Click objects to select.</div>
        </aside>
        <main class="ed-viewport" id="ed-viewport">
          <div class="ed-2d-wrap" id="ed-2d-wrap">
            <canvas id="ed-2d-canvas"></canvas>
          </div>
          <div class="ed-3d-wrap hidden" id="ed-3d-view"></div>
          <div class="ed-status" id="ed-status"></div>
          <div class="ed-placement hidden" id="ed-placement"></div>
        </main>
        <aside class="ed-right">
          <div class="ed-panel-title">HIERARCHY</div>
          <div id="ed-tree" class="ed-tree"></div>
          <div class="ed-panel-title">PROPERTIES</div>
          <div id="ed-props" class="ed-props"></div>
          <div class="ed-panel-title">VALIDATION</div>
          <div id="ed-validation" class="ed-validation"></div>
        </aside>
      </div>
      <footer class="ed-bottom" id="ed-bottom"></footer>
    `}bindToolbar(){this.el.addEventListener("click",n=>{const i=n.target,a=i.closest("[data-view]");if(a){this.setMode(a.dataset.view);return}const o=i.closest("[data-tool]");if(o){this.setTool(o.dataset.tool);return}const r=i.closest("[data-tmode]");if(r){this.transformMode=r.dataset.tmode,this.view3d.setTransformMode(this.transformMode),this.syncTransformButtons();return}const l=i.closest("[data-space]");if(l){this.space=l.dataset.space==="local"?"local":"world",this.view3d.setSpace(this.space),this.syncTransformButtons();return}const c=i.closest("[data-place]");if(c){const m=c.dataset.place;this.setPlacement(this.placement===m?null:m);return}const d=i.closest("[data-action]");if(d){this.handleAction(d.dataset.action??"");return}const u=i.closest("[data-delete-object]");if(u){const m=u.dataset.deleteObject;this.applyDocChange(()=>{this.doc.objects=this.doc.objects.filter(x=>x.id!==m)}),this.selected===`obj:${m}`&&this.select(null);return}const f=i.closest("[data-delete-kerb]");if(f){const m=f.dataset.deleteKerb;this.applyDocChange(()=>{this.doc.kerbs=this.doc.kerbs.filter(x=>x.id!==m)}),this.selected===`kerb:${m}`&&this.select(null);return}const h=i.closest("[data-select]");if(h){this.select(h.dataset.select??null);return}});const t=this.el.querySelector("#ed-name");t.addEventListener("focus",()=>{this.beginEdit(),this.fieldEditOpen=!0,this.fieldEditKey="name"}),t.addEventListener("input",()=>{this.doc.name=t.value.slice(0,28)}),t.addEventListener("change",()=>{this.doc.name=t.value.trim().slice(0,28)||"MY CIRCUIT",t.value=this.doc.name,this.commitEdit()});const e=this.el.querySelector("#ed-snap-size");e.addEventListener("change",()=>{this.snapSize=Number(e.value)||10,this.view3d.setSnap(this.snapEnabled,this.snapSize)})}handleAction(t){if(t==="undo")return this.undo();if(t==="redo")return this.redo();if(t==="grid"){this.gridVisible=!this.gridVisible,this.el.querySelector('[data-action="grid"]')?.classList.toggle("active",this.gridVisible),this.view3d.setGridVisible(this.gridVisible),this.view2d.requestRender();return}if(t==="snap"){this.snapEnabled=!this.snapEnabled,this.el.querySelector('[data-action="snap"]')?.classList.toggle("active",this.snapEnabled),this.view3d.setSnap(this.snapEnabled,this.snapSize);return}if(t==="fit"){this.mode==="2d"?this.view2d.fit():this.view3d.frameCircuit();return}if(t==="back"){this.opts.onBack();return}if(t==="save"||t==="save-race"){const e=Ls(this.doc,this.stats);if(!e.ok){this.setStatus("Fix validation errors before saving."),this.renderValidation(e);return}this.opts.onSave(this.doc,t==="save-race");return}if(t==="reset-handles"){if(!this.selected?.startsWith("node:"))return;const e=Number(this.selected.slice(5));this.applyDocChange(()=>{this.doc.nodes=Wy(this.doc.nodes,e)});return}if(t==="delete-node"){this.deleteSelected();return}if(t==="face-track"){if(!this.selected?.startsWith("obj:"))return;const e=this.doc.objects.find(i=>i.id===this.selected.slice(4));if(!e)return;const n=La(this.stats.samples,e.x,e.z);if(!n)return;this.applyDocChange(()=>{e.rotY=Math.atan2(n.x-e.x,n.z-e.z)},!0);return}if(t==="delete-object"){this.deleteSelected();return}if(t==="auto-pit"){this.applyDocChange(()=>{this.doc.pit=mr(this.stats.length,this.doc.width)});return}}syncToolButtons(){this.el.querySelectorAll("[data-tool]").forEach(t=>t.classList.toggle("active",t.dataset.tool===this.tool))}syncTransformButtons(){this.el.querySelectorAll("[data-tmode]").forEach(t=>t.classList.toggle("active",t.dataset.tmode===this.transformMode)),this.el.querySelectorAll("[data-space]").forEach(t=>t.classList.toggle("active",t.dataset.space===this.space))}syncPlacementUi(){this.el.querySelectorAll("[data-place]").forEach(e=>e.classList.toggle("active",e.dataset.place===this.placement));const t=this.el.querySelector("#ed-placement");if(this.placement){const e=Ds(this.placement);t.textContent=`PLACING ${e.label.toUpperCase()} · CLICK THE GROUND · ESC TO CANCEL`,t.classList.remove("hidden")}else t.classList.add("hidden")}setPlacement(t){this.placement=t,t&&this.mode!=="3d"&&this.setMode("3d"),this.syncPlacementUi(),this.view3d.updateGhost(),t&&this.setStatus(`Click the 3D ground to place ${Ds(t).label}.`)}beginEdit(){this.fieldEditOpen||this.history.begin(this.doc,this.selected)}commitEdit(){this.fieldEditOpen&&(this.fieldEditOpen=!1,this.fieldEditKey=""),this.history.commit(this.doc,this.selected)&&this.setStatus("Edited."),this.refreshAll()}applyDocChange(t,e=!1){this.history.begin(this.doc,this.selected),t(),this.stats=Ii(this.doc),this.history.commit(this.doc,this.selected),this.refreshAll(),this.view2d.requestRender(),this.mode==="3d"&&(e?this.view3d.rebuild():this.view3d.rebuild())}onLiveChange(){this.stats=Ii(this.doc),this.updateBottom();const t=Ls(this.doc,this.stats);this.renderValidation(t),this.view2d.requestRender()}select(t){this.selected=t,this.view3d.setSelected(t),this.view2d.requestRender(),this.renderHierarchy(),this.renderProps(),this.renderValidation(Ls(this.doc,this.stats))}notify(t){this.setStatus(t)}dispose(){this.disposed=!0,window.removeEventListener("keydown",this.keyHandler),this.view3d.dispose(),window.__trackEditor===this&&delete window.__trackEditor,this.el.remove()}deleteSelected(){if(this.mode==="2d"&&this.selected?.startsWith("node:")){this.view2d.deleteSelected()&&this.refreshAll();return}const t=this.selected;if(t){if(t.startsWith("node:")){if(this.doc.nodes.length<=3){this.setStatus("A circuit needs at least 3 control points.");return}const e=Number(t.slice(5));this.applyDocChange(()=>this.doc.nodes.splice(e,1)),this.select(null);return}if(t.startsWith("obj:")){const e=t.slice(4);this.applyDocChange(()=>{this.doc.objects=this.doc.objects.filter(n=>n.id!==e)}),this.select(null);return}if(t.startsWith("kerb:")){const e=t.slice(5);this.applyDocChange(()=>{this.doc.kerbs=this.doc.kerbs.filter(n=>n.id!==e)}),this.select(null)}}}undo(){const t=this.history.undo(this.doc,this.selected);if(!t){this.setStatus("Nothing to undo.");return}this.doc=t.doc,this.selected=t.selection??null,this.stats=Ii(this.doc),this.refreshAll(),this.view2d.requestRender(),this.mode==="3d"&&this.view3d.rebuild(),this.setStatus("Undo.")}redo(){const t=this.history.redo(this.doc,this.selected);if(!t){this.setStatus("Nothing to redo.");return}this.doc=t.doc,this.selected=t.selection??null,this.stats=Ii(this.doc),this.refreshAll(),this.view2d.requestRender(),this.mode==="3d"&&this.view3d.rebuild(),this.setStatus("Redo.")}placeObjectAt(t,e,n){const i=Ds(t),a=La(this.stats.samples,e,n),o=this.doc.width/2;let r;if(["bridge","tunnel","grandstand"].includes(t)){const c=a?a.dist:0,d=t==="bridge"?60:t==="tunnel"?70:45;let u=0;t==="grandstand"&&(u=(a&&a.lateral<0?-1:1)*(o+15)),r=w_(t,c,Lt(c+d,this.stats.length),u),r.width=i.defaults.width,r.height=i.defaults.height,t==="grandstand"&&(r.width=12,r.height=9,r.length=20)}else r=ph(t,e,n,{width:i.defaults.width,length:i.defaults.length,height:i.defaults.height}),a?r.rotY=Math.atan2(a.x-e,a.z-n):(t==="tree"||t==="water")&&(r.rotY=0);this.placement=null,this.syncPlacementUi(),this.applyDocChange(()=>{this.doc.objects.push(r)}),this.view3d.updateGhost(),this.select(`obj:${r.id}`),this.setStatus(`${i.label} placed. Use the gizmo or properties to move, rotate and scale.`)}refreshAll(){this.stats=Ii(this.doc),this.updateBottom(),this.renderHierarchy(),this.renderKerbList(),this.renderProps(),this.renderValidation(Ls(this.doc,this.stats)),this.syncUndoButtons(),this.syncToolButtons(),this.syncTransformButtons(),this.view2d.requestRender()}updateBottom(){const t=this.stats,e=t.minRadius>0?`${Math.round(t.minRadius)} m`:"—",n=t.smoothBreak*180/Math.PI,i=this.el.querySelector("#ed-bottom");i.innerHTML=`
      <span><b>LENGTH</b> ${T_(t.length)}</span>
      <span><b>NODES</b> ${t.nodes}</span>
      <span><b>CORNERS</b> ${t.corners}</span>
      <span><b>WIDTH</b> ${t.width} m</span>
      <span><b>MIN RADIUS</b> ${e}</span>
      <span><b>SMOOTHNESS</b> ${n.toFixed(0)}°</span>
      <span><b>KERBS</b> ${this.doc.kerbs.length}</span>
      <span><b>OBJECTS</b> ${this.doc.objects.length}</span>
      <span class="ed-bottom-state">${He(this.statusText)}</span>
    `}setStatus(t){this.statusText=t;const e=this.el.querySelector("#ed-status");e&&(e.textContent=t);const n=this.el.querySelector(".ed-bottom-state");n&&(n.textContent=t)}syncUndoButtons(){this.el.querySelector('[data-action="undo"]')?.toggleAttribute("disabled",!this.history.canUndo()),this.el.querySelector('[data-action="redo"]')?.toggleAttribute("disabled",!this.history.canRedo())}renderHierarchy(){const t=this.el.querySelector("#ed-tree"),e=[],n=this.selected,i=(o,r,l="")=>`<div class="ed-tree-row${n===o?" active":""}" data-select="${He(o)}"><span>${He(r)}</span>${l&&l.startsWith("<button")?l:He(l)}</div>`;e.push('<div class="ed-tree-head">CIRCUIT</div>'),e.push(i("start","Start / Finish")),e.push(i("pit-entry","Pit entry")),e.push(i("pit-exit","Pit exit"));for(const o of this.doc.kerbs)e.push(i(`kerb:${o.id}`,`Kerb · ${Aa[o.style]}`,`<button class="ed-mini" data-delete-kerb="${He(o.id)}" title="Delete kerb">×</button>`));e.push('<div class="ed-tree-head">SCENERY</div>'),this.doc.objects.length||e.push('<div class="ed-tree-empty">No objects yet. Pick one from the library.</div>');const a={};for(const o of this.doc.objects){a[o.type]=(a[o.type]??0)+1;const r=Ds(o.type),l=o.span?`span ${Math.round(Rl(o))}m`:"";e.push(i(`obj:${o.id}`,`${r.label} ${a[o.type]}${l?` · ${l}`:""}`,`<button class="ed-mini" data-delete-object="${He(o.id)}" title="Delete object">×</button>`))}t.innerHTML=e.join("")}renderKerbList(){const t=this.el.querySelector("#ed-kerb-list");if(!this.doc.kerbs.length){t.innerHTML='<div class="ed-tree-empty">No kerb sections. Automatic kerbs are used.</div>';return}t.innerHTML=this.doc.kerbs.map(e=>{const n=Math.round(e.from*100),i=Math.round(e.to*100);return`<button class="ed-kerb-item${this.selected===`kerb:${e.id}`?" active":""}" data-select="kerb:${He(e.id)}">
          <span>${Aa[e.style]}</span><small>${e.sides} · ${e.width.toFixed(1)}m · ${n}%–${i}%</small>
        </button>`}).join("")}propField(t,e,n,i,a){return`<label class="ed-field"><span>${He(t)}${e?` <em>${He(e)}</em>`:""}</span>
      <input data-prop="${He(n)}" type="${a?.type??"number"}" value="${He(String(i))}"
        ${a?.min!==void 0?`min="${a.min}"`:""}
        ${a?.max!==void 0?`max="${a.max}"`:""}
        ${a?.step!==void 0?`step="${a.step}"`:""} /></label>`}renderProps(){const t=this.el.querySelector("#ed-props"),e=this.selected;if(e?.startsWith("node:")){const o=Number(e.slice(5)),r=this.doc.nodes[o];if(!r){t.innerHTML='<div class="ed-empty">Select a control point.</div>';return}const l=this.doc.nodes.length;t.innerHTML=`
        <div class="ed-prop-title">CONTROL POINT ${o+1} / ${l}</div>
        ${this.propField("Position X","m","node-x",Re(r.x,2))}
        ${this.propField("Position Z","m","node-z",Re(r.z,2))}
        <div class="ed-propsub">${r.broken?"Broken tangent handles":"Smooth tangent handles (C1 continuous)"}</div>
        <div class="ed-btnrow">
          <button class="ed-btn" data-action="reset-handles">Reset handles</button>
          <button class="ed-btn danger" data-action="delete-node">Delete point</button>
        </div>
        <div class="ed-hintline">Drag the yellow handles on the 2D canvas to shape the curve. Hold Alt to break the tangent.</div>
      `;return}if(e==="start"){t.innerHTML=`
        <div class="ed-prop-title">START / FINISH</div>
        <div class="ed-hintline">Start line sits at 0 m and is placed across the track. Use the Start line tool (S) or drag the pink marker in 2D.</div>
        ${this.propField("Lap length","m","readonly-length",Re(this.stats.length,1),{type:"text"})}
      `;return}if(e==="pit-entry"||e==="pit-exit"){const o=Math.max(1,this.stats.length),r=Re(Lt(this.doc.pit.entry,o),1),l=Re(Lt(this.doc.pit.exit,o),1),c=(()=>{let d=l-r;return d<=0&&(d+=o),d})();t.innerHTML=`
        <div class="ed-prop-title">PIT LANE</div>
        ${this.propField("Entry","m from start","pit-entry",r,{min:0,step:1})}
        ${this.propField("Exit / rejoin","m from start","pit-exit",l,{min:0,step:1})}
        ${this.propField("Lane length","m","readonly-pitlen",Re(c,1),{type:"text"})}
        ${this.propField("Outer edge offset","m","pit-outer",Re(this.doc.pit.outer,1),{min:4,step:.5})}
        ${this.propField("Inner edge offset","m (0 = auto)","pit-inner",this.doc.pit.inner??0,{min:0,step:.5})}
        <div class="ed-btnrow">
          <button class="ed-btn" data-action="auto-pit">Default pit layout</button>
        </div>
        <div class="ed-hintline">Use the Pit lane tool (T) to click entry then exit directly on the track. Cars use this exact geometry in the race.</div>
      `;return}if(e?.startsWith("kerb:")){const o=this.doc.kerbs.find(c=>c.id===e.slice(5));if(!o){t.innerHTML='<div class="ed-empty">Kerb section not found.</div>';return}const r=["left","right","both"],l=["redwhite","bluewhite","yellowblack"];t.innerHTML=`
        <div class="ed-prop-title">KERB SECTION</div>
        <label class="ed-field"><span>Sides</span><select data-prop="kerb-sides">
          ${r.map(c=>`<option value="${c}"${c===o.sides?" selected":""}>${c.toUpperCase()}</option>`).join("")}
        </select></label>
        <label class="ed-field"><span>Style</span><select data-prop="kerb-style">
          ${l.map(c=>`<option value="${c}"${c===o.style?" selected":""}>${Aa[c]}</option>`).join("")}
        </select></label>
        ${this.propField("Width","m","kerb-width",Re(o.width,2),{min:.4,max:4,step:.1})}
        <div class="ed-hintline">Section covers ${(Math.abs(o.to-o.from)*100).toFixed(0)}% of the lap, following the real track curvature.</div>
        <div class="ed-btnrow"><button class="ed-btn danger" data-action="delete-object">Delete kerb</button></div>
      `;return}if(e?.startsWith("obj:")){const o=this.doc.objects.find(c=>c.id===e.slice(4));if(!o){t.innerHTML='<div class="ed-empty">Object not found.</div>';return}const r=Ds(o.type);if(o.span){t.innerHTML=`
          <div class="ed-prop-title">${He(r.label.toUpperCase())} · TRACK SPAN</div>
          ${this.propField("Start","m from start","span-from",Re(Lt(o.span.from,this.stats.length),1),{step:1})}
          ${this.propField("End","m from start","span-to",Re(Lt(o.span.to,this.stats.length),1),{step:1})}
          ${this.propField("Length","m","span-length",Re(Rl(o),1),{min:2,step:1})}
          ${this.propField("Lateral offset","m","span-lateral",Re(o.span.lateral,1),{step:.5})}
          ${this.propField("Width","m","obj-width",Re(o.width,1),{min:4,step:.5})}
          ${this.propField("Height","m","obj-height",Re(o.height,1),{min:1,step:.5})}
          <div class="ed-hintline">Orientation follows the track direction. Drag the yellow/green end handles in 3D (or 2D) to stretch the span.</div>
          <div class="ed-btnrow"><button class="ed-btn danger" data-action="delete-object">Delete object</button></div>
        `;return}const l=o.rotY*180/Math.PI;t.innerHTML=`
        <div class="ed-prop-title">${He(r.label.toUpperCase())}</div>
        ${this.propField("Position X","m","obj-x",Re(o.x,1),{step:.5})}
        ${this.propField("Position Z","m","obj-z",Re(o.z,1),{step:.5})}
        ${this.propField("Height offset","m","obj-y",Re(o.y??0,1),{step:.5})}
        ${this.propField("Rotation","deg","obj-rot",Re(l,1),{step:1})}
        ${this.propField("Width","m","obj-width",Re(o.width,1),{min:.5,step:.5})}
        ${this.propField("Length","m","obj-length",Re(o.length,1),{min:.5,step:.5})}
        ${this.propField("Height","m","obj-height",Re(o.height,1),{min:.5,step:.5})}
        <div class="ed-propsub">Transform scale</div>
        <div class="ed-three">
          ${this.propField("X","","obj-sx",Re(o.sx,2),{step:.05})}
          ${this.propField("Y","","obj-sy",Re(o.sy,2),{step:.05})}
          ${this.propField("Z","","obj-sz",Re(o.sz,2),{step:.05})}
        </div>
        <div class="ed-btnrow">
          <button class="ed-btn" data-action="face-track">Face track</button>
          <button class="ed-btn danger" data-action="delete-object">Delete</button>
        </div>
        <div class="ed-hintline">Select in the 3D viewport and drag the move / rotate / scale gizmo. Properties stay in sync.</div>
      `;return}const n=this.doc.environment,i=n?.barrierStyle??"armco",a=[["armco","Armco"],["concrete","Concrete"],["tecpro","TecPro"],["street","Street"]];t.innerHTML=`
      <div class="ed-prop-title">CIRCUIT</div>
      ${this.propField("Track width","m","width",this.doc.width,{min:8,max:40,step:.5})}
      <div class="ed-propsub">${this.stats.nodes} control points · closed loop · spline C1 continuity</div>
      <div class="ed-hintline">Select a control point, kerb, start line, pit marker or scenery object to edit it.</div>
      ${this.propField("Lap length","m","readonly-length",Re(this.stats.length,1),{type:"text"})}
      <div class="ed-prop-title">ENVIRONMENT</div>
      <label class="ed-field"><span>Barriers</span><select data-prop="env-barrier">
        ${a.map(([o,r])=>`<option value="${o}"${i===o?" selected":""}>${r}</option>`).join("")}
      </select></label>
      ${this.propField("Runoff","m","env-runoff",n?.runoffWidth??6,{min:2,max:22,step:.5})}
      ${this.propField("Elevation","×","env-elevation",n?.elevationScale??1,{min:.35,max:2.5,step:.05})}
    `}renderValidation(t){const e=this.el.querySelector("#ed-validation");if(!e)return;if(t.ok&&!t.warnings.length){e.innerHTML='<div class="ed-valid ok">Ready to save and race.</div>';return}const n=[];t.ok&&n.push('<div class="ed-valid ok">Valid circuit.</div>');for(const i of t.errors)n.push(`<div class="ed-valid err">${He(i)}</div>`);for(const i of t.warnings)n.push(`<div class="ed-valid warn">${He(i)}</div>`);e.innerHTML=n.join("")}bindProps(){const t=this.el.querySelector("#ed-props"),e=n=>{this.fieldEditOpen&&this.fieldEditKey===n||(this.fieldEditOpen&&this.commitFieldEdit(),this.beginEdit(),this.fieldEditOpen=!0,this.fieldEditKey=n)};t.addEventListener("input",n=>{const i=n.target,a=i.dataset.prop;if(!a||a.startsWith("readonly"))return;e(a);const o=this.applyProp(a,i.value);if(this.stats=Ii(this.doc),this.updateBottom(),this.renderValidation(Ls(this.doc,this.stats)),this.view2d.requestRender(),this.mode==="3d"){if(o==="rebuild")this.view3d.rebuild();else if(o==="object"){const r=this.selected?.startsWith("obj:")?this.selected.slice(4):null;r&&this.view3d.rebuildObject(r)}}}),t.addEventListener("change",n=>{n.target.dataset.prop?.startsWith("readonly")||this.commitFieldEdit()}),t.addEventListener("focusout",n=>{const i=n.target;i.dataset?.prop&&!i.dataset.prop.startsWith("readonly")&&this.commitFieldEdit()})}commitFieldEdit(){this.fieldEditOpen&&(this.fieldEditOpen=!1,this.fieldEditKey="",this.history.commit(this.doc,this.selected)&&this.setStatus("Edited."),this.refreshAll())}applyProp(t,e){const n=Number(e),i=this.doc,a=this.selected;if(t==="width"){const o=Math.max(8,Math.min(40,Number.isFinite(n)?n:i.width)),r=o-i.width;return r!==0&&(i.pit.outer=Math.max(o/2+4,i.pit.outer+r/2),i.pit.inner!==void 0&&(i.pit.inner=Math.max(o/2+1.5,i.pit.inner+r/2))),i.width=o,"rebuild"}if(t.startsWith("env-")){const o=i.environment??={};return t==="env-barrier"&&(e==="armco"||e==="concrete"||e==="tecpro"||e==="street")&&(o.barrierStyle=e),t==="env-runoff"&&Number.isFinite(n)&&(o.runoffWidth=Math.max(2,Math.min(22,n))),t==="env-elevation"&&Number.isFinite(n)&&(o.elevationScale=Math.max(.35,Math.min(2.5,n))),"none"}if(a?.startsWith("node:")){const o=i.nodes[Number(a.slice(5))];return o?(t==="node-x"&&Number.isFinite(n)&&(o.x=n),t==="node-z"&&Number.isFinite(n)&&(o.z=n),"rebuild"):"none"}if(a==="pit-entry"||a==="pit-exit"||a==="pit-outer"||a==="pit-inner")return t==="pit-entry"&&Number.isFinite(n)&&(i.pit.entry=Lt(n,this.stats.length)),t==="pit-exit"&&Number.isFinite(n)&&(i.pit.exit=Lt(n,this.stats.length)),t==="pit-outer"&&Number.isFinite(n)&&(i.pit.outer=Math.max(4,n)),t==="pit-inner"&&(Number.isFinite(n)&&n>0?i.pit.inner=n:delete i.pit.inner),"rebuild";if(a?.startsWith("kerb:")){const o=i.kerbs.find(r=>r.id===a.slice(5));return o?(t==="kerb-sides"&&(o.sides=e),t==="kerb-style"&&(o.style=e),t==="kerb-width"&&Number.isFinite(n)&&(o.width=Math.max(.4,Math.min(4,n))),"rebuild"):"none"}if(a?.startsWith("obj:")){const o=i.objects.find(r=>r.id===a.slice(4));if(!o)return"none";if(o.span){if(t==="span-from"&&Number.isFinite(n)){const r=Rl(o);o.span.from=Lt(n,this.stats.length),o.span.to=Lt(o.span.from+r,this.stats.length)}return t==="span-to"&&Number.isFinite(n)&&(o.span.to=Lt(n,this.stats.length)),t==="span-length"&&Number.isFinite(n)&&n>=2&&(o.span.to=Lt(o.span.from+n,this.stats.length)),t==="span-lateral"&&Number.isFinite(n)&&(o.span.lateral=n),t==="obj-width"&&Number.isFinite(n)&&(o.width=Math.max(4,n)),t==="obj-height"&&Number.isFinite(n)&&(o.height=Math.max(1,n)),"object"}return t==="obj-x"&&Number.isFinite(n)&&(o.x=n),t==="obj-z"&&Number.isFinite(n)&&(o.z=n),t==="obj-y"&&Number.isFinite(n)&&(o.y=n),t==="obj-rot"&&Number.isFinite(n)&&(o.rotY=n*Math.PI/180),t==="obj-width"&&Number.isFinite(n)&&(o.width=Math.max(.5,n)),t==="obj-length"&&Number.isFinite(n)&&(o.length=Math.max(.5,n)),t==="obj-height"&&Number.isFinite(n)&&(o.height=Math.max(.5,n)),t==="obj-sx"&&Number.isFinite(n)&&(o.sx=Math.max(.05,n)),t==="obj-sy"&&Number.isFinite(n)&&(o.sy=Math.max(.05,n)),t==="obj-sz"&&Number.isFinite(n)&&(o.sz=Math.max(.05,n)),"object"}return"none"}setMode(t){if(this.mode===t)return;this.mode=t,this.el.classList.toggle("mode-3d",t==="3d"),this.el.querySelectorAll("[data-view]").forEach(i=>i.classList.toggle("active",i.dataset.view===t));const e=this.el.querySelector("#ed-2d-wrap"),n=this.el.querySelector("#ed-3d-view");t==="3d"?(e.classList.add("hidden"),n.classList.remove("hidden"),this.setStatus("3D workspace: orbit with left-drag, pan with right-drag, zoom with wheel. Click objects to select."),this.view3d.setActive(!0),this.view3d.rebuild(),this.view3d.setSelected(this.selected),this.view3d.updateGhost()):(n.classList.add("hidden"),e.classList.remove("hidden"),this.view3d.setActive(!1),this.placement=null,this.syncPlacementUi(),this.setStatus("2D drawing workspace."),this.view2d.resize(),this.view2d.requestRender())}setTool(t){this.placement=null,this.syncPlacementUi(),this.tool=t,this.view2d.setTool(t),this.syncToolButtons()}onKey(t){if(this.disposed)return;const e=t.target;if(!!e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"))return;const i=t.ctrlKey||t.metaKey;if(i&&t.code==="KeyZ"){t.preventDefault(),t.shiftKey?this.redo():this.undo();return}if(i&&t.code==="KeyY"){t.preventDefault(),this.redo();return}if(t.code==="Escape"){this.placement?this.setPlacement(null):this.tool!=="select"?this.setTool("select"):this.select(null);return}if(t.code==="Delete"||t.code==="Backspace"){t.preventDefault(),this.deleteSelected();return}if(t.code==="KeyG"){this.handleAction("snap");return}const a={KeyV:"select",KeyF:"freehand",KeyP:"pen",KeyI:"insert",KeyK:"kerb",KeyS:"start",KeyT:"pit"};if(a[t.code]&&!i){this.mode!=="2d"&&this.setMode("2d"),this.setTool(a[t.code]);return}this.mode==="3d"&&(t.code==="KeyW"&&(this.transformMode="translate",this.view3d.setTransformMode("translate"),this.syncTransformButtons()),t.code==="KeyE"&&(this.transformMode="rotate",this.view3d.setTransformMode("rotate"),this.syncTransformButtons()),t.code==="KeyR"&&(this.transformMode="scale",this.view3d.setTransformMode("scale"),this.syncTransformButtons()))}debugState(){return{mode:this.mode,tool:this.tool,placement:this.placement,selected:this.selected,snapEnabled:this.snapEnabled,snapSize:this.snapSize,doc:Vs(this.doc),stats:{length:this.stats.length,nodes:this.stats.nodes,corners:this.stats.corners,smoothBreak:this.stats.smoothBreak,minRadius:this.stats.minRadius},validation:Ls(this.doc,this.stats),trackDef:fh(this.doc)}}screen2d(t,e){return this.view2d.worldToPage(t,e)}trackPoint2D(t){const e=Ln(this.stats.samples,Lt(t,1)*this.stats.length);return e?this.screen2d(e.x,e.z):null}handle2D(t,e){const n=this.doc.nodes[t];if(!n)return null;const i=ni(this.doc.nodes,t),a=e==="in"?i.hIn:i.hOut;return this.screen2d(n.x+a.x,n.z+a.z)}spanHandleScreen(t,e){return this.view3d.spanHandleScreen(t,e)}view3dDebug(){return{focus:this.view3d.camera.position.toArray(),target:this.view3d.orbit.target.toArray(),project:(t,e,n)=>this.view3d.projectToScreen(t,e,n),objectScreenPos:t=>this.view3d.objectScreenPos(t),axisPositions:t=>this.view3d.objectAxisScreenPositions(t)}}}function sM(s){switch(s){case"time":return"TIME TRIAL";case"championship":return"CHAMPIONSHIP";case"practice":return"PRACTICE";case"qualifying":return"QUALIFYING";default:return"QUICK RACE"}}class aM{renderer;input=new Ev;ui;hud;garage;race=null;editor=null;livery;settings;graphics;raceRules;difficulty;keybinds;audioSettings;controllerSettings;controlsOpen=!1;savedTracks;selectedTrack=is[0];setupTrack=is[0];setupMode="quick";champ=null;raceChampRound=null;paused=!1;resultsOpen=!1;briefingOpen=!1;finishOpen=!1;spectating=!1;liveClock=0;lastGridOrder=null;qualiTargetMode="quick";last=performance.now();constructor(){const t=document.querySelector("#game"),e=document.querySelector("#ui"),n=document.querySelector("#hud");if(!t||!e||!n)throw new Error("Missing DOM roots");if(this.graphics=cv(),this.renderer=new Rx(t,this.graphics.res),this.applyCrt(),this.ui=new ey(e),this.hud=new ay(n),Wx(i=>{this.race?this.hud.toast(i):this.ui.toast(i)}),this.input.attach(),this.livery=nv(),this.settings=sv(),this.raceRules=hv(),this.difficulty=av(),this.keybinds=rv(),this.audioSettings=vf(),this.controllerSettings=uv(),this.input.setKeybinds(this.keybinds),this.input.setControllerSettings(this.controllerSettings),this.hud.setControls(this.keybinds),this.savedTracks=ev(),vv(this.savedTracks),this.champ=qv(),this.champ){const i=Ro(this.champ,this.livery);i!==this.champ&&(this.champ=i,Po(this.champ))}this.garage=new gy(this.livery),this.garage.attachControls(t,()=>!this.race),this.setupTouchControls(n),this.updateAspect(),document.documentElement.dataset.res=this.graphics.res,window.addEventListener("resize",()=>{this.renderer.resize(),this.updateAspect()}),new URLSearchParams(window.location.search).get("test")==="1"&&(window.__apexTest={telemetry:()=>this.race?.getAutopilotTelemetry()??null,guidance:p_,setControls:i=>this.race?.setAutopilotControls(i),setQualifyingDuration:i=>this.race?.setTestQualifyingDuration(i)}),this.showHome(),requestAnimationFrame(this.tick)}tick=t=>{const e=Math.min(.06,Math.max(1e-4,(t-this.last)/1e3));if(this.last=t,this.input.consume("KeyP")&&this.cycleResolution(),this.input.consume("KeyM")){const n=an().toggleMute()?"SOUND OFF":"SOUND ON";this.race?this.hud.toast(n):this.ui.toast(n)}this.input.consume("Escape")&&!this.controlsOpen&&(this.finishOpen||this.spectating?this.race&&this.race.fieldDone?this.endRace(!1):this.race&&this.hud.toast("FIELD STILL RUNNING · USE RESULTS TO CONFIRM EARLY FINALIZE"):this.togglePause()),this.race?(this.paused||this.race.update(e,this.input),this.hud.update(this.race.getHudState()),this.hud.tickToast(e),this.updateRaceEnd(e),this.renderer.render(this.race.scene,this.race.cameraRig.camera)):(this.garage.update(e),this.renderer.render(this.garage.scene,this.garage.camera)),this.input.endFrame(),requestAnimationFrame(this.tick)};updateAspect(){const t=this.renderer.width/this.renderer.height;this.garage.setAspect(t),this.race?.setAspect(t)}applyCrt(){document.querySelector("#scanlines")?.classList.toggle("hidden",!this.graphics.crt)}showSettings(){this.disposeRace(),this.ui.settings({graphics:this.graphics,audio:this.audioSettings,controller:this.controllerSettings,onChange:t=>{const e=t.res!==this.graphics.res;this.graphics=t,Ao(t),e&&(this.renderer.setResolution(t.res),this.updateAspect()),this.applyCrt(),this.race?.setSteerSensitivity(t.steer),this.race?.setSteerAssist(t.steerAssist)},onSteer:t=>{this.graphics={...this.graphics,steer:t},Ao(this.graphics),this.race?.setSteerSensitivity(t)},onAudio:t=>{this.audioSettings={...this.audioSettings,...t},an().setVolumes(t)},onController:t=>{this.controllerSettings={...t},this.input.setControllerSettings(t),fv(t)},onBack:()=>this.showHome()})}setupTouchControls(t){if(!(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches||typeof navigator<"u"&&navigator.maxTouchPoints>0))return;const n=document.createElement("div");n.className="touch-controls",n.innerHTML=`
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
    `,t.appendChild(n),n.querySelectorAll("[data-touch]").forEach(i=>{const a=i.dataset.touch,o=r=>l=>{l.preventDefault(),this.input.setTouch({[a]:r}),i.classList.toggle("active",r)};i.addEventListener("pointerdown",o(!0)),i.addEventListener("pointerup",o(!1)),i.addEventListener("pointercancel",o(!1)),i.addEventListener("pointerleave",o(!1))})}cycleResolution(){const t=this.renderer.cycleResolution();this.graphics={...this.graphics,res:t},document.documentElement.dataset.res=t,Ao(this.graphics),this.updateAspect();const e=`RENDER ${t} PX`;this.race?this.hud.toast(e):this.ui.toast(e)}disposeEditor(){this.editor?.dispose(),this.editor=null}disposeRace(){this.disposeEditor(),this.race&&(this.race.dispose(),this.race=null),this.hud.hide(),this.paused=!1,this.resultsOpen=!1,this.controlsOpen=!1,this.briefingOpen=!1,this.finishOpen=!1,this.spectating=!1}customDefs(){return this.savedTracks.map(t=>wc(t))}showHome(){this.disposeRace(),this.ui.clear(),this.garage.setLivery(this.livery),this.ui.home({livery:this.livery,savedCount:this.savedTracks.length,onRace:()=>this.startRace(this.selectedTrack,"quick"),onCircuits:()=>this.showTracks("quick"),onTime:()=>this.showTracks("time"),onChamp:()=>this.openChampionship(),onPractice:()=>this.showTracks("practice"),onQualify:()=>this.showTracks("qualifying"),onGarage:()=>this.showGarage("home"),onDraw:()=>this.openEditor(null),onSettings:()=>this.showSettings()})}showTracks(t){this.disposeRace(),this.ui.tracks({mode:t,presets:is,customs:this.savedTracks,onPick:e=>{this.selectedTrack=e,this.showSetup(e,t)},onBack:()=>this.showHome(),onDelete:e=>{const n=this.savedTracks.find(i=>i.id===e);n&&window.confirm(`Delete "${n.name}"?`)&&(this.savedTracks=this.savedTracks.filter(i=>i.id!==e),To(this.savedTracks),this.showTracks(t))},onEdit:e=>this.openEditor(e),onDraw:()=>this.openEditor(null),onExport:()=>this.exportTracks(),onImport:e=>this.importTracks(e,t)})}showSetup(t,e,n=!1){this.disposeRace(),this.setupTrack=t,this.setupMode=e,n||(this.settings={...this.settings,grid:En.grid}),this.ui.setup({track:t,mode:e,settings:kd(t,this.settings),difficulty:this.difficulty,livery:this.livery,bestLap:Ud(t.id),onChange:(i,a)=>{this.difficulty=a,t.builtin?this.settings={...i}:(this.settings={...this.settings,grid:i.grid??10,laps:i.laps,theme:i.theme,tyre:i.tyre},t.width=i.width,t.kerb=i.kerb,this.savedTracks=this.savedTracks.map(o=>o.id===t.id?{...o,width:i.width,kerb:i.kerb,updated:Date.now()}:o),To(this.savedTracks)),fl(this.settings),ov(a)},onStart:()=>this.startRace(t,e),onBack:()=>{e==="championship"&&this.champ?this.showChampionship():this.showTracks(e)},onGarage:()=>this.showGarage("setup"),onControls:()=>this.showControls("setup"),onQualify:e==="quick"||e==="championship"?()=>this.startRace(t,"qualifying",{targetMode:e}):void 0})}startRace(t,e,n){this.ui.clear(),this.race?.dispose(),this.race=null,this.hud.hide(),this.paused=!1,this.resultsOpen=!1,this.finishOpen=!1,this.spectating=!1,this.liveClock=0,this.setupTrack=t,this.setupMode=e,this.selectedTrack=t,e==="qualifying"&&(this.qualiTargetMode=n?.targetMode??"quick");const i=e==="qualifying"?null:n?.gridOrder??null;this.lastGridOrder=i,this.raceChampRound=e==="championship"&&this.champ&&n?.scoring!==!1?this.champ.round:null;const a=kd(t,this.settings),o=e==="time"?xv(t.id):null;this.race=new f_({trackDef:t,settings:a,livery:this.livery,mode:e,difficulty:this.difficulty,ghostFrames:o,ghostTimeMs:Ud(t.id),penalties:this.raceRules.penalties,collisions:this.raceRules.collisions,gridOrder:i,onPlayerFinished:l=>this.showFinishChoice(l)}),this.race.setAspect(this.renderer.width/this.renderer.height),this.race.setSteerSensitivity(this.graphics.steer),this.race.setSteerAssist(this.graphics.steerAssist),this.race.setPaused(!1),this.hud.setTrack(this.race.path,t.name,sM(e),`${bc[this.difficulty]} · ${_c[a.theme]}`),this.hud.setControls(this.keybinds),this.hud.hide();const r=this.race;this.briefingOpen=!0,r.setBriefing(!0),this.ui.briefing({track:t,trackLength:r.path.length,mode:e,weather:a.theme,laps:a.laps,difficulty:this.difficulty,tyre:r.player.tyre,onTyre:l=>{this.settings={...this.settings,tyre:l},fl(this.settings),r.setStartTyre(l)},onStart:l=>{e==="qualifying"&&r.setQualifyingPitStart(l),this.briefingOpen=!1,r.setBriefing(!1),this.ui.clear(),this.hud.show()},onQuit:()=>{this.briefingOpen=!1,this.showHome()}})}showFinishChoice(t){if(this.resultsOpen||this.finishOpen)return;if(t.mode==="qualifying"){this.endRace(!1);return}const e=t.standings.find(i=>i.isPlayer),n=t.standings.filter(i=>!i.finished&&!i.retired).length;this.finishOpen=!0,this.liveClock=0,this.ui.finishChoice({position:e?.position??1,total:t.standings.length,running:n,retired:!!e?.retired,onSpectate:()=>{this.race&&(this.finishOpen=!1,this.spectating=!0,this.liveClock=0,this.race.startSpectate(),this.ui.spectateBar({running:this.race.liveSummary().running,drivers:this.race.getSpectateOptions(),selectedDriverId:this.race.spectateDriverId,onSelectDriver:i=>this.race?.selectSpectateDriver(i),onPreviousDriver:()=>this.race?.cycleSpectateDriver(-1),onNextDriver:()=>this.race?.cycleSpectateDriver(1),onResults:()=>this.endRace(!1),onFinalizeEarly:()=>this.endRace(!0)}))},onResults:()=>this.endRace(!1),onFinalizeEarly:()=>this.endRace(!0),onMenu:()=>this.showHome()})}updateRaceEnd(t){if(!this.race||this.resultsOpen||!this.finishOpen&&!this.spectating||(this.liveClock+=t,this.liveClock<.4))return;this.liveClock=0;const e=this.race.liveSummary().running;this.ui.setFinishLive(e>0?`${e} STILL RUNNING`:"ALL CARS FINISHED",e),this.spectating&&this.ui.setSpectateDrivers(this.race.getSpectateOptions(),this.race.spectateDriverId),this.spectating&&this.race.fieldDone&&this.endRace(!1)}endRace(t=!1){!this.race||this.resultsOpen||(this.finishOpen=!1,this.spectating=!1,this.liveClock=0,this.onRaceFinish(this.race.takeResult(t)))}onRaceFinish(t){this.paused=!0,this.finishOpen=!1,this.spectating=!1,this.race?.setPaused(!0),this.resultsOpen=!0;let e=!1,n=!1;t.mode==="championship"&&!t.provisional&&this.raceChampRound!==null&&this.champ&&this.champ.round===this.raceChampRound&&(this.champ=Ro(this.champ,this.livery),this.champ=Bv(this.champ,t.standings.map(o=>({name:o.name,team:o.team,position:o.position,isPlayer:o.isPlayer,finished:o.finished,retired:o.retired,disqualified:o.disqualified}))),n=!0,Po(this.champ)||(e=!0)),this.raceChampRound=null;const i=this.champ,a=t.mode==="qualifying"?t.standings.map(o=>o.isPlayer?ki:Ks(o.name,o.team)):null;this.ui.results({result:t,championship:t.mode==="championship"&&n,roundInfo:n&&i?{round:Math.max(0,i.round-1),total:i.season.length}:void 0,drivers:n&&i?Fd(i):void 0,onRestart:()=>{t.mode==="qualifying"?this.startRace(this.setupTrack,"qualifying",{targetMode:this.qualiTargetMode}):this.startRace(this.setupTrack,this.setupMode,{scoring:t.mode==="championship"?!1:void 0,gridOrder:this.lastGridOrder??void 0})},onMenu:()=>this.showHome(),onContinue:()=>{t.mode==="qualifying"?a?this.startRace(this.setupTrack,this.qualiTargetMode,{gridOrder:a}):this.showSetup(this.setupTrack,this.qualiTargetMode):t.mode==="championship"?this.showChampionship():this.showHome()}}),e&&this.ui.toast("SAVE FAILED · CHAMPIONSHIP NOT STORED")}togglePause(){!this.race||this.resultsOpen||this.briefingOpen||(this.paused=!this.paused,this.controlsOpen=!1,this.race.setPaused(this.paused),this.paused?this.showPause():this.ui.clear())}showPause(){this.race&&this.ui.pause({penalties:this.raceRules.penalties,collisions:this.raceRules.collisions,steer:this.graphics.steer,onSteer:t=>{this.graphics={...this.graphics,steer:t},Ao(this.graphics),this.race?.setSteerSensitivity(t)},onPenalties:t=>{this.raceRules={...this.raceRules,penalties:t},pl(this.raceRules),this.race?.setPenalties(t)},onCollisions:t=>{this.raceRules={...this.raceRules,collisions:t},pl(this.raceRules),this.race?.setCollisions(t)},onRules:t=>{this.raceRules={...t},pl(this.raceRules),this.race?.setPenalties(t.penalties),this.race?.setCollisions(t.collisions),this.showPause()},onResume:()=>this.togglePause(),onControls:()=>this.showControls("pause"),onRestart:()=>this.startRace(this.setupTrack,this.setupMode),onQuit:()=>this.showHome()})}showControls(t){this.controlsOpen=!0,this.ui.controls({keybinds:this.keybinds,onChange:e=>{this.keybinds=e,this.input.setKeybinds(e),this.hud.setControls(e),lv(e)},onBack:()=>{this.controlsOpen=!1,t==="setup"?this.showSetup(this.setupTrack,this.setupMode,!0):this.paused?this.showPause():this.showHome()}})}showGarage(t){this.ui.garage({livery:this.livery,autoRotate:this.garage.isAutoRotating,onChange:e=>{if(this.livery=e,iv(e),this.garage.setLivery(e),this.champ){const n=Ro(this.champ,e);n!==this.champ&&(this.champ=n,Po(this.champ))}},onZoom:e=>this.garage.zoomBy(e),onAutoRotate:e=>this.garage.setAutoRotate(e),onBack:()=>{t==="setup"?this.showSetup(this.setupTrack,this.setupMode,!0):this.showHome()}})}openEditor(t){this.disposeRace(),this.ui.clear();const e=t?g_(t,this.settings.width):x_(),n=t??null;this.editor=new iM({root:document.body,initial:e,onBack:()=>{this.disposeEditor(),this.showTracks("quick")},onSave:(i,a)=>{const o=y_(i,this.settings.kerb);if(n?.theme&&(o.theme=n.theme),this.savedTracks=[o,...this.savedTracks.filter(c=>c.id!==o.id)],!To(this.savedTracks)){this.editor?.notify("SAVE FAILED · CIRCUIT NOT STORED");return}const l=b_(o,this.settings.width);this.selectedTrack=l,this.settings={...this.settings,width:Math.max(8,Math.min(40,o.width))},fl(this.settings),a?this.showSetup(l,"quick"):this.editor?.notify(`Saved "${o.name}"`)}})}exportTracks(){const t=JSON.stringify(this.savedTracks,null,2),e=new Blob([t],{type:"application/json"}),n=URL.createObjectURL(e),i=document.createElement("a");i.href=n,i.download="apex-pixels-circuits.json",i.click(),URL.revokeObjectURL(n),this.ui.toast("Exported circuits JSON")}importTracks(t,e){const n=new FileReader;n.onload=()=>{try{const i=JSON.parse(String(n.result)),a=Array.isArray(i)?i:i.tracks;if(!Array.isArray(a))throw new Error("invalid");const o=[];for(const r of a){const l=xf(r);!l||l.points.length<12||(l.id=`import-${Date.now().toString(36)}-${o.length}`,l.name=l.name||"Imported Circuit",l.width=l.width||this.settings.width,l.kerb=l.kerb||this.settings.kerb,l.updated=Date.now(),o.push(l))}if(!o.length){this.ui.toast("No valid circuits found");return}this.savedTracks=[...o,...this.savedTracks],To(this.savedTracks),this.ui.toast(`Imported ${o.length} circuit(s)`),this.showTracks(e)}catch{this.ui.toast("Invalid JSON file")}},n.readAsText(t)}openChampionship(){if(!this.champ){this.showSeasonBuilder();return}this.showChampionship()}showSeasonBuilder(){this.disposeRace(),this.ui.seasonBuilder({presets:is,customs:this.customDefs(),initial:this.champ?.season??Tc(this.customDefs()),onConfirm:t=>{this.champ=Ro(Fv(this.customDefs(),this.livery,t),this.livery),Po(this.champ),this.showChampionship()},onCancel:()=>{this.champ?this.showChampionship():this.showHome()}})}showChampionship(){this.disposeRace();const t=this.champ;if(!t){this.showHome();return}this.garage.setLivery(this.livery);const e=t.complete?null:t.season[t.round]??null;this.ui.championship({state:t,drivers:Fd(t),constructors:Gv(t),nextTrack:e,complete:t.complete,onStart:()=>{e&&this.showSetup(e,"championship")},onReset:()=>{window.confirm("Start a brand new season? Current standings will be erased.")&&this.showSeasonBuilder()},onBack:()=>this.showHome()})}}const oM=new aM;window.__app=oM;
