import{r as e3,g as t3,R as V,a as cS,b as ye,c as n3,t as uS,d as fS,s as dS,f as Gl,S as hS,_ as pS,e as i3,h as mS,u as gS,i as xS}from"./index-BMnnyuYd.js";const A0="181",vS=0,$x=1,yS=2,bS=0,C0=1,Dl=2,mr=3,Sr=0,pi=1,Gn=2,Kr=0,wo=1,Xn=2,Zx=3,Jx=4,r3=5,ss=100,_S=101,SS=102,MS=103,wS=104,ES=200,Rl=201,TS=202,AS=203,gp=204,xp=205,CS=206,RS=207,PS=208,LS=209,IS=210,NS=211,DS=212,FS=213,US=214,vp=0,yp=1,bp=2,To=3,_p=4,Sp=5,Mp=6,wp=7,a3=0,zS=1,kS=2,Qr=0,OS=1,BS=2,VS=3,R0=4,HS=5,GS=6,WS=7,s3=300,Ao=301,Co=302,Ep=303,Tp=304,wf=306,Ap=1e3,$r=1001,Cp=1002,Ci=1003,XS=1004,du=1005,Bi=1006,ph=1007,cs=1008,er=1009,o3=1010,l3=1011,Wl=1012,P0=1013,ps=1014,br=1015,Fo=1016,L0=1017,I0=1018,Xl=1020,c3=35902,u3=35899,f3=1021,d3=1022,Vi=1023,ql=1026,Yl=1027,N0=1028,D0=1029,F0=1030,U0=1031,z0=1033,Xu=33776,qu=33777,Yu=33778,ju=33779,Rp=35840,Pp=35841,Lp=35842,Ip=35843,Np=36196,Dp=37492,Fp=37496,Up=37808,zp=37809,kp=37810,Op=37811,Bp=37812,Vp=37813,Hp=37814,Gp=37815,Wp=37816,Xp=37817,qp=37818,Yp=37819,jp=37820,$p=37821,Zp=36492,Jp=36494,Kp=36495,Qp=36283,e0=36284,t0=36285,n0=36286,qS=3200,YS=3201,h3=0,jS=1,Aa="",hi="srgb",ms="srgb-linear",tf="linear",Zt="srgb",no=7680,Kx=519,$S=512,ZS=513,JS=514,p3=515,KS=516,QS=517,eM=518,tM=519,Qx=35044,ev=35048,tv="300 es",_r=2e3,nf=2001;function m3(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function rf(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nM(){const i=rf("canvas");return i.style.display="block",i}const nv={};function iv(...i){const e="THREE."+i.shift();console.log(e,...i)}function mt(...i){const e="THREE."+i.shift();console.warn(e,...i)}function un(...i){const e="THREE."+i.shift();console.error(e,...i)}function jl(...i){const e=i.join(" ");e in nv||(nv[e]=!0,mt(...i))}function iM(i,e,t){return new Promise(function(r,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:r()}}setTimeout(o,t)})}class Uo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const s=r[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const s=r.slice(0);for(let o=0,c=s.length;o<c;o++)s[o].call(this,e);e.target=null}}}const Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rv=1234567;const Fl=Math.PI/180,$l=180/Math.PI;function ys(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[r&255]+Jn[r>>8&255]+Jn[r>>16&255]+Jn[r>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function k0(i,e){return(i%e+e)%e}function rM(i,e,t,r,s){return r+(i-e)*(s-r)/(t-e)}function aM(i,e,t){return i!==e?(t-i)/(e-i):0}function Ul(i,e,t){return(1-t)*i+t*e}function sM(i,e,t,r){return Ul(i,e,1-Math.exp(-t*r))}function oM(i,e=1){return e-Math.abs(k0(i,e*2)-e)}function lM(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function cM(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function uM(i,e){return i+Math.floor(Math.random()*(e-i+1))}function fM(i,e){return i+Math.random()*(e-i)}function dM(i){return i*(.5-Math.random())}function hM(i){i!==void 0&&(rv=i);let e=rv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pM(i){return i*Fl}function mM(i){return i*$l}function gM(i){return(i&i-1)===0&&i!==0}function xM(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vM(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function yM(i,e,t,r,s){const o=Math.cos,c=Math.sin,u=o(t/2),d=c(t/2),h=o((e+r)/2),m=c((e+r)/2),p=o((e-r)/2),y=c((e-r)/2),g=o((r-e)/2),_=c((r-e)/2);switch(s){case"XYX":i.set(u*m,d*p,d*y,u*h);break;case"YZY":i.set(d*y,u*m,d*p,u*h);break;case"ZXZ":i.set(d*p,d*y,u*m,u*h);break;case"XZX":i.set(u*m,d*_,d*g,u*h);break;case"YXY":i.set(d*g,u*m,d*_,u*h);break;case"ZYZ":i.set(d*_,d*g,u*m,u*h);break;default:mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const xt={DEG2RAD:Fl,RAD2DEG:$l,generateUUID:ys,clamp:Tt,euclideanModulo:k0,mapLinear:rM,inverseLerp:aM,lerp:Ul,damp:sM,pingpong:oM,smoothstep:lM,smootherstep:cM,randInt:uM,randFloat:fM,randFloatSpread:dM,seededRandom:hM,degToRad:pM,radToDeg:mM,isPowerOfTwo:gM,ceilPowerOfTwo:xM,floorPowerOfTwo:vM,setQuaternionFromProperEuler:yM,normalize:ti,denormalize:bo};class Xe{constructor(e=0,t=0){Xe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,s=e.elements;return this.x=s[0]*t+s[3]*r+s[6],this.y=s[1]*t+s[4]*r+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Tt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Tt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),s=Math.sin(t),o=this.x-e.x,c=this.y-e.y;return this.x=o*r-c*s+e.x,this.y=o*s+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class lc{constructor(e=0,t=0,r=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=s}static slerpFlat(e,t,r,s,o,c,u){let d=r[s+0],h=r[s+1],m=r[s+2],p=r[s+3],y=o[c+0],g=o[c+1],_=o[c+2],M=o[c+3];if(u<=0){e[t+0]=d,e[t+1]=h,e[t+2]=m,e[t+3]=p;return}if(u>=1){e[t+0]=y,e[t+1]=g,e[t+2]=_,e[t+3]=M;return}if(p!==M||d!==y||h!==g||m!==_){let b=d*y+h*g+m*_+p*M;b<0&&(y=-y,g=-g,_=-_,M=-M,b=-b);let v=1-u;if(b<.9995){const w=Math.acos(b),T=Math.sin(w);v=Math.sin(v*w)/T,u=Math.sin(u*w)/T,d=d*v+y*u,h=h*v+g*u,m=m*v+_*u,p=p*v+M*u}else{d=d*v+y*u,h=h*v+g*u,m=m*v+_*u,p=p*v+M*u;const w=1/Math.sqrt(d*d+h*h+m*m+p*p);d*=w,h*=w,m*=w,p*=w}}e[t]=d,e[t+1]=h,e[t+2]=m,e[t+3]=p}static multiplyQuaternionsFlat(e,t,r,s,o,c){const u=r[s],d=r[s+1],h=r[s+2],m=r[s+3],p=o[c],y=o[c+1],g=o[c+2],_=o[c+3];return e[t]=u*_+m*p+d*g-h*y,e[t+1]=d*_+m*y+h*p-u*g,e[t+2]=h*_+m*g+u*y-d*p,e[t+3]=m*_-u*p-d*y-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,s){return this._x=e,this._y=t,this._z=r,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,s=e._y,o=e._z,c=e._order,u=Math.cos,d=Math.sin,h=u(r/2),m=u(s/2),p=u(o/2),y=d(r/2),g=d(s/2),_=d(o/2);switch(c){case"XYZ":this._x=y*m*p+h*g*_,this._y=h*g*p-y*m*_,this._z=h*m*_+y*g*p,this._w=h*m*p-y*g*_;break;case"YXZ":this._x=y*m*p+h*g*_,this._y=h*g*p-y*m*_,this._z=h*m*_-y*g*p,this._w=h*m*p+y*g*_;break;case"ZXY":this._x=y*m*p-h*g*_,this._y=h*g*p+y*m*_,this._z=h*m*_+y*g*p,this._w=h*m*p-y*g*_;break;case"ZYX":this._x=y*m*p-h*g*_,this._y=h*g*p+y*m*_,this._z=h*m*_-y*g*p,this._w=h*m*p+y*g*_;break;case"YZX":this._x=y*m*p+h*g*_,this._y=h*g*p+y*m*_,this._z=h*m*_-y*g*p,this._w=h*m*p-y*g*_;break;case"XZY":this._x=y*m*p-h*g*_,this._y=h*g*p-y*m*_,this._z=h*m*_+y*g*p,this._w=h*m*p+y*g*_;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,s=Math.sin(r);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],s=t[4],o=t[8],c=t[1],u=t[5],d=t[9],h=t[2],m=t[6],p=t[10],y=r+u+p;if(y>0){const g=.5/Math.sqrt(y+1);this._w=.25/g,this._x=(m-d)*g,this._y=(o-h)*g,this._z=(c-s)*g}else if(r>u&&r>p){const g=2*Math.sqrt(1+r-u-p);this._w=(m-d)/g,this._x=.25*g,this._y=(s+c)/g,this._z=(o+h)/g}else if(u>p){const g=2*Math.sqrt(1+u-r-p);this._w=(o-h)/g,this._x=(s+c)/g,this._y=.25*g,this._z=(d+m)/g}else{const g=2*Math.sqrt(1+p-r-u);this._w=(c-s)/g,this._x=(o+h)/g,this._y=(d+m)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const s=Math.min(1,t/r);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,s=e._y,o=e._z,c=e._w,u=t._x,d=t._y,h=t._z,m=t._w;return this._x=r*m+c*u+s*h-o*d,this._y=s*m+c*d+o*u-r*h,this._z=o*m+c*h+r*d-s*u,this._w=c*m-r*u-s*d-o*h,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let r=e._x,s=e._y,o=e._z,c=e._w,u=this.dot(e);u<0&&(r=-r,s=-s,o=-o,c=-c,u=-u);let d=1-t;if(u<.9995){const h=Math.acos(u),m=Math.sin(h);d=Math.sin(d*h)/m,t=Math.sin(t*h)/m,this._x=this._x*d+r*t,this._y=this._y*d+s*t,this._z=this._z*d+o*t,this._w=this._w*d+c*t,this._onChangeCallback()}else this._x=this._x*d+r*t,this._y=this._y*d+s*t,this._z=this._z*d+o*t,this._w=this._w*d+c*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),s=Math.sqrt(1-r),o=Math.sqrt(r);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(e=0,t=0,r=0){Y.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(av.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(av.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6]*s,this.y=o[1]*t+o[4]*r+o[7]*s,this.z=o[2]*t+o[5]*r+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,s=this.z,o=e.elements,c=1/(o[3]*t+o[7]*r+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*r+o[8]*s+o[12])*c,this.y=(o[1]*t+o[5]*r+o[9]*s+o[13])*c,this.z=(o[2]*t+o[6]*r+o[10]*s+o[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,s=this.z,o=e.x,c=e.y,u=e.z,d=e.w,h=2*(c*s-u*r),m=2*(u*t-o*s),p=2*(o*r-c*t);return this.x=t+d*h+c*p-u*m,this.y=r+d*m+u*h-o*p,this.z=s+d*p+o*m-c*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*r+o[8]*s,this.y=o[1]*t+o[5]*r+o[9]*s,this.z=o[2]*t+o[6]*r+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Tt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,s=e.y,o=e.z,c=t.x,u=t.y,d=t.z;return this.x=s*d-o*u,this.y=o*c-r*d,this.z=r*u-s*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Tt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,s=this.z-e.z;return t*t+r*r+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const s=Math.sin(t)*e;return this.x=s*Math.sin(r),this.y=Math.cos(t)*e,this.z=s*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mh=new Y,av=new lc;class bt{constructor(e,t,r,s,o,c,u,d,h){bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,s,o,c,u,d,h)}set(e,t,r,s,o,c,u,d,h){const m=this.elements;return m[0]=e,m[1]=s,m[2]=u,m[3]=t,m[4]=o,m[5]=d,m[6]=r,m[7]=c,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,s=t.elements,o=this.elements,c=r[0],u=r[3],d=r[6],h=r[1],m=r[4],p=r[7],y=r[2],g=r[5],_=r[8],M=s[0],b=s[3],v=s[6],w=s[1],T=s[4],A=s[7],L=s[2],E=s[5],I=s[8];return o[0]=c*M+u*w+d*L,o[3]=c*b+u*T+d*E,o[6]=c*v+u*A+d*I,o[1]=h*M+m*w+p*L,o[4]=h*b+m*T+p*E,o[7]=h*v+m*A+p*I,o[2]=y*M+g*w+_*L,o[5]=y*b+g*T+_*E,o[8]=y*v+g*A+_*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],s=e[2],o=e[3],c=e[4],u=e[5],d=e[6],h=e[7],m=e[8];return t*c*m-t*u*h-r*o*m+r*u*d+s*o*h-s*c*d}invert(){const e=this.elements,t=e[0],r=e[1],s=e[2],o=e[3],c=e[4],u=e[5],d=e[6],h=e[7],m=e[8],p=m*c-u*h,y=u*d-m*o,g=h*o-c*d,_=t*p+r*y+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=p*M,e[1]=(s*h-m*r)*M,e[2]=(u*r-s*c)*M,e[3]=y*M,e[4]=(m*t-s*d)*M,e[5]=(s*o-u*t)*M,e[6]=g*M,e[7]=(r*d-h*t)*M,e[8]=(c*t-r*o)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,s,o,c,u){const d=Math.cos(o),h=Math.sin(o);return this.set(r*d,r*h,-r*(d*c+h*u)+c+e,-s*h,s*d,-s*(-h*c+d*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(gh.makeScale(e,t)),this}rotate(e){return this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let s=0;s<9;s++)if(t[s]!==r[s])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gh=new bt,sv=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ov=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bM(){const i={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,o,c){return this.enabled===!1||o===c||!o||!c||(this.spaces[o].transfer===Zt&&(s.r=ea(s.r),s.g=ea(s.g),s.b=ea(s.b)),this.spaces[o].primaries!==this.spaces[c].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Zt&&(s.r=Eo(s.r),s.g=Eo(s.g),s.b=Eo(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Aa?tf:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,c){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return jl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return jl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return i.define({[ms]:{primaries:e,whitePoint:r,transfer:tf,toXYZ:sv,fromXYZ:ov,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:e,whitePoint:r,transfer:Zt,toXYZ:sv,fromXYZ:ov,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),i}const Ot=bM();function ea(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let io;class _M{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{io===void 0&&(io=rf("canvas")),io.width=e.width,io.height=e.height;const s=io.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),r=io}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=rf("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const s=r.getImageData(0,0,e.width,e.height),o=s.data;for(let c=0;c<o.length;c++)o[c]=ea(o[c]/255)*255;return r.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ea(t[r]/255)*255):t[r]=ea(t[r]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let SM=0;class O0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:SM++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let c=0,u=s.length;c<u;c++)s[c].isDataTexture?o.push(xh(s[c].image)):o.push(xh(s[c]))}else o=xh(s);r.url=o}return t||(e.images[this.uuid]=r),r}}function xh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_M.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}let MM=0;const vh=new Y;class si extends Uo{constructor(e=si.DEFAULT_IMAGE,t=si.DEFAULT_MAPPING,r=$r,s=$r,o=Bi,c=cs,u=Vi,d=er,h=si.DEFAULT_ANISOTROPY,m=Aa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:MM++}),this.uuid=ys(),this.name="",this.source=new O0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=s,this.magFilter=o,this.minFilter=c,this.anisotropy=h,this.format=u,this.internalFormat=null,this.type=d,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&r&&s.isVector2&&r.isVector2||s&&r&&s.isVector3&&r.isVector3||s&&r&&s.isMatrix3&&r.isMatrix3?s.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==s3)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ap:e.x=e.x-Math.floor(e.x);break;case $r:e.x=e.x<0?0:1;break;case Cp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ap:e.y=e.y-Math.floor(e.y);break;case $r:e.y=e.y<0?0:1;break;case Cp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=s3;si.DEFAULT_ANISOTROPY=1;class hn{constructor(e=0,t=0,r=0,s=1){hn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,s){return this.x=e,this.y=t,this.z=r,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,s=this.z,o=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*s+c[12]*o,this.y=c[1]*t+c[5]*r+c[9]*s+c[13]*o,this.z=c[2]*t+c[6]*r+c[10]*s+c[14]*o,this.w=c[3]*t+c[7]*r+c[11]*s+c[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,s,o;const d=e.elements,h=d[0],m=d[4],p=d[8],y=d[1],g=d[5],_=d[9],M=d[2],b=d[6],v=d[10];if(Math.abs(m-y)<.01&&Math.abs(p-M)<.01&&Math.abs(_-b)<.01){if(Math.abs(m+y)<.1&&Math.abs(p+M)<.1&&Math.abs(_+b)<.1&&Math.abs(h+g+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(h+1)/2,A=(g+1)/2,L=(v+1)/2,E=(m+y)/4,I=(p+M)/4,k=(_+b)/4;return T>A&&T>L?T<.01?(r=0,s=.707106781,o=.707106781):(r=Math.sqrt(T),s=E/r,o=I/r):A>L?A<.01?(r=.707106781,s=0,o=.707106781):(s=Math.sqrt(A),r=E/s,o=k/s):L<.01?(r=.707106781,s=.707106781,o=0):(o=Math.sqrt(L),r=I/o,s=k/o),this.set(r,s,o,t),this}let w=Math.sqrt((b-_)*(b-_)+(p-M)*(p-M)+(y-m)*(y-m));return Math.abs(w)<.001&&(w=1),this.x=(b-_)/w,this.y=(p-M)/w,this.z=(y-m)/w,this.w=Math.acos((h+g+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Tt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wM extends Uo{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new hn(0,0,e,t),this.scissorTest=!1,this.viewport=new hn(0,0,e,t);const s={width:e,height:t,depth:r.depth},o=new si(s);this.textures=[];const c=r.count;for(let u=0;u<c;u++)this.textures[u]=o.clone(),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const t={minFilter:Bi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=r,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new O0(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gs extends wM{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class g3 extends si{constructor(e=null,t=1,r=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:s},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class EM extends si{constructor(e=null,t=1,r=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:s},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bs{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const o=r.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let c=0,u=o.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,ji):ji.fromBufferAttribute(o,c),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),hu.copy(r.boundingBox)),hu.applyMatrix4(e.matrixWorld),this.union(hu)}const s=e.children;for(let o=0,c=s.length;o<c;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hl),pu.subVectors(this.max,hl),ro.subVectors(e.a,hl),ao.subVectors(e.b,hl),so.subVectors(e.c,hl),va.subVectors(ao,ro),ya.subVectors(so,ao),Ka.subVectors(ro,so);let t=[0,-va.z,va.y,0,-ya.z,ya.y,0,-Ka.z,Ka.y,va.z,0,-va.x,ya.z,0,-ya.x,Ka.z,0,-Ka.x,-va.y,va.x,0,-ya.y,ya.x,0,-Ka.y,Ka.x,0];return!yh(t,ro,ao,so,pu)||(t=[1,0,0,0,1,0,0,0,1],!yh(t,ro,ao,so,pu))?!1:(mu.crossVectors(va,ya),t=[mu.x,mu.y,mu.z],yh(t,ro,ao,so,pu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const kr=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],ji=new Y,hu=new bs,ro=new Y,ao=new Y,so=new Y,va=new Y,ya=new Y,Ka=new Y,hl=new Y,pu=new Y,mu=new Y,Qa=new Y;function yh(i,e,t,r,s){for(let o=0,c=i.length-3;o<=c;o+=3){Qa.fromArray(i,o);const u=s.x*Math.abs(Qa.x)+s.y*Math.abs(Qa.y)+s.z*Math.abs(Qa.z),d=e.dot(Qa),h=t.dot(Qa),m=r.dot(Qa);if(Math.max(-Math.max(d,h,m),Math.min(d,h,m))>u)return!1}return!0}const TM=new bs,pl=new Y,bh=new Y;class _s{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):TM.setFromPoints(e).getCenter(r);let s=0;for(let o=0,c=e.length;o<c;o++)s=Math.max(s,r.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pl.subVectors(e,this.center);const t=pl.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),s=(r-this.radius)*.5;this.center.addScaledVector(pl,s/r),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pl.copy(e.center).add(bh)),this.expandByPoint(pl.copy(e.center).sub(bh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Or=new Y,_h=new Y,gu=new Y,ba=new Y,Sh=new Y,xu=new Y,Mh=new Y;class Ef{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Or)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Or.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Or.copy(this.origin).addScaledVector(this.direction,t),Or.distanceToSquared(e))}distanceSqToSegment(e,t,r,s){_h.copy(e).add(t).multiplyScalar(.5),gu.copy(t).sub(e).normalize(),ba.copy(this.origin).sub(_h);const o=e.distanceTo(t)*.5,c=-this.direction.dot(gu),u=ba.dot(this.direction),d=-ba.dot(gu),h=ba.lengthSq(),m=Math.abs(1-c*c);let p,y,g,_;if(m>0)if(p=c*d-u,y=c*u-d,_=o*m,p>=0)if(y>=-_)if(y<=_){const M=1/m;p*=M,y*=M,g=p*(p+c*y+2*u)+y*(c*p+y+2*d)+h}else y=o,p=Math.max(0,-(c*y+u)),g=-p*p+y*(y+2*d)+h;else y=-o,p=Math.max(0,-(c*y+u)),g=-p*p+y*(y+2*d)+h;else y<=-_?(p=Math.max(0,-(-c*o+u)),y=p>0?-o:Math.min(Math.max(-o,-d),o),g=-p*p+y*(y+2*d)+h):y<=_?(p=0,y=Math.min(Math.max(-o,-d),o),g=y*(y+2*d)+h):(p=Math.max(0,-(c*o+u)),y=p>0?o:Math.min(Math.max(-o,-d),o),g=-p*p+y*(y+2*d)+h);else y=c>0?-o:o,p=Math.max(0,-(c*y+u)),g=-p*p+y*(y+2*d)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(_h).addScaledVector(gu,y),g}intersectSphere(e,t){Or.subVectors(e.center,this.origin);const r=Or.dot(this.direction),s=Or.dot(Or)-r*r,o=e.radius*e.radius;if(s>o)return null;const c=Math.sqrt(o-s),u=r-c,d=r+c;return d<0?null:u<0?this.at(d,t):this.at(u,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,s,o,c,u,d;const h=1/this.direction.x,m=1/this.direction.y,p=1/this.direction.z,y=this.origin;return h>=0?(r=(e.min.x-y.x)*h,s=(e.max.x-y.x)*h):(r=(e.max.x-y.x)*h,s=(e.min.x-y.x)*h),m>=0?(o=(e.min.y-y.y)*m,c=(e.max.y-y.y)*m):(o=(e.max.y-y.y)*m,c=(e.min.y-y.y)*m),r>c||o>s||((o>r||isNaN(r))&&(r=o),(c<s||isNaN(s))&&(s=c),p>=0?(u=(e.min.z-y.z)*p,d=(e.max.z-y.z)*p):(u=(e.max.z-y.z)*p,d=(e.min.z-y.z)*p),r>d||u>s)||((u>r||r!==r)&&(r=u),(d<s||s!==s)&&(s=d),s<0)?null:this.at(r>=0?r:s,t)}intersectsBox(e){return this.intersectBox(e,Or)!==null}intersectTriangle(e,t,r,s,o){Sh.subVectors(t,e),xu.subVectors(r,e),Mh.crossVectors(Sh,xu);let c=this.direction.dot(Mh),u;if(c>0){if(s)return null;u=1}else if(c<0)u=-1,c=-c;else return null;ba.subVectors(this.origin,e);const d=u*this.direction.dot(xu.crossVectors(ba,xu));if(d<0)return null;const h=u*this.direction.dot(Sh.cross(ba));if(h<0||d+h>c)return null;const m=-u*ba.dot(Mh);return m<0?null:this.at(m/c,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xt{constructor(e,t,r,s,o,c,u,d,h,m,p,y,g,_,M,b){Xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,s,o,c,u,d,h,m,p,y,g,_,M,b)}set(e,t,r,s,o,c,u,d,h,m,p,y,g,_,M,b){const v=this.elements;return v[0]=e,v[4]=t,v[8]=r,v[12]=s,v[1]=o,v[5]=c,v[9]=u,v[13]=d,v[2]=h,v[6]=m,v[10]=p,v[14]=y,v[3]=g,v[7]=_,v[11]=M,v[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,s=1/oo.setFromMatrixColumn(e,0).length(),o=1/oo.setFromMatrixColumn(e,1).length(),c=1/oo.setFromMatrixColumn(e,2).length();return t[0]=r[0]*s,t[1]=r[1]*s,t[2]=r[2]*s,t[3]=0,t[4]=r[4]*o,t[5]=r[5]*o,t[6]=r[6]*o,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,s=e.y,o=e.z,c=Math.cos(r),u=Math.sin(r),d=Math.cos(s),h=Math.sin(s),m=Math.cos(o),p=Math.sin(o);if(e.order==="XYZ"){const y=c*m,g=c*p,_=u*m,M=u*p;t[0]=d*m,t[4]=-d*p,t[8]=h,t[1]=g+_*h,t[5]=y-M*h,t[9]=-u*d,t[2]=M-y*h,t[6]=_+g*h,t[10]=c*d}else if(e.order==="YXZ"){const y=d*m,g=d*p,_=h*m,M=h*p;t[0]=y+M*u,t[4]=_*u-g,t[8]=c*h,t[1]=c*p,t[5]=c*m,t[9]=-u,t[2]=g*u-_,t[6]=M+y*u,t[10]=c*d}else if(e.order==="ZXY"){const y=d*m,g=d*p,_=h*m,M=h*p;t[0]=y-M*u,t[4]=-c*p,t[8]=_+g*u,t[1]=g+_*u,t[5]=c*m,t[9]=M-y*u,t[2]=-c*h,t[6]=u,t[10]=c*d}else if(e.order==="ZYX"){const y=c*m,g=c*p,_=u*m,M=u*p;t[0]=d*m,t[4]=_*h-g,t[8]=y*h+M,t[1]=d*p,t[5]=M*h+y,t[9]=g*h-_,t[2]=-h,t[6]=u*d,t[10]=c*d}else if(e.order==="YZX"){const y=c*d,g=c*h,_=u*d,M=u*h;t[0]=d*m,t[4]=M-y*p,t[8]=_*p+g,t[1]=p,t[5]=c*m,t[9]=-u*m,t[2]=-h*m,t[6]=g*p+_,t[10]=y-M*p}else if(e.order==="XZY"){const y=c*d,g=c*h,_=u*d,M=u*h;t[0]=d*m,t[4]=-p,t[8]=h*m,t[1]=y*p+M,t[5]=c*m,t[9]=g*p-_,t[2]=_*p-g,t[6]=u*m,t[10]=M*p+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(AM,e,CM)}lookAt(e,t,r){const s=this.elements;return Ti.subVectors(e,t),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),_a.crossVectors(r,Ti),_a.lengthSq()===0&&(Math.abs(r.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),_a.crossVectors(r,Ti)),_a.normalize(),vu.crossVectors(Ti,_a),s[0]=_a.x,s[4]=vu.x,s[8]=Ti.x,s[1]=_a.y,s[5]=vu.y,s[9]=Ti.y,s[2]=_a.z,s[6]=vu.z,s[10]=Ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,s=t.elements,o=this.elements,c=r[0],u=r[4],d=r[8],h=r[12],m=r[1],p=r[5],y=r[9],g=r[13],_=r[2],M=r[6],b=r[10],v=r[14],w=r[3],T=r[7],A=r[11],L=r[15],E=s[0],I=s[4],k=s[8],C=s[12],R=s[1],N=s[5],O=s[9],H=s[13],G=s[2],W=s[6],K=s[10],Q=s[14],te=s[3],se=s[7],$=s[11],B=s[15];return o[0]=c*E+u*R+d*G+h*te,o[4]=c*I+u*N+d*W+h*se,o[8]=c*k+u*O+d*K+h*$,o[12]=c*C+u*H+d*Q+h*B,o[1]=m*E+p*R+y*G+g*te,o[5]=m*I+p*N+y*W+g*se,o[9]=m*k+p*O+y*K+g*$,o[13]=m*C+p*H+y*Q+g*B,o[2]=_*E+M*R+b*G+v*te,o[6]=_*I+M*N+b*W+v*se,o[10]=_*k+M*O+b*K+v*$,o[14]=_*C+M*H+b*Q+v*B,o[3]=w*E+T*R+A*G+L*te,o[7]=w*I+T*N+A*W+L*se,o[11]=w*k+T*O+A*K+L*$,o[15]=w*C+T*H+A*Q+L*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],s=e[8],o=e[12],c=e[1],u=e[5],d=e[9],h=e[13],m=e[2],p=e[6],y=e[10],g=e[14],_=e[3],M=e[7],b=e[11],v=e[15];return _*(+o*d*p-s*h*p-o*u*y+r*h*y+s*u*g-r*d*g)+M*(+t*d*g-t*h*y+o*c*y-s*c*g+s*h*m-o*d*m)+b*(+t*h*p-t*u*g-o*c*p+r*c*g+o*u*m-r*h*m)+v*(-s*u*m-t*d*p+t*u*y+s*c*p-r*c*y+r*d*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],s=e[2],o=e[3],c=e[4],u=e[5],d=e[6],h=e[7],m=e[8],p=e[9],y=e[10],g=e[11],_=e[12],M=e[13],b=e[14],v=e[15],w=p*b*h-M*y*h+M*d*g-u*b*g-p*d*v+u*y*v,T=_*y*h-m*b*h-_*d*g+c*b*g+m*d*v-c*y*v,A=m*M*h-_*p*h+_*u*g-c*M*g-m*u*v+c*p*v,L=_*p*d-m*M*d-_*u*y+c*M*y+m*u*b-c*p*b,E=t*w+r*T+s*A+o*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/E;return e[0]=w*I,e[1]=(M*y*o-p*b*o-M*s*g+r*b*g+p*s*v-r*y*v)*I,e[2]=(u*b*o-M*d*o+M*s*h-r*b*h-u*s*v+r*d*v)*I,e[3]=(p*d*o-u*y*o-p*s*h+r*y*h+u*s*g-r*d*g)*I,e[4]=T*I,e[5]=(m*b*o-_*y*o+_*s*g-t*b*g-m*s*v+t*y*v)*I,e[6]=(_*d*o-c*b*o-_*s*h+t*b*h+c*s*v-t*d*v)*I,e[7]=(c*y*o-m*d*o+m*s*h-t*y*h-c*s*g+t*d*g)*I,e[8]=A*I,e[9]=(_*p*o-m*M*o-_*r*g+t*M*g+m*r*v-t*p*v)*I,e[10]=(c*M*o-_*u*o+_*r*h-t*M*h-c*r*v+t*u*v)*I,e[11]=(m*u*o-c*p*o-m*r*h+t*p*h+c*r*g-t*u*g)*I,e[12]=L*I,e[13]=(m*M*s-_*p*s+_*r*y-t*M*y-m*r*b+t*p*b)*I,e[14]=(_*u*s-c*M*s-_*r*d+t*M*d+c*r*b-t*u*b)*I,e[15]=(c*p*s-m*u*s+m*r*d-t*p*d-c*r*y+t*u*y)*I,this}scale(e){const t=this.elements,r=e.x,s=e.y,o=e.z;return t[0]*=r,t[4]*=s,t[8]*=o,t[1]*=r,t[5]*=s,t[9]*=o,t[2]*=r,t[6]*=s,t[10]*=o,t[3]*=r,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,s))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),s=Math.sin(t),o=1-r,c=e.x,u=e.y,d=e.z,h=o*c,m=o*u;return this.set(h*c+r,h*u-s*d,h*d+s*u,0,h*u+s*d,m*u+r,m*d-s*c,0,h*d-s*u,m*d+s*c,o*d*d+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,s,o,c){return this.set(1,r,o,0,e,1,c,0,t,s,1,0,0,0,0,1),this}compose(e,t,r){const s=this.elements,o=t._x,c=t._y,u=t._z,d=t._w,h=o+o,m=c+c,p=u+u,y=o*h,g=o*m,_=o*p,M=c*m,b=c*p,v=u*p,w=d*h,T=d*m,A=d*p,L=r.x,E=r.y,I=r.z;return s[0]=(1-(M+v))*L,s[1]=(g+A)*L,s[2]=(_-T)*L,s[3]=0,s[4]=(g-A)*E,s[5]=(1-(y+v))*E,s[6]=(b+w)*E,s[7]=0,s[8]=(_+T)*I,s[9]=(b-w)*I,s[10]=(1-(y+M))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,r){const s=this.elements;let o=oo.set(s[0],s[1],s[2]).length();const c=oo.set(s[4],s[5],s[6]).length(),u=oo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],$i.copy(this);const h=1/o,m=1/c,p=1/u;return $i.elements[0]*=h,$i.elements[1]*=h,$i.elements[2]*=h,$i.elements[4]*=m,$i.elements[5]*=m,$i.elements[6]*=m,$i.elements[8]*=p,$i.elements[9]*=p,$i.elements[10]*=p,t.setFromRotationMatrix($i),r.x=o,r.y=c,r.z=u,this}makePerspective(e,t,r,s,o,c,u=_r,d=!1){const h=this.elements,m=2*o/(t-e),p=2*o/(r-s),y=(t+e)/(t-e),g=(r+s)/(r-s);let _,M;if(d)_=o/(c-o),M=c*o/(c-o);else if(u===_r)_=-(c+o)/(c-o),M=-2*c*o/(c-o);else if(u===nf)_=-c/(c-o),M=-c*o/(c-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=m,h[4]=0,h[8]=y,h[12]=0,h[1]=0,h[5]=p,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,s,o,c,u=_r,d=!1){const h=this.elements,m=2/(t-e),p=2/(r-s),y=-(t+e)/(t-e),g=-(r+s)/(r-s);let _,M;if(d)_=1/(c-o),M=c/(c-o);else if(u===_r)_=-2/(c-o),M=-(c+o)/(c-o);else if(u===nf)_=-1/(c-o),M=-o/(c-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=m,h[4]=0,h[8]=0,h[12]=y,h[1]=0,h[5]=p,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=_,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let s=0;s<16;s++)if(t[s]!==r[s])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const oo=new Y,$i=new Xt,AM=new Y(0,0,0),CM=new Y(1,1,1),_a=new Y,vu=new Y,Ti=new Y,lv=new Xt,cv=new lc;class Hi{constructor(e=0,t=0,r=0,s=Hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,s=this._order){return this._x=e,this._y=t,this._z=r,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const s=e.elements,o=s[0],c=s[4],u=s[8],d=s[1],h=s[5],m=s[9],p=s[2],y=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-m,g),this._z=Math.atan2(-c,o)):(this._x=Math.atan2(y,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(u,g),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-p,o),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(d,o));break;case"ZYX":this._y=Math.asin(-Tt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(y,g),this._z=Math.atan2(d,o)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-p,o)):(this._x=0,this._y=Math.atan2(u,g));break;case"XZY":this._z=Math.asin(-Tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(y,h),this._y=Math.atan2(u,o)):(this._x=Math.atan2(-m,g),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return lv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lv,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cv.setFromEuler(this),this.setFromQuaternion(cv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hi.DEFAULT_ORDER="XYZ";class Zl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let RM=0;const uv=new Y,lo=new lc,Br=new Xt,yu=new Y,ml=new Y,PM=new Y,LM=new lc,fv=new Y(1,0,0),dv=new Y(0,1,0),hv=new Y(0,0,1),pv={type:"added"},IM={type:"removed"},co={type:"childadded",child:null},wh={type:"childremoved",child:null};class pn extends Uo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:RM++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const e=new Y,t=new Hi,r=new lc,s=new Y(1,1,1);function o(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(o),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new bt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lo.setFromAxisAngle(e,t),this.quaternion.multiply(lo),this}rotateOnWorldAxis(e,t){return lo.setFromAxisAngle(e,t),this.quaternion.premultiply(lo),this}rotateX(e){return this.rotateOnAxis(fv,e)}rotateY(e){return this.rotateOnAxis(dv,e)}rotateZ(e){return this.rotateOnAxis(hv,e)}translateOnAxis(e,t){return uv.copy(e).applyQuaternion(this.quaternion),this.position.add(uv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fv,e)}translateY(e){return this.translateOnAxis(dv,e)}translateZ(e){return this.translateOnAxis(hv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Br.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?yu.copy(e):yu.set(e,t,r);const s=this.parent;this.updateWorldMatrix(!0,!1),ml.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Br.lookAt(ml,yu,this.up):Br.lookAt(yu,ml,this.up),this.quaternion.setFromRotationMatrix(Br),s&&(Br.extractRotation(s.matrixWorld),lo.setFromRotationMatrix(Br),this.quaternion.premultiply(lo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(un("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pv),co.child=e,this.dispatchEvent(co),co.child=null):un("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(IM),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Br.multiply(e.parent.matrixWorld)),e.applyMatrix4(Br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pv),co.child=e,this.dispatchEvent(co),co.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,s=this.children.length;r<s;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,e,PM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,LM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,s=t.length;r<s;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,s=t.length;r<s;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,s=t.length;r<s;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(u=>({...u})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(u,d){return u[d.uuid]===void 0&&(u[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const d=u.shapes;if(Array.isArray(d))for(let h=0,m=d.length;h<m;h++){const p=d[h];o(e.shapes,p)}else o(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let d=0,h=this.material.length;d<h;d++)u.push(o(e.materials,this.material[d]));s.material=u}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let u=0;u<this.children.length;u++)s.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let u=0;u<this.animations.length;u++){const d=this.animations[u];s.animations.push(o(e.animations,d))}}if(t){const u=c(e.geometries),d=c(e.materials),h=c(e.textures),m=c(e.images),p=c(e.shapes),y=c(e.skeletons),g=c(e.animations),_=c(e.nodes);u.length>0&&(r.geometries=u),d.length>0&&(r.materials=d),h.length>0&&(r.textures=h),m.length>0&&(r.images=m),p.length>0&&(r.shapes=p),y.length>0&&(r.skeletons=y),g.length>0&&(r.animations=g),_.length>0&&(r.nodes=_)}return r.object=s,r;function c(u){const d=[];for(const h in u){const m=u[h];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const s=e.children[r];this.add(s.clone())}return this}}pn.DEFAULT_UP=new Y(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zi=new Y,Vr=new Y,Eh=new Y,Hr=new Y,uo=new Y,fo=new Y,mv=new Y,Th=new Y,Ah=new Y,Ch=new Y,Rh=new hn,Ph=new hn,Lh=new hn;class Ji{constructor(e=new Y,t=new Y,r=new Y){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,s){s.subVectors(r,t),Zi.subVectors(e,t),s.cross(Zi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,r,s,o){Zi.subVectors(s,t),Vr.subVectors(r,t),Eh.subVectors(e,t);const c=Zi.dot(Zi),u=Zi.dot(Vr),d=Zi.dot(Eh),h=Vr.dot(Vr),m=Vr.dot(Eh),p=c*h-u*u;if(p===0)return o.set(0,0,0),null;const y=1/p,g=(h*d-u*m)*y,_=(c*m-u*d)*y;return o.set(1-g-_,_,g)}static containsPoint(e,t,r,s){return this.getBarycoord(e,t,r,s,Hr)===null?!1:Hr.x>=0&&Hr.y>=0&&Hr.x+Hr.y<=1}static getInterpolation(e,t,r,s,o,c,u,d){return this.getBarycoord(e,t,r,s,Hr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(o,Hr.x),d.addScaledVector(c,Hr.y),d.addScaledVector(u,Hr.z),d)}static getInterpolatedAttribute(e,t,r,s,o,c){return Rh.setScalar(0),Ph.setScalar(0),Lh.setScalar(0),Rh.fromBufferAttribute(e,t),Ph.fromBufferAttribute(e,r),Lh.fromBufferAttribute(e,s),c.setScalar(0),c.addScaledVector(Rh,o.x),c.addScaledVector(Ph,o.y),c.addScaledVector(Lh,o.z),c}static isFrontFacing(e,t,r,s){return Zi.subVectors(r,t),Vr.subVectors(e,t),Zi.cross(Vr).dot(s)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,s){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,r,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),Vr.subVectors(this.a,this.b),Zi.cross(Vr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ji.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ji.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,s,o){return Ji.getInterpolation(e,this.a,this.b,this.c,t,r,s,o)}containsPoint(e){return Ji.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ji.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,s=this.b,o=this.c;let c,u;uo.subVectors(s,r),fo.subVectors(o,r),Th.subVectors(e,r);const d=uo.dot(Th),h=fo.dot(Th);if(d<=0&&h<=0)return t.copy(r);Ah.subVectors(e,s);const m=uo.dot(Ah),p=fo.dot(Ah);if(m>=0&&p<=m)return t.copy(s);const y=d*p-m*h;if(y<=0&&d>=0&&m<=0)return c=d/(d-m),t.copy(r).addScaledVector(uo,c);Ch.subVectors(e,o);const g=uo.dot(Ch),_=fo.dot(Ch);if(_>=0&&g<=_)return t.copy(o);const M=g*h-d*_;if(M<=0&&h>=0&&_<=0)return u=h/(h-_),t.copy(r).addScaledVector(fo,u);const b=m*_-g*p;if(b<=0&&p-m>=0&&g-_>=0)return mv.subVectors(o,s),u=(p-m)/(p-m+(g-_)),t.copy(s).addScaledVector(mv,u);const v=1/(b+M+y);return c=M*v,u=y*v,t.copy(r).addScaledVector(uo,c).addScaledVector(fo,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const x3={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sa={h:0,s:0,l:0},bu={h:0,s:0,l:0};function Ih(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class St{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,r,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=r,Ot.colorSpaceToWorking(this,s),this}setHSL(e,t,r,s=Ot.workingColorSpace){if(e=k0(e,1),t=Tt(t,0,1),r=Tt(r,0,1),t===0)this.r=this.g=this.b=r;else{const o=r<=.5?r*(1+t):r+t-r*t,c=2*r-o;this.r=Ih(c,o,e+1/3),this.g=Ih(c,o,e),this.b=Ih(c,o,e-1/3)}return Ot.colorSpaceToWorking(this,s),this}setStyle(e,t=hi){function r(o){o!==void 0&&parseFloat(o)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const c=s[1],u=s[2];switch(c){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],c=o.length;if(c===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(o,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hi){const r=x3[e.toLowerCase()];return r!==void 0?this.setHex(r,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}copyLinearToSRGB(e){return this.r=Eo(e.r),this.g=Eo(e.g),this.b=Eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return Ot.workingToColorSpace(Kn.copy(this),e),Math.round(Tt(Kn.r*255,0,255))*65536+Math.round(Tt(Kn.g*255,0,255))*256+Math.round(Tt(Kn.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(Kn.copy(this),t);const r=Kn.r,s=Kn.g,o=Kn.b,c=Math.max(r,s,o),u=Math.min(r,s,o);let d,h;const m=(u+c)/2;if(u===c)d=0,h=0;else{const p=c-u;switch(h=m<=.5?p/(c+u):p/(2-c-u),c){case r:d=(s-o)/p+(s<o?6:0);break;case s:d=(o-r)/p+2;break;case o:d=(r-s)/p+4;break}d/=6}return e.h=d,e.s=h,e.l=m,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(Kn.copy(this),t),e.r=Kn.r,e.g=Kn.g,e.b=Kn.b,e}getStyle(e=hi){Ot.workingToColorSpace(Kn.copy(this),e);const t=Kn.r,r=Kn.g,s=Kn.b;return e!==hi?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(s*255)})`}offsetHSL(e,t,r){return this.getHSL(Sa),this.setHSL(Sa.h+e,Sa.s+t,Sa.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Sa),e.getHSL(bu);const r=Ul(Sa.h,bu.h,t),s=Ul(Sa.s,bu.s,t),o=Ul(Sa.l,bu.l,t);return this.setHSL(r,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*r+o[6]*s,this.g=o[1]*t+o[4]*r+o[7]*s,this.b=o[2]*t+o[5]*r+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kn=new St;St.NAMES=x3;let NM=0;class Ss extends Uo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:NM++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=wo,this.side=Sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gp,this.blendDst=xp,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=To,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=no,this.stencilZFail=no,this.stencilZPass=no,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(r):s&&s.isVector3&&r&&r.isVector3?s.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==wo&&(r.blending=this.blending),this.side!==Sr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==gp&&(r.blendSrc=this.blendSrc),this.blendDst!==xp&&(r.blendDst=this.blendDst),this.blendEquation!==ss&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==To&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kx&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==no&&(r.stencilFail=this.stencilFail),this.stencilZFail!==no&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==no&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function s(o){const c=[];for(const u in o){const d=o[u];delete d.metadata,c.push(d)}return c}if(t){const o=s(e.textures),c=s(e.images);o.length>0&&(r.textures=o),c.length>0&&(r.images=c)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const s=t.length;r=new Array(s);for(let o=0;o!==s;++o)r[o]=t[o].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class v3 extends Ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=a3,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bn=new Y,_u=new Xe;let DM=0;class Wn{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:DM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Qx,this.updateRanges=[],this.gpuType=br,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[r+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)_u.fromBufferAttribute(this,t),_u.applyMatrix3(e),this.setXY(t,_u.x,_u.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=bo(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=ti(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bo(t,this.array)),t}setX(e,t){return this.normalized&&(t=ti(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bo(t,this.array)),t}setY(e,t){return this.normalized&&(t=ti(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ti(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bo(t,this.array)),t}setW(e,t){return this.normalized&&(t=ti(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=ti(t,this.array),r=ti(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,s){return e*=this.itemSize,this.normalized&&(t=ti(t,this.array),r=ti(r,this.array),s=ti(s,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=s,this}setXYZW(e,t,r,s,o){return e*=this.itemSize,this.normalized&&(t=ti(t,this.array),r=ti(r,this.array),s=ti(s,this.array),o=ti(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qx&&(e.usage=this.usage),e}}class i0 extends Wn{constructor(e,t,r){super(new Uint8Array(e),t,r)}}class y3 extends Wn{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class b3 extends Wn{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Ze extends Wn{constructor(e,t,r){super(new Float32Array(e),t,r)}}let FM=0;const Ui=new Xt,Nh=new pn,ho=new Y,Ai=new bs,gl=new bs,In=new Y;class vt extends Uo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:FM++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(m3(e)?b3:y3)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const o=new bt().getNormalMatrix(e);r.applyNormalMatrix(o),r.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,t,r){return Ui.makeTranslation(e,t,r),this.applyMatrix4(Ui),this}scale(e,t,r){return Ui.makeScale(e,t,r),this.applyMatrix4(Ui),this}lookAt(e){return Nh.lookAt(e),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let s=0,o=e.length;s<o;s++){const c=e[s];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Ze(r,3))}else{const r=Math.min(e.length,t.count);for(let s=0;s<r;s++){const o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){const o=t[r];Ai.setFromBufferAttribute(o),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&un('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const r=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),t)for(let o=0,c=t.length;o<c;o++){const u=t[o];gl.setFromBufferAttribute(u),this.morphTargetsRelative?(In.addVectors(Ai.min,gl.min),Ai.expandByPoint(In),In.addVectors(Ai.max,gl.max),Ai.expandByPoint(In)):(Ai.expandByPoint(gl.min),Ai.expandByPoint(gl.max))}Ai.getCenter(r);let s=0;for(let o=0,c=e.count;o<c;o++)In.fromBufferAttribute(e,o),s=Math.max(s,r.distanceToSquared(In));if(t)for(let o=0,c=t.length;o<c;o++){const u=t[o],d=this.morphTargetsRelative;for(let h=0,m=u.count;h<m;h++)In.fromBufferAttribute(u,h),d&&(ho.fromBufferAttribute(e,h),In.add(ho)),s=Math.max(s,r.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&un('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){un("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wn(new Float32Array(4*r.count),4));const c=this.getAttribute("tangent"),u=[],d=[];for(let k=0;k<r.count;k++)u[k]=new Y,d[k]=new Y;const h=new Y,m=new Y,p=new Y,y=new Xe,g=new Xe,_=new Xe,M=new Y,b=new Y;function v(k,C,R){h.fromBufferAttribute(r,k),m.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),y.fromBufferAttribute(o,k),g.fromBufferAttribute(o,C),_.fromBufferAttribute(o,R),m.sub(h),p.sub(h),g.sub(y),_.sub(y);const N=1/(g.x*_.y-_.x*g.y);isFinite(N)&&(M.copy(m).multiplyScalar(_.y).addScaledVector(p,-g.y).multiplyScalar(N),b.copy(p).multiplyScalar(g.x).addScaledVector(m,-_.x).multiplyScalar(N),u[k].add(M),u[C].add(M),u[R].add(M),d[k].add(b),d[C].add(b),d[R].add(b))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let k=0,C=w.length;k<C;++k){const R=w[k],N=R.start,O=R.count;for(let H=N,G=N+O;H<G;H+=3)v(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const T=new Y,A=new Y,L=new Y,E=new Y;function I(k){L.fromBufferAttribute(s,k),E.copy(L);const C=u[k];T.copy(C),T.sub(L.multiplyScalar(L.dot(C))).normalize(),A.crossVectors(E,C);const N=A.dot(d[k])<0?-1:1;c.setXYZW(k,T.x,T.y,T.z,N)}for(let k=0,C=w.length;k<C;++k){const R=w[k],N=R.start,O=R.count;for(let H=N,G=N+O;H<G;H+=3)I(e.getX(H+0)),I(e.getX(H+1)),I(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Wn(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let y=0,g=r.count;y<g;y++)r.setXYZ(y,0,0,0);const s=new Y,o=new Y,c=new Y,u=new Y,d=new Y,h=new Y,m=new Y,p=new Y;if(e)for(let y=0,g=e.count;y<g;y+=3){const _=e.getX(y+0),M=e.getX(y+1),b=e.getX(y+2);s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,M),c.fromBufferAttribute(t,b),m.subVectors(c,o),p.subVectors(s,o),m.cross(p),u.fromBufferAttribute(r,_),d.fromBufferAttribute(r,M),h.fromBufferAttribute(r,b),u.add(m),d.add(m),h.add(m),r.setXYZ(_,u.x,u.y,u.z),r.setXYZ(M,d.x,d.y,d.z),r.setXYZ(b,h.x,h.y,h.z)}else for(let y=0,g=t.count;y<g;y+=3)s.fromBufferAttribute(t,y+0),o.fromBufferAttribute(t,y+1),c.fromBufferAttribute(t,y+2),m.subVectors(c,o),p.subVectors(s,o),m.cross(p),r.setXYZ(y+0,m.x,m.y,m.z),r.setXYZ(y+1,m.x,m.y,m.z),r.setXYZ(y+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(u,d){const h=u.array,m=u.itemSize,p=u.normalized,y=new h.constructor(d.length*m);let g=0,_=0;for(let M=0,b=d.length;M<b;M++){u.isInterleavedBufferAttribute?g=d[M]*u.data.stride+u.offset:g=d[M]*m;for(let v=0;v<m;v++)y[_++]=h[g++]}return new Wn(y,m,p)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vt,r=this.index.array,s=this.attributes;for(const u in s){const d=s[u],h=e(d,r);t.setAttribute(u,h)}const o=this.morphAttributes;for(const u in o){const d=[],h=o[u];for(let m=0,p=h.length;m<p;m++){const y=h[m],g=e(y,r);d.push(g)}t.morphAttributes[u]=d}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,d=c.length;u<d;u++){const h=c[u];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const d in r){const h=r[d];e.data.attributes[d]=h.toJSON(e.data)}const s={};let o=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],m=[];for(let p=0,y=h.length;p<y;p++){const g=h[p];m.push(g.toJSON(e.data))}m.length>0&&(s[d]=m,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere=u.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const s=e.attributes;for(const h in s){const m=s[h];this.setAttribute(h,m.clone(t))}const o=e.morphAttributes;for(const h in o){const m=[],p=o[h];for(let y=0,g=p.length;y<g;y++)m.push(p[y].clone(t));this.morphAttributes[h]=m}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let h=0,m=c.length;h<m;h++){const p=c[h];this.addGroup(p.start,p.count,p.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gv=new Xt,es=new Ef,Su=new _s,xv=new Y,Mu=new Y,wu=new Y,Eu=new Y,Dh=new Y,Tu=new Y,vv=new Y,Au=new Y;class cn extends pn{constructor(e=new vt,t=new v3){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const s=t[r[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){const u=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}getVertexPosition(e,t){const r=this.geometry,s=r.attributes.position,o=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(s,e);const u=this.morphTargetInfluences;if(o&&u){Tu.set(0,0,0);for(let d=0,h=o.length;d<h;d++){const m=u[d],p=o[d];m!==0&&(Dh.fromBufferAttribute(p,e),c?Tu.addScaledVector(Dh,m):Tu.addScaledVector(Dh.sub(t),m))}t.add(Tu)}return t}raycast(e,t){const r=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Su.copy(r.boundingSphere),Su.applyMatrix4(o),es.copy(e.ray).recast(e.near),!(Su.containsPoint(es.origin)===!1&&(es.intersectSphere(Su,xv)===null||es.origin.distanceToSquared(xv)>(e.far-e.near)**2))&&(gv.copy(o).invert(),es.copy(e.ray).applyMatrix4(gv),!(r.boundingBox!==null&&es.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,r){let s;const o=this.geometry,c=this.material,u=o.index,d=o.attributes.position,h=o.attributes.uv,m=o.attributes.uv1,p=o.attributes.normal,y=o.groups,g=o.drawRange;if(u!==null)if(Array.isArray(c))for(let _=0,M=y.length;_<M;_++){const b=y[_],v=c[b.materialIndex],w=Math.max(b.start,g.start),T=Math.min(u.count,Math.min(b.start+b.count,g.start+g.count));for(let A=w,L=T;A<L;A+=3){const E=u.getX(A),I=u.getX(A+1),k=u.getX(A+2);s=Cu(this,v,e,r,h,m,p,E,I,k),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{const _=Math.max(0,g.start),M=Math.min(u.count,g.start+g.count);for(let b=_,v=M;b<v;b+=3){const w=u.getX(b),T=u.getX(b+1),A=u.getX(b+2);s=Cu(this,c,e,r,h,m,p,w,T,A),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(c))for(let _=0,M=y.length;_<M;_++){const b=y[_],v=c[b.materialIndex],w=Math.max(b.start,g.start),T=Math.min(d.count,Math.min(b.start+b.count,g.start+g.count));for(let A=w,L=T;A<L;A+=3){const E=A,I=A+1,k=A+2;s=Cu(this,v,e,r,h,m,p,E,I,k),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{const _=Math.max(0,g.start),M=Math.min(d.count,g.start+g.count);for(let b=_,v=M;b<v;b+=3){const w=b,T=b+1,A=b+2;s=Cu(this,c,e,r,h,m,p,w,T,A),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}}}function UM(i,e,t,r,s,o,c,u){let d;if(e.side===pi?d=r.intersectTriangle(c,o,s,!0,u):d=r.intersectTriangle(s,o,c,e.side===Sr,u),d===null)return null;Au.copy(u),Au.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(Au);return h<t.near||h>t.far?null:{distance:h,point:Au.clone(),object:i}}function Cu(i,e,t,r,s,o,c,u,d,h){i.getVertexPosition(u,Mu),i.getVertexPosition(d,wu),i.getVertexPosition(h,Eu);const m=UM(i,e,t,r,Mu,wu,Eu,vv);if(m){const p=new Y;Ji.getBarycoord(vv,Mu,wu,Eu,p),s&&(m.uv=Ji.getInterpolatedAttribute(s,u,d,h,p,new Xe)),o&&(m.uv1=Ji.getInterpolatedAttribute(o,u,d,h,p,new Xe)),c&&(m.normal=Ji.getInterpolatedAttribute(c,u,d,h,p,new Y),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const y={a:u,b:d,c:h,normal:new Y,materialIndex:0};Ji.getNormal(Mu,wu,Eu,y.normal),m.face=y,m.barycoord=p}return m}class Ms extends vt{constructor(e=1,t=1,r=1,s=1,o=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:s,heightSegments:o,depthSegments:c};const u=this;s=Math.floor(s),o=Math.floor(o),c=Math.floor(c);const d=[],h=[],m=[],p=[];let y=0,g=0;_("z","y","x",-1,-1,r,t,e,c,o,0),_("z","y","x",1,-1,r,t,-e,c,o,1),_("x","z","y",1,1,e,r,t,s,c,2),_("x","z","y",1,-1,e,r,-t,s,c,3),_("x","y","z",1,-1,e,t,r,s,o,4),_("x","y","z",-1,-1,e,t,-r,s,o,5),this.setIndex(d),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(m,3)),this.setAttribute("uv",new Ze(p,2));function _(M,b,v,w,T,A,L,E,I,k,C){const R=A/I,N=L/k,O=A/2,H=L/2,G=E/2,W=I+1,K=k+1;let Q=0,te=0;const se=new Y;for(let $=0;$<K;$++){const B=$*N-H;for(let J=0;J<W;J++){const ie=J*R-O;se[M]=ie*w,se[b]=B*T,se[v]=G,h.push(se.x,se.y,se.z),se[M]=0,se[b]=0,se[v]=E>0?1:-1,m.push(se.x,se.y,se.z),p.push(J/I),p.push(1-$/k),Q+=1}}for(let $=0;$<k;$++)for(let B=0;B<I;B++){const J=y+B+W*$,ie=y+B+W*($+1),ne=y+(B+1)+W*($+1),fe=y+(B+1)+W*$;d.push(J,ie,fe),d.push(ie,ne,fe),te+=6}u.addGroup(g,te,C),g+=te,y+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ro(i){const e={};for(const t in i){e[t]={};for(const r in i[t]){const s=i[t][r];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=s.clone():Array.isArray(s)?e[t][r]=s.slice():e[t][r]=s}}return e}function ri(i){const e={};for(let t=0;t<i.length;t++){const r=Ro(i[t]);for(const s in r)e[s]=r[s]}return e}function zM(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _3(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}const kM={clone:Ro,merge:ri};var OM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Lt extends Ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=OM,this.fragmentShader=BM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ro(e.uniforms),this.uniformsGroups=zM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const c=this.uniforms[s].value;c&&c.isTexture?t.uniforms[s]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[s]={type:"m4",value:c.toArray()}:t.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const s in this.extensions)this.extensions[s]===!0&&(r[s]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class S3 extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=_r,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ma=new Y,yv=new Xe,bv=new Xe;class Oi extends S3{constructor(e=50,t=1,r=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=$l*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $l*2*Math.atan(Math.tan(Fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Ma.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ma.x,Ma.y).multiplyScalar(-e/Ma.z),Ma.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ma.x,Ma.y).multiplyScalar(-e/Ma.z)}getViewSize(e,t){return this.getViewBounds(e,yv,bv),t.subVectors(bv,yv)}setViewOffset(e,t,r,s,o,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fl*.5*this.fov)/this.zoom,r=2*t,s=this.aspect*r,o=-.5*s;const c=this.view;if(this.view!==null&&this.view.enabled){const d=c.fullWidth,h=c.fullHeight;o+=c.offsetX*s/d,t-=c.offsetY*r/h,s*=c.width/d,r*=c.height/h}const u=this.filmOffset;u!==0&&(o+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const po=-90,mo=1;class VM extends pn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Oi(po,mo,e,t);s.layers=this.layers,this.add(s);const o=new Oi(po,mo,e,t);o.layers=this.layers,this.add(o);const c=new Oi(po,mo,e,t);c.layers=this.layers,this.add(c);const u=new Oi(po,mo,e,t);u.layers=this.layers,this.add(u);const d=new Oi(po,mo,e,t);d.layers=this.layers,this.add(d);const h=new Oi(po,mo,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,s,o,c,u,d]=t;for(const h of t)this.remove(h);if(e===_r)r.up.set(0,1,0),r.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===nf)r.up.set(0,-1,0),r.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,c,u,d,h,m]=this.children,p=e.getRenderTarget(),y=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,s),e.render(t,o),e.setRenderTarget(r,1,s),e.render(t,c),e.setRenderTarget(r,2,s),e.render(t,u),e.setRenderTarget(r,3,s),e.render(t,d),e.setRenderTarget(r,4,s),e.render(t,h),r.texture.generateMipmaps=M,e.setRenderTarget(r,5,s),e.render(t,m),e.setRenderTarget(p,y,g),e.xr.enabled=_,r.texture.needsPMREMUpdate=!0}}class M3 extends si{constructor(e=[],t=Ao,r,s,o,c,u,d,h,m){super(e,t,r,s,o,c,u,d,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class HM extends gs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},s=[r,r,r,r,r,r];this.texture=new M3(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ms(5,5,5),o=new Lt({name:"CubemapFromEquirect",uniforms:Ro(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:pi,blending:Kr});o.uniforms.tEquirect.value=t;const c=new cn(s,o),u=t.minFilter;return t.minFilter===cs&&(t.minFilter=Bi),new VM(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,r=!0,s=!0){const o=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,s);e.setRenderTarget(o)}}class ai extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const GM={type:"move"};class Fh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let s=null,o=null,c=null;const u=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){c=!0;for(const M of e.hand.values()){const b=t.getJointPose(M,r),v=this._getHandJoint(h,M);b!==null&&(v.matrix.fromArray(b.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=b.radius),v.visible=b!==null}const m=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],y=m.position.distanceTo(p.position),g=.02,_=.005;h.inputState.pinching&&y>g+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&y<=g-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,r),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1));u!==null&&(s=t.getPose(e.targetRaySpace,r),s===null&&o!==null&&(s=o),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(GM)))}return u!==null&&(u.visible=s!==null),d!==null&&(d.visible=o!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ai;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}class w3 extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class E3 extends si{constructor(e=null,t=1,r=1,s,o,c,u,d,h=Ci,m=Ci,p,y){super(null,c,u,d,h,m,s,o,p,y),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jl extends Wn{constructor(e,t,r,s=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const go=new Xt,_v=new Xt,Ru=[],Sv=new bs,WM=new Xt,xl=new cn,vl=new _s;class Pl extends cn{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jl(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<r;s++)this.setMatrixAt(s,WM)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,go),Sv.copy(e.boundingBox).applyMatrix4(go),this.boundingBox.union(Sv)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,go),vl.copy(e.boundingSphere).applyMatrix4(go),this.boundingSphere.union(vl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const r=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=r.length+1,c=e*o+1;for(let u=0;u<r.length;u++)r[u]=s[c+u]}raycast(e,t){const r=this.matrixWorld,s=this.count;if(xl.geometry=this.geometry,xl.material=this.material,xl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vl.copy(this.boundingSphere),vl.applyMatrix4(r),e.ray.intersectsSphere(vl)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,go),_v.multiplyMatrices(r,go),xl.matrixWorld=_v,xl.raycast(e,Ru);for(let c=0,u=Ru.length;c<u;c++){const d=Ru[c];d.instanceId=o,d.object=this,t.push(d)}Ru.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Jl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const r=t.morphTargetInfluences,s=r.length+1;this.morphTexture===null&&(this.morphTexture=new E3(new Float32Array(s*this.count),s,this.count,N0,br));const o=this.morphTexture.source.data.data;let c=0;for(let h=0;h<r.length;h++)c+=r[h];const u=this.geometry.morphTargetsRelative?1:1-c,d=s*e;o[d]=u,o.set(r,d+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Uh=new Y,XM=new Y,qM=new bt;class rs{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,s){return this.normal.set(e,t,r),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const s=Uh.subVectors(r,t).cross(XM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Uh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||qM.getNormalMatrix(e),s=this.coplanarPoint(Uh).applyMatrix4(e),o=this.normal.applyMatrix3(r).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new _s,YM=new Xe(.5,.5),Pu=new Y;class B0{constructor(e=new rs,t=new rs,r=new rs,s=new rs,o=new rs,c=new rs){this.planes=[e,t,r,s,o,c]}set(e,t,r,s,o,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(r),u[3].copy(s),u[4].copy(o),u[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=_r,r=!1){const s=this.planes,o=e.elements,c=o[0],u=o[1],d=o[2],h=o[3],m=o[4],p=o[5],y=o[6],g=o[7],_=o[8],M=o[9],b=o[10],v=o[11],w=o[12],T=o[13],A=o[14],L=o[15];if(s[0].setComponents(h-c,g-m,v-_,L-w).normalize(),s[1].setComponents(h+c,g+m,v+_,L+w).normalize(),s[2].setComponents(h+u,g+p,v+M,L+T).normalize(),s[3].setComponents(h-u,g-p,v-M,L-T).normalize(),r)s[4].setComponents(d,y,b,A).normalize(),s[5].setComponents(h-d,g-y,v-b,L-A).normalize();else if(s[4].setComponents(h-d,g-y,v-b,L-A).normalize(),t===_r)s[5].setComponents(h+d,g+y,v+b,L+A).normalize();else if(t===nf)s[5].setComponents(d,y,b,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);const t=YM.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const t=this.planes,r=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(r)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const s=t[r];if(Pu.x=s.normal.x>0?e.max.x:e.min.x,Pu.y=s.normal.y>0?e.max.y:e.min.y,Pu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class r0 extends Ss{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const af=new Y,sf=new Y,Mv=new Xt,yl=new Ef,Lu=new _s,zh=new Y,wv=new Y;class jM extends pn{constructor(e=new vt,t=new r0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let s=1,o=t.count;s<o;s++)af.fromBufferAttribute(t,s-1),sf.fromBufferAttribute(t,s),r[s]=r[s-1],r[s]+=af.distanceTo(sf);e.setAttribute("lineDistance",new Ze(r,1))}else mt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Lu.copy(r.boundingSphere),Lu.applyMatrix4(s),Lu.radius+=o,e.ray.intersectsSphere(Lu)===!1)return;Mv.copy(s).invert(),yl.copy(e.ray).applyMatrix4(Mv);const u=o/((this.scale.x+this.scale.y+this.scale.z)/3),d=u*u,h=this.isLineSegments?2:1,m=r.index,y=r.attributes.position;if(m!==null){const g=Math.max(0,c.start),_=Math.min(m.count,c.start+c.count);for(let M=g,b=_-1;M<b;M+=h){const v=m.getX(M),w=m.getX(M+1),T=Iu(this,e,yl,d,v,w,M);T&&t.push(T)}if(this.isLineLoop){const M=m.getX(_-1),b=m.getX(g),v=Iu(this,e,yl,d,M,b,_-1);v&&t.push(v)}}else{const g=Math.max(0,c.start),_=Math.min(y.count,c.start+c.count);for(let M=g,b=_-1;M<b;M+=h){const v=Iu(this,e,yl,d,M,M+1,M);v&&t.push(v)}if(this.isLineLoop){const M=Iu(this,e,yl,d,_-1,g,_-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const s=t[r[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){const u=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}}function Iu(i,e,t,r,s,o,c){const u=i.geometry.attributes.position;if(af.fromBufferAttribute(u,s),sf.fromBufferAttribute(u,o),t.distanceSqToSegment(af,sf,zh,wv)>r)return;zh.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(zh);if(!(h<e.near||h>e.far))return{distance:h,point:wv.clone().applyMatrix4(i.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:i}}const Ev=new Y,Tv=new Y;class Av extends jM{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let s=0,o=t.count;s<o;s+=2)Ev.fromBufferAttribute(t,s),Tv.fromBufferAttribute(t,s+1),r[s]=s===0?0:r[s-1],r[s+1]=r[s]+Ev.distanceTo(Tv);e.setAttribute("lineDistance",new Ze(r,1))}else mt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $M extends Ss{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Cv=new Xt,a0=new Ef,Nu=new _s,Du=new Y;class Ri extends pn{constructor(e=new vt,t=new $M){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Nu.copy(r.boundingSphere),Nu.applyMatrix4(s),Nu.radius+=o,e.ray.intersectsSphere(Nu)===!1)return;Cv.copy(s).invert(),a0.copy(e.ray).applyMatrix4(Cv);const u=o/((this.scale.x+this.scale.y+this.scale.z)/3),d=u*u,h=r.index,p=r.attributes.position;if(h!==null){const y=Math.max(0,c.start),g=Math.min(h.count,c.start+c.count);for(let _=y,M=g;_<M;_++){const b=h.getX(_);Du.fromBufferAttribute(p,b),Rv(Du,b,d,s,e,t,this)}}else{const y=Math.max(0,c.start),g=Math.min(p.count,c.start+c.count);for(let _=y,M=g;_<M;_++)Du.fromBufferAttribute(p,_),Rv(Du,_,d,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const s=t[r[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){const u=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}}function Rv(i,e,t,r,s,o,c){const u=a0.distanceSqToPoint(i);if(u<t){const d=new Y;a0.closestPointToPoint(i,d),d.applyMatrix4(r);const h=s.ray.origin.distanceTo(d);if(h<s.near||h>s.far)return;o.push({distance:h,distanceToRay:Math.sqrt(u),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class T3 extends si{constructor(e,t,r=ps,s,o,c,u=Ci,d=Ci,h,m=ql,p=1){if(m!==ql&&m!==Yl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:t,depth:p};super(y,s,o,c,u,d,m,r,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new O0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class A3 extends si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class of extends vt{constructor(e=1,t=1,r=1,s=32,o=1,c=!1,u=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:s,heightSegments:o,openEnded:c,thetaStart:u,thetaLength:d};const h=this;s=Math.floor(s),o=Math.floor(o);const m=[],p=[],y=[],g=[];let _=0;const M=[],b=r/2;let v=0;w(),c===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(m),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(y,3)),this.setAttribute("uv",new Ze(g,2));function w(){const A=new Y,L=new Y;let E=0;const I=(t-e)/r;for(let k=0;k<=o;k++){const C=[],R=k/o,N=R*(t-e)+e;for(let O=0;O<=s;O++){const H=O/s,G=H*d+u,W=Math.sin(G),K=Math.cos(G);L.x=N*W,L.y=-R*r+b,L.z=N*K,p.push(L.x,L.y,L.z),A.set(W,I,K).normalize(),y.push(A.x,A.y,A.z),g.push(H,1-R),C.push(_++)}M.push(C)}for(let k=0;k<s;k++)for(let C=0;C<o;C++){const R=M[C][k],N=M[C+1][k],O=M[C+1][k+1],H=M[C][k+1];(e>0||C!==0)&&(m.push(R,N,H),E+=3),(t>0||C!==o-1)&&(m.push(N,O,H),E+=3)}h.addGroup(v,E,0),v+=E}function T(A){const L=_,E=new Xe,I=new Y;let k=0;const C=A===!0?e:t,R=A===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,b*R,0),y.push(0,R,0),g.push(.5,.5),_++;const N=_;for(let O=0;O<=s;O++){const G=O/s*d+u,W=Math.cos(G),K=Math.sin(G);I.x=C*K,I.y=b*R,I.z=C*W,p.push(I.x,I.y,I.z),y.push(0,R,0),E.x=W*.5+.5,E.y=K*.5*R+.5,g.push(E.x,E.y),_++}for(let O=0;O<s;O++){const H=L+O,G=N+O;A===!0?m.push(G,G+1,H):m.push(G+1,G,H),k+=3}h.addGroup(v,k,A===!0?1:2),v+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new of(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class V0 extends vt{constructor(e=[],t=[],r=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:s};const o=[],c=[];u(s),h(r),m(),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(o.slice(),3)),this.setAttribute("uv",new Ze(c,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function u(w){const T=new Y,A=new Y,L=new Y;for(let E=0;E<t.length;E+=3)g(t[E+0],T),g(t[E+1],A),g(t[E+2],L),d(T,A,L,w)}function d(w,T,A,L){const E=L+1,I=[];for(let k=0;k<=E;k++){I[k]=[];const C=w.clone().lerp(A,k/E),R=T.clone().lerp(A,k/E),N=E-k;for(let O=0;O<=N;O++)O===0&&k===E?I[k][O]=C:I[k][O]=C.clone().lerp(R,O/N)}for(let k=0;k<E;k++)for(let C=0;C<2*(E-k)-1;C++){const R=Math.floor(C/2);C%2===0?(y(I[k][R+1]),y(I[k+1][R]),y(I[k][R])):(y(I[k][R+1]),y(I[k+1][R+1]),y(I[k+1][R]))}}function h(w){const T=new Y;for(let A=0;A<o.length;A+=3)T.x=o[A+0],T.y=o[A+1],T.z=o[A+2],T.normalize().multiplyScalar(w),o[A+0]=T.x,o[A+1]=T.y,o[A+2]=T.z}function m(){const w=new Y;for(let T=0;T<o.length;T+=3){w.x=o[T+0],w.y=o[T+1],w.z=o[T+2];const A=b(w)/2/Math.PI+.5,L=v(w)/Math.PI+.5;c.push(A,1-L)}_(),p()}function p(){for(let w=0;w<c.length;w+=6){const T=c[w+0],A=c[w+2],L=c[w+4],E=Math.max(T,A,L),I=Math.min(T,A,L);E>.9&&I<.1&&(T<.2&&(c[w+0]+=1),A<.2&&(c[w+2]+=1),L<.2&&(c[w+4]+=1))}}function y(w){o.push(w.x,w.y,w.z)}function g(w,T){const A=w*3;T.x=e[A+0],T.y=e[A+1],T.z=e[A+2]}function _(){const w=new Y,T=new Y,A=new Y,L=new Y,E=new Xe,I=new Xe,k=new Xe;for(let C=0,R=0;C<o.length;C+=9,R+=6){w.set(o[C+0],o[C+1],o[C+2]),T.set(o[C+3],o[C+4],o[C+5]),A.set(o[C+6],o[C+7],o[C+8]),E.set(c[R+0],c[R+1]),I.set(c[R+2],c[R+3]),k.set(c[R+4],c[R+5]),L.copy(w).add(T).add(A).divideScalar(3);const N=b(L);M(E,R+0,w,N),M(I,R+2,T,N),M(k,R+4,A,N)}}function M(w,T,A,L){L<0&&w.x===1&&(c[T]=w.x-1),A.x===0&&A.z===0&&(c[T]=L/2/Math.PI+.5)}function b(w){return Math.atan2(w.z,-w.x)}function v(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new V0(e.vertices,e.indices,e.radius,e.details)}}class wr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,s=this.getPoint(0),o=0;t.push(0);for(let c=1;c<=e;c++)r=this.getPoint(c/e),o+=r.distanceTo(s),t.push(o),s=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const r=this.getLengths();let s=0;const o=r.length;let c;t?c=t:c=e*r[o-1];let u=0,d=o-1,h;for(;u<=d;)if(s=Math.floor(u+(d-u)/2),h=r[s]-c,h<0)u=s+1;else if(h>0)d=s-1;else{d=s;break}if(s=d,r[s]===c)return s/(o-1);const m=r[s],y=r[s+1]-m,g=(c-m)/y;return(s+g)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);const c=this.getPoint(s),u=this.getPoint(o),d=t||(c.isVector2?new Xe:new Y);return d.copy(u).sub(c).normalize(),d}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){const r=new Y,s=[],o=[],c=[],u=new Y,d=new Xt;for(let g=0;g<=e;g++){const _=g/e;s[g]=this.getTangentAt(_,new Y)}o[0]=new Y,c[0]=new Y;let h=Number.MAX_VALUE;const m=Math.abs(s[0].x),p=Math.abs(s[0].y),y=Math.abs(s[0].z);m<=h&&(h=m,r.set(1,0,0)),p<=h&&(h=p,r.set(0,1,0)),y<=h&&r.set(0,0,1),u.crossVectors(s[0],r).normalize(),o[0].crossVectors(s[0],u),c[0].crossVectors(s[0],o[0]);for(let g=1;g<=e;g++){if(o[g]=o[g-1].clone(),c[g]=c[g-1].clone(),u.crossVectors(s[g-1],s[g]),u.length()>Number.EPSILON){u.normalize();const _=Math.acos(Tt(s[g-1].dot(s[g]),-1,1));o[g].applyMatrix4(d.makeRotationAxis(u,_))}c[g].crossVectors(s[g],o[g])}if(t===!0){let g=Math.acos(Tt(o[0].dot(o[e]),-1,1));g/=e,s[0].dot(u.crossVectors(o[0],o[e]))>0&&(g=-g);for(let _=1;_<=e;_++)o[_].applyMatrix4(d.makeRotationAxis(s[_],g*_)),c[_].crossVectors(s[_],o[_])}return{tangents:s,normals:o,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class H0 extends wr{constructor(e=0,t=0,r=1,s=1,o=0,c=Math.PI*2,u=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=c,this.aClockwise=u,this.aRotation=d}getPoint(e,t=new Xe){const r=t,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const c=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(c?o=0:o=s),this.aClockwise===!0&&!c&&(o===s?o=-s:o=o-s);const u=this.aStartAngle+e*o;let d=this.aX+this.xRadius*Math.cos(u),h=this.aY+this.yRadius*Math.sin(u);if(this.aRotation!==0){const m=Math.cos(this.aRotation),p=Math.sin(this.aRotation),y=d-this.aX,g=h-this.aY;d=y*m-g*p+this.aX,h=y*p+g*m+this.aY}return r.set(d,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ZM extends H0{constructor(e,t,r,s,o,c){super(e,t,r,r,s,o,c),this.isArcCurve=!0,this.type="ArcCurve"}}function G0(){let i=0,e=0,t=0,r=0;function s(o,c,u,d){i=o,e=u,t=-3*o+3*c-2*u-d,r=2*o-2*c+u+d}return{initCatmullRom:function(o,c,u,d,h){s(c,u,h*(u-o),h*(d-c))},initNonuniformCatmullRom:function(o,c,u,d,h,m,p){let y=(c-o)/h-(u-o)/(h+m)+(u-c)/m,g=(u-c)/m-(d-c)/(m+p)+(d-u)/p;y*=m,g*=m,s(c,u,y,g)},calc:function(o){const c=o*o,u=c*o;return i+e*o+t*c+r*u}}}const Fu=new Y,kh=new G0,Oh=new G0,Bh=new G0;class C3 extends wr{constructor(e=[],t=!1,r="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=s}getPoint(e,t=new Y){const r=t,s=this.points,o=s.length,c=(o-(this.closed?0:1))*e;let u=Math.floor(c),d=c-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/o)+1)*o:d===0&&u===o-1&&(u=o-2,d=1);let h,m;this.closed||u>0?h=s[(u-1)%o]:(Fu.subVectors(s[0],s[1]).add(s[0]),h=Fu);const p=s[u%o],y=s[(u+1)%o];if(this.closed||u+2<o?m=s[(u+2)%o]:(Fu.subVectors(s[o-1],s[o-2]).add(s[o-1]),m=Fu),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let _=Math.pow(h.distanceToSquared(p),g),M=Math.pow(p.distanceToSquared(y),g),b=Math.pow(y.distanceToSquared(m),g);M<1e-4&&(M=1),_<1e-4&&(_=M),b<1e-4&&(b=M),kh.initNonuniformCatmullRom(h.x,p.x,y.x,m.x,_,M,b),Oh.initNonuniformCatmullRom(h.y,p.y,y.y,m.y,_,M,b),Bh.initNonuniformCatmullRom(h.z,p.z,y.z,m.z,_,M,b)}else this.curveType==="catmullrom"&&(kh.initCatmullRom(h.x,p.x,y.x,m.x,this.tension),Oh.initCatmullRom(h.y,p.y,y.y,m.y,this.tension),Bh.initCatmullRom(h.z,p.z,y.z,m.z,this.tension));return r.set(kh.calc(d),Oh.calc(d),Bh.calc(d)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const s=e.points[t];this.points.push(new Y().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Pv(i,e,t,r,s){const o=(r-e)*.5,c=(s-t)*.5,u=i*i,d=i*u;return(2*t-2*r+o+c)*d+(-3*t+3*r-2*o-c)*u+o*i+t}function JM(i,e){const t=1-i;return t*t*e}function KM(i,e){return 2*(1-i)*i*e}function QM(i,e){return i*i*e}function zl(i,e,t,r){return JM(i,e)+KM(i,t)+QM(i,r)}function ew(i,e){const t=1-i;return t*t*t*e}function tw(i,e){const t=1-i;return 3*t*t*i*e}function nw(i,e){return 3*(1-i)*i*i*e}function iw(i,e){return i*i*i*e}function kl(i,e,t,r,s){return ew(i,e)+tw(i,t)+nw(i,r)+iw(i,s)}class R3 extends wr{constructor(e=new Xe,t=new Xe,r=new Xe,s=new Xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=s}getPoint(e,t=new Xe){const r=t,s=this.v0,o=this.v1,c=this.v2,u=this.v3;return r.set(kl(e,s.x,o.x,c.x,u.x),kl(e,s.y,o.y,c.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Da extends wr{constructor(e=new Y,t=new Y,r=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=s}getPoint(e,t=new Y){const r=t,s=this.v0,o=this.v1,c=this.v2,u=this.v3;return r.set(kl(e,s.x,o.x,c.x,u.x),kl(e,s.y,o.y,c.y,u.y),kl(e,s.z,o.z,c.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class P3 extends wr{constructor(e=new Xe,t=new Xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Xe){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rw extends wr{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class L3 extends wr{constructor(e=new Xe,t=new Xe,r=new Xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Xe){const r=t,s=this.v0,o=this.v1,c=this.v2;return r.set(zl(e,s.x,o.x,c.x),zl(e,s.y,o.y,c.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class I3 extends wr{constructor(e=new Y,t=new Y,r=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Y){const r=t,s=this.v0,o=this.v1,c=this.v2;return r.set(zl(e,s.x,o.x,c.x),zl(e,s.y,o.y,c.y),zl(e,s.z,o.z,c.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class N3 extends wr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Xe){const r=t,s=this.points,o=(s.length-1)*e,c=Math.floor(o),u=o-c,d=s[c===0?c:c-1],h=s[c],m=s[c>s.length-2?s.length-1:c+1],p=s[c>s.length-3?s.length-1:c+2];return r.set(Pv(u,d.x,h.x,m.x,p.x),Pv(u,d.y,h.y,m.y,p.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const s=e.points[t];this.points.push(new Xe().fromArray(s))}return this}}var lf=Object.freeze({__proto__:null,ArcCurve:ZM,CatmullRomCurve3:C3,CubicBezierCurve:R3,CubicBezierCurve3:Da,EllipseCurve:H0,LineCurve:P3,LineCurve3:rw,QuadraticBezierCurve:L3,QuadraticBezierCurve3:I3,SplineCurve:N3});class aw extends wr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lf[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=r){const c=s[o]-r,u=this.curves[o],d=u.getLength(),h=d===0?0:1-c/d;return u.getPointAt(h,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,s=this.curves.length;r<s;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let s=0,o=this.curves;s<o.length;s++){const c=o[s],u=c.isEllipseCurve?e*2:c.isLineCurve||c.isLineCurve3?1:c.isSplineCurve?e*c.points.length:e,d=c.getPoints(u);for(let h=0;h<d.length;h++){const m=d[h];r&&r.equals(m)||(t.push(m),r=m)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const s=e.curves[t];this.curves.push(new lf[s.type]().fromJSON(s))}return this}}class s0 extends aw{constructor(e){super(),this.type="Path",this.currentPoint=new Xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new P3(this.currentPoint.clone(),new Xe(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,s){const o=new L3(this.currentPoint.clone(),new Xe(e,t),new Xe(r,s));return this.curves.push(o),this.currentPoint.set(r,s),this}bezierCurveTo(e,t,r,s,o,c){const u=new R3(this.currentPoint.clone(),new Xe(e,t),new Xe(r,s),new Xe(o,c));return this.curves.push(u),this.currentPoint.set(o,c),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new N3(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,s,o,c){const u=this.currentPoint.x,d=this.currentPoint.y;return this.absarc(e+u,t+d,r,s,o,c),this}absarc(e,t,r,s,o,c){return this.absellipse(e,t,r,r,s,o,c),this}ellipse(e,t,r,s,o,c,u,d){const h=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+h,t+m,r,s,o,c,u,d),this}absellipse(e,t,r,s,o,c,u,d){const h=new H0(e,t,r,s,o,c,u,d);if(this.curves.length>0){const p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);const m=h.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class cf extends s0{constructor(e){super(e),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let r=0,s=this.holes.length;r<s;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const s=e.holes[t];this.holes.push(new s0().fromJSON(s))}return this}}function sw(i,e,t=2){const r=e&&e.length,s=r?e[0]*t:i.length;let o=D3(i,0,s,t,!0);const c=[];if(!o||o.next===o.prev)return c;let u,d,h;if(r&&(o=fw(i,e,o,t)),i.length>80*t){u=i[0],d=i[1];let m=u,p=d;for(let y=t;y<s;y+=t){const g=i[y],_=i[y+1];g<u&&(u=g),_<d&&(d=_),g>m&&(m=g),_>p&&(p=_)}h=Math.max(m-u,p-d),h=h!==0?32767/h:0}return Kl(o,c,t,u,d,h,0),c}function D3(i,e,t,r,s){let o;if(s===Sw(i,e,t,r)>0)for(let c=e;c<t;c+=r)o=Lv(c/r|0,i[c],i[c+1],o);else for(let c=t-r;c>=e;c-=r)o=Lv(c/r|0,i[c],i[c+1],o);return o&&Po(o,o.next)&&(ec(o),o=o.next),o}function xs(i,e){if(!i)return i;e||(e=i);let t=i,r;do if(r=!1,!t.steiner&&(Po(t,t.next)||fn(t.prev,t,t.next)===0)){if(ec(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function Kl(i,e,t,r,s,o,c){if(!i)return;!c&&o&&gw(i,r,s,o);let u=i;for(;i.prev!==i.next;){const d=i.prev,h=i.next;if(o?lw(i,r,s,o):ow(i)){e.push(d.i,i.i,h.i),ec(i),i=h.next,u=h.next;continue}if(i=h,i===u){c?c===1?(i=cw(xs(i),e),Kl(i,e,t,r,s,o,2)):c===2&&uw(i,e,t,r,s,o):Kl(xs(i),e,t,r,s,o,1);break}}}function ow(i){const e=i.prev,t=i,r=i.next;if(fn(e,t,r)>=0)return!1;const s=e.x,o=t.x,c=r.x,u=e.y,d=t.y,h=r.y,m=Math.min(s,o,c),p=Math.min(u,d,h),y=Math.max(s,o,c),g=Math.max(u,d,h);let _=r.next;for(;_!==e;){if(_.x>=m&&_.x<=y&&_.y>=p&&_.y<=g&&Ll(s,u,o,d,c,h,_.x,_.y)&&fn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function lw(i,e,t,r){const s=i.prev,o=i,c=i.next;if(fn(s,o,c)>=0)return!1;const u=s.x,d=o.x,h=c.x,m=s.y,p=o.y,y=c.y,g=Math.min(u,d,h),_=Math.min(m,p,y),M=Math.max(u,d,h),b=Math.max(m,p,y),v=o0(g,_,e,t,r),w=o0(M,b,e,t,r);let T=i.prevZ,A=i.nextZ;for(;T&&T.z>=v&&A&&A.z<=w;){if(T.x>=g&&T.x<=M&&T.y>=_&&T.y<=b&&T!==s&&T!==c&&Ll(u,m,d,p,h,y,T.x,T.y)&&fn(T.prev,T,T.next)>=0||(T=T.prevZ,A.x>=g&&A.x<=M&&A.y>=_&&A.y<=b&&A!==s&&A!==c&&Ll(u,m,d,p,h,y,A.x,A.y)&&fn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;T&&T.z>=v;){if(T.x>=g&&T.x<=M&&T.y>=_&&T.y<=b&&T!==s&&T!==c&&Ll(u,m,d,p,h,y,T.x,T.y)&&fn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;A&&A.z<=w;){if(A.x>=g&&A.x<=M&&A.y>=_&&A.y<=b&&A!==s&&A!==c&&Ll(u,m,d,p,h,y,A.x,A.y)&&fn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function cw(i,e){let t=i;do{const r=t.prev,s=t.next.next;!Po(r,s)&&U3(r,t,t.next,s)&&Ql(r,s)&&Ql(s,r)&&(e.push(r.i,t.i,s.i),ec(t),ec(t.next),t=i=s),t=t.next}while(t!==i);return xs(t)}function uw(i,e,t,r,s,o){let c=i;do{let u=c.next.next;for(;u!==c.prev;){if(c.i!==u.i&&yw(c,u)){let d=z3(c,u);c=xs(c,c.next),d=xs(d,d.next),Kl(c,e,t,r,s,o,0),Kl(d,e,t,r,s,o,0);return}u=u.next}c=c.next}while(c!==i)}function fw(i,e,t,r){const s=[];for(let o=0,c=e.length;o<c;o++){const u=e[o]*r,d=o<c-1?e[o+1]*r:i.length,h=D3(i,u,d,r,!1);h===h.next&&(h.steiner=!0),s.push(vw(h))}s.sort(dw);for(let o=0;o<s.length;o++)t=hw(s[o],t);return t}function dw(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const r=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=r-s}return t}function hw(i,e){const t=pw(i,e);if(!t)return e;const r=z3(t,i);return xs(r,r.next),xs(t,t.next)}function pw(i,e){let t=e;const r=i.x,s=i.y;let o=-1/0,c;if(Po(i,t))return t;do{if(Po(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>o&&(o=p,c=t.x<t.next.x?t:t.next,p===r))return c}t=t.next}while(t!==e);if(!c)return null;const u=c,d=c.x,h=c.y;let m=1/0;t=c;do{if(r>=t.x&&t.x>=d&&r!==t.x&&F3(s<h?r:o,s,d,h,s<h?o:r,s,t.x,t.y)){const p=Math.abs(s-t.y)/(r-t.x);Ql(t,i)&&(p<m||p===m&&(t.x>c.x||t.x===c.x&&mw(c,t)))&&(c=t,m=p)}t=t.next}while(t!==u);return c}function mw(i,e){return fn(i.prev,i,e.prev)<0&&fn(e.next,i,i.next)<0}function gw(i,e,t,r){let s=i;do s.z===0&&(s.z=o0(s.x,s.y,e,t,r)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xw(s)}function xw(i){let e,t=1;do{let r=i,s;i=null;let o=null;for(e=0;r;){e++;let c=r,u=0;for(let h=0;h<t&&(u++,c=c.nextZ,!!c);h++);let d=t;for(;u>0||d>0&&c;)u!==0&&(d===0||!c||r.z<=c.z)?(s=r,r=r.nextZ,u--):(s=c,c=c.nextZ,d--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;r=c}o.nextZ=null,t*=2}while(e>1);return i}function o0(i,e,t,r,s){return i=(i-t)*s|0,e=(e-r)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function vw(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function F3(i,e,t,r,s,o,c,u){return(s-c)*(e-u)>=(i-c)*(o-u)&&(i-c)*(r-u)>=(t-c)*(e-u)&&(t-c)*(o-u)>=(s-c)*(r-u)}function Ll(i,e,t,r,s,o,c,u){return!(i===c&&e===u)&&F3(i,e,t,r,s,o,c,u)}function yw(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!bw(i,e)&&(Ql(i,e)&&Ql(e,i)&&_w(i,e)&&(fn(i.prev,i,e.prev)||fn(i,e.prev,e))||Po(i,e)&&fn(i.prev,i,i.next)>0&&fn(e.prev,e,e.next)>0)}function fn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Po(i,e){return i.x===e.x&&i.y===e.y}function U3(i,e,t,r){const s=zu(fn(i,e,t)),o=zu(fn(i,e,r)),c=zu(fn(t,r,i)),u=zu(fn(t,r,e));return!!(s!==o&&c!==u||s===0&&Uu(i,t,e)||o===0&&Uu(i,r,e)||c===0&&Uu(t,i,r)||u===0&&Uu(t,e,r))}function Uu(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function zu(i){return i>0?1:i<0?-1:0}function bw(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&U3(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ql(i,e){return fn(i.prev,i,i.next)<0?fn(i,e,i.next)>=0&&fn(i,i.prev,e)>=0:fn(i,e,i.prev)<0||fn(i,i.next,e)<0}function _w(i,e){let t=i,r=!1;const s=(i.x+e.x)/2,o=(i.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==i);return r}function z3(i,e){const t=l0(i.i,i.x,i.y),r=l0(e.i,e.x,e.y),s=i.next,o=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,r.next=t,t.prev=r,o.next=r,r.prev=o,r}function Lv(i,e,t,r){const s=l0(i,e,t);return r?(s.next=r.next,s.prev=r,r.next.prev=s,r.next=s):(s.prev=s,s.next=s),s}function ec(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function l0(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sw(i,e,t,r){let s=0;for(let o=e,c=t-r;o<t;o+=r)s+=(i[c]-i[o])*(i[o+1]+i[c+1]),c=o;return s}class Mw{static triangulate(e,t,r=2){return sw(e,t,r)}}class Zr{static area(e){const t=e.length;let r=0;for(let s=t-1,o=0;o<t;s=o++)r+=e[s].x*e[o].y-e[o].x*e[s].y;return r*.5}static isClockWise(e){return Zr.area(e)<0}static triangulateShape(e,t){const r=[],s=[],o=[];Iv(e),Nv(r,e);let c=e.length;t.forEach(Iv);for(let d=0;d<t.length;d++)s.push(c),c+=t[d].length,Nv(r,t[d]);const u=Mw.triangulate(r,s);for(let d=0;d<u.length;d+=3)o.push(u.slice(d,d+3));return o}}function Iv(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nv(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class W0 extends vt{constructor(e=new cf([new Xe(.5,.5),new Xe(-.5,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const r=this,s=[],o=[];for(let u=0,d=e.length;u<d;u++){const h=e[u];c(h)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(o,2)),this.computeVertexNormals();function c(u){const d=[],h=t.curveSegments!==void 0?t.curveSegments:12,m=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1;let y=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:g-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,b=t.bevelSegments!==void 0?t.bevelSegments:3;const v=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:ww;let T,A=!1,L,E,I,k;v&&(T=v.getSpacedPoints(m),A=!0,y=!1,L=v.computeFrenetFrames(m,!1),E=new Y,I=new Y,k=new Y),y||(b=0,g=0,_=0,M=0);const C=u.extractPoints(h);let R=C.shape;const N=C.holes;if(!Zr.isClockWise(R)){R=R.reverse();for(let ve=0,U=N.length;ve<U;ve++){const ce=N[ve];Zr.isClockWise(ce)&&(N[ve]=ce.reverse())}}function H(ve){const ce=10000000000000001e-36;let re=ve[0];for(let ae=1;ae<=ve.length;ae++){const he=ae%ve.length,Le=ve[he],pe=Le.x-re.x,Pe=Le.y-re.y,F=pe*pe+Pe*Pe,P=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(re.x),Math.abs(re.y)),Z=ce*P*P;if(F<=Z){ve.splice(he,1),ae--;continue}re=Le}}H(R),N.forEach(H);const G=N.length,W=R;for(let ve=0;ve<G;ve++){const U=N[ve];R=R.concat(U)}function K(ve,U,ce){return U||un("ExtrudeGeometry: vec does not exist"),ve.clone().addScaledVector(U,ce)}const Q=R.length;function te(ve,U,ce){let re,ae,he;const Le=ve.x-U.x,pe=ve.y-U.y,Pe=ce.x-ve.x,F=ce.y-ve.y,P=Le*Le+pe*pe,Z=Le*F-pe*Pe;if(Math.abs(Z)>Number.EPSILON){const oe=Math.sqrt(P),Se=Math.sqrt(Pe*Pe+F*F),be=U.x-pe/oe,Je=U.y+Le/oe,Ve=ce.x-F/Se,et=ce.y+Pe/Se,_e=((Ve-be)*F-(et-Je)*Pe)/(Le*F-pe*Pe);re=be+Le*_e-ve.x,ae=Je+pe*_e-ve.y;const le=re*re+ae*ae;if(le<=2)return new Xe(re,ae);he=Math.sqrt(le/2)}else{let oe=!1;Le>Number.EPSILON?Pe>Number.EPSILON&&(oe=!0):Le<-Number.EPSILON?Pe<-Number.EPSILON&&(oe=!0):Math.sign(pe)===Math.sign(F)&&(oe=!0),oe?(re=-pe,ae=Le,he=Math.sqrt(P)):(re=Le,ae=pe,he=Math.sqrt(P/2))}return new Xe(re/he,ae/he)}const se=[];for(let ve=0,U=W.length,ce=U-1,re=ve+1;ve<U;ve++,ce++,re++)ce===U&&(ce=0),re===U&&(re=0),se[ve]=te(W[ve],W[ce],W[re]);const $=[];let B,J=se.concat();for(let ve=0,U=G;ve<U;ve++){const ce=N[ve];B=[];for(let re=0,ae=ce.length,he=ae-1,Le=re+1;re<ae;re++,he++,Le++)he===ae&&(he=0),Le===ae&&(Le=0),B[re]=te(ce[re],ce[he],ce[Le]);$.push(B),J=J.concat(B)}let ie;if(b===0)ie=Zr.triangulateShape(W,N);else{const ve=[],U=[];for(let ce=0;ce<b;ce++){const re=ce/b,ae=g*Math.cos(re*Math.PI/2),he=_*Math.sin(re*Math.PI/2)+M;for(let Le=0,pe=W.length;Le<pe;Le++){const Pe=K(W[Le],se[Le],he);xe(Pe.x,Pe.y,-ae),re===0&&ve.push(Pe)}for(let Le=0,pe=G;Le<pe;Le++){const Pe=N[Le];B=$[Le];const F=[];for(let P=0,Z=Pe.length;P<Z;P++){const oe=K(Pe[P],B[P],he);xe(oe.x,oe.y,-ae),re===0&&F.push(oe)}re===0&&U.push(F)}}ie=Zr.triangulateShape(ve,U)}const ne=ie.length,fe=_+M;for(let ve=0;ve<Q;ve++){const U=y?K(R[ve],J[ve],fe):R[ve];A?(I.copy(L.normals[0]).multiplyScalar(U.x),E.copy(L.binormals[0]).multiplyScalar(U.y),k.copy(T[0]).add(I).add(E),xe(k.x,k.y,k.z)):xe(U.x,U.y,0)}for(let ve=1;ve<=m;ve++)for(let U=0;U<Q;U++){const ce=y?K(R[U],J[U],fe):R[U];A?(I.copy(L.normals[ve]).multiplyScalar(ce.x),E.copy(L.binormals[ve]).multiplyScalar(ce.y),k.copy(T[ve]).add(I).add(E),xe(k.x,k.y,k.z)):xe(ce.x,ce.y,p/m*ve)}for(let ve=b-1;ve>=0;ve--){const U=ve/b,ce=g*Math.cos(U*Math.PI/2),re=_*Math.sin(U*Math.PI/2)+M;for(let ae=0,he=W.length;ae<he;ae++){const Le=K(W[ae],se[ae],re);xe(Le.x,Le.y,p+ce)}for(let ae=0,he=N.length;ae<he;ae++){const Le=N[ae];B=$[ae];for(let pe=0,Pe=Le.length;pe<Pe;pe++){const F=K(Le[pe],B[pe],re);A?xe(F.x,F.y+T[m-1].y,T[m-1].x+ce):xe(F.x,F.y,p+ce)}}}X(),j();function X(){const ve=s.length/3;if(y){let U=0,ce=Q*U;for(let re=0;re<ne;re++){const ae=ie[re];Ee(ae[2]+ce,ae[1]+ce,ae[0]+ce)}U=m+b*2,ce=Q*U;for(let re=0;re<ne;re++){const ae=ie[re];Ee(ae[0]+ce,ae[1]+ce,ae[2]+ce)}}else{for(let U=0;U<ne;U++){const ce=ie[U];Ee(ce[2],ce[1],ce[0])}for(let U=0;U<ne;U++){const ce=ie[U];Ee(ce[0]+Q*m,ce[1]+Q*m,ce[2]+Q*m)}}r.addGroup(ve,s.length/3-ve,0)}function j(){const ve=s.length/3;let U=0;de(W,U),U+=W.length;for(let ce=0,re=N.length;ce<re;ce++){const ae=N[ce];de(ae,U),U+=ae.length}r.addGroup(ve,s.length/3-ve,1)}function de(ve,U){let ce=ve.length;for(;--ce>=0;){const re=ce;let ae=ce-1;ae<0&&(ae=ve.length-1);for(let he=0,Le=m+b*2;he<Le;he++){const pe=Q*he,Pe=Q*(he+1),F=U+re+pe,P=U+ae+pe,Z=U+ae+Pe,oe=U+re+Pe;De(F,P,Z,oe)}}}function xe(ve,U,ce){d.push(ve),d.push(U),d.push(ce)}function Ee(ve,U,ce){Ne(ve),Ne(U),Ne(ce);const re=s.length/3,ae=w.generateTopUV(r,s,re-3,re-2,re-1);Te(ae[0]),Te(ae[1]),Te(ae[2])}function De(ve,U,ce,re){Ne(ve),Ne(U),Ne(re),Ne(U),Ne(ce),Ne(re);const ae=s.length/3,he=w.generateSideWallUV(r,s,ae-6,ae-3,ae-2,ae-1);Te(he[0]),Te(he[1]),Te(he[3]),Te(he[1]),Te(he[2]),Te(he[3])}function Ne(ve){s.push(d[ve*3+0]),s.push(d[ve*3+1]),s.push(d[ve*3+2])}function Te(ve){o.push(ve.x),o.push(ve.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,r=this.parameters.options;return Ew(t,r,e)}static fromJSON(e,t){const r=[];for(let o=0,c=e.shapes.length;o<c;o++){const u=t[e.shapes[o]];r.push(u)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new lf[s.type]().fromJSON(s)),new W0(r,e.options)}}const ww={generateTopUV:function(i,e,t,r,s){const o=e[t*3],c=e[t*3+1],u=e[r*3],d=e[r*3+1],h=e[s*3],m=e[s*3+1];return[new Xe(o,c),new Xe(u,d),new Xe(h,m)]},generateSideWallUV:function(i,e,t,r,s,o){const c=e[t*3],u=e[t*3+1],d=e[t*3+2],h=e[r*3],m=e[r*3+1],p=e[r*3+2],y=e[s*3],g=e[s*3+1],_=e[s*3+2],M=e[o*3],b=e[o*3+1],v=e[o*3+2];return Math.abs(u-m)<Math.abs(c-h)?[new Xe(c,1-d),new Xe(h,1-p),new Xe(y,1-_),new Xe(M,1-v)]:[new Xe(u,1-d),new Xe(m,1-p),new Xe(g,1-_),new Xe(b,1-v)]}};function Ew(i,e,t){if(t.shapes=[],Array.isArray(i))for(let r=0,s=i.length;r<s;r++){const o=i[r];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Tf extends V0{constructor(e=1,t=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Tf(e.radius,e.detail)}}class ta extends vt{constructor(e=1,t=1,r=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:s};const o=e/2,c=t/2,u=Math.floor(r),d=Math.floor(s),h=u+1,m=d+1,p=e/u,y=t/d,g=[],_=[],M=[],b=[];for(let v=0;v<m;v++){const w=v*y-c;for(let T=0;T<h;T++){const A=T*p-o;_.push(A,-w,0),M.push(0,0,1),b.push(T/u),b.push(1-v/d)}}for(let v=0;v<d;v++)for(let w=0;w<u;w++){const T=w+h*v,A=w+h*(v+1),L=w+1+h*(v+1),E=w+1+h*v;g.push(T,A,E),g.push(A,L,E)}this.setIndex(g),this.setAttribute("position",new Ze(_,3)),this.setAttribute("normal",new Ze(M,3)),this.setAttribute("uv",new Ze(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.width,e.height,e.widthSegments,e.heightSegments)}}class X0 extends vt{constructor(e=new cf([new Xe(0,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const r=[],s=[],o=[],c=[];let u=0,d=0;if(Array.isArray(e)===!1)h(e);else for(let m=0;m<e.length;m++)h(e[m]),this.addGroup(u,d,m),u+=d,d=0;this.setIndex(r),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(c,2));function h(m){const p=s.length/3,y=m.extractPoints(t);let g=y.shape;const _=y.holes;Zr.isClockWise(g)===!1&&(g=g.reverse());for(let b=0,v=_.length;b<v;b++){const w=_[b];Zr.isClockWise(w)===!0&&(_[b]=w.reverse())}const M=Zr.triangulateShape(g,_);for(let b=0,v=_.length;b<v;b++){const w=_[b];g=g.concat(w)}for(let b=0,v=g.length;b<v;b++){const w=g[b];s.push(w.x,w.y,0),o.push(0,0,1),c.push(w.x,w.y)}for(let b=0,v=M.length;b<v;b++){const w=M[b],T=w[0]+p,A=w[1]+p,L=w[2]+p;r.push(T,A,L),d+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Tw(t,e)}static fromJSON(e,t){const r=[];for(let s=0,o=e.shapes.length;s<o;s++){const c=t[e.shapes[s]];r.push(c)}return new X0(r,e.curveSegments)}}function Tw(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,r=i.length;t<r;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class La extends vt{constructor(e=1,t=32,r=16,s=0,o=Math.PI*2,c=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:s,phiLength:o,thetaStart:c,thetaLength:u},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const d=Math.min(c+u,Math.PI);let h=0;const m=[],p=new Y,y=new Y,g=[],_=[],M=[],b=[];for(let v=0;v<=r;v++){const w=[],T=v/r;let A=0;v===0&&c===0?A=.5/t:v===r&&d===Math.PI&&(A=-.5/t);for(let L=0;L<=t;L++){const E=L/t;p.x=-e*Math.cos(s+E*o)*Math.sin(c+T*u),p.y=e*Math.cos(c+T*u),p.z=e*Math.sin(s+E*o)*Math.sin(c+T*u),_.push(p.x,p.y,p.z),y.copy(p).normalize(),M.push(y.x,y.y,y.z),b.push(E+A,1-T),w.push(h++)}m.push(w)}for(let v=0;v<r;v++)for(let w=0;w<t;w++){const T=m[v][w+1],A=m[v][w],L=m[v+1][w],E=m[v+1][w+1];(v!==0||c>0)&&g.push(T,A,E),(v!==r-1||d<Math.PI)&&g.push(A,L,E)}this.setIndex(g),this.setAttribute("position",new Ze(_,3)),this.setAttribute("normal",new Ze(M,3)),this.setAttribute("uv",new Ze(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new La(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class q0 extends vt{constructor(e=1,t=.4,r=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:s,arc:o},r=Math.floor(r),s=Math.floor(s);const c=[],u=[],d=[],h=[],m=new Y,p=new Y,y=new Y;for(let g=0;g<=r;g++)for(let _=0;_<=s;_++){const M=_/s*o,b=g/r*Math.PI*2;p.x=(e+t*Math.cos(b))*Math.cos(M),p.y=(e+t*Math.cos(b))*Math.sin(M),p.z=t*Math.sin(b),u.push(p.x,p.y,p.z),m.x=e*Math.cos(M),m.y=e*Math.sin(M),y.subVectors(p,m).normalize(),d.push(y.x,y.y,y.z),h.push(_/s),h.push(g/r)}for(let g=1;g<=r;g++)for(let _=1;_<=s;_++){const M=(s+1)*g+_-1,b=(s+1)*(g-1)+_-1,v=(s+1)*(g-1)+_,w=(s+1)*g+_;c.push(M,b,w),c.push(b,v,w)}this.setIndex(c),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new q0(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Y0 extends vt{constructor(e=new I3(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),t=64,r=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:r,radialSegments:s,closed:o};const c=e.computeFrenetFrames(t,o);this.tangents=c.tangents,this.normals=c.normals,this.binormals=c.binormals;const u=new Y,d=new Y,h=new Xe;let m=new Y;const p=[],y=[],g=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(y,3)),this.setAttribute("uv",new Ze(g,2));function M(){for(let T=0;T<t;T++)b(T);b(o===!1?t:0),w(),v()}function b(T){m=e.getPointAt(T/t,m);const A=c.normals[T],L=c.binormals[T];for(let E=0;E<=s;E++){const I=E/s*Math.PI*2,k=Math.sin(I),C=-Math.cos(I);d.x=C*A.x+k*L.x,d.y=C*A.y+k*L.y,d.z=C*A.z+k*L.z,d.normalize(),y.push(d.x,d.y,d.z),u.x=m.x+r*d.x,u.y=m.y+r*d.y,u.z=m.z+r*d.z,p.push(u.x,u.y,u.z)}}function v(){for(let T=1;T<=t;T++)for(let A=1;A<=s;A++){const L=(s+1)*(T-1)+(A-1),E=(s+1)*T+(A-1),I=(s+1)*T+A,k=(s+1)*(T-1)+A;_.push(L,E,k),_.push(E,I,k)}}function w(){for(let T=0;T<=t;T++)for(let A=0;A<=s;A++)h.x=T/t,h.y=A/s,g.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Y0(new lf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Aw extends Ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=h3,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Cw extends Ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Rw extends Ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class k3 extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Pw extends k3{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Vh=new Xt,Dv=new Y,Fv=new Y;class Lw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=er,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new B0,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;Dv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dv),Fv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fv),t.updateMatrixWorld(),Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class cc extends S3{constructor(e=-1,t=1,r=1,s=-1,o=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=s,this.near=o,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,s,o,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=r-e,c=r+e,u=s+t,d=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,c=o+h*this.view.width,u-=m*this.view.offsetY,d=u-m*this.view.height}this.projectionMatrix.makeOrthographic(o,c,u,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Iw extends Lw{constructor(){super(new cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Uv extends k3{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Iw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Nw extends Oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Dw{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const zv=new Xt;class Fw{constructor(e,t,r=0,s=1/0){this.ray=new Ef(e,t),this.near=r,this.far=s,this.camera=null,this.layers=new Zl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):un("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zv),this}intersectObject(e,t=!0,r=[]){return c0(e,this,r,t),r.sort(kv),r}intersectObjects(e,t=!0,r=[]){for(let s=0,o=e.length;s<o;s++)c0(e[s],this,r,t);return r.sort(kv),r}}function kv(i,e){return i.distance-e.distance}function c0(i,e,t,r){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&r===!0){const o=i.children;for(let c=0,u=o.length;c<u;c++)c0(o[c],e,t,!0)}}function Ov(i,e,t,r){const s=Uw(r);switch(t){case f3:return i*e;case N0:return i*e/s.components*s.byteLength;case D0:return i*e/s.components*s.byteLength;case F0:return i*e*2/s.components*s.byteLength;case U0:return i*e*2/s.components*s.byteLength;case d3:return i*e*3/s.components*s.byteLength;case Vi:return i*e*4/s.components*s.byteLength;case z0:return i*e*4/s.components*s.byteLength;case Xu:case qu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yu:case ju:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pp:case Ip:return Math.max(i,16)*Math.max(e,8)/4;case Rp:case Lp:return Math.max(i,8)*Math.max(e,8)/2;case Np:case Dp:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fp:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Up:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zp:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case kp:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Op:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bp:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vp:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hp:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gp:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wp:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xp:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qp:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yp:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jp:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $p:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zp:case Jp:case Kp:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qp:case e0:return Math.ceil(i/4)*Math.ceil(e/4)*8;case t0:case n0:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Uw(i){switch(i){case er:case o3:return{byteLength:1,components:1};case Wl:case l3:case Fo:return{byteLength:2,components:1};case L0:case I0:return{byteLength:2,components:4};case ps:case P0:case br:return{byteLength:4,components:1};case c3:case u3:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:A0}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=A0);function O3(){let i=null,e=!1,t=null,r=null;function s(o,c){t(o,c),r=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(r=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function zw(i){const e=new WeakMap;function t(u,d){const h=u.array,m=u.usage,p=h.byteLength,y=i.createBuffer();i.bindBuffer(d,y),i.bufferData(d,h,m),u.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)u.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:y,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:u.version,size:p}}function r(u,d,h){const m=d.array,p=d.updateRanges;if(i.bindBuffer(h,u),p.length===0)i.bufferSubData(h,0,m);else{p.sort((g,_)=>g.start-_.start);let y=0;for(let g=1;g<p.length;g++){const _=p[y],M=p[g];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++y,p[y]=M)}p.length=y+1;for(let g=0,_=p.length;g<_;g++){const M=p[g];i.bufferSubData(h,M.start*m.BYTES_PER_ELEMENT,m,M.start,M.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);const d=e.get(u);d&&(i.deleteBuffer(d.buffer),e.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const m=e.get(u);(!m||m.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const h=e.get(u);if(h===void 0)e.set(u,t(u,d));else if(h.version<u.version){if(h.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,u,d),h.version=u.version}}return{get:s,remove:o,update:c}}var kw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ow=`#ifdef USE_ALPHAHASH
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
#endif`,Bw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ww=`#ifdef USE_AOMAP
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
#endif`,Xw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qw=`#ifdef USE_BATCHING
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
#endif`,Yw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$w=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jw=`#ifdef USE_IRIDESCENCE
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
#endif`,Kw=`#ifdef USE_BUMPMAP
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
#endif`,Qw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,aE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,oE=`#define PI 3.141592653589793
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
} // validated`,lE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cE=`vec3 transformedNormal = objectNormal;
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
#endif`,uE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pE="gl_FragColor = linearToOutputTexel( gl_FragColor );",mE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gE=`#ifdef USE_ENVMAP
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
#endif`,xE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,vE=`#ifdef USE_ENVMAP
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
#endif`,yE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bE=`#ifdef USE_ENVMAP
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
#endif`,_E=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ME=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,EE=`#ifdef USE_GRADIENTMAP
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
}`,TE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,AE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,CE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,RE=`uniform bool receiveShadow;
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
#endif`,PE=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,LE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,IE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,NE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,DE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,FE=`PhysicalMaterial material;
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
#endif`,UE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,zE=`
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
#endif`,kE=`#if defined( RE_IndirectDiffuse )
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
#endif`,OE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,BE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,VE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,XE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,YE=`#if defined( USE_POINTS_UV )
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
#endif`,jE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$E=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ZE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,JE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,KE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QE=`#ifdef USE_MORPHTARGETS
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
#endif`,eT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sT=`#ifdef USE_NORMALMAP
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
#endif`,oT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,bT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_T=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ST=`float getShadowMask() {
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
}`,MT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wT=`#ifdef USE_SKINNING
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
#endif`,ET=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TT=`#ifdef USE_SKINNING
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
#endif`,AT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,CT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,RT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,PT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,LT=`#ifdef USE_TRANSMISSION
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
#endif`,IT=`#ifdef USE_TRANSMISSION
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
#endif`,NT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kT=`uniform sampler2D t2D;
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
}`,OT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BT=`#ifdef ENVMAP_TYPE_CUBE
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
}`,VT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GT=`#include <common>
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
}`,WT=`#if DEPTH_PACKING == 3200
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
}`,XT=`#define DISTANCE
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
}`,qT=`#define DISTANCE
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
}`,YT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$T=`uniform float scale;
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
}`,ZT=`uniform vec3 diffuse;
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
}`,JT=`#include <common>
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
}`,KT=`uniform vec3 diffuse;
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
}`,QT=`#define LAMBERT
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
}`,eA=`#define LAMBERT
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
}`,tA=`#define MATCAP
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
}`,nA=`#define MATCAP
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
}`,iA=`#define NORMAL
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
}`,rA=`#define NORMAL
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
}`,aA=`#define PHONG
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
}`,sA=`#define PHONG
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
}`,oA=`#define STANDARD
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
}`,lA=`#define STANDARD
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
}`,cA=`#define TOON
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
}`,uA=`#define TOON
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
}`,fA=`uniform float size;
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
}`,dA=`uniform vec3 diffuse;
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
}`,hA=`#include <common>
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
}`,pA=`uniform vec3 color;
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
}`,mA=`uniform float rotation;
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
}`,gA=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:kw,alphahash_pars_fragment:Ow,alphamap_fragment:Bw,alphamap_pars_fragment:Vw,alphatest_fragment:Hw,alphatest_pars_fragment:Gw,aomap_fragment:Ww,aomap_pars_fragment:Xw,batching_pars_vertex:qw,batching_vertex:Yw,begin_vertex:jw,beginnormal_vertex:$w,bsdfs:Zw,iridescence_fragment:Jw,bumpmap_pars_fragment:Kw,clipping_planes_fragment:Qw,clipping_planes_pars_fragment:eE,clipping_planes_pars_vertex:tE,clipping_planes_vertex:nE,color_fragment:iE,color_pars_fragment:rE,color_pars_vertex:aE,color_vertex:sE,common:oE,cube_uv_reflection_fragment:lE,defaultnormal_vertex:cE,displacementmap_pars_vertex:uE,displacementmap_vertex:fE,emissivemap_fragment:dE,emissivemap_pars_fragment:hE,colorspace_fragment:pE,colorspace_pars_fragment:mE,envmap_fragment:gE,envmap_common_pars_fragment:xE,envmap_pars_fragment:vE,envmap_pars_vertex:yE,envmap_physical_pars_fragment:PE,envmap_vertex:bE,fog_vertex:_E,fog_pars_vertex:SE,fog_fragment:ME,fog_pars_fragment:wE,gradientmap_pars_fragment:EE,lightmap_pars_fragment:TE,lights_lambert_fragment:AE,lights_lambert_pars_fragment:CE,lights_pars_begin:RE,lights_toon_fragment:LE,lights_toon_pars_fragment:IE,lights_phong_fragment:NE,lights_phong_pars_fragment:DE,lights_physical_fragment:FE,lights_physical_pars_fragment:UE,lights_fragment_begin:zE,lights_fragment_maps:kE,lights_fragment_end:OE,logdepthbuf_fragment:BE,logdepthbuf_pars_fragment:VE,logdepthbuf_pars_vertex:HE,logdepthbuf_vertex:GE,map_fragment:WE,map_pars_fragment:XE,map_particle_fragment:qE,map_particle_pars_fragment:YE,metalnessmap_fragment:jE,metalnessmap_pars_fragment:$E,morphinstance_vertex:ZE,morphcolor_vertex:JE,morphnormal_vertex:KE,morphtarget_pars_vertex:QE,morphtarget_vertex:eT,normal_fragment_begin:tT,normal_fragment_maps:nT,normal_pars_fragment:iT,normal_pars_vertex:rT,normal_vertex:aT,normalmap_pars_fragment:sT,clearcoat_normal_fragment_begin:oT,clearcoat_normal_fragment_maps:lT,clearcoat_pars_fragment:cT,iridescence_pars_fragment:uT,opaque_fragment:fT,packing:dT,premultiplied_alpha_fragment:hT,project_vertex:pT,dithering_fragment:mT,dithering_pars_fragment:gT,roughnessmap_fragment:xT,roughnessmap_pars_fragment:vT,shadowmap_pars_fragment:yT,shadowmap_pars_vertex:bT,shadowmap_vertex:_T,shadowmask_pars_fragment:ST,skinbase_vertex:MT,skinning_pars_vertex:wT,skinning_vertex:ET,skinnormal_vertex:TT,specularmap_fragment:AT,specularmap_pars_fragment:CT,tonemapping_fragment:RT,tonemapping_pars_fragment:PT,transmission_fragment:LT,transmission_pars_fragment:IT,uv_pars_fragment:NT,uv_pars_vertex:DT,uv_vertex:FT,worldpos_vertex:UT,background_vert:zT,background_frag:kT,backgroundCube_vert:OT,backgroundCube_frag:BT,cube_vert:VT,cube_frag:HT,depth_vert:GT,depth_frag:WT,distanceRGBA_vert:XT,distanceRGBA_frag:qT,equirect_vert:YT,equirect_frag:jT,linedashed_vert:$T,linedashed_frag:ZT,meshbasic_vert:JT,meshbasic_frag:KT,meshlambert_vert:QT,meshlambert_frag:eA,meshmatcap_vert:tA,meshmatcap_frag:nA,meshnormal_vert:iA,meshnormal_frag:rA,meshphong_vert:aA,meshphong_frag:sA,meshphysical_vert:oA,meshphysical_frag:lA,meshtoon_vert:cA,meshtoon_frag:uA,points_vert:fA,points_frag:dA,shadow_vert:hA,shadow_frag:pA,sprite_vert:mA,sprite_frag:gA},Ke={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},xr={basic:{uniforms:ri([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:ri([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new St(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:ri([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:ri([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:ri([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new St(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:ri([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:ri([Ke.points,Ke.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:ri([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:ri([Ke.common,Ke.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:ri([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:ri([Ke.sprite,Ke.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:ri([Ke.common,Ke.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:ri([Ke.lights,Ke.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};xr.physical={uniforms:ri([xr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const ku={r:0,b:0,g:0},ns=new Hi,xA=new Xt;function vA(i,e,t,r,s,o,c){const u=new St(0);let d=o===!0?0:1,h,m,p=null,y=0,g=null;function _(T){let A=T.isScene===!0?T.background:null;return A&&A.isTexture&&(A=(T.backgroundBlurriness>0?t:e).get(A)),A}function M(T){let A=!1;const L=_(T);L===null?v(u,d):L&&L.isColor&&(v(L,1),A=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?r.buffers.color.setClear(0,0,0,1,c):E==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,c),(i.autoClear||A)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(T,A){const L=_(A);L&&(L.isCubeTexture||L.mapping===wf)?(m===void 0&&(m=new cn(new Ms(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:Ro(xr.backgroundCube.uniforms),vertexShader:xr.backgroundCube.vertexShader,fragmentShader:xr.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(E,I,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),ns.copy(A.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),m.material.uniforms.envMap.value=L,m.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(xA.makeRotationFromEuler(ns)),m.material.toneMapped=Ot.getTransfer(L.colorSpace)!==Zt,(p!==L||y!==L.version||g!==i.toneMapping)&&(m.material.needsUpdate=!0,p=L,y=L.version,g=i.toneMapping),m.layers.enableAll(),T.unshift(m,m.geometry,m.material,0,0,null)):L&&L.isTexture&&(h===void 0&&(h=new cn(new ta(2,2),new Lt({name:"BackgroundMaterial",uniforms:Ro(xr.background.uniforms),vertexShader:xr.background.vertexShader,fragmentShader:xr.background.fragmentShader,side:Sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=L,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.toneMapped=Ot.getTransfer(L.colorSpace)!==Zt,L.matrixAutoUpdate===!0&&L.updateMatrix(),h.material.uniforms.uvTransform.value.copy(L.matrix),(p!==L||y!==L.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,p=L,y=L.version,g=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null))}function v(T,A){T.getRGB(ku,_3(i)),r.buffers.color.setClear(ku.r,ku.g,ku.b,A,c)}function w(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return u},setClearColor:function(T,A=1){u.set(T),d=A,v(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(T){d=T,v(u,d)},render:M,addToRenderList:b,dispose:w}}function yA(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),r={},s=y(null);let o=s,c=!1;function u(R,N,O,H,G){let W=!1;const K=p(H,O,N);o!==K&&(o=K,h(o.object)),W=g(R,H,O,G),W&&_(R,H,O,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(W||c)&&(c=!1,A(R,N,O,H),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function d(){return i.createVertexArray()}function h(R){return i.bindVertexArray(R)}function m(R){return i.deleteVertexArray(R)}function p(R,N,O){const H=O.wireframe===!0;let G=r[R.id];G===void 0&&(G={},r[R.id]=G);let W=G[N.id];W===void 0&&(W={},G[N.id]=W);let K=W[H];return K===void 0&&(K=y(d()),W[H]=K),K}function y(R){const N=[],O=[],H=[];for(let G=0;G<t;G++)N[G]=0,O[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:H,object:R,attributes:{},index:null}}function g(R,N,O,H){const G=o.attributes,W=N.attributes;let K=0;const Q=O.getAttributes();for(const te in Q)if(Q[te].location>=0){const $=G[te];let B=W[te];if(B===void 0&&(te==="instanceMatrix"&&R.instanceMatrix&&(B=R.instanceMatrix),te==="instanceColor"&&R.instanceColor&&(B=R.instanceColor)),$===void 0||$.attribute!==B||B&&$.data!==B.data)return!0;K++}return o.attributesNum!==K||o.index!==H}function _(R,N,O,H){const G={},W=N.attributes;let K=0;const Q=O.getAttributes();for(const te in Q)if(Q[te].location>=0){let $=W[te];$===void 0&&(te==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),te==="instanceColor"&&R.instanceColor&&($=R.instanceColor));const B={};B.attribute=$,$&&$.data&&(B.data=$.data),G[te]=B,K++}o.attributes=G,o.attributesNum=K,o.index=H}function M(){const R=o.newAttributes;for(let N=0,O=R.length;N<O;N++)R[N]=0}function b(R){v(R,0)}function v(R,N){const O=o.newAttributes,H=o.enabledAttributes,G=o.attributeDivisors;O[R]=1,H[R]===0&&(i.enableVertexAttribArray(R),H[R]=1),G[R]!==N&&(i.vertexAttribDivisor(R,N),G[R]=N)}function w(){const R=o.newAttributes,N=o.enabledAttributes;for(let O=0,H=N.length;O<H;O++)N[O]!==R[O]&&(i.disableVertexAttribArray(O),N[O]=0)}function T(R,N,O,H,G,W,K){K===!0?i.vertexAttribIPointer(R,N,O,G,W):i.vertexAttribPointer(R,N,O,H,G,W)}function A(R,N,O,H){M();const G=H.attributes,W=O.getAttributes(),K=N.defaultAttributeValues;for(const Q in W){const te=W[Q];if(te.location>=0){let se=G[Q];if(se===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(se=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(se=R.instanceColor)),se!==void 0){const $=se.normalized,B=se.itemSize,J=e.get(se);if(J===void 0)continue;const ie=J.buffer,ne=J.type,fe=J.bytesPerElement,X=ne===i.INT||ne===i.UNSIGNED_INT||se.gpuType===P0;if(se.isInterleavedBufferAttribute){const j=se.data,de=j.stride,xe=se.offset;if(j.isInstancedInterleavedBuffer){for(let Ee=0;Ee<te.locationSize;Ee++)v(te.location+Ee,j.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ee=0;Ee<te.locationSize;Ee++)b(te.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Ee=0;Ee<te.locationSize;Ee++)T(te.location+Ee,B/te.locationSize,ne,$,de*fe,(xe+B/te.locationSize*Ee)*fe,X)}else{if(se.isInstancedBufferAttribute){for(let j=0;j<te.locationSize;j++)v(te.location+j,se.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let j=0;j<te.locationSize;j++)b(te.location+j);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let j=0;j<te.locationSize;j++)T(te.location+j,B/te.locationSize,ne,$,B*fe,B/te.locationSize*j*fe,X)}}else if(K!==void 0){const $=K[Q];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(te.location,$);break;case 3:i.vertexAttrib3fv(te.location,$);break;case 4:i.vertexAttrib4fv(te.location,$);break;default:i.vertexAttrib1fv(te.location,$)}}}}w()}function L(){k();for(const R in r){const N=r[R];for(const O in N){const H=N[O];for(const G in H)m(H[G].object),delete H[G];delete N[O]}delete r[R]}}function E(R){if(r[R.id]===void 0)return;const N=r[R.id];for(const O in N){const H=N[O];for(const G in H)m(H[G].object),delete H[G];delete N[O]}delete r[R.id]}function I(R){for(const N in r){const O=r[N];if(O[R.id]===void 0)continue;const H=O[R.id];for(const G in H)m(H[G].object),delete H[G];delete O[R.id]}}function k(){C(),c=!0,o!==s&&(o=s,h(o.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:u,reset:k,resetDefaultState:C,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:M,enableAttribute:b,disableUnusedAttributes:w}}function bA(i,e,t){let r;function s(h){r=h}function o(h,m){i.drawArrays(r,h,m),t.update(m,r,1)}function c(h,m,p){p!==0&&(i.drawArraysInstanced(r,h,m,p),t.update(m,r,p))}function u(h,m,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,m,0,p);let g=0;for(let _=0;_<p;_++)g+=m[_];t.update(g,r,1)}function d(h,m,p,y){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let _=0;_<h.length;_++)c(h[_],m[_],y[_]);else{g.multiDrawArraysInstancedWEBGL(r,h,0,m,0,y,0,p);let _=0;for(let M=0;M<p;M++)_+=m[M]*y[M];t.update(_,r,1)}}this.setMode=s,this.render=o,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function _A(i,e,t,r){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(I){return!(I!==Vi&&r.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(I){const k=I===Fo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==er&&r.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==br&&!k)}function d(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const m=d(h);m!==h&&(mt("WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const p=t.logarithmicDepthBuffer===!0,y=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=_>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:u,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:y,maxTextures:g,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:b,maxAttributes:v,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:A,vertexTextures:L,maxSamples:E}}function SA(i){const e=this;let t=null,r=0,s=!1,o=!1;const c=new rs,u=new bt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(p,y){const g=p.length!==0||y||r!==0||s;return s=y,r=p.length,g},this.beginShadows=function(){o=!0,m(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(p,y){t=m(p,y,0)},this.setState=function(p,y,g){const _=p.clippingPlanes,M=p.clipIntersection,b=p.clipShadows,v=i.get(p);if(!s||_===null||_.length===0||o&&!b)o?m(null):h();else{const w=o?0:r,T=w*4;let A=v.clippingState||null;d.value=A,A=m(_,y,T,g);for(let L=0;L!==T;++L)A[L]=t[L];v.clippingState=A,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(p,y,g,_){const M=p!==null?p.length:0;let b=null;if(M!==0){if(b=d.value,_!==!0||b===null){const v=g+M*4,w=y.matrixWorldInverse;u.getNormalMatrix(w),(b===null||b.length<v)&&(b=new Float32Array(v));for(let T=0,A=g;T!==M;++T,A+=4)c.copy(p[T]).applyMatrix4(w,u),c.normal.toArray(b,A),b[A+3]=c.constant}d.value=b,d.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,b}}function MA(i){let e=new WeakMap;function t(c,u){return u===Ep?c.mapping=Ao:u===Tp&&(c.mapping=Co),c}function r(c){if(c&&c.isTexture){const u=c.mapping;if(u===Ep||u===Tp)if(e.has(c)){const d=e.get(c).texture;return t(d,c.mapping)}else{const d=c.image;if(d&&d.height>0){const h=new HM(d.height);return h.fromEquirectangularTexture(i,c),e.set(c,h),c.addEventListener("dispose",s),t(h.texture,c.mapping)}else return null}}return c}function s(c){const u=c.target;u.removeEventListener("dispose",s);const d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function o(){e=new WeakMap}return{get:r,dispose:o}}const Ra=4,Bv=[.125,.215,.35,.446,.526,.582],os=20,wA=256,bl=new cc,Vv=new St;let Hh=null,Gh=0,Wh=0,Xh=!1;const EA=new Y;class Hv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,r=.1,s=100,o={}){const{size:c=256,position:u=EA}=o;Hh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);const d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,r,s,d,u),t>0&&this._blur(d,0,0,t),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Hh,Gh,Wh),this._renderer.xr.enabled=Xh,e.scissorTest=!1,xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ao||e.mapping===Co?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Bi,minFilter:Bi,generateMipmaps:!1,type:Fo,format:Vi,colorSpace:ms,depthBuffer:!1},s=Gv(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gv(e,t,r);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=TA(o)),this._blurMaterial=CA(o,e,t),this._ggxMaterial=AA(o,e,t)}return s}_compileMaterial(e){const t=new cn(new vt,e);this._renderer.compile(t,bl)}_sceneToCubeUV(e,t,r,s,o){const d=new Oi(90,1,t,r),h=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],p=this._renderer,y=p.autoClear,g=p.toneMapping;p.getClearColor(Vv),p.toneMapping=Qr,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new cn(new Ms,new v3({name:"PMREM.Background",side:pi,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,b=M.material;let v=!1;const w=e.background;w?w.isColor&&(b.color.copy(w),e.background=null,v=!0):(b.color.copy(Vv),v=!0);for(let T=0;T<6;T++){const A=T%3;A===0?(d.up.set(0,h[T],0),d.position.set(o.x,o.y,o.z),d.lookAt(o.x+m[T],o.y,o.z)):A===1?(d.up.set(0,0,h[T]),d.position.set(o.x,o.y,o.z),d.lookAt(o.x,o.y+m[T],o.z)):(d.up.set(0,h[T],0),d.position.set(o.x,o.y,o.z),d.lookAt(o.x,o.y,o.z+m[T]));const L=this._cubeSize;xo(s,A*L,T>2?L:0,L,L),p.setRenderTarget(s),v&&p.render(M,d),p.render(e,d)}p.toneMapping=g,p.autoClear=y,e.background=w}_textureToCubeUV(e,t){const r=this._renderer,s=e.mapping===Ao||e.mapping===Co;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wv());const o=s?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=o;const u=o.uniforms;u.envMap.value=e;const d=this._cubeSize;xo(t,0,0,3*d,2*d),r.setRenderTarget(t),r.render(c,bl)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(e,o-1,o);t.autoClear=r}_applyGGXFilter(e,t,r){const s=this._renderer,o=this._pingPongRenderTarget,c=this._ggxMaterial,u=this._lodMeshes[r];u.material=c;const d=c.uniforms,h=r/(this._lodMeshes.length-1),m=t/(this._lodMeshes.length-1),p=Math.sqrt(h*h-m*m),y=.05+h*.95,g=p*y,{_lodMax:_}=this,M=this._sizeLods[r],b=3*M*(r>_-Ra?r-_+Ra:0),v=4*(this._cubeSize-M);d.envMap.value=e.texture,d.roughness.value=g,d.mipInt.value=_-t,xo(o,b,v,3*M,2*M),s.setRenderTarget(o),s.render(u,bl),d.envMap.value=o.texture,d.roughness.value=0,d.mipInt.value=_-r,xo(e,b,v,3*M,2*M),s.setRenderTarget(e),s.render(u,bl)}_blur(e,t,r,s,o){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,r,s,"latitudinal",o),this._halfBlur(c,e,r,r,s,"longitudinal",o)}_halfBlur(e,t,r,s,o,c,u){const d=this._renderer,h=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&un("blur direction must be either latitudinal or longitudinal!");const m=3,p=this._lodMeshes[s];p.material=h;const y=h.uniforms,g=this._sizeLods[r]-1,_=isFinite(o)?Math.PI/(2*g):2*Math.PI/(2*os-1),M=o/_,b=isFinite(o)?1+Math.floor(m*M):os;b>os&&mt(`sigmaRadians, ${o}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${os}`);const v=[];let w=0;for(let I=0;I<os;++I){const k=I/M,C=Math.exp(-k*k/2);v.push(C),I===0?w+=C:I<b&&(w+=2*C)}for(let I=0;I<v.length;I++)v[I]=v[I]/w;y.envMap.value=e.texture,y.samples.value=b,y.weights.value=v,y.latitudinal.value=c==="latitudinal",u&&(y.poleAxis.value=u);const{_lodMax:T}=this;y.dTheta.value=_,y.mipInt.value=T-r;const A=this._sizeLods[s],L=3*A*(s>T-Ra?s-T+Ra:0),E=4*(this._cubeSize-A);xo(t,L,E,3*A,2*A),d.setRenderTarget(t),d.render(p,bl)}}function TA(i){const e=[],t=[],r=[];let s=i;const o=i-Ra+1+Bv.length;for(let c=0;c<o;c++){const u=Math.pow(2,s);e.push(u);let d=1/u;c>i-Ra?d=Bv[c-i+Ra-1]:c===0&&(d=0),t.push(d);const h=1/(u-2),m=-h,p=1+h,y=[m,m,p,m,p,p,m,m,p,p,m,p],g=6,_=6,M=3,b=2,v=1,w=new Float32Array(M*_*g),T=new Float32Array(b*_*g),A=new Float32Array(v*_*g);for(let E=0;E<g;E++){const I=E%3*2/3-1,k=E>2?0:-1,C=[I,k,0,I+2/3,k,0,I+2/3,k+1,0,I,k,0,I+2/3,k+1,0,I,k+1,0];w.set(C,M*_*E),T.set(y,b*_*E);const R=[E,E,E,E,E,E];A.set(R,v*_*E)}const L=new vt;L.setAttribute("position",new Wn(w,M)),L.setAttribute("uv",new Wn(T,b)),L.setAttribute("faceIndex",new Wn(A,v)),r.push(new cn(L,null)),s>Ra&&s--}return{lodMeshes:r,sizeLods:e,sigmas:t}}function Gv(i,e,t){const r=new gs(i,e,t);return r.texture.mapping=wf,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function xo(i,e,t,r,s){i.viewport.set(e,t,r,s),i.scissor.set(e,t,r,s)}function AA(i,e,t){return new Lt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:wA,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Af(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Kr,depthTest:!1,depthWrite:!1})}function CA(i,e,t){const r=new Float32Array(os),s=new Y(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Af(),fragmentShader:`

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
		`,blending:Kr,depthTest:!1,depthWrite:!1})}function Wv(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Af(),fragmentShader:`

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
		`,blending:Kr,depthTest:!1,depthWrite:!1})}function Xv(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kr,depthTest:!1,depthWrite:!1})}function Af(){return`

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
	`}function RA(i){let e=new WeakMap,t=null;function r(u){if(u&&u.isTexture){const d=u.mapping,h=d===Ep||d===Tp,m=d===Ao||d===Co;if(h||m){let p=e.get(u);const y=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==y)return t===null&&(t=new Hv(i)),p=h?t.fromEquirectangular(u,p):t.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const g=u.image;return h&&g&&g.height>0||m&&g&&s(g)?(t===null&&(t=new Hv(i)),p=h?t.fromEquirectangular(u):t.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",o),p.texture):null}}}return u}function s(u){let d=0;const h=6;for(let m=0;m<h;m++)u[m]!==void 0&&d++;return d===h}function o(u){const d=u.target;d.removeEventListener("dispose",o);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:c}}function PA(i){const e={};function t(r){if(e[r]!==void 0)return e[r];const s=i.getExtension(r);return e[r]=s,s}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const s=t(r);return s===null&&jl("WebGLRenderer: "+r+" extension not supported."),s}}}function LA(i,e,t,r){const s={},o=new WeakMap;function c(p){const y=p.target;y.index!==null&&e.remove(y.index);for(const _ in y.attributes)e.remove(y.attributes[_]);y.removeEventListener("dispose",c),delete s[y.id];const g=o.get(y);g&&(e.remove(g),o.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function u(p,y){return s[y.id]===!0||(y.addEventListener("dispose",c),s[y.id]=!0,t.memory.geometries++),y}function d(p){const y=p.attributes;for(const g in y)e.update(y[g],i.ARRAY_BUFFER)}function h(p){const y=[],g=p.index,_=p.attributes.position;let M=0;if(g!==null){const w=g.array;M=g.version;for(let T=0,A=w.length;T<A;T+=3){const L=w[T+0],E=w[T+1],I=w[T+2];y.push(L,E,E,I,I,L)}}else if(_!==void 0){const w=_.array;M=_.version;for(let T=0,A=w.length/3-1;T<A;T+=3){const L=T+0,E=T+1,I=T+2;y.push(L,E,E,I,I,L)}}else return;const b=new(m3(y)?b3:y3)(y,1);b.version=M;const v=o.get(p);v&&e.remove(v),o.set(p,b)}function m(p){const y=o.get(p);if(y){const g=p.index;g!==null&&y.version<g.version&&h(p)}else h(p);return o.get(p)}return{get:u,update:d,getWireframeAttribute:m}}function IA(i,e,t){let r;function s(y){r=y}let o,c;function u(y){o=y.type,c=y.bytesPerElement}function d(y,g){i.drawElements(r,g,o,y*c),t.update(g,r,1)}function h(y,g,_){_!==0&&(i.drawElementsInstanced(r,g,o,y*c,_),t.update(g,r,_))}function m(y,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,o,y,0,_);let b=0;for(let v=0;v<_;v++)b+=g[v];t.update(b,r,1)}function p(y,g,_,M){if(_===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let v=0;v<y.length;v++)h(y[v]/c,g[v],M[v]);else{b.multiDrawElementsInstancedWEBGL(r,g,0,o,y,0,M,0,_);let v=0;for(let w=0;w<_;w++)v+=g[w]*M[w];t.update(v,r,1)}}this.setMode=s,this.setIndex=u,this.render=d,this.renderInstances=h,this.renderMultiDraw=m,this.renderMultiDrawInstances=p}function NA(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(o,c,u){switch(t.calls++,c){case i.TRIANGLES:t.triangles+=u*(o/3);break;case i.LINES:t.lines+=u*(o/2);break;case i.LINE_STRIP:t.lines+=u*(o-1);break;case i.LINE_LOOP:t.lines+=u*o;break;case i.POINTS:t.points+=u*o;break;default:un("WebGLInfo: Unknown draw mode:",c);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:r}}function DA(i,e,t){const r=new WeakMap,s=new hn;function o(c,u,d){const h=c.morphTargetInfluences,m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,p=m!==void 0?m.length:0;let y=r.get(u);if(y===void 0||y.count!==p){let C=function(){I.dispose(),r.delete(u),u.removeEventListener("dispose",C)};y!==void 0&&y.texture.dispose();const g=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,M=u.morphAttributes.color!==void 0,b=u.morphAttributes.position||[],v=u.morphAttributes.normal||[],w=u.morphAttributes.color||[];let T=0;g===!0&&(T=1),_===!0&&(T=2),M===!0&&(T=3);let A=u.attributes.position.count*T,L=1;A>e.maxTextureSize&&(L=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const E=new Float32Array(A*L*4*p),I=new g3(E,A,L,p);I.type=br,I.needsUpdate=!0;const k=T*4;for(let R=0;R<p;R++){const N=b[R],O=v[R],H=w[R],G=A*L*4*R;for(let W=0;W<N.count;W++){const K=W*k;g===!0&&(s.fromBufferAttribute(N,W),E[G+K+0]=s.x,E[G+K+1]=s.y,E[G+K+2]=s.z,E[G+K+3]=0),_===!0&&(s.fromBufferAttribute(O,W),E[G+K+4]=s.x,E[G+K+5]=s.y,E[G+K+6]=s.z,E[G+K+7]=0),M===!0&&(s.fromBufferAttribute(H,W),E[G+K+8]=s.x,E[G+K+9]=s.y,E[G+K+10]=s.z,E[G+K+11]=H.itemSize===4?s.w:1)}}y={count:p,texture:I,size:new Xe(A,L)},r.set(u,y),u.addEventListener("dispose",C)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",c.morphTexture,t);else{let g=0;for(let M=0;M<h.length;M++)g+=h[M];const _=u.morphTargetsRelative?1:1-g;d.getUniforms().setValue(i,"morphTargetBaseInfluence",_),d.getUniforms().setValue(i,"morphTargetInfluences",h)}d.getUniforms().setValue(i,"morphTargetsTexture",y.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}return{update:o}}function FA(i,e,t,r){let s=new WeakMap;function o(d){const h=r.render.frame,m=d.geometry,p=e.get(d,m);if(s.get(p)!==h&&(e.update(p),s.set(p,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),s.get(d)!==h&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),s.set(d,h))),d.isSkinnedMesh){const y=d.skeleton;s.get(y)!==h&&(y.update(),s.set(y,h))}return p}function c(){s=new WeakMap}function u(d){const h=d.target;h.removeEventListener("dispose",u),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:c}}const B3=new si,qv=new T3(1,1),V3=new g3,H3=new EM,G3=new M3,Yv=[],jv=[],$v=new Float32Array(16),Zv=new Float32Array(9),Jv=new Float32Array(4);function zo(i,e,t){const r=i[0];if(r<=0||r>0)return i;const s=e*t;let o=Yv[s];if(o===void 0&&(o=new Float32Array(s),Yv[s]=o),e!==0){r.toArray(o,0);for(let c=1,u=0;c!==e;++c)u+=t,i[c].toArray(o,u)}return o}function En(i,e){if(i.length!==e.length)return!1;for(let t=0,r=i.length;t<r;t++)if(i[t]!==e[t])return!1;return!0}function Tn(i,e){for(let t=0,r=e.length;t<r;t++)i[t]=e[t]}function Cf(i,e){let t=jv[e];t===void 0&&(t=new Int32Array(e),jv[e]=t);for(let r=0;r!==e;++r)t[r]=i.allocateTextureUnit();return t}function UA(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2fv(this.addr,e),Tn(t,e)}}function kA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;i.uniform3fv(this.addr,e),Tn(t,e)}}function OA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4fv(this.addr,e),Tn(t,e)}}function BA(i,e){const t=this.cache,r=e.elements;if(r===void 0){if(En(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,r))return;Jv.set(r),i.uniformMatrix2fv(this.addr,!1,Jv),Tn(t,r)}}function VA(i,e){const t=this.cache,r=e.elements;if(r===void 0){if(En(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,r))return;Zv.set(r),i.uniformMatrix3fv(this.addr,!1,Zv),Tn(t,r)}}function HA(i,e){const t=this.cache,r=e.elements;if(r===void 0){if(En(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,r))return;$v.set(r),i.uniformMatrix4fv(this.addr,!1,$v),Tn(t,r)}}function GA(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function WA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2iv(this.addr,e),Tn(t,e)}}function XA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3iv(this.addr,e),Tn(t,e)}}function qA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4iv(this.addr,e),Tn(t,e)}}function YA(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2uiv(this.addr,e),Tn(t,e)}}function $A(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3uiv(this.addr,e),Tn(t,e)}}function ZA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4uiv(this.addr,e),Tn(t,e)}}function JA(i,e,t){const r=this.cache,s=t.allocateTextureUnit();r[0]!==s&&(i.uniform1i(this.addr,s),r[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(qv.compareFunction=p3,o=qv):o=B3,t.setTexture2D(e||o,s)}function KA(i,e,t){const r=this.cache,s=t.allocateTextureUnit();r[0]!==s&&(i.uniform1i(this.addr,s),r[0]=s),t.setTexture3D(e||H3,s)}function QA(i,e,t){const r=this.cache,s=t.allocateTextureUnit();r[0]!==s&&(i.uniform1i(this.addr,s),r[0]=s),t.setTextureCube(e||G3,s)}function e4(i,e,t){const r=this.cache,s=t.allocateTextureUnit();r[0]!==s&&(i.uniform1i(this.addr,s),r[0]=s),t.setTexture2DArray(e||V3,s)}function t4(i){switch(i){case 5126:return UA;case 35664:return zA;case 35665:return kA;case 35666:return OA;case 35674:return BA;case 35675:return VA;case 35676:return HA;case 5124:case 35670:return GA;case 35667:case 35671:return WA;case 35668:case 35672:return XA;case 35669:case 35673:return qA;case 5125:return YA;case 36294:return jA;case 36295:return $A;case 36296:return ZA;case 35678:case 36198:case 36298:case 36306:case 35682:return JA;case 35679:case 36299:case 36307:return KA;case 35680:case 36300:case 36308:case 36293:return QA;case 36289:case 36303:case 36311:case 36292:return e4}}function n4(i,e){i.uniform1fv(this.addr,e)}function i4(i,e){const t=zo(e,this.size,2);i.uniform2fv(this.addr,t)}function r4(i,e){const t=zo(e,this.size,3);i.uniform3fv(this.addr,t)}function a4(i,e){const t=zo(e,this.size,4);i.uniform4fv(this.addr,t)}function s4(i,e){const t=zo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function o4(i,e){const t=zo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function l4(i,e){const t=zo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function c4(i,e){i.uniform1iv(this.addr,e)}function u4(i,e){i.uniform2iv(this.addr,e)}function f4(i,e){i.uniform3iv(this.addr,e)}function d4(i,e){i.uniform4iv(this.addr,e)}function h4(i,e){i.uniform1uiv(this.addr,e)}function p4(i,e){i.uniform2uiv(this.addr,e)}function m4(i,e){i.uniform3uiv(this.addr,e)}function g4(i,e){i.uniform4uiv(this.addr,e)}function x4(i,e,t){const r=this.cache,s=e.length,o=Cf(t,s);En(r,o)||(i.uniform1iv(this.addr,o),Tn(r,o));for(let c=0;c!==s;++c)t.setTexture2D(e[c]||B3,o[c])}function v4(i,e,t){const r=this.cache,s=e.length,o=Cf(t,s);En(r,o)||(i.uniform1iv(this.addr,o),Tn(r,o));for(let c=0;c!==s;++c)t.setTexture3D(e[c]||H3,o[c])}function y4(i,e,t){const r=this.cache,s=e.length,o=Cf(t,s);En(r,o)||(i.uniform1iv(this.addr,o),Tn(r,o));for(let c=0;c!==s;++c)t.setTextureCube(e[c]||G3,o[c])}function b4(i,e,t){const r=this.cache,s=e.length,o=Cf(t,s);En(r,o)||(i.uniform1iv(this.addr,o),Tn(r,o));for(let c=0;c!==s;++c)t.setTexture2DArray(e[c]||V3,o[c])}function _4(i){switch(i){case 5126:return n4;case 35664:return i4;case 35665:return r4;case 35666:return a4;case 35674:return s4;case 35675:return o4;case 35676:return l4;case 5124:case 35670:return c4;case 35667:case 35671:return u4;case 35668:case 35672:return f4;case 35669:case 35673:return d4;case 5125:return h4;case 36294:return p4;case 36295:return m4;case 36296:return g4;case 35678:case 36198:case 36298:case 36306:case 35682:return x4;case 35679:case 36299:case 36307:return v4;case 35680:case 36300:case 36308:case 36293:return y4;case 36289:case 36303:case 36311:case 36292:return b4}}class S4{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=t4(t.type)}}class M4{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_4(t.type)}}class w4{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const s=this.seq;for(let o=0,c=s.length;o!==c;++o){const u=s[o];u.setValue(e,t[u.id],r)}}}const qh=/(\w+)(\])?(\[|\.)?/g;function Kv(i,e){i.seq.push(e),i.map[e.id]=e}function E4(i,e,t){const r=i.name,s=r.length;for(qh.lastIndex=0;;){const o=qh.exec(r),c=qh.lastIndex;let u=o[1];const d=o[2]==="]",h=o[3];if(d&&(u=u|0),h===void 0||h==="["&&c+2===s){Kv(t,h===void 0?new S4(u,i,e):new M4(u,i,e));break}else{let p=t.map[u];p===void 0&&(p=new w4(u),Kv(t,p)),t=p}}}class $u{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<r;++s){const o=e.getActiveUniform(t,s),c=e.getUniformLocation(t,o.name);E4(o,c,this)}}setValue(e,t,r,s){const o=this.map[t];o!==void 0&&o.setValue(e,r,s)}setOptional(e,t,r){const s=t[r];s!==void 0&&this.setValue(e,r,s)}static upload(e,t,r,s){for(let o=0,c=t.length;o!==c;++o){const u=t[o],d=r[u.id];d.needsUpdate!==!1&&u.setValue(e,d.value,s)}}static seqWithValue(e,t){const r=[];for(let s=0,o=e.length;s!==o;++s){const c=e[s];c.id in t&&r.push(c)}return r}}function Qv(i,e,t){const r=i.createShader(e);return i.shaderSource(r,t),i.compileShader(r),r}const T4=37297;let A4=0;function C4(i,e){const t=i.split(`
`),r=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let c=s;c<o;c++){const u=c+1;r.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return r.join(`
`)}const e1=new bt;function R4(i){Ot._getMatrix(e1,Ot.workingColorSpace,i);const e=`mat3( ${e1.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case tf:return[e,"LinearTransferOETF"];case Zt:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function t1(i,e,t){const r=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(r&&o==="")return"";const c=/ERROR: 0:(\d+)/.exec(o);if(c){const u=parseInt(c[1]);return t.toUpperCase()+`

`+o+`

`+C4(i.getShaderSource(e),u)}else return o}function P4(i,e){const t=R4(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function L4(i,e){let t;switch(e){case OS:t="Linear";break;case BS:t="Reinhard";break;case VS:t="Cineon";break;case R0:t="ACESFilmic";break;case GS:t="AgX";break;case WS:t="Neutral";break;case HS:t="Custom";break;default:mt("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ou=new Y;function I4(){Ot.getLuminanceCoefficients(Ou);const i=Ou.x.toFixed(4),e=Ou.y.toFixed(4),t=Ou.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N4(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function D4(i){const e=[];for(const t in i){const r=i[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function F4(i,e){const t={},r=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<r;s++){const o=i.getActiveAttrib(e,s),c=o.name;let u=1;o.type===i.FLOAT_MAT2&&(u=2),o.type===i.FLOAT_MAT3&&(u=3),o.type===i.FLOAT_MAT4&&(u=4),t[c]={type:o.type,location:i.getAttribLocation(e,c),locationSize:u}}return t}function Il(i){return i!==""}function n1(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function i1(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const U4=/^[ \t]*#include +<([\w\d./]+)>/gm;function u0(i){return i.replace(U4,k4)}const z4=new Map;function k4(i,e){let t=_t[e];if(t===void 0){const r=z4.get(e);if(r!==void 0)t=_t[r],mt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return u0(t)}const O4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r1(i){return i.replace(O4,B4)}function B4(i,e,t,r){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=r.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function a1(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function V4(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===C0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mr&&(e="SHADOWMAP_TYPE_VSM"),e}function H4(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ao:case Co:e="ENVMAP_TYPE_CUBE";break;case wf:e="ENVMAP_TYPE_CUBE_UV";break}return e}function G4(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Co&&(e="ENVMAP_MODE_REFRACTION"),e}function W4(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case a3:e="ENVMAP_BLENDING_MULTIPLY";break;case zS:e="ENVMAP_BLENDING_MIX";break;case kS:e="ENVMAP_BLENDING_ADD";break}return e}function X4(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function q4(i,e,t,r){const s=i.getContext(),o=t.defines;let c=t.vertexShader,u=t.fragmentShader;const d=V4(t),h=H4(t),m=G4(t),p=W4(t),y=X4(t),g=N4(t),_=D4(o),M=s.createProgram();let b,v,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Il).join(`
`),b.length>0&&(b+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Il).join(`
`),v.length>0&&(v+=`
`)):(b=[a1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Il).join(`
`),v=[a1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+p:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qr?"#define TONE_MAPPING":"",t.toneMapping!==Qr?_t.tonemapping_pars_fragment:"",t.toneMapping!==Qr?L4("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,P4("linearToOutputTexel",t.outputColorSpace),I4(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Il).join(`
`)),c=u0(c),c=n1(c,t),c=i1(c,t),u=u0(u),u=n1(u,t),u=i1(u,t),c=r1(c),u=r1(u),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,b=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,v=["#define varying in",t.glslVersion===tv?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const T=w+b+c,A=w+v+u,L=Qv(s,s.VERTEX_SHADER,T),E=Qv(s,s.FRAGMENT_SHADER,A);s.attachShader(M,L),s.attachShader(M,E),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function I(N){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(M)||"",H=s.getShaderInfoLog(L)||"",G=s.getShaderInfoLog(E)||"",W=O.trim(),K=H.trim(),Q=G.trim();let te=!0,se=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,L,E);else{const $=t1(s,L,"vertex"),B=t1(s,E,"fragment");un("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+W+`
`+$+`
`+B)}else W!==""?mt("WebGLProgram: Program Info Log:",W):(K===""||Q==="")&&(se=!1);se&&(N.diagnostics={runnable:te,programLog:W,vertexShader:{log:K,prefix:b},fragmentShader:{log:Q,prefix:v}})}s.deleteShader(L),s.deleteShader(E),k=new $u(s,M),C=F4(s,M)}let k;this.getUniforms=function(){return k===void 0&&I(this),k};let C;this.getAttributes=function(){return C===void 0&&I(this),C};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(M,T4)),R},this.destroy=function(){r.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A4++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=L,this.fragmentShader=E,this}let Y4=0;class j4{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(r),c=this._getShaderCacheForMaterial(e);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(o)===!1&&(c.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new $4(e),t.set(e,r)),r}}class $4{constructor(e){this.id=Y4++,this.code=e,this.usedTimes=0}}function Z4(i,e,t,r,s,o,c){const u=new Zl,d=new j4,h=new Set,m=[],p=s.logarithmicDepthBuffer,y=s.vertexTextures;let g=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(C){return h.add(C),C===0?"uv":`uv${C}`}function b(C,R,N,O,H){const G=O.fog,W=H.geometry,K=C.isMeshStandardMaterial?O.environment:null,Q=(C.isMeshStandardMaterial?t:e).get(C.envMap||K),te=Q&&Q.mapping===wf?Q.image.height:null,se=_[C.type];C.precision!==null&&(g=s.getMaxPrecision(C.precision),g!==C.precision&&mt("WebGLProgram.getParameters:",C.precision,"not supported, using",g,"instead."));const $=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,B=$!==void 0?$.length:0;let J=0;W.morphAttributes.position!==void 0&&(J=1),W.morphAttributes.normal!==void 0&&(J=2),W.morphAttributes.color!==void 0&&(J=3);let ie,ne,fe,X;if(se){const zt=xr[se];ie=zt.vertexShader,ne=zt.fragmentShader}else ie=C.vertexShader,ne=C.fragmentShader,d.update(C),fe=d.getVertexShaderID(C),X=d.getFragmentShaderID(C);const j=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),xe=H.isInstancedMesh===!0,Ee=H.isBatchedMesh===!0,De=!!C.map,Ne=!!C.matcap,Te=!!Q,ve=!!C.aoMap,U=!!C.lightMap,ce=!!C.bumpMap,re=!!C.normalMap,ae=!!C.displacementMap,he=!!C.emissiveMap,Le=!!C.metalnessMap,pe=!!C.roughnessMap,Pe=C.anisotropy>0,F=C.clearcoat>0,P=C.dispersion>0,Z=C.iridescence>0,oe=C.sheen>0,Se=C.transmission>0,be=Pe&&!!C.anisotropyMap,Je=F&&!!C.clearcoatMap,Ve=F&&!!C.clearcoatNormalMap,et=F&&!!C.clearcoatRoughnessMap,_e=Z&&!!C.iridescenceMap,le=Z&&!!C.iridescenceThicknessMap,Ie=oe&&!!C.sheenColorMap,ze=oe&&!!C.sheenRoughnessMap,He=!!C.specularMap,Oe=!!C.specularColorMap,at=!!C.specularIntensityMap,ee=Se&&!!C.transmissionMap,je=Se&&!!C.thicknessMap,Ge=!!C.gradientMap,Ye=!!C.alphaMap,ke=C.alphaTest>0,Fe=!!C.alphaHash,tt=!!C.extensions;let dt=Qr;C.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=i.toneMapping);const qt={shaderID:se,shaderType:C.type,shaderName:C.name,vertexShader:ie,fragmentShader:ne,defines:C.defines,customVertexShaderID:fe,customFragmentShaderID:X,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:g,batching:Ee,batchingColor:Ee&&H._colorsTexture!==null,instancing:xe,instancingColor:xe&&H.instanceColor!==null,instancingMorph:xe&&H.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ms,alphaToCoverage:!!C.alphaToCoverage,map:De,matcap:Ne,envMap:Te,envMapMode:Te&&Q.mapping,envMapCubeUVHeight:te,aoMap:ve,lightMap:U,bumpMap:ce,normalMap:re,displacementMap:y&&ae,emissiveMap:he,normalMapObjectSpace:re&&C.normalMapType===jS,normalMapTangentSpace:re&&C.normalMapType===h3,metalnessMap:Le,roughnessMap:pe,anisotropy:Pe,anisotropyMap:be,clearcoat:F,clearcoatMap:Je,clearcoatNormalMap:Ve,clearcoatRoughnessMap:et,dispersion:P,iridescence:Z,iridescenceMap:_e,iridescenceThicknessMap:le,sheen:oe,sheenColorMap:Ie,sheenRoughnessMap:ze,specularMap:He,specularColorMap:Oe,specularIntensityMap:at,transmission:Se,transmissionMap:ee,thicknessMap:je,gradientMap:Ge,opaque:C.transparent===!1&&C.blending===wo&&C.alphaToCoverage===!1,alphaMap:Ye,alphaTest:ke,alphaHash:Fe,combine:C.combine,mapUv:De&&M(C.map.channel),aoMapUv:ve&&M(C.aoMap.channel),lightMapUv:U&&M(C.lightMap.channel),bumpMapUv:ce&&M(C.bumpMap.channel),normalMapUv:re&&M(C.normalMap.channel),displacementMapUv:ae&&M(C.displacementMap.channel),emissiveMapUv:he&&M(C.emissiveMap.channel),metalnessMapUv:Le&&M(C.metalnessMap.channel),roughnessMapUv:pe&&M(C.roughnessMap.channel),anisotropyMapUv:be&&M(C.anisotropyMap.channel),clearcoatMapUv:Je&&M(C.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&M(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&M(C.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&M(C.iridescenceMap.channel),iridescenceThicknessMapUv:le&&M(C.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&M(C.sheenColorMap.channel),sheenRoughnessMapUv:ze&&M(C.sheenRoughnessMap.channel),specularMapUv:He&&M(C.specularMap.channel),specularColorMapUv:Oe&&M(C.specularColorMap.channel),specularIntensityMapUv:at&&M(C.specularIntensityMap.channel),transmissionMapUv:ee&&M(C.transmissionMap.channel),thicknessMapUv:je&&M(C.thicknessMap.channel),alphaMapUv:Ye&&M(C.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(re||Pe),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!W.attributes.uv&&(De||Ye),fog:!!G,useFog:C.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:de,skinning:H.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:J,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:De&&C.map.isVideoTexture===!0&&Ot.getTransfer(C.map.colorSpace)===Zt,decodeVideoTextureEmissive:he&&C.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(C.emissiveMap.colorSpace)===Zt,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Gn,flipSided:C.side===pi,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:tt&&C.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&C.extensions.multiDraw===!0||Ee)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return qt.vertexUv1s=h.has(1),qt.vertexUv2s=h.has(2),qt.vertexUv3s=h.has(3),h.clear(),qt}function v(C){const R=[];if(C.shaderID?R.push(C.shaderID):(R.push(C.customVertexShaderID),R.push(C.customFragmentShaderID)),C.defines!==void 0)for(const N in C.defines)R.push(N),R.push(C.defines[N]);return C.isRawShaderMaterial===!1&&(w(R,C),T(R,C),R.push(i.outputColorSpace)),R.push(C.customProgramCacheKey),R.join()}function w(C,R){C.push(R.precision),C.push(R.outputColorSpace),C.push(R.envMapMode),C.push(R.envMapCubeUVHeight),C.push(R.mapUv),C.push(R.alphaMapUv),C.push(R.lightMapUv),C.push(R.aoMapUv),C.push(R.bumpMapUv),C.push(R.normalMapUv),C.push(R.displacementMapUv),C.push(R.emissiveMapUv),C.push(R.metalnessMapUv),C.push(R.roughnessMapUv),C.push(R.anisotropyMapUv),C.push(R.clearcoatMapUv),C.push(R.clearcoatNormalMapUv),C.push(R.clearcoatRoughnessMapUv),C.push(R.iridescenceMapUv),C.push(R.iridescenceThicknessMapUv),C.push(R.sheenColorMapUv),C.push(R.sheenRoughnessMapUv),C.push(R.specularMapUv),C.push(R.specularColorMapUv),C.push(R.specularIntensityMapUv),C.push(R.transmissionMapUv),C.push(R.thicknessMapUv),C.push(R.combine),C.push(R.fogExp2),C.push(R.sizeAttenuation),C.push(R.morphTargetsCount),C.push(R.morphAttributeCount),C.push(R.numDirLights),C.push(R.numPointLights),C.push(R.numSpotLights),C.push(R.numSpotLightMaps),C.push(R.numHemiLights),C.push(R.numRectAreaLights),C.push(R.numDirLightShadows),C.push(R.numPointLightShadows),C.push(R.numSpotLightShadows),C.push(R.numSpotLightShadowsWithMaps),C.push(R.numLightProbes),C.push(R.shadowMapType),C.push(R.toneMapping),C.push(R.numClippingPlanes),C.push(R.numClipIntersection),C.push(R.depthPacking)}function T(C,R){u.disableAll(),R.supportsVertexTextures&&u.enable(0),R.instancing&&u.enable(1),R.instancingColor&&u.enable(2),R.instancingMorph&&u.enable(3),R.matcap&&u.enable(4),R.envMap&&u.enable(5),R.normalMapObjectSpace&&u.enable(6),R.normalMapTangentSpace&&u.enable(7),R.clearcoat&&u.enable(8),R.iridescence&&u.enable(9),R.alphaTest&&u.enable(10),R.vertexColors&&u.enable(11),R.vertexAlphas&&u.enable(12),R.vertexUv1s&&u.enable(13),R.vertexUv2s&&u.enable(14),R.vertexUv3s&&u.enable(15),R.vertexTangents&&u.enable(16),R.anisotropy&&u.enable(17),R.alphaHash&&u.enable(18),R.batching&&u.enable(19),R.dispersion&&u.enable(20),R.batchingColor&&u.enable(21),R.gradientMap&&u.enable(22),C.push(u.mask),u.disableAll(),R.fog&&u.enable(0),R.useFog&&u.enable(1),R.flatShading&&u.enable(2),R.logarithmicDepthBuffer&&u.enable(3),R.reversedDepthBuffer&&u.enable(4),R.skinning&&u.enable(5),R.morphTargets&&u.enable(6),R.morphNormals&&u.enable(7),R.morphColors&&u.enable(8),R.premultipliedAlpha&&u.enable(9),R.shadowMapEnabled&&u.enable(10),R.doubleSided&&u.enable(11),R.flipSided&&u.enable(12),R.useDepthPacking&&u.enable(13),R.dithering&&u.enable(14),R.transmission&&u.enable(15),R.sheen&&u.enable(16),R.opaque&&u.enable(17),R.pointsUvs&&u.enable(18),R.decodeVideoTexture&&u.enable(19),R.decodeVideoTextureEmissive&&u.enable(20),R.alphaToCoverage&&u.enable(21),C.push(u.mask)}function A(C){const R=_[C.type];let N;if(R){const O=xr[R];N=kM.clone(O.uniforms)}else N=C.uniforms;return N}function L(C,R){let N;for(let O=0,H=m.length;O<H;O++){const G=m[O];if(G.cacheKey===R){N=G,++N.usedTimes;break}}return N===void 0&&(N=new q4(i,R,C,o),m.push(N)),N}function E(C){if(--C.usedTimes===0){const R=m.indexOf(C);m[R]=m[m.length-1],m.pop(),C.destroy()}}function I(C){d.remove(C)}function k(){d.dispose()}return{getParameters:b,getProgramCacheKey:v,getUniforms:A,acquireProgram:L,releaseProgram:E,releaseShaderCache:I,programs:m,dispose:k}}function J4(){let i=new WeakMap;function e(c){return i.has(c)}function t(c){let u=i.get(c);return u===void 0&&(u={},i.set(c,u)),u}function r(c){i.delete(c)}function s(c,u,d){i.get(c)[u]=d}function o(){i=new WeakMap}return{has:e,get:t,remove:r,update:s,dispose:o}}function K4(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function s1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function o1(){const i=[];let e=0;const t=[],r=[],s=[];function o(){e=0,t.length=0,r.length=0,s.length=0}function c(p,y,g,_,M,b){let v=i[e];return v===void 0?(v={id:p.id,object:p,geometry:y,material:g,groupOrder:_,renderOrder:p.renderOrder,z:M,group:b},i[e]=v):(v.id=p.id,v.object=p,v.geometry=y,v.material=g,v.groupOrder=_,v.renderOrder=p.renderOrder,v.z=M,v.group=b),e++,v}function u(p,y,g,_,M,b){const v=c(p,y,g,_,M,b);g.transmission>0?r.push(v):g.transparent===!0?s.push(v):t.push(v)}function d(p,y,g,_,M,b){const v=c(p,y,g,_,M,b);g.transmission>0?r.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(p,y){t.length>1&&t.sort(p||K4),r.length>1&&r.sort(y||s1),s.length>1&&s.sort(y||s1)}function m(){for(let p=e,y=i.length;p<y;p++){const g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:r,transparent:s,init:o,push:u,unshift:d,finish:m,sort:h}}function Q4(){let i=new WeakMap;function e(r,s){const o=i.get(r);let c;return o===void 0?(c=new o1,i.set(r,[c])):s>=o.length?(c=new o1,o.push(c)):c=o[s],c}function t(){i=new WeakMap}return{get:e,dispose:t}}function e5(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new St};break;case"SpotLight":t={position:new Y,direction:new Y,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function t5(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let n5=0;function i5(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function r5(i){const e=new e5,t=t5(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new Y);const s=new Y,o=new Xt,c=new Xt;function u(h){let m=0,p=0,y=0;for(let C=0;C<9;C++)r.probe[C].set(0,0,0);let g=0,_=0,M=0,b=0,v=0,w=0,T=0,A=0,L=0,E=0,I=0;h.sort(i5);for(let C=0,R=h.length;C<R;C++){const N=h[C],O=N.color,H=N.intensity,G=N.distance,W=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)m+=O.r*H,p+=O.g*H,y+=O.b*H;else if(N.isLightProbe){for(let K=0;K<9;K++)r.probe[K].addScaledVector(N.sh.coefficients[K],H);I++}else if(N.isDirectionalLight){const K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Q=N.shadow,te=t.get(N);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,r.directionalShadow[g]=te,r.directionalShadowMap[g]=W,r.directionalShadowMatrix[g]=N.shadow.matrix,w++}r.directional[g]=K,g++}else if(N.isSpotLight){const K=e.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(O).multiplyScalar(H),K.distance=G,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,r.spot[M]=K;const Q=N.shadow;if(N.map&&(r.spotLightMap[L]=N.map,L++,Q.updateMatrices(N),N.castShadow&&E++),r.spotLightMatrix[M]=Q.matrix,N.castShadow){const te=t.get(N);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,r.spotShadow[M]=te,r.spotShadowMap[M]=W,A++}M++}else if(N.isRectAreaLight){const K=e.get(N);K.color.copy(O).multiplyScalar(H),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),r.rectArea[b]=K,b++}else if(N.isPointLight){const K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){const Q=N.shadow,te=t.get(N);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,r.pointShadow[_]=te,r.pointShadowMap[_]=W,r.pointShadowMatrix[_]=N.shadow.matrix,T++}r.point[_]=K,_++}else if(N.isHemisphereLight){const K=e.get(N);K.skyColor.copy(N.color).multiplyScalar(H),K.groundColor.copy(N.groundColor).multiplyScalar(H),r.hemi[v]=K,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ke.LTC_FLOAT_1,r.rectAreaLTC2=Ke.LTC_FLOAT_2):(r.rectAreaLTC1=Ke.LTC_HALF_1,r.rectAreaLTC2=Ke.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=p,r.ambient[2]=y;const k=r.hash;(k.directionalLength!==g||k.pointLength!==_||k.spotLength!==M||k.rectAreaLength!==b||k.hemiLength!==v||k.numDirectionalShadows!==w||k.numPointShadows!==T||k.numSpotShadows!==A||k.numSpotMaps!==L||k.numLightProbes!==I)&&(r.directional.length=g,r.spot.length=M,r.rectArea.length=b,r.point.length=_,r.hemi.length=v,r.directionalShadow.length=w,r.directionalShadowMap.length=w,r.pointShadow.length=T,r.pointShadowMap.length=T,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=w,r.pointShadowMatrix.length=T,r.spotLightMatrix.length=A+L-E,r.spotLightMap.length=L,r.numSpotLightShadowsWithMaps=E,r.numLightProbes=I,k.directionalLength=g,k.pointLength=_,k.spotLength=M,k.rectAreaLength=b,k.hemiLength=v,k.numDirectionalShadows=w,k.numPointShadows=T,k.numSpotShadows=A,k.numSpotMaps=L,k.numLightProbes=I,r.version=n5++)}function d(h,m){let p=0,y=0,g=0,_=0,M=0;const b=m.matrixWorldInverse;for(let v=0,w=h.length;v<w;v++){const T=h[v];if(T.isDirectionalLight){const A=r.directional[p];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(b),p++}else if(T.isSpotLight){const A=r.spot[g];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(b),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(b),g++}else if(T.isRectAreaLight){const A=r.rectArea[_];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(b),c.identity(),o.copy(T.matrixWorld),o.premultiply(b),c.extractRotation(o),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(c),A.halfHeight.applyMatrix4(c),_++}else if(T.isPointLight){const A=r.point[y];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(b),y++}else if(T.isHemisphereLight){const A=r.hemi[M];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(b),M++}}}return{setup:u,setupView:d,state:r}}function l1(i){const e=new r5(i),t=[],r=[];function s(m){h.camera=m,t.length=0,r.length=0}function o(m){t.push(m)}function c(m){r.push(m)}function u(){e.setup(t)}function d(m){e.setupView(t,m)}const h={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:u,setupLightsView:d,pushLight:o,pushShadow:c}}function a5(i){let e=new WeakMap;function t(s,o=0){const c=e.get(s);let u;return c===void 0?(u=new l1(i),e.set(s,[u])):o>=c.length?(u=new l1(i),c.push(u)):u=c[o],u}function r(){e=new WeakMap}return{get:t,dispose:r}}const s5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o5=`uniform sampler2D shadow_pass;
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
}`;function l5(i,e,t){let r=new B0;const s=new Xe,o=new Xe,c=new hn,u=new Cw({depthPacking:YS}),d=new Rw,h={},m=t.maxTextureSize,p={[Sr]:pi,[pi]:Sr,[Gn]:Gn},y=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:s5,fragmentShader:o5}),g=y.clone();g.defines.HORIZONTAL_PASS=1;const _=new vt;_.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new cn(_,y),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=C0;let v=this.type;this.render=function(E,I,k){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||E.length===0)return;const C=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Kr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const H=v!==mr&&this.type===mr,G=v===mr&&this.type!==mr;for(let W=0,K=E.length;W<K;W++){const Q=E[W],te=Q.shadow;if(te===void 0){mt("WebGLShadowMap:",Q,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);const se=te.getFrameExtents();if(s.multiply(se),o.copy(te.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(o.x=Math.floor(m/se.x),s.x=o.x*se.x,te.mapSize.x=o.x),s.y>m&&(o.y=Math.floor(m/se.y),s.y=o.y*se.y,te.mapSize.y=o.y)),te.map===null||H===!0||G===!0){const B=this.type!==mr?{minFilter:Ci,magFilter:Ci}:{};te.map!==null&&te.map.dispose(),te.map=new gs(s.x,s.y,B),te.map.texture.name=Q.name+".shadowMap",te.camera.updateProjectionMatrix()}i.setRenderTarget(te.map),i.clear();const $=te.getViewportCount();for(let B=0;B<$;B++){const J=te.getViewport(B);c.set(o.x*J.x,o.y*J.y,o.x*J.z,o.y*J.w),O.viewport(c),te.updateMatrices(Q,B),r=te.getFrustum(),A(I,k,te.camera,Q,this.type)}te.isPointLightShadow!==!0&&this.type===mr&&w(te,k),te.needsUpdate=!1}v=this.type,b.needsUpdate=!1,i.setRenderTarget(C,R,N)};function w(E,I){const k=e.update(M);y.defines.VSM_SAMPLES!==E.blurSamples&&(y.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,y.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new gs(s.x,s.y)),y.uniforms.shadow_pass.value=E.map.texture,y.uniforms.resolution.value=E.mapSize,y.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,k,y,M,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value=E.mapSize,g.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,k,g,M,null)}function T(E,I,k,C){let R=null;const N=k.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)R=N;else if(R=k.isPointLight===!0?d:u,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const O=R.uuid,H=I.uuid;let G=h[O];G===void 0&&(G={},h[O]=G);let W=G[H];W===void 0&&(W=R.clone(),G[H]=W,I.addEventListener("dispose",L)),R=W}if(R.visible=I.visible,R.wireframe=I.wireframe,C===mr?R.side=I.shadowSide!==null?I.shadowSide:I.side:R.side=I.shadowSide!==null?I.shadowSide:p[I.side],R.alphaMap=I.alphaMap,R.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,R.map=I.map,R.clipShadows=I.clipShadows,R.clippingPlanes=I.clippingPlanes,R.clipIntersection=I.clipIntersection,R.displacementMap=I.displacementMap,R.displacementScale=I.displacementScale,R.displacementBias=I.displacementBias,R.wireframeLinewidth=I.wireframeLinewidth,R.linewidth=I.linewidth,k.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const O=i.properties.get(R);O.light=k}return R}function A(E,I,k,C,R){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===mr)&&(!E.frustumCulled||r.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld);const H=e.update(E),G=E.material;if(Array.isArray(G)){const W=H.groups;for(let K=0,Q=W.length;K<Q;K++){const te=W[K],se=G[te.materialIndex];if(se&&se.visible){const $=T(E,se,C,R);E.onBeforeShadow(i,E,I,k,H,$,te),i.renderBufferDirect(k,null,H,$,E,te),E.onAfterShadow(i,E,I,k,H,$,te)}}}else if(G.visible){const W=T(E,G,C,R);E.onBeforeShadow(i,E,I,k,H,W,null),i.renderBufferDirect(k,null,H,W,E,null),E.onAfterShadow(i,E,I,k,H,W,null)}}const O=E.children;for(let H=0,G=O.length;H<G;H++)A(O[H],I,k,C,R)}function L(E){E.target.removeEventListener("dispose",L);for(const k in h){const C=h[k],R=E.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}const c5={[vp]:yp,[bp]:Mp,[_p]:wp,[To]:Sp,[yp]:vp,[Mp]:bp,[wp]:_p,[Sp]:To};function u5(i,e){function t(){let ee=!1;const je=new hn;let Ge=null;const Ye=new hn(0,0,0,0);return{setMask:function(ke){Ge!==ke&&!ee&&(i.colorMask(ke,ke,ke,ke),Ge=ke)},setLocked:function(ke){ee=ke},setClear:function(ke,Fe,tt,dt,qt){qt===!0&&(ke*=dt,Fe*=dt,tt*=dt),je.set(ke,Fe,tt,dt),Ye.equals(je)===!1&&(i.clearColor(ke,Fe,tt,dt),Ye.copy(je))},reset:function(){ee=!1,Ge=null,Ye.set(-1,0,0,0)}}}function r(){let ee=!1,je=!1,Ge=null,Ye=null,ke=null;return{setReversed:function(Fe){if(je!==Fe){const tt=e.get("EXT_clip_control");Fe?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),je=Fe;const dt=ke;ke=null,this.setClear(dt)}},getReversed:function(){return je},setTest:function(Fe){Fe?j(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(Fe){Ge!==Fe&&!ee&&(i.depthMask(Fe),Ge=Fe)},setFunc:function(Fe){if(je&&(Fe=c5[Fe]),Ye!==Fe){switch(Fe){case vp:i.depthFunc(i.NEVER);break;case yp:i.depthFunc(i.ALWAYS);break;case bp:i.depthFunc(i.LESS);break;case To:i.depthFunc(i.LEQUAL);break;case _p:i.depthFunc(i.EQUAL);break;case Sp:i.depthFunc(i.GEQUAL);break;case Mp:i.depthFunc(i.GREATER);break;case wp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ye=Fe}},setLocked:function(Fe){ee=Fe},setClear:function(Fe){ke!==Fe&&(je&&(Fe=1-Fe),i.clearDepth(Fe),ke=Fe)},reset:function(){ee=!1,Ge=null,Ye=null,ke=null,je=!1}}}function s(){let ee=!1,je=null,Ge=null,Ye=null,ke=null,Fe=null,tt=null,dt=null,qt=null;return{setTest:function(zt){ee||(zt?j(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(zt){je!==zt&&!ee&&(i.stencilMask(zt),je=zt)},setFunc:function(zt,mi,qn){(Ge!==zt||Ye!==mi||ke!==qn)&&(i.stencilFunc(zt,mi,qn),Ge=zt,Ye=mi,ke=qn)},setOp:function(zt,mi,qn){(Fe!==zt||tt!==mi||dt!==qn)&&(i.stencilOp(zt,mi,qn),Fe=zt,tt=mi,dt=qn)},setLocked:function(zt){ee=zt},setClear:function(zt){qt!==zt&&(i.clearStencil(zt),qt=zt)},reset:function(){ee=!1,je=null,Ge=null,Ye=null,ke=null,Fe=null,tt=null,dt=null,qt=null}}}const o=new t,c=new r,u=new s,d=new WeakMap,h=new WeakMap;let m={},p={},y=new WeakMap,g=[],_=null,M=!1,b=null,v=null,w=null,T=null,A=null,L=null,E=null,I=new St(0,0,0),k=0,C=!1,R=null,N=null,O=null,H=null,G=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,Q=0;const te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(te)[1]),K=Q>=1):te.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),K=Q>=2);let se=null,$={};const B=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),ie=new hn().fromArray(B),ne=new hn().fromArray(J);function fe(ee,je,Ge,Ye){const ke=new Uint8Array(4),Fe=i.createTexture();i.bindTexture(ee,Fe),i.texParameteri(ee,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ee,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<Ge;tt++)ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?i.texImage3D(je,0,i.RGBA,1,1,Ye,0,i.RGBA,i.UNSIGNED_BYTE,ke):i.texImage2D(je+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ke);return Fe}const X={};X[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),c.setClear(1),u.setClear(0),j(i.DEPTH_TEST),c.setFunc(To),ce(!1),re($x),j(i.CULL_FACE),ve(Kr);function j(ee){m[ee]!==!0&&(i.enable(ee),m[ee]=!0)}function de(ee){m[ee]!==!1&&(i.disable(ee),m[ee]=!1)}function xe(ee,je){return p[ee]!==je?(i.bindFramebuffer(ee,je),p[ee]=je,ee===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=je),ee===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=je),!0):!1}function Ee(ee,je){let Ge=g,Ye=!1;if(ee){Ge=y.get(je),Ge===void 0&&(Ge=[],y.set(je,Ge));const ke=ee.textures;if(Ge.length!==ke.length||Ge[0]!==i.COLOR_ATTACHMENT0){for(let Fe=0,tt=ke.length;Fe<tt;Fe++)Ge[Fe]=i.COLOR_ATTACHMENT0+Fe;Ge.length=ke.length,Ye=!0}}else Ge[0]!==i.BACK&&(Ge[0]=i.BACK,Ye=!0);Ye&&i.drawBuffers(Ge)}function De(ee){return _!==ee?(i.useProgram(ee),_=ee,!0):!1}const Ne={[ss]:i.FUNC_ADD,[_S]:i.FUNC_SUBTRACT,[SS]:i.FUNC_REVERSE_SUBTRACT};Ne[MS]=i.MIN,Ne[wS]=i.MAX;const Te={[ES]:i.ZERO,[Rl]:i.ONE,[TS]:i.SRC_COLOR,[gp]:i.SRC_ALPHA,[IS]:i.SRC_ALPHA_SATURATE,[PS]:i.DST_COLOR,[CS]:i.DST_ALPHA,[AS]:i.ONE_MINUS_SRC_COLOR,[xp]:i.ONE_MINUS_SRC_ALPHA,[LS]:i.ONE_MINUS_DST_COLOR,[RS]:i.ONE_MINUS_DST_ALPHA,[NS]:i.CONSTANT_COLOR,[DS]:i.ONE_MINUS_CONSTANT_COLOR,[FS]:i.CONSTANT_ALPHA,[US]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(ee,je,Ge,Ye,ke,Fe,tt,dt,qt,zt){if(ee===Kr){M===!0&&(de(i.BLEND),M=!1);return}if(M===!1&&(j(i.BLEND),M=!0),ee!==r3){if(ee!==b||zt!==C){if((v!==ss||A!==ss)&&(i.blendEquation(i.FUNC_ADD),v=ss,A=ss),zt)switch(ee){case wo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xn:i.blendFunc(i.ONE,i.ONE);break;case Zx:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jx:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:un("WebGLState: Invalid blending: ",ee);break}else switch(ee){case wo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zx:un("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jx:un("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:un("WebGLState: Invalid blending: ",ee);break}w=null,T=null,L=null,E=null,I.set(0,0,0),k=0,b=ee,C=zt}return}ke=ke||je,Fe=Fe||Ge,tt=tt||Ye,(je!==v||ke!==A)&&(i.blendEquationSeparate(Ne[je],Ne[ke]),v=je,A=ke),(Ge!==w||Ye!==T||Fe!==L||tt!==E)&&(i.blendFuncSeparate(Te[Ge],Te[Ye],Te[Fe],Te[tt]),w=Ge,T=Ye,L=Fe,E=tt),(dt.equals(I)===!1||qt!==k)&&(i.blendColor(dt.r,dt.g,dt.b,qt),I.copy(dt),k=qt),b=ee,C=!1}function U(ee,je){ee.side===Gn?de(i.CULL_FACE):j(i.CULL_FACE);let Ge=ee.side===pi;je&&(Ge=!Ge),ce(Ge),ee.blending===wo&&ee.transparent===!1?ve(Kr):ve(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),c.setFunc(ee.depthFunc),c.setTest(ee.depthTest),c.setMask(ee.depthWrite),o.setMask(ee.colorWrite);const Ye=ee.stencilWrite;u.setTest(Ye),Ye&&(u.setMask(ee.stencilWriteMask),u.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),u.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),he(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(ee){R!==ee&&(ee?i.frontFace(i.CW):i.frontFace(i.CCW),R=ee)}function re(ee){ee!==vS?(j(i.CULL_FACE),ee!==N&&(ee===$x?i.cullFace(i.BACK):ee===yS?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),N=ee}function ae(ee){ee!==O&&(K&&i.lineWidth(ee),O=ee)}function he(ee,je,Ge){ee?(j(i.POLYGON_OFFSET_FILL),(H!==je||G!==Ge)&&(i.polygonOffset(je,Ge),H=je,G=Ge)):de(i.POLYGON_OFFSET_FILL)}function Le(ee){ee?j(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function pe(ee){ee===void 0&&(ee=i.TEXTURE0+W-1),se!==ee&&(i.activeTexture(ee),se=ee)}function Pe(ee,je,Ge){Ge===void 0&&(se===null?Ge=i.TEXTURE0+W-1:Ge=se);let Ye=$[Ge];Ye===void 0&&(Ye={type:void 0,texture:void 0},$[Ge]=Ye),(Ye.type!==ee||Ye.texture!==je)&&(se!==Ge&&(i.activeTexture(Ge),se=Ge),i.bindTexture(ee,je||X[ee]),Ye.type=ee,Ye.texture=je)}function F(){const ee=$[se];ee!==void 0&&ee.type!==void 0&&(i.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch(ee){ee("WebGLState:",ee)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(ee){ee("WebGLState:",ee)}}function oe(){try{i.texSubImage2D(...arguments)}catch(ee){ee("WebGLState:",ee)}}function Se(){try{i.texSubImage3D(...arguments)}catch(ee){ee("WebGLState:",ee)}}function be(){try{i.compressedTexSubImage2D(...arguments)}catch(ee){ee("WebGLState:",ee)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(ee){ee("WebGLState:",ee)}}function Ve(){try{i.texStorage2D(...arguments)}catch(ee){ee("WebGLState:",ee)}}function et(){try{i.texStorage3D(...arguments)}catch(ee){ee("WebGLState:",ee)}}function _e(){try{i.texImage2D(...arguments)}catch(ee){ee("WebGLState:",ee)}}function le(){try{i.texImage3D(...arguments)}catch(ee){ee("WebGLState:",ee)}}function Ie(ee){ie.equals(ee)===!1&&(i.scissor(ee.x,ee.y,ee.z,ee.w),ie.copy(ee))}function ze(ee){ne.equals(ee)===!1&&(i.viewport(ee.x,ee.y,ee.z,ee.w),ne.copy(ee))}function He(ee,je){let Ge=h.get(je);Ge===void 0&&(Ge=new WeakMap,h.set(je,Ge));let Ye=Ge.get(ee);Ye===void 0&&(Ye=i.getUniformBlockIndex(je,ee.name),Ge.set(ee,Ye))}function Oe(ee,je){const Ye=h.get(je).get(ee);d.get(je)!==Ye&&(i.uniformBlockBinding(je,Ye,ee.__bindingPointIndex),d.set(je,Ye))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),m={},se=null,$={},p={},y=new WeakMap,g=[],_=null,M=!1,b=null,v=null,w=null,T=null,A=null,L=null,E=null,I=new St(0,0,0),k=0,C=!1,R=null,N=null,O=null,H=null,G=null,ie.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),u.reset()}return{buffers:{color:o,depth:c,stencil:u},enable:j,disable:de,bindFramebuffer:xe,drawBuffers:Ee,useProgram:De,setBlending:ve,setMaterial:U,setFlipSided:ce,setCullFace:re,setLineWidth:ae,setPolygonOffset:he,setScissorTest:Le,activeTexture:pe,bindTexture:Pe,unbindTexture:F,compressedTexImage2D:P,compressedTexImage3D:Z,texImage2D:_e,texImage3D:le,updateUBOMapping:He,uniformBlockBinding:Oe,texStorage2D:Ve,texStorage3D:et,texSubImage2D:oe,texSubImage3D:Se,compressedTexSubImage2D:be,compressedTexSubImage3D:Je,scissor:Ie,viewport:ze,reset:at}}function f5(i,e,t,r,s,o,c){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Xe,m=new WeakMap;let p;const y=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,P){return g?new OffscreenCanvas(F,P):rf("canvas")}function M(F,P,Z){let oe=1;const Se=Pe(F);if((Se.width>Z||Se.height>Z)&&(oe=Z/Math.max(Se.width,Se.height)),oe<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const be=Math.floor(oe*Se.width),Je=Math.floor(oe*Se.height);p===void 0&&(p=_(be,Je));const Ve=P?_(be,Je):p;return Ve.width=be,Ve.height=Je,Ve.getContext("2d").drawImage(F,0,0,be,Je),mt("WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+be+"x"+Je+")."),Ve}else return"data"in F&&mt("WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),F;return F}function b(F){return F.generateMipmaps}function v(F){i.generateMipmap(F)}function w(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(F,P,Z,oe,Se=!1){if(F!==null){if(i[F]!==void 0)return i[F];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let be=P;if(P===i.RED&&(Z===i.FLOAT&&(be=i.R32F),Z===i.HALF_FLOAT&&(be=i.R16F),Z===i.UNSIGNED_BYTE&&(be=i.R8)),P===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(be=i.R8UI),Z===i.UNSIGNED_SHORT&&(be=i.R16UI),Z===i.UNSIGNED_INT&&(be=i.R32UI),Z===i.BYTE&&(be=i.R8I),Z===i.SHORT&&(be=i.R16I),Z===i.INT&&(be=i.R32I)),P===i.RG&&(Z===i.FLOAT&&(be=i.RG32F),Z===i.HALF_FLOAT&&(be=i.RG16F),Z===i.UNSIGNED_BYTE&&(be=i.RG8)),P===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(be=i.RG8UI),Z===i.UNSIGNED_SHORT&&(be=i.RG16UI),Z===i.UNSIGNED_INT&&(be=i.RG32UI),Z===i.BYTE&&(be=i.RG8I),Z===i.SHORT&&(be=i.RG16I),Z===i.INT&&(be=i.RG32I)),P===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(be=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(be=i.RGB16UI),Z===i.UNSIGNED_INT&&(be=i.RGB32UI),Z===i.BYTE&&(be=i.RGB8I),Z===i.SHORT&&(be=i.RGB16I),Z===i.INT&&(be=i.RGB32I)),P===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(be=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(be=i.RGBA16UI),Z===i.UNSIGNED_INT&&(be=i.RGBA32UI),Z===i.BYTE&&(be=i.RGBA8I),Z===i.SHORT&&(be=i.RGBA16I),Z===i.INT&&(be=i.RGBA32I)),P===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(be=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(be=i.R11F_G11F_B10F)),P===i.RGBA){const Je=Se?tf:Ot.getTransfer(oe);Z===i.FLOAT&&(be=i.RGBA32F),Z===i.HALF_FLOAT&&(be=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(be=Je===Zt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(be=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(be=i.RGB5_A1)}return(be===i.R16F||be===i.R32F||be===i.RG16F||be===i.RG32F||be===i.RGBA16F||be===i.RGBA32F)&&e.get("EXT_color_buffer_float"),be}function A(F,P){let Z;return F?P===null||P===ps||P===Xl?Z=i.DEPTH24_STENCIL8:P===br?Z=i.DEPTH32F_STENCIL8:P===Wl&&(Z=i.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ps||P===Xl?Z=i.DEPTH_COMPONENT24:P===br?Z=i.DEPTH_COMPONENT32F:P===Wl&&(Z=i.DEPTH_COMPONENT16),Z}function L(F,P){return b(F)===!0||F.isFramebufferTexture&&F.minFilter!==Ci&&F.minFilter!==Bi?Math.log2(Math.max(P.width,P.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?P.mipmaps.length:1}function E(F){const P=F.target;P.removeEventListener("dispose",E),k(P),P.isVideoTexture&&m.delete(P)}function I(F){const P=F.target;P.removeEventListener("dispose",I),R(P)}function k(F){const P=r.get(F);if(P.__webglInit===void 0)return;const Z=F.source,oe=y.get(Z);if(oe){const Se=oe[P.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&C(F),Object.keys(oe).length===0&&y.delete(Z)}r.remove(F)}function C(F){const P=r.get(F);i.deleteTexture(P.__webglTexture);const Z=F.source,oe=y.get(Z);delete oe[P.__cacheKey],c.memory.textures--}function R(F){const P=r.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),r.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(P.__webglFramebuffer[oe]))for(let Se=0;Se<P.__webglFramebuffer[oe].length;Se++)i.deleteFramebuffer(P.__webglFramebuffer[oe][Se]);else i.deleteFramebuffer(P.__webglFramebuffer[oe]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[oe])}else{if(Array.isArray(P.__webglFramebuffer))for(let oe=0;oe<P.__webglFramebuffer.length;oe++)i.deleteFramebuffer(P.__webglFramebuffer[oe]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let oe=0;oe<P.__webglColorRenderbuffer.length;oe++)P.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[oe]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const Z=F.textures;for(let oe=0,Se=Z.length;oe<Se;oe++){const be=r.get(Z[oe]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),c.memory.textures--),r.remove(Z[oe])}r.remove(F)}let N=0;function O(){N=0}function H(){const F=N;return F>=s.maxTextures&&mt("WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),N+=1,F}function G(F){const P=[];return P.push(F.wrapS),P.push(F.wrapT),P.push(F.wrapR||0),P.push(F.magFilter),P.push(F.minFilter),P.push(F.anisotropy),P.push(F.internalFormat),P.push(F.format),P.push(F.type),P.push(F.generateMipmaps),P.push(F.premultiplyAlpha),P.push(F.flipY),P.push(F.unpackAlignment),P.push(F.colorSpace),P.join()}function W(F,P){const Z=r.get(F);if(F.isVideoTexture&&Le(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Z.__version!==F.version){const oe=F.image;if(oe===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{X(Z,F,P);return}}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+P)}function K(F,P){const Z=r.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){X(Z,F,P);return}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+P)}function Q(F,P){const Z=r.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){X(Z,F,P);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+P)}function te(F,P){const Z=r.get(F);if(F.version>0&&Z.__version!==F.version){j(Z,F,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+P)}const se={[Ap]:i.REPEAT,[$r]:i.CLAMP_TO_EDGE,[Cp]:i.MIRRORED_REPEAT},$={[Ci]:i.NEAREST,[XS]:i.NEAREST_MIPMAP_NEAREST,[du]:i.NEAREST_MIPMAP_LINEAR,[Bi]:i.LINEAR,[ph]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},B={[$S]:i.NEVER,[tM]:i.ALWAYS,[ZS]:i.LESS,[p3]:i.LEQUAL,[JS]:i.EQUAL,[eM]:i.GEQUAL,[KS]:i.GREATER,[QS]:i.NOTEQUAL};function J(F,P){if(P.type===br&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Bi||P.magFilter===ph||P.magFilter===du||P.magFilter===cs||P.minFilter===Bi||P.minFilter===ph||P.minFilter===du||P.minFilter===cs)&&mt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,se[P.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,se[P.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,se[P.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,$[P.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,$[P.minFilter]),P.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,B[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Ci||P.minFilter!==du&&P.minFilter!==cs||P.type===br&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||r.get(P).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),r.get(P).__currentAnisotropy=P.anisotropy}}}function ie(F,P){let Z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,P.addEventListener("dispose",E));const oe=P.source;let Se=y.get(oe);Se===void 0&&(Se={},y.set(oe,Se));const be=G(P);if(be!==F.__cacheKey){Se[be]===void 0&&(Se[be]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,Z=!0),Se[be].usedTimes++;const Je=Se[F.__cacheKey];Je!==void 0&&(Se[F.__cacheKey].usedTimes--,Je.usedTimes===0&&C(P)),F.__cacheKey=be,F.__webglTexture=Se[be].texture}return Z}function ne(F,P,Z){return Math.floor(Math.floor(F/Z)/P)}function fe(F,P,Z,oe){const be=F.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,Z,oe,P.data);else{be.sort((le,Ie)=>le.start-Ie.start);let Je=0;for(let le=1;le<be.length;le++){const Ie=be[Je],ze=be[le],He=Ie.start+Ie.count,Oe=ne(ze.start,P.width,4),at=ne(Ie.start,P.width,4);ze.start<=He+1&&Oe===at&&ne(ze.start+ze.count-1,P.width,4)===Oe?Ie.count=Math.max(Ie.count,ze.start+ze.count-Ie.start):(++Je,be[Je]=ze)}be.length=Je+1;const Ve=i.getParameter(i.UNPACK_ROW_LENGTH),et=i.getParameter(i.UNPACK_SKIP_PIXELS),_e=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let le=0,Ie=be.length;le<Ie;le++){const ze=be[le],He=Math.floor(ze.start/4),Oe=Math.ceil(ze.count/4),at=He%P.width,ee=Math.floor(He/P.width),je=Oe,Ge=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,at),i.pixelStorei(i.UNPACK_SKIP_ROWS,ee),t.texSubImage2D(i.TEXTURE_2D,0,at,ee,je,Ge,Z,oe,P.data)}F.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ve),i.pixelStorei(i.UNPACK_SKIP_PIXELS,et),i.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function X(F,P,Z){let oe=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(oe=i.TEXTURE_3D);const Se=ie(F,P),be=P.source;t.bindTexture(oe,F.__webglTexture,i.TEXTURE0+Z);const Je=r.get(be);if(be.version!==Je.__version||Se===!0){t.activeTexture(i.TEXTURE0+Z);const Ve=Ot.getPrimaries(Ot.workingColorSpace),et=P.colorSpace===Aa?null:Ot.getPrimaries(P.colorSpace),_e=P.colorSpace===Aa||Ve===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let le=M(P.image,!1,s.maxTextureSize);le=pe(P,le);const Ie=o.convert(P.format,P.colorSpace),ze=o.convert(P.type);let He=T(P.internalFormat,Ie,ze,P.colorSpace,P.isVideoTexture);J(oe,P);let Oe;const at=P.mipmaps,ee=P.isVideoTexture!==!0,je=Je.__version===void 0||Se===!0,Ge=be.dataReady,Ye=L(P,le);if(P.isDepthTexture)He=A(P.format===Yl,P.type),je&&(ee?t.texStorage2D(i.TEXTURE_2D,1,He,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,He,le.width,le.height,0,Ie,ze,null));else if(P.isDataTexture)if(at.length>0){ee&&je&&t.texStorage2D(i.TEXTURE_2D,Ye,He,at[0].width,at[0].height);for(let ke=0,Fe=at.length;ke<Fe;ke++)Oe=at[ke],ee?Ge&&t.texSubImage2D(i.TEXTURE_2D,ke,0,0,Oe.width,Oe.height,Ie,ze,Oe.data):t.texImage2D(i.TEXTURE_2D,ke,He,Oe.width,Oe.height,0,Ie,ze,Oe.data);P.generateMipmaps=!1}else ee?(je&&t.texStorage2D(i.TEXTURE_2D,Ye,He,le.width,le.height),Ge&&fe(P,le,Ie,ze)):t.texImage2D(i.TEXTURE_2D,0,He,le.width,le.height,0,Ie,ze,le.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ee&&je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,He,at[0].width,at[0].height,le.depth);for(let ke=0,Fe=at.length;ke<Fe;ke++)if(Oe=at[ke],P.format!==Vi)if(Ie!==null)if(ee){if(Ge)if(P.layerUpdates.size>0){const tt=Ov(Oe.width,Oe.height,P.format,P.type);for(const dt of P.layerUpdates){const qt=Oe.data.subarray(dt*tt/Oe.data.BYTES_PER_ELEMENT,(dt+1)*tt/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,dt,Oe.width,Oe.height,1,Ie,qt)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,0,Oe.width,Oe.height,le.depth,Ie,Oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ke,He,Oe.width,Oe.height,le.depth,0,Oe.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,0,Oe.width,Oe.height,le.depth,Ie,ze,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ke,He,Oe.width,Oe.height,le.depth,0,Ie,ze,Oe.data)}else{ee&&je&&t.texStorage2D(i.TEXTURE_2D,Ye,He,at[0].width,at[0].height);for(let ke=0,Fe=at.length;ke<Fe;ke++)Oe=at[ke],P.format!==Vi?Ie!==null?ee?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,ke,0,0,Oe.width,Oe.height,Ie,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ke,He,Oe.width,Oe.height,0,Oe.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Ge&&t.texSubImage2D(i.TEXTURE_2D,ke,0,0,Oe.width,Oe.height,Ie,ze,Oe.data):t.texImage2D(i.TEXTURE_2D,ke,He,Oe.width,Oe.height,0,Ie,ze,Oe.data)}else if(P.isDataArrayTexture)if(ee){if(je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,He,le.width,le.height,le.depth),Ge)if(P.layerUpdates.size>0){const ke=Ov(le.width,le.height,P.format,P.type);for(const Fe of P.layerUpdates){const tt=le.data.subarray(Fe*ke/le.data.BYTES_PER_ELEMENT,(Fe+1)*ke/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,le.width,le.height,1,Ie,ze,tt)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ie,ze,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,le.width,le.height,le.depth,0,Ie,ze,le.data);else if(P.isData3DTexture)ee?(je&&t.texStorage3D(i.TEXTURE_3D,Ye,He,le.width,le.height,le.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ie,ze,le.data)):t.texImage3D(i.TEXTURE_3D,0,He,le.width,le.height,le.depth,0,Ie,ze,le.data);else if(P.isFramebufferTexture){if(je)if(ee)t.texStorage2D(i.TEXTURE_2D,Ye,He,le.width,le.height);else{let ke=le.width,Fe=le.height;for(let tt=0;tt<Ye;tt++)t.texImage2D(i.TEXTURE_2D,tt,He,ke,Fe,0,Ie,ze,null),ke>>=1,Fe>>=1}}else if(at.length>0){if(ee&&je){const ke=Pe(at[0]);t.texStorage2D(i.TEXTURE_2D,Ye,He,ke.width,ke.height)}for(let ke=0,Fe=at.length;ke<Fe;ke++)Oe=at[ke],ee?Ge&&t.texSubImage2D(i.TEXTURE_2D,ke,0,0,Ie,ze,Oe):t.texImage2D(i.TEXTURE_2D,ke,He,Ie,ze,Oe);P.generateMipmaps=!1}else if(ee){if(je){const ke=Pe(le);t.texStorage2D(i.TEXTURE_2D,Ye,He,ke.width,ke.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,ze,le)}else t.texImage2D(i.TEXTURE_2D,0,He,Ie,ze,le);b(P)&&v(oe),Je.__version=be.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function j(F,P,Z){if(P.image.length!==6)return;const oe=ie(F,P),Se=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Z);const be=r.get(Se);if(Se.version!==be.__version||oe===!0){t.activeTexture(i.TEXTURE0+Z);const Je=Ot.getPrimaries(Ot.workingColorSpace),Ve=P.colorSpace===Aa?null:Ot.getPrimaries(P.colorSpace),et=P.colorSpace===Aa||Je===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);const _e=P.isCompressedTexture||P.image[0].isCompressedTexture,le=P.image[0]&&P.image[0].isDataTexture,Ie=[];for(let Fe=0;Fe<6;Fe++)!_e&&!le?Ie[Fe]=M(P.image[Fe],!0,s.maxCubemapSize):Ie[Fe]=le?P.image[Fe].image:P.image[Fe],Ie[Fe]=pe(P,Ie[Fe]);const ze=Ie[0],He=o.convert(P.format,P.colorSpace),Oe=o.convert(P.type),at=T(P.internalFormat,He,Oe,P.colorSpace),ee=P.isVideoTexture!==!0,je=be.__version===void 0||oe===!0,Ge=Se.dataReady;let Ye=L(P,ze);J(i.TEXTURE_CUBE_MAP,P);let ke;if(_e){ee&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,at,ze.width,ze.height);for(let Fe=0;Fe<6;Fe++){ke=Ie[Fe].mipmaps;for(let tt=0;tt<ke.length;tt++){const dt=ke[tt];P.format!==Vi?He!==null?ee?Ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt,0,0,dt.width,dt.height,He,dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt,at,dt.width,dt.height,0,dt.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?Ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt,0,0,dt.width,dt.height,He,Oe,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt,at,dt.width,dt.height,0,He,Oe,dt.data)}}}else{if(ke=P.mipmaps,ee&&je){ke.length>0&&Ye++;const Fe=Pe(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,at,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(le){ee?Ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Ie[Fe].width,Ie[Fe].height,He,Oe,Ie[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,at,Ie[Fe].width,Ie[Fe].height,0,He,Oe,Ie[Fe].data);for(let tt=0;tt<ke.length;tt++){const qt=ke[tt].image[Fe].image;ee?Ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt+1,0,0,qt.width,qt.height,He,Oe,qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt+1,at,qt.width,qt.height,0,He,Oe,qt.data)}}else{ee?Ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,He,Oe,Ie[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,at,He,Oe,Ie[Fe]);for(let tt=0;tt<ke.length;tt++){const dt=ke[tt];ee?Ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt+1,0,0,He,Oe,dt.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt+1,at,He,Oe,dt.image[Fe])}}}b(P)&&v(i.TEXTURE_CUBE_MAP),be.__version=Se.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function de(F,P,Z,oe,Se,be){const Je=o.convert(Z.format,Z.colorSpace),Ve=o.convert(Z.type),et=T(Z.internalFormat,Je,Ve,Z.colorSpace),_e=r.get(P),le=r.get(Z);if(le.__renderTarget=P,!_e.__hasExternalTextures){const Ie=Math.max(1,P.width>>be),ze=Math.max(1,P.height>>be);Se===i.TEXTURE_3D||Se===i.TEXTURE_2D_ARRAY?t.texImage3D(Se,be,et,Ie,ze,P.depth,0,Je,Ve,null):t.texImage2D(Se,be,et,Ie,ze,0,Je,Ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),he(P)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Se,le.__webglTexture,0,ae(P)):(Se===i.TEXTURE_2D||Se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,Se,le.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(F,P,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,F),P.depthBuffer){const oe=P.depthTexture,Se=oe&&oe.isDepthTexture?oe.type:null,be=A(P.stencilBuffer,Se),Je=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=ae(P);he(P)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,be,P.width,P.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,be,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,be,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Je,i.RENDERBUFFER,F)}else{const oe=P.textures;for(let Se=0;Se<oe.length;Se++){const be=oe[Se],Je=o.convert(be.format,be.colorSpace),Ve=o.convert(be.type),et=T(be.internalFormat,Je,Ve,be.colorSpace),_e=ae(P);Z&&he(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,et,P.width,P.height):he(P)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,et,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,et,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(F,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=r.get(P.depthTexture);oe.__renderTarget=P,(!oe.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),W(P.depthTexture,0);const Se=oe.__webglTexture,be=ae(P);if(P.depthTexture.format===ql)he(P)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Se,0,be):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Se,0);else if(P.depthTexture.format===Yl)he(P)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Se,0,be):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function De(F){const P=r.get(F),Z=F.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==F.depthTexture){const oe=F.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),oe){const Se=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,oe.removeEventListener("dispose",Se)};oe.addEventListener("dispose",Se),P.__depthDisposeCallback=Se}P.__boundDepthTexture=oe}if(F.depthTexture&&!P.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const oe=F.texture.mipmaps;oe&&oe.length>0?Ee(P.__webglFramebuffer[0],F):Ee(P.__webglFramebuffer,F)}else if(Z){P.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[oe]),P.__webglDepthbuffer[oe]===void 0)P.__webglDepthbuffer[oe]=i.createRenderbuffer(),xe(P.__webglDepthbuffer[oe],F,!1);else{const Se=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=P.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,be)}}else{const oe=F.texture.mipmaps;if(oe&&oe.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),xe(P.__webglDepthbuffer,F,!1);else{const Se=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,be)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(F,P,Z){const oe=r.get(F);P!==void 0&&de(oe.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&De(F)}function Te(F){const P=F.texture,Z=r.get(F),oe=r.get(P);F.addEventListener("dispose",I);const Se=F.textures,be=F.isWebGLCubeRenderTarget===!0,Je=Se.length>1;if(Je||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=P.version,c.memory.textures++),be){Z.__webglFramebuffer=[];for(let Ve=0;Ve<6;Ve++)if(P.mipmaps&&P.mipmaps.length>0){Z.__webglFramebuffer[Ve]=[];for(let et=0;et<P.mipmaps.length;et++)Z.__webglFramebuffer[Ve][et]=i.createFramebuffer()}else Z.__webglFramebuffer[Ve]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ve=0;Ve<P.mipmaps.length;Ve++)Z.__webglFramebuffer[Ve]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Je)for(let Ve=0,et=Se.length;Ve<et;Ve++){const _e=r.get(Se[Ve]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),c.memory.textures++)}if(F.samples>0&&he(F)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ve=0;Ve<Se.length;Ve++){const et=Se[Ve];Z.__webglColorRenderbuffer[Ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Ve]);const _e=o.convert(et.format,et.colorSpace),le=o.convert(et.type),Ie=T(et.internalFormat,_e,le,et.colorSpace,F.isXRRenderTarget===!0),ze=ae(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,Ie,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(Z.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),J(i.TEXTURE_CUBE_MAP,P);for(let Ve=0;Ve<6;Ve++)if(P.mipmaps&&P.mipmaps.length>0)for(let et=0;et<P.mipmaps.length;et++)de(Z.__webglFramebuffer[Ve][et],F,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,et);else de(Z.__webglFramebuffer[Ve],F,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0);b(P)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let Ve=0,et=Se.length;Ve<et;Ve++){const _e=Se[Ve],le=r.get(_e);let Ie=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ie=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,le.__webglTexture),J(Ie,_e),de(Z.__webglFramebuffer,F,_e,i.COLOR_ATTACHMENT0+Ve,Ie,0),b(_e)&&v(Ie)}t.unbindTexture()}else{let Ve=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ve=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ve,oe.__webglTexture),J(Ve,P),P.mipmaps&&P.mipmaps.length>0)for(let et=0;et<P.mipmaps.length;et++)de(Z.__webglFramebuffer[et],F,P,i.COLOR_ATTACHMENT0,Ve,et);else de(Z.__webglFramebuffer,F,P,i.COLOR_ATTACHMENT0,Ve,0);b(P)&&v(Ve),t.unbindTexture()}F.depthBuffer&&De(F)}function ve(F){const P=F.textures;for(let Z=0,oe=P.length;Z<oe;Z++){const Se=P[Z];if(b(Se)){const be=w(F),Je=r.get(Se).__webglTexture;t.bindTexture(be,Je),v(be),t.unbindTexture()}}}const U=[],ce=[];function re(F){if(F.samples>0){if(he(F)===!1){const P=F.textures,Z=F.width,oe=F.height;let Se=i.COLOR_BUFFER_BIT;const be=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Je=r.get(F),Ve=P.length>1;if(Ve)for(let _e=0;_e<P.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer);const et=F.texture.mipmaps;et&&et.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let _e=0;_e<P.length;_e++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Se|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Se|=i.STENCIL_BUFFER_BIT)),Ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Je.__webglColorRenderbuffer[_e]);const le=r.get(P[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,Z,oe,0,0,Z,oe,Se,i.NEAREST),d===!0&&(U.length=0,ce.length=0,U.push(i.COLOR_ATTACHMENT0+_e),F.depthBuffer&&F.resolveDepthBuffer===!1&&(U.push(be),ce.push(be),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,U))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ve)for(let _e=0;_e<P.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Je.__webglColorRenderbuffer[_e]);const le=r.get(P[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&d){const P=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ae(F){return Math.min(s.maxSamples,F.samples)}function he(F){const P=r.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Le(F){const P=c.render.frame;m.get(F)!==P&&(m.set(F,P),F.update())}function pe(F,P){const Z=F.colorSpace,oe=F.format,Se=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Z!==ms&&Z!==Aa&&(Ot.getTransfer(Z)===Zt?(oe!==Vi||Se!==er)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):un("WebGLTextures: Unsupported texture color space:",Z)),P}function Pe(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=H,this.resetTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=K,this.setTexture3D=Q,this.setTextureCube=te,this.rebindTextures=Ne,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=de,this.useMultisampledRTT=he}function d5(i,e){function t(r,s=Aa){let o;const c=Ot.getTransfer(s);if(r===er)return i.UNSIGNED_BYTE;if(r===L0)return i.UNSIGNED_SHORT_4_4_4_4;if(r===I0)return i.UNSIGNED_SHORT_5_5_5_1;if(r===c3)return i.UNSIGNED_INT_5_9_9_9_REV;if(r===u3)return i.UNSIGNED_INT_10F_11F_11F_REV;if(r===o3)return i.BYTE;if(r===l3)return i.SHORT;if(r===Wl)return i.UNSIGNED_SHORT;if(r===P0)return i.INT;if(r===ps)return i.UNSIGNED_INT;if(r===br)return i.FLOAT;if(r===Fo)return i.HALF_FLOAT;if(r===f3)return i.ALPHA;if(r===d3)return i.RGB;if(r===Vi)return i.RGBA;if(r===ql)return i.DEPTH_COMPONENT;if(r===Yl)return i.DEPTH_STENCIL;if(r===N0)return i.RED;if(r===D0)return i.RED_INTEGER;if(r===F0)return i.RG;if(r===U0)return i.RG_INTEGER;if(r===z0)return i.RGBA_INTEGER;if(r===Xu||r===qu||r===Yu||r===ju)if(c===Zt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Xu)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===qu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Yu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ju)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Xu)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===qu)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Yu)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ju)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Rp||r===Pp||r===Lp||r===Ip)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Rp)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Pp)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Lp)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ip)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Np||r===Dp||r===Fp)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Np||r===Dp)return c===Zt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Fp)return c===Zt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Up||r===zp||r===kp||r===Op||r===Bp||r===Vp||r===Hp||r===Gp||r===Wp||r===Xp||r===qp||r===Yp||r===jp||r===$p)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Up)return c===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===zp)return c===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===kp)return c===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Op)return c===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Bp)return c===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Vp)return c===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Hp)return c===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Gp)return c===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Wp)return c===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Xp)return c===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===qp)return c===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Yp)return c===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===jp)return c===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===$p)return c===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Zp||r===Jp||r===Kp)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Zp)return c===Zt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Jp)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Kp)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Qp||r===e0||r===t0||r===n0)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Qp)return o.COMPRESSED_RED_RGTC1_EXT;if(r===e0)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===t0)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===n0)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Xl?i.UNSIGNED_INT_24_8:i[r]!==void 0?i[r]:null}return{convert:t}}const h5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p5=`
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

}`;class m5{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new A3(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Lt({vertexShader:h5,fragmentShader:p5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cn(new ta(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class g5 extends Uo{constructor(e,t){super();const r=this;let s=null,o=1,c=null,u="local-floor",d=1,h=null,m=null,p=null,y=null,g=null,_=null;const M=typeof XRWebGLBinding<"u",b=new m5,v={},w=t.getContextAttributes();let T=null,A=null;const L=[],E=[],I=new Xe;let k=null;const C=new Oi;C.viewport=new hn;const R=new Oi;R.viewport=new hn;const N=[C,R],O=new Nw;let H=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=L[X];return j===void 0&&(j=new Fh,L[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=L[X];return j===void 0&&(j=new Fh,L[X]=j),j.getGripSpace()},this.getHand=function(X){let j=L[X];return j===void 0&&(j=new Fh,L[X]=j),j.getHandSpace()};function W(X){const j=E.indexOf(X.inputSource);if(j===-1)return;const de=L[j];de!==void 0&&(de.update(X.inputSource,X.frame,h||c),de.dispatchEvent({type:X.type,data:X.inputSource}))}function K(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",Q);for(let X=0;X<L.length;X++){const j=E[X];j!==null&&(E[X]=null,L[X].disconnect(j))}H=null,G=null,b.reset();for(const X in v)delete v[X];e.setRenderTarget(T),g=null,y=null,p=null,s=null,A=null,fe.stop(),r.isPresenting=!1,e.setPixelRatio(k),e.setSize(I.width,I.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,r.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){u=X,r.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return y!==null?y:g},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",K),s.addEventListener("inputsourceschange",Q),w.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(I),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,xe=null,Ee=null;w.depth&&(Ee=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=w.stencil?Yl:ql,xe=w.stencil?Xl:ps);const De={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:o};p=this.getBinding(),y=p.createProjectionLayer(De),s.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),A=new gs(y.textureWidth,y.textureHeight,{format:Vi,type:er,depthTexture:new T3(y.textureWidth,y.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const de={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};g=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new gs(g.framebufferWidth,g.framebufferHeight,{format:Vi,type:er,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(d),h=null,c=await s.requestReferenceSpace(u),fe.setContext(s),fe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function Q(X){for(let j=0;j<X.removed.length;j++){const de=X.removed[j],xe=E.indexOf(de);xe>=0&&(E[xe]=null,L[xe].disconnect(de))}for(let j=0;j<X.added.length;j++){const de=X.added[j];let xe=E.indexOf(de);if(xe===-1){for(let De=0;De<L.length;De++)if(De>=E.length){E.push(de),xe=De;break}else if(E[De]===null){E[De]=de,xe=De;break}if(xe===-1)break}const Ee=L[xe];Ee&&Ee.connect(de)}}const te=new Y,se=new Y;function $(X,j,de){te.setFromMatrixPosition(j.matrixWorld),se.setFromMatrixPosition(de.matrixWorld);const xe=te.distanceTo(se),Ee=j.projectionMatrix.elements,De=de.projectionMatrix.elements,Ne=Ee[14]/(Ee[10]-1),Te=Ee[14]/(Ee[10]+1),ve=(Ee[9]+1)/Ee[5],U=(Ee[9]-1)/Ee[5],ce=(Ee[8]-1)/Ee[0],re=(De[8]+1)/De[0],ae=Ne*ce,he=Ne*re,Le=xe/(-ce+re),pe=Le*-ce;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(pe),X.translateZ(Le),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ee[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Pe=Ne+Le,F=Te+Le,P=ae-pe,Z=he+(xe-pe),oe=ve*Te/F*Pe,Se=U*Te/F*Pe;X.projectionMatrix.makePerspective(P,Z,oe,Se,Pe,F),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function B(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let j=X.near,de=X.far;b.texture!==null&&(b.depthNear>0&&(j=b.depthNear),b.depthFar>0&&(de=b.depthFar)),O.near=R.near=C.near=j,O.far=R.far=C.far=de,(H!==O.near||G!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),H=O.near,G=O.far),O.layers.mask=X.layers.mask|6,C.layers.mask=O.layers.mask&3,R.layers.mask=O.layers.mask&5;const xe=X.parent,Ee=O.cameras;B(O,xe);for(let De=0;De<Ee.length;De++)B(Ee[De],xe);Ee.length===2?$(O,C,R):O.projectionMatrix.copy(C.projectionMatrix),J(X,O,xe)};function J(X,j,de){de===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(de.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=$l*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(y===null&&g===null))return d},this.setFoveation=function(X){d=X,y!==null&&(y.fixedFoveation=X),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=X)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(O)},this.getCameraTexture=function(X){return v[X]};let ie=null;function ne(X,j){if(m=j.getViewerPose(h||c),_=j,m!==null){const de=m.views;g!==null&&(e.setRenderTargetFramebuffer(A,g.framebuffer),e.setRenderTarget(A));let xe=!1;de.length!==O.cameras.length&&(O.cameras.length=0,xe=!0);for(let Te=0;Te<de.length;Te++){const ve=de[Te];let U=null;if(g!==null)U=g.getViewport(ve);else{const re=p.getViewSubImage(y,ve);U=re.viewport,Te===0&&(e.setRenderTargetTextures(A,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(A))}let ce=N[Te];ce===void 0&&(ce=new Oi,ce.layers.enable(Te),ce.viewport=new hn,N[Te]=ce),ce.matrix.fromArray(ve.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(ve.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(U.x,U.y,U.width,U.height),Te===0&&(O.matrix.copy(ce.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),xe===!0&&O.cameras.push(ce)}const Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){p=r.getBinding();const Te=p.getDepthInformation(de[0]);Te&&Te.isValid&&Te.texture&&b.init(Te,s.renderState)}if(Ee&&Ee.includes("camera-access")&&M){e.state.unbindTexture(),p=r.getBinding();for(let Te=0;Te<de.length;Te++){const ve=de[Te].camera;if(ve){let U=v[ve];U||(U=new A3,v[ve]=U);const ce=p.getCameraImage(ve);U.sourceTexture=ce}}}}for(let de=0;de<L.length;de++){const xe=E[de],Ee=L[de];xe!==null&&Ee!==void 0&&Ee.update(xe,j,h||c)}ie&&ie(X,j),j.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:j}),_=null}const fe=new O3;fe.setAnimationLoop(ne),this.setAnimationLoop=function(X){ie=X},this.dispose=function(){}}}const is=new Hi,x5=new Xt;function v5(i,e){function t(b,v){b.matrixAutoUpdate===!0&&b.updateMatrix(),v.value.copy(b.matrix)}function r(b,v){v.color.getRGB(b.fogColor.value,_3(i)),v.isFog?(b.fogNear.value=v.near,b.fogFar.value=v.far):v.isFogExp2&&(b.fogDensity.value=v.density)}function s(b,v,w,T,A){v.isMeshBasicMaterial||v.isMeshLambertMaterial?o(b,v):v.isMeshToonMaterial?(o(b,v),p(b,v)):v.isMeshPhongMaterial?(o(b,v),m(b,v)):v.isMeshStandardMaterial?(o(b,v),y(b,v),v.isMeshPhysicalMaterial&&g(b,v,A)):v.isMeshMatcapMaterial?(o(b,v),_(b,v)):v.isMeshDepthMaterial?o(b,v):v.isMeshDistanceMaterial?(o(b,v),M(b,v)):v.isMeshNormalMaterial?o(b,v):v.isLineBasicMaterial?(c(b,v),v.isLineDashedMaterial&&u(b,v)):v.isPointsMaterial?d(b,v,w,T):v.isSpriteMaterial?h(b,v):v.isShadowMaterial?(b.color.value.copy(v.color),b.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function o(b,v){b.opacity.value=v.opacity,v.color&&b.diffuse.value.copy(v.color),v.emissive&&b.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(b.map.value=v.map,t(v.map,b.mapTransform)),v.alphaMap&&(b.alphaMap.value=v.alphaMap,t(v.alphaMap,b.alphaMapTransform)),v.bumpMap&&(b.bumpMap.value=v.bumpMap,t(v.bumpMap,b.bumpMapTransform),b.bumpScale.value=v.bumpScale,v.side===pi&&(b.bumpScale.value*=-1)),v.normalMap&&(b.normalMap.value=v.normalMap,t(v.normalMap,b.normalMapTransform),b.normalScale.value.copy(v.normalScale),v.side===pi&&b.normalScale.value.negate()),v.displacementMap&&(b.displacementMap.value=v.displacementMap,t(v.displacementMap,b.displacementMapTransform),b.displacementScale.value=v.displacementScale,b.displacementBias.value=v.displacementBias),v.emissiveMap&&(b.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,b.emissiveMapTransform)),v.specularMap&&(b.specularMap.value=v.specularMap,t(v.specularMap,b.specularMapTransform)),v.alphaTest>0&&(b.alphaTest.value=v.alphaTest);const w=e.get(v),T=w.envMap,A=w.envMapRotation;T&&(b.envMap.value=T,is.copy(A),is.x*=-1,is.y*=-1,is.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),b.envMapRotation.value.setFromMatrix4(x5.makeRotationFromEuler(is)),b.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,b.reflectivity.value=v.reflectivity,b.ior.value=v.ior,b.refractionRatio.value=v.refractionRatio),v.lightMap&&(b.lightMap.value=v.lightMap,b.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,b.lightMapTransform)),v.aoMap&&(b.aoMap.value=v.aoMap,b.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,b.aoMapTransform))}function c(b,v){b.diffuse.value.copy(v.color),b.opacity.value=v.opacity,v.map&&(b.map.value=v.map,t(v.map,b.mapTransform))}function u(b,v){b.dashSize.value=v.dashSize,b.totalSize.value=v.dashSize+v.gapSize,b.scale.value=v.scale}function d(b,v,w,T){b.diffuse.value.copy(v.color),b.opacity.value=v.opacity,b.size.value=v.size*w,b.scale.value=T*.5,v.map&&(b.map.value=v.map,t(v.map,b.uvTransform)),v.alphaMap&&(b.alphaMap.value=v.alphaMap,t(v.alphaMap,b.alphaMapTransform)),v.alphaTest>0&&(b.alphaTest.value=v.alphaTest)}function h(b,v){b.diffuse.value.copy(v.color),b.opacity.value=v.opacity,b.rotation.value=v.rotation,v.map&&(b.map.value=v.map,t(v.map,b.mapTransform)),v.alphaMap&&(b.alphaMap.value=v.alphaMap,t(v.alphaMap,b.alphaMapTransform)),v.alphaTest>0&&(b.alphaTest.value=v.alphaTest)}function m(b,v){b.specular.value.copy(v.specular),b.shininess.value=Math.max(v.shininess,1e-4)}function p(b,v){v.gradientMap&&(b.gradientMap.value=v.gradientMap)}function y(b,v){b.metalness.value=v.metalness,v.metalnessMap&&(b.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,b.metalnessMapTransform)),b.roughness.value=v.roughness,v.roughnessMap&&(b.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,b.roughnessMapTransform)),v.envMap&&(b.envMapIntensity.value=v.envMapIntensity)}function g(b,v,w){b.ior.value=v.ior,v.sheen>0&&(b.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),b.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(b.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,b.sheenColorMapTransform)),v.sheenRoughnessMap&&(b.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,b.sheenRoughnessMapTransform))),v.clearcoat>0&&(b.clearcoat.value=v.clearcoat,b.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(b.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,b.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(b.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===pi&&b.clearcoatNormalScale.value.negate())),v.dispersion>0&&(b.dispersion.value=v.dispersion),v.iridescence>0&&(b.iridescence.value=v.iridescence,b.iridescenceIOR.value=v.iridescenceIOR,b.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(b.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,b.iridescenceMapTransform)),v.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),v.transmission>0&&(b.transmission.value=v.transmission,b.transmissionSamplerMap.value=w.texture,b.transmissionSamplerSize.value.set(w.width,w.height),v.transmissionMap&&(b.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,b.transmissionMapTransform)),b.thickness.value=v.thickness,v.thicknessMap&&(b.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=v.attenuationDistance,b.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(b.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(b.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=v.specularIntensity,b.specularColor.value.copy(v.specularColor),v.specularColorMap&&(b.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,b.specularColorMapTransform)),v.specularIntensityMap&&(b.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,b.specularIntensityMapTransform))}function _(b,v){v.matcap&&(b.matcap.value=v.matcap)}function M(b,v){const w=e.get(v).light;b.referencePosition.value.setFromMatrixPosition(w.matrixWorld),b.nearDistance.value=w.shadow.camera.near,b.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:s}}function y5(i,e,t,r){let s={},o={},c=[];const u=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function d(w,T){const A=T.program;r.uniformBlockBinding(w,A)}function h(w,T){let A=s[w.id];A===void 0&&(_(w),A=m(w),s[w.id]=A,w.addEventListener("dispose",b));const L=T.program;r.updateUBOMapping(w,L);const E=e.render.frame;o[w.id]!==E&&(y(w),o[w.id]=E)}function m(w){const T=p();w.__bindingPointIndex=T;const A=i.createBuffer(),L=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,L,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,A),A}function p(){for(let w=0;w<u;w++)if(c.indexOf(w)===-1)return c.push(w),w;return un("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(w){const T=s[w.id],A=w.uniforms,L=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,I=A.length;E<I;E++){const k=Array.isArray(A[E])?A[E]:[A[E]];for(let C=0,R=k.length;C<R;C++){const N=k[C];if(g(N,E,C,L)===!0){const O=N.__offset,H=Array.isArray(N.value)?N.value:[N.value];let G=0;for(let W=0;W<H.length;W++){const K=H[W],Q=M(K);typeof K=="number"||typeof K=="boolean"?(N.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,O+G,N.__data)):K.isMatrix3?(N.__data[0]=K.elements[0],N.__data[1]=K.elements[1],N.__data[2]=K.elements[2],N.__data[3]=0,N.__data[4]=K.elements[3],N.__data[5]=K.elements[4],N.__data[6]=K.elements[5],N.__data[7]=0,N.__data[8]=K.elements[6],N.__data[9]=K.elements[7],N.__data[10]=K.elements[8],N.__data[11]=0):(K.toArray(N.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(w,T,A,L){const E=w.value,I=T+"_"+A;if(L[I]===void 0)return typeof E=="number"||typeof E=="boolean"?L[I]=E:L[I]=E.clone(),!0;{const k=L[I];if(typeof E=="number"||typeof E=="boolean"){if(k!==E)return L[I]=E,!0}else if(k.equals(E)===!1)return k.copy(E),!0}return!1}function _(w){const T=w.uniforms;let A=0;const L=16;for(let I=0,k=T.length;I<k;I++){const C=Array.isArray(T[I])?T[I]:[T[I]];for(let R=0,N=C.length;R<N;R++){const O=C[R],H=Array.isArray(O.value)?O.value:[O.value];for(let G=0,W=H.length;G<W;G++){const K=H[G],Q=M(K),te=A%L,se=te%Q.boundary,$=te+se;A+=se,$!==0&&L-$<Q.storage&&(A+=L-$),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=A,A+=Q.storage}}}const E=A%L;return E>0&&(A+=L-E),w.__size=A,w.__cache={},this}function M(w){const T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):mt("WebGLRenderer: Unsupported uniform value type.",w),T}function b(w){const T=w.target;T.removeEventListener("dispose",b);const A=c.indexOf(T.__bindingPointIndex);c.splice(A,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete o[T.id]}function v(){for(const w in s)i.deleteBuffer(s[w]);c=[],s={},o={}}return{bind:d,update:h,dispose:v}}const b5=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Gr=null;function _5(){return Gr===null&&(Gr=new E3(b5,32,32,F0,Fo),Gr.minFilter=Bi,Gr.magFilter=Bi,Gr.wrapS=$r,Gr.wrapT=$r,Gr.generateMipmaps=!1,Gr.needsUpdate=!0),Gr}class W3{constructor(e={}){const{canvas:t=nM(),context:r=null,depth:s=!0,stencil:o=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=r.getContextAttributes().alpha}else g=c;const _=new Set([z0,U0,D0]),M=new Set([er,ps,Wl,Xl,L0,I0]),b=new Uint32Array(4),v=new Int32Array(4);let w=null,T=null;const A=[],L=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let I=!1;this._outputColorSpace=hi;let k=0,C=0,R=null,N=-1,O=null;const H=new hn,G=new hn;let W=null;const K=new St(0);let Q=0,te=t.width,se=t.height,$=1,B=null,J=null;const ie=new hn(0,0,te,se),ne=new hn(0,0,te,se);let fe=!1;const X=new B0;let j=!1,de=!1;const xe=new Xt,Ee=new Y,De=new hn,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Te=!1;function ve(){return R===null?$:1}let U=r;function ce(z,ue){return t.getContext(z,ue)}try{const z={alpha:!0,depth:s,stencil:o,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${A0}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",tt,!1),U===null){const ue="webgl2";if(U=ce(ue,z),U===null)throw ce(ue)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw z("WebGLRenderer: "+z.message),z}let re,ae,he,Le,pe,Pe,F,P,Z,oe,Se,be,Je,Ve,et,_e,le,Ie,ze,He,Oe,at,ee,je;function Ge(){re=new PA(U),re.init(),at=new d5(U,re),ae=new _A(U,re,e,at),he=new u5(U,re),ae.reversedDepthBuffer&&y&&he.buffers.depth.setReversed(!0),Le=new NA(U),pe=new J4,Pe=new f5(U,re,he,pe,ae,at,Le),F=new MA(E),P=new RA(E),Z=new zw(U),ee=new yA(U,Z),oe=new LA(U,Z,Le,ee),Se=new FA(U,oe,Z,Le),ze=new DA(U,ae,Pe),_e=new SA(pe),be=new Z4(E,F,P,re,ae,ee,_e),Je=new v5(E,pe),Ve=new Q4,et=new a5(re),Ie=new vA(E,F,P,he,Se,g,d),le=new l5(E,Se,ae),je=new y5(U,Le,ae,he),He=new bA(U,re,Le),Oe=new IA(U,re,Le),Le.programs=be.programs,E.capabilities=ae,E.extensions=re,E.properties=pe,E.renderLists=Ve,E.shadowMap=le,E.state=he,E.info=Le}Ge();const Ye=new g5(E,U);this.xr=Ye,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const z=re.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){const z=re.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(z){z!==void 0&&($=z,this.setSize(te,se,!1))},this.getSize=function(z){return z.set(te,se)},this.setSize=function(z,ue,Ce=!0){if(Ye.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}te=z,se=ue,t.width=Math.floor(z*$),t.height=Math.floor(ue*$),Ce===!0&&(t.style.width=z+"px",t.style.height=ue+"px"),this.setViewport(0,0,z,ue)},this.getDrawingBufferSize=function(z){return z.set(te*$,se*$).floor()},this.setDrawingBufferSize=function(z,ue,Ce){te=z,se=ue,$=Ce,t.width=Math.floor(z*Ce),t.height=Math.floor(ue*Ce),this.setViewport(0,0,z,ue)},this.getCurrentViewport=function(z){return z.copy(H)},this.getViewport=function(z){return z.copy(ie)},this.setViewport=function(z,ue,Ce,Re){z.isVector4?ie.set(z.x,z.y,z.z,z.w):ie.set(z,ue,Ce,Re),he.viewport(H.copy(ie).multiplyScalar($).round())},this.getScissor=function(z){return z.copy(ne)},this.setScissor=function(z,ue,Ce,Re){z.isVector4?ne.set(z.x,z.y,z.z,z.w):ne.set(z,ue,Ce,Re),he.scissor(G.copy(ne).multiplyScalar($).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(z){he.setScissorTest(fe=z)},this.setOpaqueSort=function(z){B=z},this.setTransparentSort=function(z){J=z},this.getClearColor=function(z){return z.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(z=!0,ue=!0,Ce=!0){let Re=0;if(z){let me=!1;if(R!==null){const qe=R.texture.format;me=_.has(qe)}if(me){const qe=R.texture.type,Qe=M.has(qe),rt=Ie.getClearColor(),nt=Ie.getClearAlpha(),ct=rt.r,ot=rt.g,st=rt.b;Qe?(b[0]=ct,b[1]=ot,b[2]=st,b[3]=nt,U.clearBufferuiv(U.COLOR,0,b)):(v[0]=ct,v[1]=ot,v[2]=st,v[3]=nt,U.clearBufferiv(U.COLOR,0,v))}else Re|=U.COLOR_BUFFER_BIT}ue&&(Re|=U.DEPTH_BUFFER_BIT),Ce&&(Re|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",tt,!1),Ie.dispose(),Ve.dispose(),et.dispose(),pe.dispose(),F.dispose(),P.dispose(),Se.dispose(),ee.dispose(),je.dispose(),be.dispose(),Ye.dispose(),Ye.removeEventListener("sessionstart",Oo),Ye.removeEventListener("sessionend",tr),nr.stop()};function ke(z){z.preventDefault(),iv("WebGLRenderer: Context Lost."),I=!0}function Fe(){iv("WebGLRenderer: Context Restored."),I=!1;const z=Le.autoReset,ue=le.enabled,Ce=le.autoUpdate,Re=le.needsUpdate,me=le.type;Ge(),Le.autoReset=z,le.enabled=ue,le.autoUpdate=Ce,le.needsUpdate=Re,le.type=me}function tt(z){un("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function dt(z){const ue=z.target;ue.removeEventListener("dispose",dt),qt(ue)}function qt(z){zt(z),pe.remove(z)}function zt(z){const ue=pe.get(z).programs;ue!==void 0&&(ue.forEach(function(Ce){be.releaseProgram(Ce)}),z.isShaderMaterial&&be.releaseShaderCache(z))}this.renderBufferDirect=function(z,ue,Ce,Re,me,qe){ue===null&&(ue=Ne);const Qe=me.isMesh&&me.matrixWorld.determinant()<0,rt=Ar(z,ue,Ce,Re,me);he.setMaterial(Re,Qe);let nt=Ce.index,ct=1;if(Re.wireframe===!0){if(nt=oe.getWireframeAttribute(Ce),nt===void 0)return;ct=2}const ot=Ce.drawRange,st=Ce.attributes.position;let Mt=ot.start*ct,At=(ot.start+ot.count)*ct;qe!==null&&(Mt=Math.max(Mt,qe.start*ct),At=Math.min(At,(qe.start+qe.count)*ct)),nt!==null?(Mt=Math.max(Mt,0),At=Math.min(At,nt.count)):st!=null&&(Mt=Math.max(Mt,0),At=Math.min(At,st.count));const It=At-Mt;if(It<0||It===1/0)return;ee.setup(me,Re,rt,Ce,nt);let jt,Ht=He;if(nt!==null&&(jt=Z.get(nt),Ht=Oe,Ht.setIndex(jt)),me.isMesh)Re.wireframe===!0?(he.setLineWidth(Re.wireframeLinewidth*ve()),Ht.setMode(U.LINES)):Ht.setMode(U.TRIANGLES);else if(me.isLine){let lt=Re.linewidth;lt===void 0&&(lt=1),he.setLineWidth(lt*ve()),me.isLineSegments?Ht.setMode(U.LINES):me.isLineLoop?Ht.setMode(U.LINE_LOOP):Ht.setMode(U.LINE_STRIP)}else me.isPoints?Ht.setMode(U.POINTS):me.isSprite&&Ht.setMode(U.TRIANGLES);if(me.isBatchedMesh)if(me._multiDrawInstances!==null)jl("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ht.renderMultiDrawInstances(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount,me._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Ht.renderMultiDraw(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount);else{const lt=me._multiDrawStarts,pt=me._multiDrawCounts,Nt=me._multiDrawCount,Fn=nt?Z.get(nt).bytesPerElement:1,Cr=pe.get(Re).currentProgram.getUniforms();for(let Yn=0;Yn<Nt;Yn++)Cr.setValue(U,"_gl_DrawID",Yn),Ht.render(lt[Yn]/Fn,pt[Yn])}else if(me.isInstancedMesh)Ht.renderInstances(Mt,It,me.count);else if(Ce.isInstancedBufferGeometry){const lt=Ce._maxInstanceCount!==void 0?Ce._maxInstanceCount:1/0,pt=Math.min(Ce.instanceCount,lt);Ht.renderInstances(Mt,It,pt)}else Ht.render(Mt,It)};function mi(z,ue,Ce){z.transparent===!0&&z.side===Gn&&z.forceSinglePass===!1?(z.side=pi,z.needsUpdate=!0,Tr(z,ue,Ce),z.side=Sr,z.needsUpdate=!0,Tr(z,ue,Ce),z.side=Gn):Tr(z,ue,Ce)}this.compile=function(z,ue,Ce=null){Ce===null&&(Ce=z),T=et.get(Ce),T.init(ue),L.push(T),Ce.traverseVisible(function(me){me.isLight&&me.layers.test(ue.layers)&&(T.pushLight(me),me.castShadow&&T.pushShadow(me))}),z!==Ce&&z.traverseVisible(function(me){me.isLight&&me.layers.test(ue.layers)&&(T.pushLight(me),me.castShadow&&T.pushShadow(me))}),T.setupLights();const Re=new Set;return z.traverse(function(me){if(!(me.isMesh||me.isPoints||me.isLine||me.isSprite))return;const qe=me.material;if(qe)if(Array.isArray(qe))for(let Qe=0;Qe<qe.length;Qe++){const rt=qe[Qe];mi(rt,Ce,me),Re.add(rt)}else mi(qe,Ce,me),Re.add(qe)}),T=L.pop(),Re},this.compileAsync=function(z,ue,Ce=null){const Re=this.compile(z,ue,Ce);return new Promise(me=>{function qe(){if(Re.forEach(function(Qe){pe.get(Qe).currentProgram.isReady()&&Re.delete(Qe)}),Re.size===0){me(z);return}setTimeout(qe,10)}re.get("KHR_parallel_shader_compile")!==null?qe():setTimeout(qe,10)})};let qn=null;function pc(z){qn&&qn(z)}function Oo(){nr.stop()}function tr(){nr.start()}const nr=new O3;nr.setAnimationLoop(pc),typeof self<"u"&&nr.setContext(self),this.setAnimationLoop=function(z){qn=z,Ye.setAnimationLoop(z),z===null?nr.stop():nr.start()},Ye.addEventListener("sessionstart",Oo),Ye.addEventListener("sessionend",tr),this.render=function(z,ue){if(ue!==void 0&&ue.isCamera!==!0){un("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ue.parent===null&&ue.matrixWorldAutoUpdate===!0&&ue.updateMatrixWorld(),Ye.enabled===!0&&Ye.isPresenting===!0&&(Ye.cameraAutoUpdate===!0&&Ye.updateCamera(ue),ue=Ye.getCamera()),z.isScene===!0&&z.onBeforeRender(E,z,ue,R),T=et.get(z,L.length),T.init(ue),L.push(T),xe.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),X.setFromProjectionMatrix(xe,_r,ue.reversedDepth),de=this.localClippingEnabled,j=_e.init(this.clippingPlanes,de),w=Ve.get(z,A.length),w.init(),A.push(w),Ye.enabled===!0&&Ye.isPresenting===!0){const qe=E.xr.getDepthSensingMesh();qe!==null&&ws(qe,ue,-1/0,E.sortObjects)}ws(z,ue,0,E.sortObjects),w.finish(),E.sortObjects===!0&&w.sort(B,J),Te=Ye.enabled===!1||Ye.isPresenting===!1||Ye.hasDepthSensing()===!1,Te&&Ie.addToRenderList(w,z),this.info.render.frame++,j===!0&&_e.beginShadows();const Ce=T.state.shadowsArray;le.render(Ce,z,ue),j===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();const Re=w.opaque,me=w.transmissive;if(T.setupLights(),ue.isArrayCamera){const qe=ue.cameras;if(me.length>0)for(let Qe=0,rt=qe.length;Qe<rt;Qe++){const nt=qe[Qe];Gi(Re,me,z,nt)}Te&&Ie.render(z);for(let Qe=0,rt=qe.length;Qe<rt;Qe++){const nt=qe[Qe];Fa(w,z,nt,nt.viewport)}}else me.length>0&&Gi(Re,me,z,ue),Te&&Ie.render(z),Fa(w,z,ue);R!==null&&C===0&&(Pe.updateMultisampleRenderTarget(R),Pe.updateRenderTargetMipmap(R)),z.isScene===!0&&z.onAfterRender(E,z,ue),ee.resetDefaultState(),N=-1,O=null,L.pop(),L.length>0?(T=L[L.length-1],j===!0&&_e.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,A.pop(),A.length>0?w=A[A.length-1]:w=null};function ws(z,ue,Ce,Re){if(z.visible===!1)return;if(z.layers.test(ue.layers)){if(z.isGroup)Ce=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(ue);else if(z.isLight)T.pushLight(z),z.castShadow&&T.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||X.intersectsSprite(z)){Re&&De.setFromMatrixPosition(z.matrixWorld).applyMatrix4(xe);const Qe=Se.update(z),rt=z.material;rt.visible&&w.push(z,Qe,rt,Ce,De.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||X.intersectsObject(z))){const Qe=Se.update(z),rt=z.material;if(Re&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),De.copy(z.boundingSphere.center)):(Qe.boundingSphere===null&&Qe.computeBoundingSphere(),De.copy(Qe.boundingSphere.center)),De.applyMatrix4(z.matrixWorld).applyMatrix4(xe)),Array.isArray(rt)){const nt=Qe.groups;for(let ct=0,ot=nt.length;ct<ot;ct++){const st=nt[ct],Mt=rt[st.materialIndex];Mt&&Mt.visible&&w.push(z,Qe,Mt,Ce,De.z,st)}}else rt.visible&&w.push(z,Qe,rt,Ce,De.z,null)}}const qe=z.children;for(let Qe=0,rt=qe.length;Qe<rt;Qe++)ws(qe[Qe],ue,Ce,Re)}function Fa(z,ue,Ce,Re){const{opaque:me,transmissive:qe,transparent:Qe}=z;T.setupLightsView(Ce),j===!0&&_e.setGlobalState(E.clippingPlanes,Ce),Re&&he.viewport(H.copy(Re)),me.length>0&&Er(me,ue,Ce),qe.length>0&&Er(qe,ue,Ce),Qe.length>0&&Er(Qe,ue,Ce),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Gi(z,ue,Ce,Re){if((Ce.isScene===!0?Ce.overrideMaterial:null)!==null)return;T.state.transmissionRenderTarget[Re.id]===void 0&&(T.state.transmissionRenderTarget[Re.id]=new gs(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Fo:er,minFilter:cs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));const qe=T.state.transmissionRenderTarget[Re.id],Qe=Re.viewport||H;qe.setSize(Qe.z*E.transmissionResolutionScale,Qe.w*E.transmissionResolutionScale);const rt=E.getRenderTarget(),nt=E.getActiveCubeFace(),ct=E.getActiveMipmapLevel();E.setRenderTarget(qe),E.getClearColor(K),Q=E.getClearAlpha(),Q<1&&E.setClearColor(16777215,.5),E.clear(),Te&&Ie.render(Ce);const ot=E.toneMapping;E.toneMapping=Qr;const st=Re.viewport;if(Re.viewport!==void 0&&(Re.viewport=void 0),T.setupLightsView(Re),j===!0&&_e.setGlobalState(E.clippingPlanes,Re),Er(z,Ce,Re),Pe.updateMultisampleRenderTarget(qe),Pe.updateRenderTargetMipmap(qe),re.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let At=0,It=ue.length;At<It;At++){const jt=ue[At],{object:Ht,geometry:lt,material:pt,group:Nt}=jt;if(pt.side===Gn&&Ht.layers.test(Re.layers)){const Fn=pt.side;pt.side=pi,pt.needsUpdate=!0,Bo(Ht,Ce,Re,lt,pt,Nt),pt.side=Fn,pt.needsUpdate=!0,Mt=!0}}Mt===!0&&(Pe.updateMultisampleRenderTarget(qe),Pe.updateRenderTargetMipmap(qe))}E.setRenderTarget(rt,nt,ct),E.setClearColor(K,Q),st!==void 0&&(Re.viewport=st),E.toneMapping=ot}function Er(z,ue,Ce){const Re=ue.isScene===!0?ue.overrideMaterial:null;for(let me=0,qe=z.length;me<qe;me++){const Qe=z[me],{object:rt,geometry:nt,group:ct}=Qe;let ot=Qe.material;ot.allowOverride===!0&&Re!==null&&(ot=Re),rt.layers.test(Ce.layers)&&Bo(rt,ue,Ce,nt,ot,ct)}}function Bo(z,ue,Ce,Re,me,qe){z.onBeforeRender(E,ue,Ce,Re,me,qe),z.modelViewMatrix.multiplyMatrices(Ce.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),me.onBeforeRender(E,ue,Ce,Re,z,qe),me.transparent===!0&&me.side===Gn&&me.forceSinglePass===!1?(me.side=pi,me.needsUpdate=!0,E.renderBufferDirect(Ce,ue,Re,me,z,qe),me.side=Sr,me.needsUpdate=!0,E.renderBufferDirect(Ce,ue,Re,me,z,qe),me.side=Gn):E.renderBufferDirect(Ce,ue,Re,me,z,qe),z.onAfterRender(E,ue,Ce,Re,me,qe)}function Tr(z,ue,Ce){ue.isScene!==!0&&(ue=Ne);const Re=pe.get(z),me=T.state.lights,qe=T.state.shadowsArray,Qe=me.state.version,rt=be.getParameters(z,me.state,qe,ue,Ce),nt=be.getProgramCacheKey(rt);let ct=Re.programs;Re.environment=z.isMeshStandardMaterial?ue.environment:null,Re.fog=ue.fog,Re.envMap=(z.isMeshStandardMaterial?P:F).get(z.envMap||Re.environment),Re.envMapRotation=Re.environment!==null&&z.envMap===null?ue.environmentRotation:z.envMapRotation,ct===void 0&&(z.addEventListener("dispose",dt),ct=new Map,Re.programs=ct);let ot=ct.get(nt);if(ot!==void 0){if(Re.currentProgram===ot&&Re.lightsStateVersion===Qe)return Es(z,rt),ot}else rt.uniforms=be.getUniforms(z),z.onBeforeCompile(rt,E),ot=be.acquireProgram(rt,nt),ct.set(nt,ot),Re.uniforms=rt.uniforms;const st=Re.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(st.clippingPlanes=_e.uniform),Es(z,rt),Re.needsLights=Ts(z),Re.lightsStateVersion=Qe,Re.needsLights&&(st.ambientLightColor.value=me.state.ambient,st.lightProbe.value=me.state.probe,st.directionalLights.value=me.state.directional,st.directionalLightShadows.value=me.state.directionalShadow,st.spotLights.value=me.state.spot,st.spotLightShadows.value=me.state.spotShadow,st.rectAreaLights.value=me.state.rectArea,st.ltc_1.value=me.state.rectAreaLTC1,st.ltc_2.value=me.state.rectAreaLTC2,st.pointLights.value=me.state.point,st.pointLightShadows.value=me.state.pointShadow,st.hemisphereLights.value=me.state.hemi,st.directionalShadowMap.value=me.state.directionalShadowMap,st.directionalShadowMatrix.value=me.state.directionalShadowMatrix,st.spotShadowMap.value=me.state.spotShadowMap,st.spotLightMatrix.value=me.state.spotLightMatrix,st.spotLightMap.value=me.state.spotLightMap,st.pointShadowMap.value=me.state.pointShadowMap,st.pointShadowMatrix.value=me.state.pointShadowMatrix),Re.currentProgram=ot,Re.uniformsList=null,ot}function Ua(z){if(z.uniformsList===null){const ue=z.currentProgram.getUniforms();z.uniformsList=$u.seqWithValue(ue.seq,z.uniforms)}return z.uniformsList}function Es(z,ue){const Ce=pe.get(z);Ce.outputColorSpace=ue.outputColorSpace,Ce.batching=ue.batching,Ce.batchingColor=ue.batchingColor,Ce.instancing=ue.instancing,Ce.instancingColor=ue.instancingColor,Ce.instancingMorph=ue.instancingMorph,Ce.skinning=ue.skinning,Ce.morphTargets=ue.morphTargets,Ce.morphNormals=ue.morphNormals,Ce.morphColors=ue.morphColors,Ce.morphTargetsCount=ue.morphTargetsCount,Ce.numClippingPlanes=ue.numClippingPlanes,Ce.numIntersection=ue.numClipIntersection,Ce.vertexAlphas=ue.vertexAlphas,Ce.vertexTangents=ue.vertexTangents,Ce.toneMapping=ue.toneMapping}function Ar(z,ue,Ce,Re,me){ue.isScene!==!0&&(ue=Ne),Pe.resetTextureUnits();const qe=ue.fog,Qe=Re.isMeshStandardMaterial?ue.environment:null,rt=R===null?E.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ms,nt=(Re.isMeshStandardMaterial?P:F).get(Re.envMap||Qe),ct=Re.vertexColors===!0&&!!Ce.attributes.color&&Ce.attributes.color.itemSize===4,ot=!!Ce.attributes.tangent&&(!!Re.normalMap||Re.anisotropy>0),st=!!Ce.morphAttributes.position,Mt=!!Ce.morphAttributes.normal,At=!!Ce.morphAttributes.color;let It=Qr;Re.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(It=E.toneMapping);const jt=Ce.morphAttributes.position||Ce.morphAttributes.normal||Ce.morphAttributes.color,Ht=jt!==void 0?jt.length:0,lt=pe.get(Re),pt=T.state.lights;if(j===!0&&(de===!0||z!==O)){const Gt=z===O&&Re.id===N;_e.setState(Re,z,Gt)}let Nt=!1;Re.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==pt.state.version||lt.outputColorSpace!==rt||me.isBatchedMesh&&lt.batching===!1||!me.isBatchedMesh&&lt.batching===!0||me.isBatchedMesh&&lt.batchingColor===!0&&me.colorTexture===null||me.isBatchedMesh&&lt.batchingColor===!1&&me.colorTexture!==null||me.isInstancedMesh&&lt.instancing===!1||!me.isInstancedMesh&&lt.instancing===!0||me.isSkinnedMesh&&lt.skinning===!1||!me.isSkinnedMesh&&lt.skinning===!0||me.isInstancedMesh&&lt.instancingColor===!0&&me.instanceColor===null||me.isInstancedMesh&&lt.instancingColor===!1&&me.instanceColor!==null||me.isInstancedMesh&&lt.instancingMorph===!0&&me.morphTexture===null||me.isInstancedMesh&&lt.instancingMorph===!1&&me.morphTexture!==null||lt.envMap!==nt||Re.fog===!0&&lt.fog!==qe||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==_e.numPlanes||lt.numIntersection!==_e.numIntersection)||lt.vertexAlphas!==ct||lt.vertexTangents!==ot||lt.morphTargets!==st||lt.morphNormals!==Mt||lt.morphColors!==At||lt.toneMapping!==It||lt.morphTargetsCount!==Ht)&&(Nt=!0):(Nt=!0,lt.__version=Re.version);let Fn=lt.currentProgram;Nt===!0&&(Fn=Tr(Re,ue,me));let Cr=!1,Yn=!1,za=!1;const Kt=Fn.getUniforms(),An=lt.uniforms;if(he.useProgram(Fn.program)&&(Cr=!0,Yn=!0,za=!0),Re.id!==N&&(N=Re.id,Yn=!0),Cr||O!==z){he.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Kt.setValue(U,"projectionMatrix",z.projectionMatrix),Kt.setValue(U,"viewMatrix",z.matrixWorldInverse);const Dt=Kt.map.cameraPosition;Dt!==void 0&&Dt.setValue(U,Ee.setFromMatrixPosition(z.matrixWorld)),ae.logarithmicDepthBuffer&&Kt.setValue(U,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(Re.isMeshPhongMaterial||Re.isMeshToonMaterial||Re.isMeshLambertMaterial||Re.isMeshBasicMaterial||Re.isMeshStandardMaterial||Re.isShaderMaterial)&&Kt.setValue(U,"isOrthographic",z.isOrthographicCamera===!0),O!==z&&(O=z,Yn=!0,za=!0)}if(me.isSkinnedMesh){Kt.setOptional(U,me,"bindMatrix"),Kt.setOptional(U,me,"bindMatrixInverse");const Gt=me.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Kt.setValue(U,"boneTexture",Gt.boneTexture,Pe))}me.isBatchedMesh&&(Kt.setOptional(U,me,"batchingTexture"),Kt.setValue(U,"batchingTexture",me._matricesTexture,Pe),Kt.setOptional(U,me,"batchingIdTexture"),Kt.setValue(U,"batchingIdTexture",me._indirectTexture,Pe),Kt.setOptional(U,me,"batchingColorTexture"),me._colorsTexture!==null&&Kt.setValue(U,"batchingColorTexture",me._colorsTexture,Pe));const jn=Ce.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&ze.update(me,Ce,Fn),(Yn||lt.receiveShadow!==me.receiveShadow)&&(lt.receiveShadow=me.receiveShadow,Kt.setValue(U,"receiveShadow",me.receiveShadow)),Re.isMeshGouraudMaterial&&Re.envMap!==null&&(An.envMap.value=nt,An.flipEnvMap.value=nt.isCubeTexture&&nt.isRenderTargetTexture===!1?-1:1),Re.isMeshStandardMaterial&&Re.envMap===null&&ue.environment!==null&&(An.envMapIntensity.value=ue.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=_5()),Yn&&(Kt.setValue(U,"toneMappingExposure",E.toneMappingExposure),lt.needsLights&&mc(An,za),qe&&Re.fog===!0&&Je.refreshFogUniforms(An,qe),Je.refreshMaterialUniforms(An,Re,$,se,T.state.transmissionRenderTarget[z.id]),$u.upload(U,Ua(lt),An,Pe)),Re.isShaderMaterial&&Re.uniformsNeedUpdate===!0&&($u.upload(U,Ua(lt),An,Pe),Re.uniformsNeedUpdate=!1),Re.isSpriteMaterial&&Kt.setValue(U,"center",me.center),Kt.setValue(U,"modelViewMatrix",me.modelViewMatrix),Kt.setValue(U,"normalMatrix",me.normalMatrix),Kt.setValue(U,"modelMatrix",me.matrixWorld),Re.isShaderMaterial||Re.isRawShaderMaterial){const Gt=Re.uniformsGroups;for(let Dt=0,na=Gt.length;Dt<na;Dt++){const gi=Gt[Dt];je.update(gi,Fn),je.bind(gi,Fn)}}return Fn}function mc(z,ue){z.ambientLightColor.needsUpdate=ue,z.lightProbe.needsUpdate=ue,z.directionalLights.needsUpdate=ue,z.directionalLightShadows.needsUpdate=ue,z.pointLights.needsUpdate=ue,z.pointLightShadows.needsUpdate=ue,z.spotLights.needsUpdate=ue,z.spotLightShadows.needsUpdate=ue,z.rectAreaLights.needsUpdate=ue,z.hemisphereLights.needsUpdate=ue}function Ts(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(z,ue,Ce){const Re=pe.get(z);Re.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,Re.__autoAllocateDepthBuffer===!1&&(Re.__useRenderToTexture=!1),pe.get(z.texture).__webglTexture=ue,pe.get(z.depthTexture).__webglTexture=Re.__autoAllocateDepthBuffer?void 0:Ce,Re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,ue){const Ce=pe.get(z);Ce.__webglFramebuffer=ue,Ce.__useDefaultFramebuffer=ue===void 0};const Vo=U.createFramebuffer();this.setRenderTarget=function(z,ue=0,Ce=0){R=z,k=ue,C=Ce;let Re=!0,me=null,qe=!1,Qe=!1;if(z){const nt=pe.get(z);if(nt.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(U.FRAMEBUFFER,null),Re=!1;else if(nt.__webglFramebuffer===void 0)Pe.setupRenderTarget(z);else if(nt.__hasExternalTextures)Pe.rebindTextures(z,pe.get(z.texture).__webglTexture,pe.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){const st=z.depthTexture;if(nt.__boundDepthTexture!==st){if(st!==null&&pe.has(st)&&(z.width!==st.image.width||z.height!==st.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(z)}}const ct=z.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(Qe=!0);const ot=pe.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(ot[ue])?me=ot[ue][Ce]:me=ot[ue],qe=!0):z.samples>0&&Pe.useMultisampledRTT(z)===!1?me=pe.get(z).__webglMultisampledFramebuffer:Array.isArray(ot)?me=ot[Ce]:me=ot,H.copy(z.viewport),G.copy(z.scissor),W=z.scissorTest}else H.copy(ie).multiplyScalar($).floor(),G.copy(ne).multiplyScalar($).floor(),W=fe;if(Ce!==0&&(me=Vo),he.bindFramebuffer(U.FRAMEBUFFER,me)&&Re&&he.drawBuffers(z,me),he.viewport(H),he.scissor(G),he.setScissorTest(W),qe){const nt=pe.get(z.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+ue,nt.__webglTexture,Ce)}else if(Qe){const nt=ue;for(let ct=0;ct<z.textures.length;ct++){const ot=pe.get(z.textures[ct]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ct,ot.__webglTexture,Ce,nt)}}else if(z!==null&&Ce!==0){const nt=pe.get(z.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,nt.__webglTexture,Ce)}N=-1},this.readRenderTargetPixels=function(z,ue,Ce,Re,me,qe,Qe,rt=0){if(!(z&&z.isWebGLRenderTarget)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=pe.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Qe!==void 0&&(nt=nt[Qe]),nt){he.bindFramebuffer(U.FRAMEBUFFER,nt);try{const ct=z.textures[rt],ot=ct.format,st=ct.type;if(!ae.textureFormatReadable(ot)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(st)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ue>=0&&ue<=z.width-Re&&Ce>=0&&Ce<=z.height-me&&(z.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+rt),U.readPixels(ue,Ce,Re,me,at.convert(ot),at.convert(st),qe))}finally{const ct=R!==null?pe.get(R).__webglFramebuffer:null;he.bindFramebuffer(U.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(z,ue,Ce,Re,me,qe,Qe,rt=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=pe.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Qe!==void 0&&(nt=nt[Qe]),nt)if(ue>=0&&ue<=z.width-Re&&Ce>=0&&Ce<=z.height-me){he.bindFramebuffer(U.FRAMEBUFFER,nt);const ct=z.textures[rt],ot=ct.format,st=ct.type;if(!ae.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Mt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Mt),U.bufferData(U.PIXEL_PACK_BUFFER,qe.byteLength,U.STREAM_READ),z.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+rt),U.readPixels(ue,Ce,Re,me,at.convert(ot),at.convert(st),0);const At=R!==null?pe.get(R).__webglFramebuffer:null;he.bindFramebuffer(U.FRAMEBUFFER,At);const It=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await iM(U,It,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Mt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,qe),U.deleteBuffer(Mt),U.deleteSync(It),qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,ue=null,Ce=0){const Re=Math.pow(2,-Ce),me=Math.floor(z.image.width*Re),qe=Math.floor(z.image.height*Re),Qe=ue!==null?ue.x:0,rt=ue!==null?ue.y:0;Pe.setTexture2D(z,0),U.copyTexSubImage2D(U.TEXTURE_2D,Ce,0,0,Qe,rt,me,qe),he.unbindTexture()};const Ho=U.createFramebuffer(),ir=U.createFramebuffer();this.copyTextureToTexture=function(z,ue,Ce=null,Re=null,me=0,qe=null){qe===null&&(me!==0?(jl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),qe=me,me=0):qe=0);let Qe,rt,nt,ct,ot,st,Mt,At,It;const jt=z.isCompressedTexture?z.mipmaps[qe]:z.image;if(Ce!==null)Qe=Ce.max.x-Ce.min.x,rt=Ce.max.y-Ce.min.y,nt=Ce.isBox3?Ce.max.z-Ce.min.z:1,ct=Ce.min.x,ot=Ce.min.y,st=Ce.isBox3?Ce.min.z:0;else{const jn=Math.pow(2,-me);Qe=Math.floor(jt.width*jn),rt=Math.floor(jt.height*jn),z.isDataArrayTexture?nt=jt.depth:z.isData3DTexture?nt=Math.floor(jt.depth*jn):nt=1,ct=0,ot=0,st=0}Re!==null?(Mt=Re.x,At=Re.y,It=Re.z):(Mt=0,At=0,It=0);const Ht=at.convert(ue.format),lt=at.convert(ue.type);let pt;ue.isData3DTexture?(Pe.setTexture3D(ue,0),pt=U.TEXTURE_3D):ue.isDataArrayTexture||ue.isCompressedArrayTexture?(Pe.setTexture2DArray(ue,0),pt=U.TEXTURE_2D_ARRAY):(Pe.setTexture2D(ue,0),pt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,ue.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,ue.unpackAlignment);const Nt=U.getParameter(U.UNPACK_ROW_LENGTH),Fn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Cr=U.getParameter(U.UNPACK_SKIP_PIXELS),Yn=U.getParameter(U.UNPACK_SKIP_ROWS),za=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,jt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,jt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ct),U.pixelStorei(U.UNPACK_SKIP_ROWS,ot),U.pixelStorei(U.UNPACK_SKIP_IMAGES,st);const Kt=z.isDataArrayTexture||z.isData3DTexture,An=ue.isDataArrayTexture||ue.isData3DTexture;if(z.isDepthTexture){const jn=pe.get(z),Gt=pe.get(ue),Dt=pe.get(jn.__renderTarget),na=pe.get(Gt.__renderTarget);he.bindFramebuffer(U.READ_FRAMEBUFFER,Dt.__webglFramebuffer),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,na.__webglFramebuffer);for(let gi=0;gi<nt;gi++)Kt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pe.get(z).__webglTexture,me,st+gi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pe.get(ue).__webglTexture,qe,It+gi)),U.blitFramebuffer(ct,ot,Qe,rt,Mt,At,Qe,rt,U.DEPTH_BUFFER_BIT,U.NEAREST);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(me!==0||z.isRenderTargetTexture||pe.has(z)){const jn=pe.get(z),Gt=pe.get(ue);he.bindFramebuffer(U.READ_FRAMEBUFFER,Ho),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,ir);for(let Dt=0;Dt<nt;Dt++)Kt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,jn.__webglTexture,me,st+Dt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,jn.__webglTexture,me),An?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.__webglTexture,qe,It+Dt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Gt.__webglTexture,qe),me!==0?U.blitFramebuffer(ct,ot,Qe,rt,Mt,At,Qe,rt,U.COLOR_BUFFER_BIT,U.NEAREST):An?U.copyTexSubImage3D(pt,qe,Mt,At,It+Dt,ct,ot,Qe,rt):U.copyTexSubImage2D(pt,qe,Mt,At,ct,ot,Qe,rt);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else An?z.isDataTexture||z.isData3DTexture?U.texSubImage3D(pt,qe,Mt,At,It,Qe,rt,nt,Ht,lt,jt.data):ue.isCompressedArrayTexture?U.compressedTexSubImage3D(pt,qe,Mt,At,It,Qe,rt,nt,Ht,jt.data):U.texSubImage3D(pt,qe,Mt,At,It,Qe,rt,nt,Ht,lt,jt):z.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,qe,Mt,At,Qe,rt,Ht,lt,jt.data):z.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,qe,Mt,At,jt.width,jt.height,Ht,jt.data):U.texSubImage2D(U.TEXTURE_2D,qe,Mt,At,Qe,rt,Ht,lt,jt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Nt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Fn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Cr),U.pixelStorei(U.UNPACK_SKIP_ROWS,Yn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,za),qe===0&&ue.generateMipmaps&&U.generateMipmap(pt),he.unbindTexture()},this.initRenderTarget=function(z){pe.get(z).__webglFramebuffer===void 0&&Pe.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?Pe.setTextureCube(z,0):z.isData3DTexture?Pe.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?Pe.setTexture2DArray(z,0):Pe.setTexture2D(z,0),he.unbindTexture()},this.resetState=function(){k=0,C=0,R=null,he.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _r}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}}var Yh={exports:{}},_l={};var c1;function S5(){if(c1)return _l;c1=1;var i=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function t(r,s,o){var c=null;if(o!==void 0&&(c=""+o),s.key!==void 0&&(c=""+s.key),"key"in s){o={};for(var u in s)u!=="key"&&(o[u]=s[u])}else o=s;return s=o.ref,{$$typeof:i,type:r,key:c,ref:s!==void 0?s:null,props:o}}return _l.Fragment=e,_l.jsx=t,_l.jsxs=t,_l}var u1;function M5(){return u1||(u1=1,Yh.exports=S5()),Yh.exports}var X3=M5(),jh={exports:{}},$h={},Zh={exports:{}},Jh={};var f1;function w5(){if(f1)return Jh;f1=1;var i=e3();function e(p,y){return p===y&&(p!==0||1/p===1/y)||p!==p&&y!==y}var t=typeof Object.is=="function"?Object.is:e,r=i.useState,s=i.useEffect,o=i.useLayoutEffect,c=i.useDebugValue;function u(p,y){var g=y(),_=r({inst:{value:g,getSnapshot:y}}),M=_[0].inst,b=_[1];return o(function(){M.value=g,M.getSnapshot=y,d(M)&&b({inst:M})},[p,g,y]),s(function(){return d(M)&&b({inst:M}),p(function(){d(M)&&b({inst:M})})},[p]),c(g),g}function d(p){var y=p.getSnapshot;p=p.value;try{var g=y();return!t(p,g)}catch{return!0}}function h(p,y){return y()}var m=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?h:u;return Jh.useSyncExternalStore=i.useSyncExternalStore!==void 0?i.useSyncExternalStore:m,Jh}var d1;function E5(){return d1||(d1=1,Zh.exports=w5()),Zh.exports}var h1;function T5(){if(h1)return $h;h1=1;var i=e3(),e=E5();function t(h,m){return h===m&&(h!==0||1/h===1/m)||h!==h&&m!==m}var r=typeof Object.is=="function"?Object.is:t,s=e.useSyncExternalStore,o=i.useRef,c=i.useEffect,u=i.useMemo,d=i.useDebugValue;return $h.useSyncExternalStoreWithSelector=function(h,m,p,y,g){var _=o(null);if(_.current===null){var M={hasValue:!1,value:null};_.current=M}else M=_.current;_=u(function(){function v(E){if(!w){if(w=!0,T=E,E=y(E),g!==void 0&&M.hasValue){var I=M.value;if(g(I,E))return A=I}return A=E}if(I=A,r(T,E))return I;var k=y(E);return g!==void 0&&g(I,k)?(T=E,I):(T=E,A=k)}var w=!1,T,A,L=p===void 0?null:p;return[function(){return v(m())},L===null?void 0:function(){return v(L())}]},[m,p,y,g]);var b=s(h,_[0],_[1]);return c(function(){M.hasValue=!0,M.value=b},[b]),d(b),b},$h}var p1;function A5(){return p1||(p1=1,jh.exports=T5()),jh.exports}var C5=A5();const R5=t3(C5),m1=i=>{let e;const t=new Set,r=(h,m)=>{const p=typeof h=="function"?h(e):h;if(!Object.is(p,e)){const y=e;e=m??(typeof p!="object"||p===null)?p:Object.assign({},e,p),t.forEach(g=>g(e,y))}},s=()=>e,u={setState:r,getState:s,getInitialState:()=>d,subscribe:h=>(t.add(h),()=>t.delete(h))},d=e=i(r,s,u);return u},P5=(i=>i?m1(i):m1),{useSyncExternalStoreWithSelector:L5}=R5,I5=i=>i;function N5(i,e=I5,t){const r=L5(i.subscribe,i.getState,i.getInitialState,e,t);return V.useDebugValue(r),r}const g1=(i,e)=>{const t=P5(i),r=(s,o=e)=>N5(t,s,o);return Object.assign(r,t),r},D5=((i,e)=>i?g1(i,e):g1);var qr=cS();const F5=t3(qr),j0=((i,e)=>typeof window<"u"&&(((i=window.document)==null?void 0:i.createElement)||((e=window.navigator)==null?void 0:e.product)==="ReactNative"))()?ye.useLayoutEffect:ye.useEffect;function U5(i){const e=ye.useRef(i);return j0(()=>{e.current=i},[i]),e}function $0(i){let e=i.root;for(;e.getState().previousRoot;)e=e.getState().previousRoot;return e}const q3=i=>i&&i.isOrthographicCamera,z5=i=>i!=null&&(typeof i=="string"||typeof i=="number"||i.isColor),x1=()=>{};function Z0(i){var e;const t=typeof window<"u"?(e=window.devicePixelRatio)!=null?e:2:1;return Array.isArray(i)?Math.min(Math.max(i[0],t),i[1]):i}function k5(i){if(typeof window>"u"||typeof window.matchMedia!="function"||!window.devicePixelRatio)return()=>{};let e;const t=()=>{try{var o,c;e=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),typeof((o=e)==null?void 0:o.addEventListener)=="function"?e.addEventListener("change",s):(c=e)==null||c.addListener==null||c.addListener(s)}catch{e=void 0}},r=()=>{var o,c;typeof((o=e)==null?void 0:o.removeEventListener)=="function"?e.removeEventListener("change",s):(c=e)==null||c.removeListener==null||c.removeListener(s),e=void 0},s=()=>{r(),t(),i()};return t(),r}const _n={obj:i=>i===Object(i)&&!_n.arr(i)&&typeof i!="function",fun:i=>typeof i=="function",str:i=>typeof i=="string",num:i=>typeof i=="number",boo:i=>typeof i=="boolean",und:i=>i===void 0,nul:i=>i===null,arr:i=>Array.isArray(i),equ(i,e,{arrays:t="shallow",objects:r="reference",strict:s=!0}={}){if(typeof i!=typeof e||!!i!=!!e)return!1;if(_n.str(i)||_n.num(i)||_n.boo(i))return i===e;const o=_n.obj(i);if(o&&r==="reference")return i===e;const c=_n.arr(i);if(c&&t==="reference")return i===e;if((c||o)&&i===e)return!0;let u;for(u in i)if(!(u in e))return!1;if(o&&t==="shallow"&&r==="shallow"){for(u in s?e:i)if(!_n.equ(i[u],e[u],{strict:s,objects:"reference"}))return!1}else for(u in s?e:i)if(i[u]!==e[u])return!1;if(_n.und(u)){if(c&&i.length===0&&e.length===0||o&&Object.keys(i).length===0&&Object.keys(e).length===0)return!0;if(i!==e)return!1}return!0}};function O5(i){i.type!=="Scene"&&(i.dispose==null||i.dispose());for(const e in i){const t=i[e];t?.type!=="Scene"&&(t==null||t.dispose==null||t.dispose())}}const Y3=["children","key","ref"];function f0(i){const e={};for(const t in i)Y3.includes(t)||(e[t]=i[t]);return e}function uf(i,e,t,r){const s=i;let o=s?.__r3f;return o||(o={root:e,type:t,parent:null,children:[],props:f0(r),object:s,eventCount:0,handlers:{},previousVisible:void 0,isHidden:!1},s&&(s.__r3f=o)),o}function tc(i,e){if(!e.includes("-"))return{root:i,key:e,target:i[e]};if(e in i)return{root:i,key:e,target:i[e]};let t=i;const r=e.split("-");for(const s of r){if(typeof t!="object"||t===null){if(t!==void 0){const o=r.slice(r.indexOf(s)).join("-");return{root:t,key:o,target:void 0}}return{root:i,key:e,target:void 0}}e=s,i=t,t=t[e]}return{root:i,key:e,target:t}}const v1=/-\d+$/;function ff(i,e){if(_n.str(e.props.attach)){if(v1.test(e.props.attach)){const s=e.props.attach.replace(v1,""),{root:o,key:c}=tc(i.object,s);Array.isArray(o[c])||(o[c]=[])}const{root:t,key:r}=tc(i.object,e.props.attach);e.previousAttach=t[r],t[r]=e.object}else _n.fun(e.props.attach)&&(e.previousAttach=e.props.attach(i.object,e.object))}function df(i,e){if(_n.str(e.props.attach)){const{root:t,key:r}=tc(i.object,e.props.attach),s=e.previousAttach;s===void 0?delete t[r]:t[r]=s}else e.previousAttach==null||e.previousAttach(i.object,e.object);delete e.previousAttach}const d0=[...Y3,"args","dispose","attach","object","onUpdate","dispose"],y1=new Map;function B5(i){let e=y1.get(i.constructor);try{e||(e=new i.constructor,y1.set(i.constructor,e))}catch{}return e}function V5(i,e){const t={};for(const r in e)if(!d0.includes(r)&&!_n.equ(e[r],i.props[r])){t[r]=e[r];for(const s in e)s.startsWith(`${r}-`)&&(t[s]=e[s])}for(const r in i.props){if(d0.includes(r)||e.hasOwnProperty(r))continue;const{root:s,key:o}=tc(i.object,r);if(s.constructor&&s.constructor.length===0){const c=B5(s);_n.und(c)||(t[r]=c[o])}else t[r]=0}return t}const H5=["map","emissiveMap","sheenColorMap","specularColorMap","envMap"],G5=/^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;function us(i,e){var t;const r=i.__r3f,s=r&&$0(r).getState(),o=r?.eventCount;for(const u in e){let d=e[u];if(d0.includes(u))continue;if(r&&G5.test(u)){typeof d=="function"?r.handlers[u]=d:delete r.handlers[u],r.eventCount=Object.keys(r.handlers).length;continue}if(d===void 0)continue;if(u==="visible"&&r!=null&&r.isHidden&&r.previousVisible!==void 0){r.previousVisible=d;continue}let{root:h,key:m,target:p}=tc(i,u);if(p===void 0&&(typeof h!="object"||h===null))throw Error(`R3F: Cannot set "${u}". Ensure it is an object before setting "${m}".`);if(p instanceof Zl&&d instanceof Zl)p.mask=d.mask;else if(p instanceof St&&z5(d))p.set(d);else if(p!==null&&typeof p=="object"&&typeof p.set=="function"&&typeof p.copy=="function"&&d!=null&&d.constructor&&p.constructor===d.constructor)p.copy(d);else if(p!==null&&typeof p=="object"&&typeof p.set=="function"&&Array.isArray(d))typeof p.fromArray=="function"?p.fromArray(d):p.set(...d);else if(p!==null&&typeof p=="object"&&typeof p.set=="function"&&typeof d=="number")typeof p.setScalar=="function"?p.setScalar(d):p.set(d);else if(h instanceof Lt&&m==="uniforms"&&_n.obj(d)){_n.obj(h.uniforms)||(h.uniforms={});const y=h.uniforms,g=d;for(const _ in g){const M=g[_],b=y[_];b?Object.assign(b,M):y[_]={...M}}}else{var c;h[m]=d,s&&!s.linear&&H5.includes(m)&&(c=h[m])!=null&&c.isTexture&&h[m].format===Vi&&h[m].type===er&&(h[m].colorSpace=hi)}}if(r!=null&&r.parent&&s!=null&&s.internal&&(t=r.object)!=null&&t.isObject3D&&o!==r.eventCount){const u=r.object,d=s.internal.interaction.indexOf(u);d>-1&&s.internal.interaction.splice(d,1),r.eventCount&&u.raycast!==null&&s.internal.interaction.push(u)}return r&&r.props.attach===void 0&&(r.object.isBufferGeometry?r.props.attach="geometry":r.object.isMaterial&&(r.props.attach="material")),r&&uc(r),i}function uc(i){var e;if(!i.parent)return;i.props.onUpdate==null||i.props.onUpdate(i.object);const t=(e=i.root)==null||e.getState==null?void 0:e.getState();t&&t.internal.frames===0&&t.invalidate()}function W5(i,e){i.manual||(q3(i)?(i.left=e.width/-2,i.right=e.width/2,i.top=e.height/2,i.bottom=e.height/-2):i.aspect=e.width/e.height,i.updateProjectionMatrix())}const di=i=>i?.isObject3D;function X5(i){return(i.eventObject||i.object).uuid+"/"+i.index+i.instanceId}function q5(i,e,t,r){const s=t.get(e);s&&(t.delete(e),t.size===0&&(i.delete(r),s.target.releasePointerCapture(r)))}function Y5(i,e,t){const{internal:r}=i.getState();for(let s=0;s<r.interaction.length;s++)r.interaction[s]===e&&(r.interaction[s]=t);for(let s=0;s<r.initialHits.length;s++)r.initialHits[s]===e&&(r.initialHits[s]=t);r.hovered.forEach((s,o)=>{if(s.eventObject===e||s.object===e){r.hovered.delete(o);const c={...s,eventObject:s.eventObject===e?t:s.eventObject,object:s.object===e?t:s.object};r.hovered.set(X5(c),c)}}),r.capturedMap.forEach(s=>{for(const[o,c]of Array.from(s)){const{intersection:u}=c;o!==e&&u.object!==e&&u.eventObject!==e||(o===e&&s.delete(o),s.set(o===e?t:o,{...c,intersection:{...u,object:u.object===e?t:u.object,eventObject:u.eventObject===e?t:u.eventObject}}))}})}function j5(i,e){const{internal:t}=i.getState();t.interaction=t.interaction.filter(r=>r!==e),t.initialHits=t.initialHits.filter(r=>r!==e),t.hovered.forEach((r,s)=>{(r.eventObject===e||r.object===e)&&t.hovered.delete(s)}),t.capturedMap.forEach((r,s)=>{q5(t.capturedMap,e,r,s)})}const J0=i=>typeof i?.then=="function",$5=i=>Object.assign(Promise.resolve(i),{status:"fulfilled",value:i}),Z5=i=>{const e=Promise.reject(i);return e.catch(()=>{}),Object.assign(e,{status:"rejected",reason:i})},J5=()=>{let i,e;const t=new Promise((r,s)=>{i=o=>{Object.assign(t,{status:"fulfilled",value:o}),r(o)},e=o=>{Object.assign(t,{status:"rejected",reason:o}),s(o)}});return t.status="pending",t.catch(()=>{}),{promise:t,resolve:i,reject:e}},K0=i=>!!(i!=null&&i.render);function K5(i,e){const t={canvas:i,powerPreference:"high-performance",antialias:!0,alpha:!0};return typeof e=="function"?e(t):K0(e)?e:new W3({...t,...e})}function Q5(i){if((i.hasInitialized==null?void 0:i.hasInitialized())===!1)return;const e=Ol(()=>{var t;return i.dispose?i.dispose():(t=i.renderLists)==null||t.dispose==null?void 0:t.dispose()});if(J0(e))return Promise.resolve(e).catch(t=>console.warn("[R3F] Error disposing renderer",t)).then(()=>Ol(()=>i.forceContextLoss==null?void 0:i.forceContextLoss()));Ol(()=>i.forceContextLoss==null?void 0:i.forceContextLoss())}function eC(i,e){if(i){if(e)return Q5(i);Ol(()=>{var t;return(t=i.renderLists)==null||t.dispose==null?void 0:t.dispose()}),Ol(()=>i.forceContextLoss==null?void 0:i.forceContextLoss())}}function Ol(i){try{return i()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}const j3=ye.createContext(null),tC=(i,e)=>{const t=D5((u,d)=>{const h=new Y,m=new Y,p=new Y;function y(v=d().camera,w=m,T=d().size){const{width:A,height:L,top:E,left:I}=T,k=A/L;w.isVector3?p.copy(w):p.set(...w);const C=v.getWorldPosition(h).distanceTo(p);if(q3(v))return{width:A/v.zoom,height:L/v.zoom,top:E,left:I,factor:1,distance:C,aspect:k};{const R=v.fov*Math.PI/180,N=2*Math.tan(R/2)*C,O=N*(A/L);return{width:O,height:N,top:E,left:I,factor:A/O,distance:C,aspect:k}}}let g;const _=v=>u(w=>({performance:{...w.performance,current:v}})),M=new Xe;return{set:u,get:d,gl:null,camera:null,raycaster:null,events:{priority:1,enabled:!0,connected:!1},scene:null,xr:null,invalidate:(v=1)=>i(d(),v),advance:(v,w)=>e(v,w,d()),legacy:!1,linear:!1,flat:!1,controls:null,clock:new Dw,pointer:M,mouse:M,frameloop:"always",onPointerMissed:void 0,performance:{current:1,min:.5,max:1,debounce:200,regress:()=>{const v=d();g&&clearTimeout(g),v.performance.current!==v.performance.min&&_(v.performance.min),g=setTimeout(()=>_(d().performance.max),v.performance.debounce)}},size:{width:0,height:0,top:0,left:0},viewport:{initialDpr:0,dpr:0,width:0,height:0,top:0,left:0,aspect:0,distance:0,factor:0,getCurrentViewport:y},setEvents:v=>u(w=>({...w,events:{...w.events,...v}})),setSize:(v,w,T=0,A=0)=>{const L=d().camera,E={width:v,height:w,top:T,left:A};u(I=>({size:E,viewport:{...I.viewport,...y(L,m,E)}}))},setDpr:v=>u(w=>{const T=Z0(v);return{viewport:{...w.viewport,dpr:T,initialDpr:w.viewport.initialDpr||T}}}),setFrameloop:(v="always")=>{const w=d().clock;w.stop(),w.elapsedTime=0,v!=="never"&&(w.start(),w.elapsedTime=0),u(()=>({frameloop:v}))},previousRoot:void 0,internal:{interaction:[],hovered:new Map,subscribers:[],initialClick:[0,0],initialHits:[],capturedMap:new Map,lastEvent:ye.createRef(),active:!1,frames:0,priority:0,subscribe:(v,w,T)=>{const A=d().internal;return A.priority=A.priority+(w>0?1:0),A.subscribers.push({ref:v,priority:w,store:T}),A.subscribers=A.subscribers.sort((L,E)=>L.priority-E.priority),()=>{const L=d().internal;L!=null&&L.subscribers&&(L.priority=L.priority-(w>0?1:0),L.subscribers=L.subscribers.filter(E=>E.ref!==v))}}}}}),r=t.getState();let s=r.size,o=r.viewport.dpr,c=r.camera;return t.subscribe(()=>{const{camera:u,size:d,viewport:h,gl:m,set:p}=t.getState();if(d.width!==s.width||d.height!==s.height||h.dpr!==o){s=d,o=h.dpr,W5(u,d),h.dpr>0&&m.setPixelRatio(h.dpr);const y=typeof HTMLCanvasElement<"u"&&m.domElement instanceof HTMLCanvasElement;m.setSize(d.width,d.height,y)}u!==c&&(c=u,p(y=>({viewport:{...y.viewport,...y.viewport.getCurrentViewport(u)}})))}),t.subscribe(u=>i(u)),t};function $3(){const i=ye.useContext(j3);if(!i)throw new Error("R3F: Hooks can only be used within the Canvas component!");return i}function nC(i=t=>t,e){return $3()(i,e)}function Z3(i,e=0){const t=$3(),r=t.getState().internal.subscribe,s=U5(i);return j0(()=>r(s,e,t),[e,r,t]),null}const iC=1,b1=8,Zu=32,_1=2,rC=268435456,aC={objects:"shallow"};function sC(i,e){if(!e&&typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement&&i.parentElement){const{width:t,height:r,top:s,left:o}=i.parentElement.getBoundingClientRect();return{width:t,height:r,top:s,left:o}}else if(!e&&typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas)return{width:i.width,height:i.height,top:0,left:0};return{width:0,height:0,top:0,left:0,...e}}function oC({store:i,configuration:e},t,r){const{gl:s,scene:o,camera:c,shadows:u=!1,linear:d=!1,flat:h=!1,legacy:m=!1,frameloop:p="always",dpr:y=[1,2],performance:g,onPointerMissed:_}=r,M=sC(t,r.size),b={...r,shadows:u,linear:d,flat:h,legacy:m,frameloop:p,size:M},v=i.getState(),w=v.gl,T=e.previous,A=R=>!T||!_n.equ(b[R],T[R],aC);e.previous=void 0;let L=v.raycaster;if(L||v.set({raycaster:L=new Fw}),A("raycaster")){var E;const{params:R,...N}=(E=r.raycaster)!=null?E:{};us(L,{...N,params:{...L.params,...R}})}if(!v.camera||v.camera===e.camera&&A("camera")){e.camera=c;const R=c?.isCamera,N=R?c:r.orthographic?new cc(0,0,0,0,.1,1e3):new Oi(75,0,.1,1e3);R||(N.position.z=5,c&&(us(N,c),N.manual||("aspect"in c||"left"in c||"right"in c||"bottom"in c||"top"in c)&&(N.manual=!0,N.updateProjectionMatrix())),!v.camera&&!(c!=null&&c.rotation)&&N.lookAt(0,0,0)),v.set({camera:N}),L.camera=N}if(!v.scene){let R;o!=null&&o.isScene?(R=o,uf(R,i,"",{})):(R=new w3,uf(R,i,"",{}),o&&us(R,o)),v.set({scene:R})}if(r.events&&!v.events.handlers&&v.set({events:r.events(i)}),A("size")&&v.setSize(M.width,M.height,M.top,M.left),v.viewport.dpr!==Z0(y)&&v.setDpr(y),A("frameloop")&&v.setFrameloop(p),A("onPointerMissed")&&v.set({onPointerMissed:_}),g&&A("performance")&&v.set(R=>({performance:{...R.performance,...g}})),!v.xr){var I;const R=(H,G)=>{const W=i.getState();W.frameloop!=="never"&&iy(H,!0,W,G)},N=()=>{const H=i.getState();H.gl.xr.enabled=H.gl.xr.isPresenting,H.gl.xr.setAnimationLoop(H.gl.xr.isPresenting?R:null),H.gl.xr.isPresenting||tm(H)},O={connect(){const H=i.getState().gl;H.xr.addEventListener("sessionstart",N),H.xr.addEventListener("sessionend",N)},disconnect(){const H=i.getState().gl;H.xr.removeEventListener("sessionstart",N),H.xr.removeEventListener("sessionend",N)}};typeof((I=w.xr)==null?void 0:I.addEventListener)=="function"&&O.connect(),v.set({xr:O})}if(w.shadowMap&&A("shadows")){const R=w.shadowMap.enabled,N=w.shadowMap.type;if(w.shadowMap.enabled=!!u,_n.boo(u))w.shadowMap.type=Dl;else if(_n.str(u)){var k;const O={basic:bS,percentage:C0,soft:Dl,variance:mr};w.shadowMap.type=(k=O[u])!=null?k:Dl}else _n.obj(u)&&Object.assign(w.shadowMap,u);(R!==w.shadowMap.enabled||N!==w.shadowMap.type)&&(w.shadowMap.needsUpdate=!0)}const C=s&&!_n.fun(s)&&!K0(s)?s:void 0;A("legacy")&&(Ot.enabled=!m,v.set({legacy:m})),A("linear")&&(C?.outputColorSpace===void 0&&(w.outputColorSpace=d?ms:hi),v.set({linear:d})),A("flat")&&(C?.toneMapping===void 0&&(w.toneMapping=h?Qr:R0),v.set({flat:h})),C&&A("gl")&&us(w,C),e.previous=b}function lC(i){const e=()=>{var s;return(s=i.store.getState().gl)==null?void 0:s.xr},t=()=>{var s,o,c,u;const d=i.store.getState();if((s=e())!=null&&s.isPresenting||(o=e())!=null&&o.getSession!=null&&o.getSession()){e().addEventListener("sessionend",t);return}(c=e())==null||c.removeEventListener==null||c.removeEventListener("sessionend",t);const h=i.configuration.previous;if(!h)return;const m=(u=h.dpr)!=null?u:[1,2];d.viewport.dpr!==Z0(m)&&d.setDpr(m)},r=k5(t);return()=>{var s;r(),(s=e())==null||s.removeEventListener==null||s.removeEventListener("sessionend",t)}}var cC={version:"9.8.2"};function uC(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var S1={exports:{}},M1={exports:{}},w1;function fC(){return w1||(w1=1,(function(i){i.exports=function(e){function t(n,a,l,f){return new Ky(n,a,l,f)}function r(){}function s(n){var a="https://react.dev/errors/"+n;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)a+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+n+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(n){for(var a=n,l=a;l&&!l.alternate;)a=l,(a.flags&4098)!==0&&(n=a.return),l=a.return;for(;a.return;)a=a.return;return a.tag===3?n:null}function c(n){if(o(n)!==n)throw Error(s(188))}function u(n){var a=n.alternate;if(!a){if(a=o(n),a===null)throw Error(s(188));return a!==n?null:n}for(var l=n,f=a;;){var x=l.return;if(x===null)break;var S=x.alternate;if(S===null){if(f=x.return,f!==null){l=f;continue}break}if(x.child===S.child){for(S=x.child;S;){if(S===l)return c(x),n;if(S===f)return c(x),a;S=S.sibling}throw Error(s(188))}if(l.return!==f.return)l=x,f=S;else{for(var D=!1,q=x.child;q;){if(q===l){D=!0,l=x,f=S;break}if(q===f){D=!0,f=x,l=S;break}q=q.sibling}if(!D){for(q=S.child;q;){if(q===l){D=!0,l=S,f=x;break}if(q===f){D=!0,f=S,l=x;break}q=q.sibling}if(!D)throw Error(s(189))}}if(l.alternate!==f)throw Error(s(190))}if(l.tag!==3)throw Error(s(188));return l.stateNode.current===l?n:a}function d(n){var a=n.tag;if(a===5||a===26||a===27||a===6)return n;for(n=n.child;n!==null;){if(a=d(n),a!==null)return a;n=n.sibling}return null}function h(n){var a=n.tag;if(a===5||a===26||a===27||a===6)return n;for(n=n.child;n!==null;){if(n.tag!==4&&(a=h(n),a!==null))return a;n=n.sibling}return null}function m(n){return n===null||typeof n!="object"?null:(n=fx&&n[fx]||n["@@iterator"],typeof n=="function"?n:null)}function p(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===ab?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Us:return"Fragment";case Id:return"Profiler";case cx:return"StrictMode";case Dd:return"Suspense";case Fd:return"SuspenseList";case zd:return"Activity";case kd:return"ViewTransition"}if(typeof n=="object")switch(n.$$typeof){case Fs:return"Portal";case Ir:return n.displayName||"Context";case ux:return(n._context.displayName||"Context")+".Consumer";case Nd:var a=n.render;return n=n.displayName,n||(n=a.displayName||a.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Ud:return a=n.displayName||null,a!==null?a:p(n.type)||"Memo";case oa:a=n._payload,n=n._init;try{return p(n(a))}catch{}}return null}function y(n){return{current:n}}function g(n){0>Os||(n.current=qd[Os],qd[Os]=null,Os--)}function _(n,a){Os++,qd[Os]=n.current,n.current=a}function M(n){return n>>>=0,n===0?32:31-(X_(n)/q_|0)|0}function b(n){var a=n&42;if(a!==0)return a;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&-n;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function v(n,a,l){var f=n.pendingLanes;if(f===0)return 0;var x=0,S=n.suspendedLanes,D=n.pingedLanes;n=n.warmLanes;var q=f&134217727;return q!==0?(f=q&~S,f!==0?x=b(f):(D&=q,D!==0?x=b(D):l||(l=q&~n,l!==0&&(x=b(l))))):(q=f&~S,q!==0?x=b(q):D!==0?x=b(D):l||(l=f&~n,l!==0&&(x=b(l)))),x===0?0:a!==0&&a!==x&&(a&S)===0&&(S=x&-x,l=a&-a,S>=l||S===32&&(l&4194048)!==0)?a:x}function w(n,a){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&a)===0}function T(n,a){(a&8)!==0&&(a|=a&32);var l=n.entangledLanes;if(l!==0)for(n=n.entanglements,l&=a;0<l;){var f=31-bi(l),x=1<<f;a|=n[f],l&=~x}return a}function A(n,a){switch(n){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function L(){var n=Wc;return Wc<<=1,(Wc&62914560)===0&&(Wc=4194304),n}function E(n){for(var a=[],l=0;31>l;l++)a.push(n);return a}function I(n,a){n.pendingLanes|=a,a!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function k(n,a,l,f,x,S){var D=n.pendingLanes;n.pendingLanes=l,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=l,n.entangledLanes&=l,n.errorRecoveryDisabledLanes&=l,n.shellSuspendCounter=0;var q=n.entanglements,we=n.expirationTimes,Ue=n.hiddenUpdates;for(l=D&~l;0<l;){var Be=31-bi(l),$e=1<<Be;q[Be]=0,we[Be]=-1;var it=Ue[Be];if(it!==null)for(Ue[Be]=null,Be=0;Be<it.length;Be++){var Et=it[Be];Et!==null&&(Et.lane&=-536870913)}l&=~$e}f!==0&&C(n,f,0),S!==0&&x===0&&n.tag!==0&&(n.suspendedLanes|=S&~(D&~a))}function C(n,a,l){n.pendingLanes|=a,n.suspendedLanes&=~a;var f=31-bi(a);n.entangledLanes|=a,n.entanglements[f]=n.entanglements[f]|1073741824|l&261930}function R(n,a){var l=n.entangledLanes|=a;for(n=n.entanglements;l;){var f=31-bi(l),x=1<<f;x&a|n[f]&a&&(n[f]|=a),l&=~x}}function N(n,a){var l=a&-a;return l=(l&42)!==0?1:O(l),(l&(n.suspendedLanes|a))!==0?0:l}function O(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function H(n){return n&=-n,2<n?8<n?(n&134217727)!==0?32:268435456:8:2}function G(n){if(typeof J_=="function"&&K_(n),_i&&typeof _i.setStrictMode=="function")try{_i.setStrictMode(tl,n)}catch{}}function W(n,a){if(n.name!=null&&n.name!=="auto")return n.name;if(a.autoName!==null)return a.autoName;n=Yi.identifierPrefix;var l=Q_++;return n="_"+n+"t_"+l.toString(32)+"_",a.autoName=n}function K(n){var a;if(n==null||typeof n=="string")return n;var l=null,f=to;if(f!==null)for(var x=0;x<f.length;x++){var S=n[f[x]];if(S!=null){if(S==="none")return"none";l=l==null?S:l+(" "+S)}}return(a=l)!=null?a:n.default}function Q(n,a){return n=K(n),a=K(a),a==null?n==="auto"?null:n:a==="auto"?null:a}function te(n,a){return n===a&&(n!==0||1/n===1/a)||n!==n&&a!==a}function se(n){if($d===void 0)try{throw Error()}catch(l){var a=l.stack.trim().match(/\n( *(at )?)/);$d=a&&a[1]||"",Bx=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+$d+n+Bx}function $(n,a){if(!n||Zd)return"";Zd=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var f={DetermineComponentFrameRoot:function(){try{if(a){var $e=function(){throw Error()};if(Object.defineProperty($e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct($e,[])}catch(kt){var it=kt}Reflect.construct(n,[],$e)}else{try{$e.call()}catch(kt){it=kt}$e=!1;try{var Et=Object.getOwnPropertyDescriptor(n.prototype,"props");Object.defineProperty(n.prototype,"props",{configurable:!0,set:function(){throw Error()}}),$e=!0,new n}finally{$e&&(Et!==void 0?Object.defineProperty(n.prototype,"props",Et):delete n.prototype.props)}}}else{try{throw Error()}catch(kt){it=kt}($e=n())&&typeof $e.catch=="function"&&$e.catch(function(){})}}catch(kt){if(kt&&it&&typeof kt.stack=="string")return[kt.stack,it.stack]}return[null,null]}};f.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var x=Object.getOwnPropertyDescriptor(f.DetermineComponentFrameRoot,"name");x&&x.configurable&&Object.defineProperty(f.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var S=f.DetermineComponentFrameRoot(),D=S[0],q=S[1];if(D&&q){var we=D.split(`
`),Ue=q.split(`
`);for(x=f=0;f<we.length&&!we[f].includes("DetermineComponentFrameRoot");)f++;for(;x<Ue.length&&!Ue[x].includes("DetermineComponentFrameRoot");)x++;if(f===we.length||x===Ue.length)for(f=we.length-1,x=Ue.length-1;1<=f&&0<=x&&we[f]!==Ue[x];)x--;for(;1<=f&&0<=x;f--,x--)if(we[f]!==Ue[x]){if(f!==1||x!==1)do if(f--,x--,0>x||we[f]!==Ue[x]){var Be=`
`+we[f].replace(" at new "," at ");return n.displayName&&Be.includes("<anonymous>")&&(Be=Be.replace("<anonymous>",n.displayName)),Be}while(1<=f&&0<=x);break}}}finally{Zd=!1,Error.prepareStackTrace=l}return(l=n?n.displayName||n.name:"")?se(l):""}function B(n,a){switch(n.tag){case 26:case 27:case 5:return se(n.type);case 16:return se("Lazy");case 13:return n.child!==a&&a!==null?se("Suspense Fallback"):se("Suspense");case 19:return se("SuspenseList");case 0:case 15:return $(n.type,!1);case 11:return $(n.type.render,!1);case 1:return $(n.type,!0);case 31:return se("Activity");case 30:return se("ViewTransition");default:return""}}function J(n){try{var a="",l=null;do a+=B(n,l),l=n,n=n.return;while(n);return a}catch(f){return`
Error generating stack: `+f.message+`
`+f.stack}}function ie(n,a){if(typeof n=="object"&&n!==null){var l=Vx.get(n);return l!==void 0?l:(a={value:n,source:a,stack:J(a)},Vx.set(n,a),a)}return{value:n,source:a,stack:J(a)}}function ne(n,a){Vs[Hs++]=nl,Vs[Hs++]=qc,qc=n,nl=a}function fe(n,a,l){Ii[Ni++]=cr,Ii[Ni++]=ur,Ii[Ni++]=la,la=n;var f=cr;n=ur;var x=32-bi(f)-1;f&=~(1<<x),l+=1;var S=32-bi(a)+x;if(30<S){var D=x-x%5;S=(f&(1<<D)-1).toString(32),f>>=D,x-=D,cr=1<<32-bi(a)+x|l<<x|f,ur=S+n}else cr=1<<S|l<<x|f,ur=n}function X(n){n.return!==null&&(ne(n,1),fe(n,1,0))}function j(n){for(;n===qc;)qc=Vs[--Hs],Vs[Hs]=null,nl=Vs[--Hs],Vs[Hs]=null;for(;n===la;)la=Ii[--Ni],Ii[Ni]=null,ur=Ii[--Ni],Ii[Ni]=null,cr=Ii[--Ni],Ii[Ni]=null}function de(n,a){Ii[Ni++]=cr,Ii[Ni++]=ur,Ii[Ni++]=la,cr=a.id,ur=a.overflow,la=n}function xe(n,a){_(ca,a),_(il,n),_(On,null),n=lb(a),g(On),_(On,n)}function Ee(){g(On),g(il),g(ca)}function De(n){var a=n.memoizedState;a!==null&&(a=a.memoizedState,or?Dr._currentValue=a:Dr._currentValue2=a,_(Yc,n)),a=On.current;var l=cb(a,n.type);a!==l&&(_(il,n),_(On,l))}function Ne(n){il.current===n&&(g(On),g(il)),Yc.current===n&&(g(Yc),or?Dr._currentValue=zs:Dr._currentValue2=zs)}function Te(n){var a=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw he(ie(a,n)),Jd}function ve(n,a){if(!kn)throw Error(s(175));S_(n.stateNode,n.type,n.memoizedProps,a,n)||Te(n,!0)}function U(n){for(Rn=n.return;Rn;)switch(Rn.tag){case 5:case 31:case 13:Di=!1;return;case 27:case 3:Di=!0;return;default:Rn=Rn.return}}function ce(n){if(!kn||n!==Rn)return!1;if(!wt)return U(n),wt=!0,!1;var a=n.tag;if(rn?a!==3&&a!==27&&(a!==5||Cx(n.type)&&!Oc(n.type,n.memoizedProps))&&tn&&Te(n):a!==3&&(a!==5||Cx(n.type)&&!Oc(n.type,n.memoizedProps))&&tn&&Te(n),U(n),a===13){if(!kn)throw Error(s(316));if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(s(317));tn=A_(n)}else if(a===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(s(317));tn=T_(n)}else tn=rn&&a===27?d_(n.type,tn):Rn?Ax(n.stateNode):null;return!0}function re(){kn&&(tn=Rn=null,wt=!1)}function ae(){var n=ua;return n!==null&&(fi===null?fi=n:fi.push.apply(fi,n),ua=null),n}function he(n){ua===null?ua=[n]:ua.push(n)}function Le(n,a,l){or?(_(jc,a._currentValue),a._currentValue=l):(_(jc,a._currentValue2),a._currentValue2=l)}function pe(n){var a=jc.current;or?n._currentValue=a:n._currentValue2=a,g(jc)}function Pe(n,a,l){for(;n!==null;){var f=n.alternate;if((n.childLanes&a)!==a?(n.childLanes|=a,f!==null&&(f.childLanes|=a)):f!==null&&(f.childLanes&a)!==a&&(f.childLanes|=a),n===l)break;n=n.return}}function F(n,a,l,f){var x=n.child;for(x!==null&&(x.return=n);x!==null;){var S=x.dependencies;if(S!==null){var D=x.child;S=S.firstContext;e:for(;S!==null;){var q=S;S=x;for(var we=0;we<a.length;we++)if(q.context===a[we]){S.lanes|=l,q=S.alternate,q!==null&&(q.lanes|=l),Pe(S.return,l,n),f||(D=null);break e}S=q.next}}else if(x.tag===18){if(D=x.return,D===null)throw Error(s(341));D.lanes|=l,S=D.alternate,S!==null&&(S.lanes|=l),Pe(D,l,n),D=null}else x.tag===13&&x.memoizedState!==null&&x.memoizedState.dehydrated===null?(x.lanes|=l,D=x.alternate,D!==null&&(D.lanes|=l),Pe(x.return,l,n),D=x.child,D=D!==null?D.sibling:null):D=x.child;if(D!==null)D.return=x;else for(D=x;D!==null;){if(D===n){D=null;break}if(x=D.sibling,x!==null){x.return=D.return,D=x;break}D=D.return}x=D}}function P(n,a,l,f){n=null;for(var x=a,S=!1;x!==null;){if(!S){if((x.flags&524288)!==0)S=!0;else if((x.flags&262144)!==0)break}if(x.tag===10){var D=x.alternate;if(D===null)throw Error(s(387));if(D=D.memoizedProps,D!==null){var q=x.type;Si(x.pendingProps.value,D.value)||(n!==null?n.push(q):n=[q])}}else if(x===Yc.current){if(D=x.alternate,D===null)throw Error(s(387));D.memoizedState.memoizedState!==x.memoizedState.memoizedState&&(n!==null?n.push(Dr):n=[Dr])}x=x.return}return n!==null&&F(a,n,l,f),a.flags|=262144,n!==null}function Z(n){for(n=n.firstContext;n!==null;){var a=n.context;if(!Si(or?a._currentValue:a._currentValue2,n.memoizedValue))return!0;n=n.next}return!1}function oe(n){Va=n,Fr=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function Se(n){return Je(Va,n)}function be(n,a){return Va===null&&oe(n),Je(n,a)}function Je(n,a){var l=or?a._currentValue:a._currentValue2;if(a={context:a,memoizedValue:l,next:null},Fr===null){if(n===null)throw Error(s(308));Fr=a,n.dependencies={lanes:0,firstContext:a},n.flags|=524288}else Fr=Fr.next=a;return l}function Ve(){return{controller:new tS,data:new Map,refCount:0}}function et(n){n.refCount--,n.refCount===0&&nS(iS,function(){n.controller.abort()})}function _e(n,a){if((n.pendingLanes&4194048)!==0){var l=n.transitionTypes;for(l===null&&(l=n.transitionTypes=[]),n=0;n<a.length;n++){var f=a[n];l.indexOf(f)===-1&&l.push(f)}}}function le(n){var a=n.transitionTypes;return n.transitionTypes=null,a}function Ie(){}function ze(n){n!==Ws&&n.next===null&&(Ws===null?Gs=Ws=n:Ws=Ws.next=n),$c=!0,Kd||(Kd=!0,Ye())}function He(n,a){if(!Qd&&$c){Qd=!0;do for(var l=!1,f=Gs;f!==null;){if(n!==0){var x=f.pendingLanes;if(x===0)var S=0;else{var D=f.suspendedLanes,q=f.pingedLanes;S=(1<<31-bi(42|n)+1)-1,S&=x&~(D&~q),S=S&201326741?S&201326741|1:S?S|2:0}S!==0&&(l=!0,Ge(f,S))}else S=Ft,S=v(f,f===Qt?S:0,f.cancelPendingCommit!==null||f.timeoutHandle!==Ba),(S&3)===0||w(f,S)||(l=!0,Ge(f,S));f=f.next}while(l);Qd=!1}}function Oe(){at()}function at(){$c=Kd=!1;var n=0;Ha!==0&&vb()&&(n=Ha);for(var a=li(),l=null,f=Gs;f!==null;){var x=f.next,S=ee(f,a);S===0?(f.next=null,l===null?Gs=x:l.next=x,x===null&&(Ws=l)):(l=f,(n!==0||(S&3)!==0)&&($c=!0)),f=x}sn!==0&&sn!==5||He(n),Ha!==0&&(Ha=0)}function ee(n,a){for(var l=n.suspendedLanes,f=n.pingedLanes,x=n.expirationTimes,S=n.pendingLanes&-62914561;0<S;){var D=31-bi(S),q=1<<D,we=x[D];we===-1?((q&l)===0||(q&f)!==0)&&(x[D]=A(q,a)):we<=a&&(n.expiredLanes|=q),S&=~q}if(a=Qt,l=Ft,l=v(n,n===a?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==Ba),f=n.callbackNode,l===0||n===a&&(Yt===2||Yt===9)||n.cancelPendingCommit!==null)return f!==null&&f!==null&&Yd(f),n.callbackNode=null,n.callbackPriority=0;if((l&3)===0||w(n,l)){if(a=l&-l,a===n.callbackPriority)return a;switch(f!==null&&Yd(f),H(l)){case 2:case 8:l=$_;break;case 32:l=jd;break;case 268435456:l=Z_;break;default:l=jd}return f=je.bind(null,n),l=Xc(l,f),n.callbackPriority=a,n.callbackNode=l,a}return f!==null&&f!==null&&Yd(f),n.callbackPriority=2,n.callbackNode=null,2}function je(n,a){if(sn!==0&&sn!==5)return n.callbackNode=null,n.callbackPriority=0,null;var l=n.callbackNode;if(Jo()&&n.callbackNode!==l)return null;var f=Ft;return f=v(n,n===Qt?f:0,n.cancelPendingCommit!==null||n.timeoutHandle!==Ba),f===0?null:(Hg(n,f,a),ee(n,li()),n.callbackNode!=null&&n.callbackNode===l?je.bind(null,n):null)}function Ge(n,a){if(Jo())return null;Hg(n,a,!0)}function Ye(){Tb?Ab(function(){(Rt&6)!==0?Xc(kx,Oe):at()}):Xc(kx,Oe)}function ke(){if(Ha===0){var n=Ga;n===0&&(n=Hc,Hc<<=1,(Hc&261888)===0&&(Hc=256)),Ha=n}return Ha}function Fe(n,a){if(al===null){var l=al=[];eh=0,Ga=ke(),Xs={status:"pending",value:void 0,then:function(f){l.push(f)}}}return eh++,a.then(tt,tt),a}function tt(){if(--eh===0&&(rl=null,al!==null)){Xs!==null&&(Xs.status="fulfilled");var n=al;al=null,Ga=0,Xs=null;for(var a=0;a<n.length;a++)(0,n[a])()}}function dt(n,a){var l=[],f={status:"pending",value:null,reason:null,then:function(x){l.push(x)}};return n.then(function(){f.status="fulfilled",f.value=a;for(var x=0;x<l.length;x++)(0,l[x])(a)},function(x){for(f.status="rejected",f.reason=x,x=0;x<l.length;x++)(0,l[x])(void 0)}),f}function qt(){var n=Wa.current;return n!==null?n:Qt.pooledCache}function zt(n,a){a===null?_(Wa,Wa.current):_(Wa,a.pool)}function mi(){var n=qt();return n===null?null:{parent:or?an._currentValue:an._currentValue2,pool:n}}function qn(n,a){if(Si(n,a))return!0;if(typeof n!="object"||n===null||typeof a!="object"||a===null)return!1;var l=Object.keys(n),f=Object.keys(a);if(l.length!==f.length)return!1;for(f=0;f<l.length;f++){var x=l[f];if(!eS.call(a,x)||!Si(n[x],a[x]))return!1}return!0}function pc(n){return n=n.status,n==="fulfilled"||n==="rejected"}function Oo(n,a,l){switch(l=n[l],l===void 0?n.push(a):l!==a&&(a.then(Ie,Ie),a=l),a.status){case"fulfilled":return a.value;case"rejected":throw n=a.reason,ws(n),n===void 0&&!("reason"in a)?Error(s(600)):n;default:if(typeof a.status=="string")a.then(Ie,Ie);else{if(n=Qt,n!==null&&100<n.shellSuspendCounter)throw Error(s(482));n=a,n.status="pending",n.then(function(f){if(a.status==="pending"){var x=a;x.status="fulfilled",x.value=f}},function(f){if(a.status==="pending"){var x=a;x.status="rejected",x.reason=f}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw n=a.reason,ws(n),n}throw Xa=a,qs}}function tr(n){try{var a=n._init;return a(n._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(Xa=l,qs):l}}function nr(){if(Xa===null)throw Error(s(459));var n=Xa;return Xa=null,n}function ws(n){if(n===qs||n===Zc)throw Error(s(483))}function Fa(n){var a=sl;return sl+=1,Ys===null&&(Ys=[]),Oo(Ys,n,a)}function Gi(n,a){a=a.props.ref,n.ref=a!==void 0?a:null}function Er(n,a){throw a.$$typeof===tb?Error(s(525)):(n=Object.prototype.toString.call(a),Error(s(31,n==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":n)))}function Bo(n){function a(Me,ge){if(n){var Ae=Me.deletions;Ae===null?(Me.deletions=[ge],Me.flags|=16):Ae.push(ge)}}function l(Me,ge){if(!n)return null;for(;ge!==null;)a(Me,ge),ge=ge.sibling;return null}function f(Me){for(var ge=new Map;Me!==null;)Me.key===null?ge.set(Me.index,Me):ge.set(Me.key,Me),Me=Me.sibling;return ge}function x(Me,ge){return Me=Lr(Me,ge),Me.index=0,Me.sibling=null,Me}function S(Me,ge,Ae){return Me.index=Ae,n?(Ae=Me.alternate,Ae!==null?(Ae=Ae.index,Ae<ge?(Me.flags|=2,ge):Ae):(Me.flags|=134217730,ge)):(Me.flags|=1048576,ge)}function D(Me){return n&&Me.alternate===null&&(Me.flags|=134217730),Me}function q(Me,ge,Ae,We){return ge===null||ge.tag!==6?(ge=Cd(Ae,Me.mode,We),ge.return=Me,ge):(ge=x(ge,Ae),ge.return=Me,ge)}function we(Me,ge,Ae,We){var ft=Ae.type;return ft===Us?(Me=Be(Me,ge,Ae.props.children,We,Ae.key),Gi(Me,Ae),Me):ge!==null&&(ge.elementType===ft||typeof ft=="object"&&ft!==null&&ft.$$typeof===oa&&tr(ft)===ge.type)?(ge=x(ge,Ae.props),Gi(ge,Ae),ge.return=Me,ge):(ge=Uc(Ae.type,Ae.key,Ae.props,null,Me.mode,We),Gi(ge,Ae),ge.return=Me,ge)}function Ue(Me,ge,Ae,We){return ge===null||ge.tag!==4||ge.stateNode.containerInfo!==Ae.containerInfo||ge.stateNode.implementation!==Ae.implementation?(ge=Rd(Ae,Me.mode,We),ge.return=Me,ge):(ge=x(ge,Ae.children||[]),ge.return=Me,ge)}function Be(Me,ge,Ae,We,ft){return ge===null||ge.tag!==7?(ge=Oa(Ae,Me.mode,We,ft),ge.return=Me,ge):(ge=x(ge,Ae),ge.return=Me,ge)}function $e(Me,ge,Ae){if(typeof ge=="string"&&ge!==""||typeof ge=="number"||typeof ge=="bigint")return ge=Cd(""+ge,Me.mode,Ae),ge.return=Me,ge;if(typeof ge=="object"&&ge!==null){switch(ge.$$typeof){case zc:return Ae=Uc(ge.type,ge.key,ge.props,null,Me.mode,Ae),Gi(Ae,ge),Ae.return=Me,Ae;case Fs:return ge=Rd(ge,Me.mode,Ae),ge.return=Me,ge;case oa:return ge=tr(ge),$e(Me,ge,Ae)}if(kc(ge)||m(ge))return ge=Oa(ge,Me.mode,Ae,null),ge.return=Me,ge;if(typeof ge.then=="function")return $e(Me,Fa(ge),Ae);if(ge.$$typeof===Ir)return $e(Me,be(Me,ge),Ae);Er(Me,ge)}return null}function it(Me,ge,Ae,We){var ft=ge!==null?ge.key:null;if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number"||typeof Ae=="bigint")return ft!==null?null:q(Me,ge,""+Ae,We);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case zc:return Ae.key===ft?we(Me,ge,Ae,We):null;case Fs:return Ae.key===ft?Ue(Me,ge,Ae,We):null;case oa:return Ae=tr(Ae),it(Me,ge,Ae,We)}if(kc(Ae)||m(Ae))return ft!==null?null:Be(Me,ge,Ae,We,null);if(typeof Ae.then=="function")return it(Me,ge,Fa(Ae),We);if(Ae.$$typeof===Ir)return it(Me,ge,be(Me,Ae),We);Er(Me,Ae)}return null}function Et(Me,ge,Ae,We,ft){if(typeof We=="string"&&We!==""||typeof We=="number"||typeof We=="bigint")return Me=Me.get(Ae)||null,q(ge,Me,""+We,ft);if(typeof We=="object"&&We!==null){switch(We.$$typeof){case zc:return Me=Me.get(We.key===null?Ae:We.key)||null,we(ge,Me,We,ft);case Fs:return Me=Me.get(We.key===null?Ae:We.key)||null,Ue(ge,Me,We,ft);case oa:return We=tr(We),Et(Me,ge,Ae,We,ft)}if(kc(We)||m(We))return Me=Me.get(Ae)||null,Be(ge,Me,We,ft,null);if(typeof We.then=="function")return Et(Me,ge,Ae,Fa(We),ft);if(We.$$typeof===Ir)return Et(Me,ge,Ae,be(ge,We),ft);Er(ge,We)}return null}function kt(Me,ge,Ae,We){for(var ft=null,on=null,ht=ge,Vt=ge=0,yn=null;ht!==null&&Vt<Ae.length;Vt++){ht.index>Vt?(yn=ht,ht=null):yn=ht.sibling;var Ut=it(Me,ht,Ae[Vt],We);if(Ut===null){ht===null&&(ht=yn);break}n&&ht&&Ut.alternate===null&&a(Me,ht),ge=S(Ut,ge,Vt),on===null?ft=Ut:on.sibling=Ut,on=Ut,ht=yn}if(Vt===Ae.length)return l(Me,ht),wt&&ne(Me,Vt),ft;if(ht===null){for(;Vt<Ae.length;Vt++)ht=$e(Me,Ae[Vt],We),ht!==null&&(ge=S(ht,ge,Vt),on===null?ft=ht:on.sibling=ht,on=ht);return wt&&ne(Me,Vt),ft}for(ht=f(ht);Vt<Ae.length;Vt++)yn=Et(ht,Me,Vt,Ae[Vt],We),yn!==null&&(n&&(Ut=yn.alternate,Ut!==null&&ht.delete(Ut.key===null?Vt:Ut.key)),ge=S(yn,ge,Vt),on===null?ft=yn:on.sibling=yn,on=yn);return n&&ht.forEach(function(xa){return a(Me,xa)}),wt&&ne(Me,Vt),ft}function ga(Me,ge,Ae,We){if(Ae==null)throw Error(s(151));for(var ft=null,on=null,ht=ge,Vt=ge=0,yn=null,Ut=Ae.next();ht!==null&&!Ut.done;Vt++,Ut=Ae.next()){ht.index>Vt?(yn=ht,ht=null):yn=ht.sibling;var xa=it(Me,ht,Ut.value,We);if(xa===null){ht===null&&(ht=yn);break}n&&ht&&xa.alternate===null&&a(Me,ht),ge=S(xa,ge,Vt),on===null?ft=xa:on.sibling=xa,on=xa,ht=yn}if(Ut.done)return l(Me,ht),wt&&ne(Me,Vt),ft;if(ht===null){for(;!Ut.done;Vt++,Ut=Ae.next())Ut=$e(Me,Ut.value,We),Ut!==null&&(ge=S(Ut,ge,Vt),on===null?ft=Ut:on.sibling=Ut,on=Ut);return wt&&ne(Me,Vt),ft}for(ht=f(ht);!Ut.done;Vt++,Ut=Ae.next())Ut=Et(ht,Me,Vt,Ut.value,We),Ut!==null&&(n&&(yn=Ut.alternate,yn!==null&&ht.delete(yn.key===null?Vt:yn.key)),ge=S(Ut,ge,Vt),on===null?ft=Ut:on.sibling=Ut,on=Ut);return n&&ht.forEach(function(lS){return a(Me,lS)}),wt&&ne(Me,Vt),ft}function Ja(Me,ge,Ae,We){if(typeof Ae=="object"&&Ae!==null&&Ae.type===Us&&Ae.key===null&&Ae.props.ref===void 0&&(Ae=Ae.props.children),typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case zc:e:{for(var ft=Ae.key;ge!==null;){if(ge.key===ft){if(ft=Ae.type,ft===Us){if(ge.tag===7){l(Me,ge.sibling),We=x(ge,Ae.props.children),Gi(We,Ae),We.return=Me,Me=We;break e}}else if(ge.elementType===ft||typeof ft=="object"&&ft!==null&&ft.$$typeof===oa&&tr(ft)===ge.type){l(Me,ge.sibling),We=x(ge,Ae.props),Gi(We,Ae),We.return=Me,Me=We;break e}l(Me,ge);break}else a(Me,ge);ge=ge.sibling}Ae.type===Us?(We=Oa(Ae.props.children,Me.mode,We,Ae.key),Gi(We,Ae),We.return=Me,Me=We):(We=Uc(Ae.type,Ae.key,Ae.props,null,Me.mode,We),Gi(We,Ae),We.return=Me,Me=We)}return D(Me);case Fs:e:{for(ft=Ae.key;ge!==null;){if(ge.key===ft)if(ge.tag===4&&ge.stateNode.containerInfo===Ae.containerInfo&&ge.stateNode.implementation===Ae.implementation){l(Me,ge.sibling),We=x(ge,Ae.children||[]),We.return=Me,Me=We;break e}else{l(Me,ge);break}else a(Me,ge);ge=ge.sibling}We=Rd(Ae,Me.mode,We),We.return=Me,Me=We}return D(Me);case oa:return Ae=tr(Ae),Ja(Me,ge,Ae,We)}if(kc(Ae))return kt(Me,ge,Ae,We);if(m(Ae)){if(ft=m(Ae),typeof ft!="function")throw Error(s(150));return Ae=ft.call(Ae),ga(Me,ge,Ae,We)}if(typeof Ae.then=="function")return Ja(Me,ge,Fa(Ae),We);if(Ae.$$typeof===Ir)return Ja(Me,ge,be(Me,Ae),We);Er(Me,Ae)}return typeof Ae=="string"&&Ae!==""||typeof Ae=="number"||typeof Ae=="bigint"?(Ae=""+Ae,ge!==null&&ge.tag===6?(l(Me,ge.sibling),We=x(ge,Ae),We.return=Me,Me=We):(l(Me,ge),We=Cd(Ae,Me.mode,We),We.return=Me,Me=We),D(Me)):l(Me,ge)}return function(Me,ge,Ae,We){try{sl=0;var ft=Ja(Me,ge,Ae,We);return Ys=null,ft}catch(ht){if(ht===qs||ht===Zc)throw ht;var on=t(29,ht,null,Me.mode);return on.lanes=We,on.return=Me,on}}}function Tr(){for(var n=js,a=nh=js=0;a<n;){var l=Fi[a];Fi[a++]=null;var f=Fi[a];Fi[a++]=null;var x=Fi[a];Fi[a++]=null;var S=Fi[a];if(Fi[a++]=null,f!==null&&x!==null){var D=f.pending;D===null?x.next=x:(x.next=D.next,D.next=x),f.pending=x}S!==0&&mc(l,x,S)}}function Ua(n,a,l,f){Fi[js++]=n,Fi[js++]=a,Fi[js++]=l,Fi[js++]=f,nh|=f,n.lanes|=f,n=n.alternate,n!==null&&(n.lanes|=f)}function Es(n,a,l,f){return Ua(n,a,l,f),Ts(n)}function Ar(n,a){return Ua(n,null,null,a),Ts(n)}function mc(n,a,l){n.lanes|=l;var f=n.alternate;f!==null&&(f.lanes|=l);for(var x=!1,S=n.return;S!==null;)S.childLanes|=l,f=S.alternate,f!==null&&(f.childLanes|=l),S.tag===22&&(n=S.stateNode,n===null||n._visibility&1||(x=!0)),n=S,S=S.return;return n.tag===3?(S=n.stateNode,x&&a!==null&&(x=31-bi(l),n=S.hiddenUpdates,f=n[x],f===null?n[x]=[a]:f.push(a),a.lane=l|536870912),S):null}function Ts(n){if(50<dl)throw dl=0,fu=null,Error(s(185));for(var a=n.return;a!==null;)n=a,a=n.return;return n.tag===3?n.stateNode:null}function Vo(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ho(n,a){n=n.updateQueue,a.updateQueue===n&&(a.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function ir(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function z(n,a,l){var f=n.updateQueue;if(f===null)return null;if(f=f.shared,(Rt&2)!==0){var x=f.pending;return x===null?a.next=a:(a.next=x.next,x.next=a),f.pending=a,a=Ts(n),mc(n,null,l),a}return Ua(n,f,a,l),Ts(n)}function ue(n,a,l){if(a=a.updateQueue,a!==null&&(a=a.shared,(l&4194048)!==0)){var f=a.lanes;f&=n.pendingLanes,l|=f,a.lanes=l,R(n,l)}}function Ce(n,a){var l=n.updateQueue,f=n.alternate;if(f!==null&&(f=f.updateQueue,l===f)){var x=null,S=null;if(l=l.firstBaseUpdate,l!==null){do{var D={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};S===null?x=S=D:S=S.next=D,l=l.next}while(l!==null);S===null?x=S=a:S=S.next=a}else x=S=a;l={baseState:f.baseState,firstBaseUpdate:x,lastBaseUpdate:S,shared:f.shared,callbacks:f.callbacks},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=a:n.next=a,l.lastBaseUpdate=a}function Re(){if(ih){var n=Xs;if(n!==null)throw n}}function me(n,a,l,f){ih=!1;var x=n.updateQueue;fa=!1;var S=x.firstBaseUpdate,D=x.lastBaseUpdate,q=x.shared.pending;if(q!==null){x.shared.pending=null;var we=q,Ue=we.next;we.next=null,D===null?S=Ue:D.next=Ue,D=we;var Be=n.alternate;Be!==null&&(Be=Be.updateQueue,q=Be.lastBaseUpdate,q!==D&&(q===null?Be.firstBaseUpdate=Ue:q.next=Ue,Be.lastBaseUpdate=we))}if(S!==null){var $e=x.baseState;D=0,Be=Ue=we=null,q=S;do{var it=q.lane&-536870913,Et=it!==q.lane;if(Et?(Ft&it)===it:(f&it)===it){it!==0&&it===Ga&&(ih=!0),Be!==null&&(Be=Be.next={lane:0,tag:q.tag,payload:q.payload,callback:null,next:null});e:{var kt=n,ga=q;it=a;var Ja=l;switch(ga.tag){case 1:if(kt=ga.payload,typeof kt=="function"){$e=kt.call(Ja,$e,it);break e}$e=kt;break e;case 3:kt.flags=kt.flags&-65537|128;case 0:if(kt=ga.payload,it=typeof kt=="function"?kt.call(Ja,$e,it):kt,it==null)break e;$e=Ld({},$e,it);break e;case 2:fa=!0}}it=q.callback,it!==null&&(n.flags|=64,Et&&(n.flags|=8192),Et=x.callbacks,Et===null?x.callbacks=[it]:Et.push(it))}else Et={lane:it,tag:q.tag,payload:q.payload,callback:q.callback,next:null},Be===null?(Ue=Be=Et,we=$e):Be=Be.next=Et,D|=it;if(q=q.next,q===null){if(q=x.shared.pending,q===null)break;Et=q,q=Et.next,Et.next=null,x.lastBaseUpdate=Et,x.shared.pending=null}}while(!0);Be===null&&(we=$e),x.baseState=we,x.firstBaseUpdate=Ue,x.lastBaseUpdate=Be,S===null&&(x.shared.lanes=0),pa|=D,n.lanes=D,n.memoizedState=$e}}function qe(n,a){if(typeof n!="function")throw Error(s(191,n));n.call(a)}function Qe(n,a){var l=n.callbacks;if(l!==null)for(n.callbacks=null,n=0;n<l.length;n++)qe(l[n],a)}function rt(n,a){n=zr,_(Kc,n),_(da,a),zr=n|a.baseLanes}function nt(){_(Kc,zr),_(da,da.current)}function ct(){zr=Kc.current,g(da),g(Kc)}function ot(n){var a=n.alternate;_(Vn,Vn.current&1),_(Bn,n),ei===null&&(a===null||da.current!==null||a.memoizedState!==null)&&(ei=n)}function st(n){_(Vn,Vn.current),_(Bn,n),ei===null&&(ei=n)}function Mt(n){n.tag===22?(_(Vn,Vn.current),_(Bn,n),ei===null&&(ei=n)):At()}function At(){_(Vn,Vn.current),_(Bn,Bn.current)}function It(n){g(Bn),ei===n&&(ei=null),g(Vn)}function jt(n,a){_(Bn,Bn.current),_(Vn,a)}function Ht(n){g(Vn),g(Bn),ei===n&&(ei=null)}function lt(n){for(var a=n;a!==null;){if(a.tag===13){var l=a.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||Hd(l)||Gd(l)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===n)break;for(;a.sibling===null;){if(a.return===null||a.return===n)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}function pt(){throw Error(s(321))}function Nt(n,a){if(a===null)return!1;for(var l=0;l<a.length&&l<n.length;l++)if(!Si(n[l],a[l]))return!1;return!0}function Fn(n,a,l,f,x,S){return Ur=S,yt=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,ut.H=n===null||n.memoizedState===null?Wx:Xx,Ya=!1,S=l(f,x),Ya=!1,$s&&(S=Yn(a,l,f,x)),Cr(n),S}function Cr(n){ut.H=tu;var a=$t!==null&&$t.next!==null;if(Ur=0,gn=$t=yt=null,Qc=!1,ol=0,Zs=null,a)throw Error(s(300));n===null||xn||(n=n.dependencies,n!==null&&Z(n)&&(xn=!0))}function Yn(n,a,l,f){yt=n;var x=0;do{if($s&&(Zs=null),ol=0,$s=!1,25<=x)throw Error(s(301));if(x+=1,gn=$t=null,n.updateQueue!=null){var S=n.updateQueue;S.lastEffect=null,S.events=null,S.stores=null,S.memoCache!=null&&(S.memoCache.index=0)}ut.H=aS,S=a(l,f)}while($s);return S}function za(){var n=ut.H,a=n.useState()[0];return a=typeof a.then=="function"?gi(a):a,n=n.useState()[0],($t!==null?$t.memoizedState:null)!==n&&(yt.flags|=1024),a}function Kt(){var n=eu!==0;return eu=0,n}function An(n,a,l){a.updateQueue=n.updateQueue,a.flags&=-2053,n.lanes&=~l}function jn(n){if(Qc){for(n=n.memoizedState;n!==null;){var a=n.queue;a!==null&&(a.pending=null),n=n.next}Qc=!1}Ur=0,gn=$t=yt=null,$s=!1,ol=eu=0,Zs=null}function Gt(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?yt.memoizedState=gn=n:gn=gn.next=n,gn}function Dt(){if($t===null){var n=yt.alternate;n=n!==null?n.memoizedState:null}else n=$t.next;var a=gn===null?yt.memoizedState:gn.next;if(a!==null)gn=a,$t=n;else{if(n===null)throw yt.alternate===null?Error(s(467)):Error(s(310));$t=n,n={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},gn===null?yt.memoizedState=gn=n:gn=gn.next=n}return gn}function na(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function gi(n){var a=ol;return ol+=1,Zs===null&&(Zs=[]),n=Oo(Zs,n,a),a=yt,(gn===null?a.memoizedState:gn.next)===null&&(a=a.alternate,ut.H=a===null||a.memoizedState===null?Wx:Xx),n}function gc(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return gi(n);if(n.$$typeof===rb)return;if(n.$$typeof===Ir)return Se(n)}throw Error(s(438,String(n)))}function Lf(n){var a=null,l=yt.updateQueue;if(l!==null&&(a=l.memoCache),a==null){var f=yt.alternate;f!==null&&(f=f.updateQueue,f!==null&&(f=f.memoCache,f!=null&&(a={data:f.data.map(function(x){return x.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),l===null&&(l=na(),yt.updateQueue=l),l.memoCache=a,l=a.data[a.index],l===void 0)for(l=a.data[a.index]=Array(n),f=0;f<n;f++)l[f]=ib;return a.index++,l}function Rr(n,a){return typeof a=="function"?a(n):a}function xc(n){var a=Dt();return If(a,$t,n)}function If(n,a,l){var f=n.queue;if(f===null)throw Error(s(311));f.lastRenderedReducer=l;var x=n.baseQueue,S=f.pending;if(S!==null){if(x!==null){var D=x.next;x.next=S.next,S.next=D}a.baseQueue=x=S,f.pending=null}if(S=n.baseState,x===null)n.memoizedState=S;else{a=x.next;var q=D=null,we=null,Ue=a,Be=!1;do{var $e=Ue.lane&-536870913;if($e!==Ue.lane?(Ft&$e)===$e:(Ur&$e)===$e){var it=Ue.revertLane;if(it===0)we!==null&&(we=we.next={lane:0,revertLane:0,gesture:null,action:Ue.action,hasEagerState:Ue.hasEagerState,eagerState:Ue.eagerState,next:null}),$e===Ga&&(Be=!0);else if((Ur&it)===it){Ue=Ue.next,it===Ga&&(Be=!0);continue}else $e={lane:0,revertLane:Ue.revertLane,gesture:null,action:Ue.action,hasEagerState:Ue.hasEagerState,eagerState:Ue.eagerState,next:null},we===null?(q=we=$e,D=S):we=we.next=$e,yt.lanes|=it,pa|=it;$e=Ue.action,Ya&&l(S,$e),S=Ue.hasEagerState?Ue.eagerState:l(S,$e)}else it={lane:$e,revertLane:Ue.revertLane,gesture:Ue.gesture,action:Ue.action,hasEagerState:Ue.hasEagerState,eagerState:Ue.eagerState,next:null},we===null?(q=we=it,D=S):we=we.next=it,yt.lanes|=$e,pa|=$e;Ue=Ue.next}while(Ue!==null&&Ue!==a);if(we===null?D=S:we.next=q,!Si(S,n.memoizedState)&&(xn=!0,Be&&(l=Xs,l!==null)))throw l;n.memoizedState=S,n.baseState=D,n.baseQueue=we,f.lastRenderedState=S}return x===null&&(f.lanes=0),[n.memoizedState,f.dispatch]}function Nf(n){var a=Dt(),l=a.queue;if(l===null)throw Error(s(311));l.lastRenderedReducer=n;var f=l.dispatch,x=l.pending,S=a.memoizedState;if(x!==null){l.pending=null;var D=x=x.next;do S=n(S,D.action),D=D.next;while(D!==x);Si(S,a.memoizedState)||(xn=!0),a.memoizedState=S,a.baseQueue===null&&(a.baseState=S),l.lastRenderedState=S}return[S,f]}function fm(n,a,l){var f=yt,x=Dt(),S=wt;if(S){if(l===void 0)throw Error(s(407));l=l()}else l=a();var D=!Si(($t||x).memoizedState,l);if(D&&(x.memoizedState=l,xn=!0),x=x.queue,Uf(pm.bind(null,f,x,n),[n]),n=x.getSnapshot!==a||D||gn!==null&&(gn.memoizedState.tag&1)!==0,As(n?9:8,{destroy:void 0},hm.bind(null,f,x,l,a),null),n){if(f.flags|=2048,Qt===null)throw Error(s(349));S||(Ur&127)!==0||dm(f,a,l)}return l}function dm(n,a,l){n.flags|=16384,n={getSnapshot:a,value:l},a=yt.updateQueue,a===null?(a=na(),yt.updateQueue=a,a.stores=[n]):(l=a.stores,l===null?a.stores=[n]:l.push(n))}function hm(n,a,l,f){a.value=l,a.getSnapshot=f,mm(a)&&gm(n)}function pm(n,a,l){return l(function(){mm(a)&&gm(n)})}function mm(n){var a=n.getSnapshot;n=n.value;try{var l=a();return!Si(n,l)}catch{return!0}}function gm(n){var a=Ar(n,2);a!==null&&oi(a,n,2)}function Df(n){var a=Gt();if(typeof n=="function"){var l=n;if(n=l(),Ya){G(!0);try{l()}finally{G(!1)}}}return a.memoizedState=a.baseState=n,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rr,lastRenderedState:n},a}function xm(n,a,l,f){return n.baseState=l,If(n,$t,typeof f=="function"?f:Rr)}function Cy(n,a,l,f,x){if(bc(n))throw Error(s(485));if(n=a.action,n!==null){var S={payload:x,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(D){S.listeners.push(D)}};ut.T!==null?l(!0):S.isTransition=!1,f(S),l=a.pending,l===null?(S.next=a.pending=S,vm(a,S)):(S.next=l.next,a.pending=l.next=S)}}function vm(n,a){var l=a.action,f=a.payload,x=n.state;if(a.isTransition){var S=ut.T,D={};D.types=S!==null?S.types:null,ut.T=D;try{var q=l(x,f),we=ut.S;we!==null&&we(D,q),ym(n,a,q)}catch(Ue){Ff(n,a,Ue)}finally{S!==null&&D.types!==null&&(S.types=D.types),ut.T=S}}else try{S=l(x,f),ym(n,a,S)}catch(Ue){Ff(n,a,Ue)}}function ym(n,a,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(f){bm(n,a,f)},function(f){return Ff(n,a,f)}):bm(n,a,l)}function bm(n,a,l){a.status="fulfilled",a.value=l,_m(a),n.state=l,a=n.pending,a!==null&&(l=a.next,l===a?n.pending=null:(l=l.next,a.next=l,vm(n,l)))}function Ff(n,a,l){var f=n.pending;if(n.pending=null,f!==null){f=f.next;do a.status="rejected",a.reason=l,_m(a),a=a.next;while(a!==f)}n.action=null}function _m(n){n=n.listeners;for(var a=0;a<n.length;a++)(0,n[a])()}function Sm(n,a){return a}function Mm(n,a){if(wt){var l=Qt.formState;if(l!==null){e:{var f=yt;if(wt){if(tn){var x=u_(tn,Di);if(x){tn=Ax(x),f=f_(x);break e}}Te(f)}f=!1}f&&(a=l[0])}}l=Gt(),l.memoizedState=l.baseState=a,f={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sm,lastRenderedState:a},l.queue=f,l=Vm.bind(null,yt,f),f.dispatch=l,f=Df(!1);var S=Bf.bind(null,yt,!1,f.queue);return f=Gt(),x={state:a,dispatch:null,action:n,pending:null},f.queue=x,l=Cy.bind(null,yt,x,S,l),x.dispatch=l,f.memoizedState=n,[a,l,!1]}function wm(n){var a=Dt();return Em(a,$t,n)}function Em(n,a,l){if(a=If(n,a,Sm)[0],n=xc(Rr)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var f=gi(a)}catch(D){throw D===qs?Zc:D}else f=a;a=Dt();var x=a.queue,S=x.dispatch;return l!==a.memoizedState&&(yt.flags|=2048,As(9,{destroy:void 0},Ry.bind(null,x,l),null)),[f,S,n]}function Ry(n,a){n.action=a}function Tm(n){var a=Dt(),l=$t;if(l!==null)return Em(a,l,n);Dt(),a=a.memoizedState,l=Dt();var f=l.queue.dispatch;return l.memoizedState=n,[a,f,!1]}function As(n,a,l,f){return n={tag:n,create:l,deps:f,inst:a,next:null},a=yt.updateQueue,a===null&&(a=na(),yt.updateQueue=a),l=a.lastEffect,l===null?a.lastEffect=n.next=n:(f=l.next,l.next=n,n.next=f,a.lastEffect=n),n}function Am(){return Dt().memoizedState}function vc(n,a,l,f){var x=Gt();yt.flags|=n,x.memoizedState=As(1|a,{destroy:void 0},l,f===void 0?null:f)}function yc(n,a,l,f){var x=Dt();f=f===void 0?null:f;var S=x.memoizedState.inst;$t!==null&&f!==null&&Nt(f,$t.memoizedState.deps)?x.memoizedState=As(a,S,l,f):(yt.flags|=n,x.memoizedState=As(1|a,S,l,f))}function Cm(n,a){vc(8390656,8,n,a)}function Uf(n,a){yc(2048,8,n,a)}function Py(n){yt.flags|=4;var a=yt.updateQueue;if(a===null)a=na(),yt.updateQueue=a,a.events=[n];else{var l=a.events;l===null?a.events=[n]:l.push(n)}}function Rm(n){var a=Dt().memoizedState;return Py({ref:a,nextImpl:n}),function(){if((Rt&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}function Pm(n,a){return yc(4,2,n,a)}function Lm(n,a){return yc(4,4,n,a)}function Im(n,a){if(typeof a=="function"){n=n();var l=a(n);return function(){typeof l=="function"?l():a(null)}}if(a!=null)return n=n(),a.current=n,function(){a.current=null}}function Nm(n,a,l){l=l!=null?l.concat([n]):null,yc(4,4,Im.bind(null,a,n),l)}function zf(){}function Dm(n,a){var l=Dt();a=a===void 0?null:a;var f=l.memoizedState;return a!==null&&Nt(a,f[1])?f[0]:(l.memoizedState=[n,a],n)}function Fm(n,a){var l=Dt();a=a===void 0?null:a;var f=l.memoizedState;if(a!==null&&Nt(a,f[1]))return f[0];if(f=n(),Ya){G(!0);try{n()}finally{G(!1)}}return l.memoizedState=[f,a],f}function kf(n,a,l){return l===void 0||(Ur&1073741824)!==0&&(Ft&261930)===0?n.memoizedState=a:(n.memoizedState=l,n=Vg(),yt.lanes|=n,pa|=n,l)}function Um(n,a,l,f){return Si(l,a)?l:da.current!==null?(n=kf(n,l,f),Si(n,a)||(xn=!0),n):(Ur&106)===0||(Ur&1073741824)!==0&&(Ft&261930)===0?(xn=!0,n.memoizedState=l):(n=Vg(),yt.lanes|=n,pa|=n,a)}function zm(n,a,l,f,x){var S=Nr();Cn(S!==0&&8>S?S:8);var D=ut.T,q={};q.types=D!==null?D.types:null,ut.T=q,Bf(n,!1,a,l);try{var we=x(),Ue=ut.S;if(Ue!==null&&Ue(q,we),we!==null&&typeof we=="object"&&typeof we.then=="function"){var Be=dt(we,f);Go(n,a,Be,vi(n))}else Go(n,a,f,vi(n))}catch($e){Go(n,a,{then:function(){},status:"rejected",reason:$e},vi())}finally{Cn(S),D!==null&&q.types!==null&&(D.types=q.types),ut.T=D}}function km(n){var a=n.memoizedState;if(a!==null)return a;a={memoizedState:zs,baseState:zs,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rr,lastRenderedState:zs},next:null};var l={};return a.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rr,lastRenderedState:l},next:null},n.memoizedState=a,n=n.alternate,n!==null&&(n.memoizedState=a),a}function Of(){return Se(Dr)}function Om(){return Dt().memoizedState}function Bm(){return Dt().memoizedState}function Ly(n){for(var a=n.return;a!==null;){switch(a.tag){case 24:case 3:var l=vi();n=ir(l);var f=z(a,n,l);f!==null&&(oi(f,a,l),ue(f,a,l)),a={cache:Ve()},n.payload=a;return}a=a.return}}function Iy(n,a,l){var f=vi();l={lane:f,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},bc(n)?Hm(a,l):(l=Es(n,a,l,f),l!==null&&(oi(l,n,f),Gm(l,a,f)))}function Vm(n,a,l){var f=vi();Go(n,a,l,f)}function Go(n,a,l,f){var x={lane:f,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(bc(n))Hm(a,x);else{var S=n.alternate;if(n.lanes===0&&(S===null||S.lanes===0)&&(S=a.lastRenderedReducer,S!==null))try{var D=a.lastRenderedState,q=S(D,l);if(x.hasEagerState=!0,x.eagerState=q,Si(q,D))return Ua(n,a,x,0),Qt===null&&Tr(),!1}catch{}if(l=Es(n,a,x,f),l!==null)return oi(l,n,f),Gm(l,a,f),!0}return!1}function Bf(n,a,l,f){if(f={lane:2,revertLane:ke(),gesture:null,action:f,hasEagerState:!1,eagerState:null,next:null},bc(n)){if(a)throw Error(s(479))}else a=Es(n,l,f,2),a!==null&&oi(a,n,2)}function bc(n){var a=n.alternate;return n===yt||a!==null&&a===yt}function Hm(n,a){$s=Qc=!0;var l=n.pending;l===null?a.next=a:(a.next=l.next,l.next=a),n.pending=a}function Gm(n,a,l){if((l&4194048)!==0){var f=a.lanes;f&=n.pendingLanes,l|=f,a.lanes=l,R(n,l)}}function Vf(n,a,l,f){a=n.memoizedState,l=l(f,a),l=l==null?a:Ld({},a,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}function Wm(n,a,l,f,x,S,D){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(f,S,D):a.prototype&&a.prototype.isPureReactComponent?!qn(l,f)||!qn(x,S):!0}function Xm(n,a,l,f){n=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(l,f),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(l,f),a.state!==n&&rh.enqueueReplaceState(a,a.state,null)}function ka(n,a){var l=a;if("ref"in a){l={};for(var f in a)f!=="ref"&&(l[f]=a[f])}if(n=n.defaultProps){l===a&&(l=Ld({},l));for(var x in n)l[x]===void 0&&(l[x]=n[x])}return l}function _c(n,a){try{var l=n.onUncaughtError;l(a.value,{componentStack:a.stack})}catch(f){setTimeout(function(){throw f})}}function qm(n,a,l){try{var f=n.onCaughtError;f(l.value,{componentStack:l.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(x){setTimeout(function(){throw x})}}function Hf(n,a,l){return l=ir(l),l.tag=3,l.payload={element:null},l.callback=function(){_c(n,a)},l}function Ym(n){return n=ir(n),n.tag=3,n}function jm(n,a,l,f){var x=l.type.getDerivedStateFromError;if(typeof x=="function"){var S=f.value;n.payload=function(){return x(S)},n.callback=function(){qm(a,l,f)}}var D=l.stateNode;D!==null&&typeof D.componentDidCatch=="function"&&(n.callback=function(){qm(a,l,f),typeof x!="function"&&(ma===null?ma=new Set([this]):ma.add(this));var q=f.stack;this.componentDidCatch(f.value,{componentStack:q!==null?q:""})})}function Ny(n,a,l,f,x){if(l.flags|=32768,f!==null&&typeof f=="object"&&typeof f.then=="function"){if(a=l.alternate,a!==null&&P(a,l,x,!0),l=Bn.current,l!==null){switch(l.tag){case 31:case 13:case 19:return ei===null?Dc():l.alternate===null&&dn===0&&(dn=3),l.flags&=-257,l.flags|=65536,l.lanes=x,f===Jc?l.flags|=16384:(a=l.updateQueue,a===null?l.updateQueue=new Set([f]):a.add(f),Td(n,f,x)),!1;case 22:return l.flags|=65536,f===Jc?l.flags|=16384:(a=l.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([f])},l.updateQueue=a):(l=a.retryQueue,l===null?a.retryQueue=new Set([f]):l.add(f)),Td(n,f,x)),!1}throw Error(s(435,l.tag))}return Td(n,f,x),Dc(),!1}if(wt)return a=Bn.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=x,f!==Jd&&(n=Error(s(422),{cause:f}),he(ie(n,l)))):(f!==Jd&&(a=Error(s(423),{cause:f}),he(ie(a,l))),n=n.current.alternate,n.flags|=65536,x&=-x,n.lanes|=x,f=ie(f,l),x=Hf(n.stateNode,f,x),Ce(n,x),dn!==4&&(dn=2)),!1;var S=Error(s(520),{cause:f});if(S=ie(S,l),ul===null?ul=[S]:ul.push(S),dn!==4&&(dn=2),a===null)return!0;f=ie(f,l),l=a;do{switch(l.tag){case 3:return l.flags|=65536,n=x&-x,l.lanes|=n,n=Hf(l.stateNode,f,n),Ce(l,n),!1;case 1:if(a=l.type,S=l.stateNode,(l.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(ma===null||!ma.has(S))))return l.flags|=65536,x&=-x,l.lanes|=x,x=Ym(x),jm(x,n,l,f),Ce(l,x),!1;break;case 22:if(l.memoizedState!==null)return l.flags|=65536,!1}l=l.return}while(l!==null);return!1}function Sn(n,a,l,f){a.child=n===null?Gx(a,null,l,f):qa(a,n.child,l,f)}function $m(n,a,l,f,x){l=l.render;var S=a.ref;if("ref"in f){var D={};for(var q in f)q!=="ref"&&(D[q]=f[q])}else D=f;return oe(a),f=Fn(n,a,l,D,S,x),q=Kt(),n!==null&&!xn?(An(n,a,x),Pr(n,a,x)):(wt&&q&&X(a),a.flags|=1,Sn(n,a,f,x),a.child)}function Zm(n,a,l,f,x){if(n===null){var S=l.type;return typeof S=="function"&&!Ad(S)&&S.defaultProps===void 0&&l.compare===null?(a.tag=15,a.type=S,Jm(n,a,S,f,x)):(n=Uc(l.type,null,f,a,a.mode,x),n.ref=a.ref,n.return=a,a.child=n)}if(S=n.child,!$f(n,x)){var D=S.memoizedProps;if(l=l.compare,l=l!==null?l:qn,l(D,f)&&n.ref===a.ref)return Pr(n,a,x)}return a.flags|=1,n=Lr(S,f),n.ref=a.ref,n.return=a,a.child=n}function Jm(n,a,l,f,x){if(n!==null){var S=n.memoizedProps;if(qn(S,f)&&n.ref===a.ref)if(xn=!1,a.pendingProps=f=S,$f(n,x))(n.flags&131072)!==0&&(xn=!0);else return a.lanes=n.lanes,Pr(n,a,x)}return Gf(n,a,l,f,x)}function Km(n,a,l,f){var x=f.children,S=n!==null?n.memoizedState:null;if(n===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),f.mode==="hidden"){if((a.flags&128)!==0){if(S=S!==null?S.baseLanes|l:l,n!==null){for(f=a.child=n.child,x=0;f!==null;)x=x|f.lanes|f.childLanes,f=f.sibling;f=x&~S}else f=0,a.child=null;return Qm(n,a,S,l,f)}if((l&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},n!==null&&zt(a,S!==null?S.cachePool:null),S!==null?rt(a,S):nt(),Mt(a);else return f=a.lanes=536870912,Qm(n,a,S!==null?S.baseLanes|l:l,l,f)}else S!==null?(zt(a,S.cachePool),rt(a,S),At(),a.memoizedState=null):(n!==null&&zt(a,null),nt(),At());return Sn(n,a,x,l),a.child}function Wo(n,a){return n!==null&&n.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function Qm(n,a,l,f,x){var S=qt();return S=S===null?null:{parent:or?an._currentValue:an._currentValue2,pool:S},a.memoizedState={baseLanes:l,cachePool:S},n!==null&&zt(a,null),nt(),Mt(a),n!==null&&P(n,a,f,!0),a.childLanes=x,null}function Sc(n,a){return a=Mc({mode:a.mode,children:a.children},n.mode),a.ref=n.ref,n.child=a,a.return=n,a}function eg(n,a,l){return qa(a,n.child,null,l),n=Sc(a,a.pendingProps),n.flags|=2,It(a),a.memoizedState=null,n}function Dy(n,a,l){var f=a.pendingProps,x=(a.flags&128)!==0;if(a.flags&=-129,n===null){if(wt){if(f.mode==="hidden")return n=Sc(a,f),a.lanes=536870912,n.memoizedState={baseLanes:0,cachePool:null},Wo(null,n);if(st(a),(n=tn)?(n=b_(n,Di),n!==null&&(a.memoizedState={dehydrated:n,treeContext:la!==null?{id:cr,overflow:ur}:null,retryLane:536870912,hydrationErrors:null},l=ix(n),l.return=a,a.child=l,Rn=a,tn=null)):n=null,n===null)throw Te(a);return a.lanes=536870912,null}return Sc(a,f)}var S=n.memoizedState;if(S!==null){var D=S.dehydrated;if(st(a),x)if(a.flags&256)a.flags&=-257,a=eg(n,a,l);else if(a.memoizedState!==null)a.child=n.child,a.flags|=128,a=null;else throw Error(s(558));else if(xn||P(n,a,l,!1),x=(l&n.childLanes)!==0,xn||x){if(da.current===null){if(f=Qt,f!==null&&(D=N(f,l),D!==0&&D!==S.retryLane))throw S.retryLane=D,Ar(n,D),oi(f,n,D),ah;Dc()}a=eg(n,a,l)}else n=S.treeContext,kn&&(tn=m_(D),Rn=a,wt=!0,ua=null,Di=!1,n!==null&&de(a,n)),a=Sc(a,f),a.flags|=134221824;return a}return n=Lr(n.child,{mode:f.mode,children:f.children}),n.ref=a.ref,a.child=n,n.return=a,n}function Cs(n,a){var l=a.ref;if(l===null)n!==null&&n.ref!==null&&(a.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(s(284));(n===null||n.ref!==l)&&(a.flags|=4194816)}}function Gf(n,a,l,f,x){return oe(a),l=Fn(n,a,l,f,void 0,x),f=Kt(),n!==null&&!xn?(An(n,a,x),Pr(n,a,x)):(wt&&f&&X(a),a.flags|=1,Sn(n,a,l,x),a.child)}function tg(n,a,l,f,x,S){return oe(a),a.updateQueue=null,l=Yn(a,f,l,x),Cr(n),f=Kt(),n!==null&&!xn?(An(n,a,S),Pr(n,a,S)):(wt&&f&&X(a),a.flags|=1,Sn(n,a,l,S),a.child)}function ng(n,a,l,f,x){if(oe(a),a.stateNode===null){var S=Bs,D=l.contextType;typeof D=="object"&&D!==null&&(S=Se(D)),S=new l(f,S),a.memoizedState=S.state!==null&&S.state!==void 0?S.state:null,S.updater=rh,a.stateNode=S,S._reactInternals=a,S=a.stateNode,S.props=f,S.state=a.memoizedState,S.refs={},Vo(a),D=l.contextType,S.context=typeof D=="object"&&D!==null?Se(D):Bs,S.state=a.memoizedState,D=l.getDerivedStateFromProps,typeof D=="function"&&(Vf(a,l,D,f),S.state=a.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof S.getSnapshotBeforeUpdate=="function"||typeof S.UNSAFE_componentWillMount!="function"&&typeof S.componentWillMount!="function"||(D=S.state,typeof S.componentWillMount=="function"&&S.componentWillMount(),typeof S.UNSAFE_componentWillMount=="function"&&S.UNSAFE_componentWillMount(),D!==S.state&&rh.enqueueReplaceState(S,S.state,null),me(a,f,S,x),Re(),S.state=a.memoizedState),typeof S.componentDidMount=="function"&&(a.flags|=4194308),f=!0}else if(n===null){S=a.stateNode;var q=a.memoizedProps,we=ka(l,q);S.props=we;var Ue=S.context,Be=l.contextType;D=Bs,typeof Be=="object"&&Be!==null&&(D=Se(Be));var $e=l.getDerivedStateFromProps;Be=typeof $e=="function"||typeof S.getSnapshotBeforeUpdate=="function",q=a.pendingProps!==q,Be||typeof S.UNSAFE_componentWillReceiveProps!="function"&&typeof S.componentWillReceiveProps!="function"||(q||Ue!==D)&&Xm(a,S,f,D),fa=!1;var it=a.memoizedState;S.state=it,me(a,f,S,x),Re(),Ue=a.memoizedState,q||it!==Ue||fa?(typeof $e=="function"&&(Vf(a,l,$e,f),Ue=a.memoizedState),(we=fa||Wm(a,l,we,f,it,Ue,D))?(Be||typeof S.UNSAFE_componentWillMount!="function"&&typeof S.componentWillMount!="function"||(typeof S.componentWillMount=="function"&&S.componentWillMount(),typeof S.UNSAFE_componentWillMount=="function"&&S.UNSAFE_componentWillMount()),typeof S.componentDidMount=="function"&&(a.flags|=4194308)):(typeof S.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=f,a.memoizedState=Ue),S.props=f,S.state=Ue,S.context=D,f=we):(typeof S.componentDidMount=="function"&&(a.flags|=4194308),f=!1)}else{S=a.stateNode,Ho(n,a),D=a.memoizedProps,Be=ka(l,D),S.props=Be,$e=a.pendingProps,it=S.context,Ue=l.contextType,we=Bs,typeof Ue=="object"&&Ue!==null&&(we=Se(Ue)),q=l.getDerivedStateFromProps,(Ue=typeof q=="function"||typeof S.getSnapshotBeforeUpdate=="function")||typeof S.UNSAFE_componentWillReceiveProps!="function"&&typeof S.componentWillReceiveProps!="function"||(D!==$e||it!==we)&&Xm(a,S,f,we),fa=!1,it=a.memoizedState,S.state=it,me(a,f,S,x),Re();var Et=a.memoizedState;D!==$e||it!==Et||fa||n!==null&&n.dependencies!==null&&Z(n.dependencies)?(typeof q=="function"&&(Vf(a,l,q,f),Et=a.memoizedState),(Be=fa||Wm(a,l,Be,f,it,Et,we)||n!==null&&n.dependencies!==null&&Z(n.dependencies))?(Ue||typeof S.UNSAFE_componentWillUpdate!="function"&&typeof S.componentWillUpdate!="function"||(typeof S.componentWillUpdate=="function"&&S.componentWillUpdate(f,Et,we),typeof S.UNSAFE_componentWillUpdate=="function"&&S.UNSAFE_componentWillUpdate(f,Et,we)),typeof S.componentDidUpdate=="function"&&(a.flags|=4),typeof S.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof S.componentDidUpdate!="function"||D===n.memoizedProps&&it===n.memoizedState||(a.flags|=4),typeof S.getSnapshotBeforeUpdate!="function"||D===n.memoizedProps&&it===n.memoizedState||(a.flags|=1024),a.memoizedProps=f,a.memoizedState=Et),S.props=f,S.state=Et,S.context=we,f=Be):(typeof S.componentDidUpdate!="function"||D===n.memoizedProps&&it===n.memoizedState||(a.flags|=4),typeof S.getSnapshotBeforeUpdate!="function"||D===n.memoizedProps&&it===n.memoizedState||(a.flags|=1024),f=!1)}return S=f,Cs(n,a),f=(a.flags&128)!==0,S||f?(S=a.stateNode,l=f&&typeof l.getDerivedStateFromError!="function"?null:S.render(),a.flags|=1,n!==null&&f?(a.child=qa(a,n.child,null,x),a.child=qa(a,null,l,x)):Sn(n,a,l,x),a.memoizedState=S.state,n=a.child):n=Pr(n,a,x),n}function ig(n,a,l,f){return re(),a.flags|=256,Sn(n,a,l,f),a.child}function Wf(n){return{baseLanes:n,cachePool:mi()}}function Xf(n,a,l){return n=n!==null?n.childLanes&~l:0,a&&(n|=Ei),n}function rg(n,a,l){var f=a.pendingProps,x=!1,S=(a.flags&128)!==0,D;if((D=S)||(D=n!==null&&n.memoizedState===null?!1:(Vn.current&2)!==0),D&&(x=!0,a.flags&=-129),D=(a.flags&32)!==0,a.flags&=-33,n===null){if(wt){if(x?ot(a):At(),(n=tn)?(n=__(n,Di),n!==null&&(a.memoizedState={dehydrated:n,treeContext:la!==null?{id:cr,overflow:ur}:null,retryLane:536870912,hydrationErrors:null},l=ix(n),l.return=a,a.child=l,Rn=a,tn=null)):n=null,n===null)throw Te(a);return Gd(n)?a.lanes=32:a.lanes=536870912,null}return S=f.children,f=f.fallback,x?(At(),x=a.mode,S=Mc({mode:"hidden",children:S},x),f=Oa(f,x,l,null),S.return=a,f.return=a,S.sibling=f,a.child=S,f=a.child,f.memoizedState=Wf(l),f.childLanes=Xf(n,D,l),a.memoizedState=sh,Wo(null,f)):(ot(a),qf(a,S))}var q=n.memoizedState;if(q!==null){var we=q.dehydrated;if(we!==null)return Fy(n,a,S,D,f,we,q,l)}return x?(At(),x=f.fallback,S=a.mode,q=n.child,we=q.sibling,f=Lr(q,{mode:"hidden",children:f.children}),f.subtreeFlags=q.subtreeFlags&1206910976,we!==null?x=Lr(we,x):(x=Oa(x,S,l,null),x.flags|=2),x.return=a,f.return=a,f.sibling=x,a.child=f,Wo(null,f),f=a.child,x=n.child.memoizedState,x===null?x=Wf(l):(S=x.cachePool,S!==null?(q=or?an._currentValue:an._currentValue2,S=S.parent!==q?{parent:q,pool:q}:S):S=mi(),x={baseLanes:x.baseLanes|l,cachePool:S}),f.memoizedState=x,f.childLanes=Xf(n,D,l),a.memoizedState=sh,Wo(n.child,f)):(ot(a),l=n.child,n=l.sibling,l=Lr(l,{mode:"visible",children:f.children}),l.return=a,l.sibling=null,n!==null&&(D=a.deletions,D===null?(a.deletions=[n],a.flags|=16):D.push(n)),a.child=l,a.memoizedState=null,l)}function qf(n,a){return a=Mc({mode:"visible",children:a},n.mode),a.return=n,n.child=a}function Mc(n,a){return n=t(22,n,null,a),n.lanes=0,n}function wc(n,a,l){return qa(a,n.child,null,l),n=qf(a,a.pendingProps.children),n.flags|=2,a.memoizedState=null,n}function Fy(n,a,l,f,x,S,D,q){if(l)return a.flags&256?(ot(a),a.flags&=-257,wc(n,a,q)):a.memoizedState!==null?(At(),a.child=n.child,a.flags|=128,null):(At(),S=x.fallback,D=a.mode,x=Mc({mode:"visible",children:x.children},D),S=Oa(S,D,q,null),S.flags|=2,x.return=a,S.return=a,x.sibling=S,a.child=x,qa(a,n.child,null,q),x=a.child,x.memoizedState=Wf(q),x.childLanes=Xf(n,f,q),a.memoizedState=sh,Wo(null,x));if(ot(a),Gd(S))return f=l_(S).digest,f!==""&&(x=Error(s(419)),x.stack="",x.digest=f,he({value:x,source:null,stack:null})),wc(n,a,q);if(xn||P(n,a,q,!1),f=(q&n.childLanes)!==0,xn||f){if(da.current!==null)return wc(n,a,q);if(f=Qt,f!==null&&(x=N(f,q),x!==0&&x!==D.retryLane))throw D.retryLane=x,Ar(n,x),oi(f,n,x),ah;return Hd(S)||Dc(),wc(n,a,q)}return Hd(S)?(a.flags|=192,a.child=n.child,null):(n=D.treeContext,kn&&(tn=g_(S),Rn=a,wt=!0,ua=null,Di=!1,n!==null&&de(a,n)),a=qf(a,x.children),a.flags|=134221824,a)}function ag(n,a,l){n.lanes|=a;var f=n.alternate;f!==null&&(f.lanes|=a),Pe(n.return,a,l)}function sg(n){for(var a=null;n!==null;){var l=n.alternate;l!==null&&lt(l)===null&&(a=n),n=n.sibling}return a}function Ec(n,a,l,f,x,S){var D=n.memoizedState;D===null?n.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:f,tail:l,tailMode:x,treeForkCount:S}:(D.isBackwards=a,D.rendering=null,D.renderingStartTime=0,D.last=f,D.tail=l,D.tailMode=x,D.treeForkCount=S)}function Yf(n){var a=n.child;for(n.child=null;a!==null;){var l=a.sibling;a.sibling=n.child,n.child=a,a=l}}function jf(n,a,l){var f=a.pendingProps,x=f.revealOrder,S=f.tail;f=f.children;var D=Vn.current;if(a.flags&128)return jt(a,D),null;var q=(D&2)!==0;if(q?(D=D&1|2,a.flags|=128):D&=1,jt(a,D),x==="backwards"&&n!==null?(Yf(n),Sn(n,a,f,l),Yf(n)):Sn(n,a,f,l),f=wt?nl:0,!q&&n!==null&&(n.flags&128)!==0)e:for(n=a.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&ag(n,l,a);else if(n.tag===19)ag(n,l,a);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===a)break e;for(;n.sibling===null;){if(n.return===null||n.return===a)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(x){case"backwards":l=sg(a.child),l===null?(x=a.child,a.child=null):(x=l.sibling,l.sibling=null,Yf(a)),Ec(a,!0,x,null,S,f);break;case"unstable_legacy-backwards":for(l=null,x=a.child,a.child=null;x!==null;){if(n=x.alternate,n!==null&&lt(n)===null){a.child=x;break}n=x.sibling,x.sibling=l,l=x,x=n}Ec(a,!0,l,null,S,f);break;case"together":Ec(a,!1,null,null,void 0,f);break;case"independent":a.memoizedState=null;break;default:l=sg(a.child),l===null?(x=a.child,a.child=null):(x=l.sibling,l.sibling=null),Ec(a,!1,x,l,S,f)}return a.child}function og(n,a,l){var f=a.pendingProps;return Le(a,a.type,f.value),Sn(n,a,f.children,l),a.child}function Pr(n,a,l){if(n!==null&&(a.dependencies=n.dependencies),pa|=a.lanes,(l&a.childLanes)===0)if(n!==null){if(P(n,a,l,!1),(l&a.childLanes)===0)return null}else return null;if(n!==null&&a.child!==n.child)throw Error(s(153));if(a.child!==null){for(n=a.child,l=Lr(n,n.pendingProps),a.child=l,l.return=a;n.sibling!==null;)n=n.sibling,l=l.sibling=Lr(n,n.pendingProps),l.return=a;l.sibling=null}return a.child}function $f(n,a){return(n.lanes&a)!==0?!0:(n=n.dependencies,!!(n!==null&&Z(n)))}function Uy(n,a,l){switch(a.tag){case 3:xe(a,a.stateNode.containerInfo),Le(a,an,n.memoizedState.cache),re();break;case 27:case 5:De(a);break;case 4:xe(a,a.stateNode.containerInfo);break;case 10:Le(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,st(a),null;break;case 13:var f=a.memoizedState;if(f!==null){if(f.dehydrated!==null)return ot(a),a.flags|=128,null;f=P(n,a,l,!1);var x=a.child.childLanes;return f||(l&x)!==0?rg(n,a,l):(ot(a),n=Pr(n,a,l),n!==null?n.sibling:null)}ot(a);break;case 19:if(a.flags&128)return jf(n,a,l);if(x=(n.flags&128)!==0,f=(l&a.childLanes)!==0,f||(P(n,a,l,!1),f=(l&a.childLanes)!==0),x){if(f)return jf(n,a,l);a.flags|=128}if(x=a.memoizedState,x!==null&&(x.rendering=null,x.tail=null,x.lastEffect=null),jt(a,Vn.current),f)break;return null;case 22:return a.lanes=0,Km(n,a,l,a.pendingProps);case 24:Le(a,an,n.memoizedState.cache)}return Pr(n,a,l)}function lg(n,a,l){if(n!==null)if(n.memoizedProps!==a.pendingProps)xn=!0;else{if(!$f(n,l)&&(a.flags&128)===0)return xn=!1,Uy(n,a,l);xn=(n.flags&131072)!==0}else xn=!1,wt&&(a.flags&1048576)!==0&&fe(a,nl,a.index);switch(a.lanes=0,a.tag){case 16:e:{var f=a.pendingProps;if(n=tr(a.elementType),a.type=n,typeof n=="function")Ad(n)?(f=ka(n,f),a.tag=1,a=ng(null,a,n,f,l)):(a.tag=0,a=Gf(null,a,n,f,l));else{if(n!=null){var x=n.$$typeof;if(x===Nd){a.tag=11,a=$m(null,a,n,f,l);break e}else if(x===Ud){a.tag=14,a=Zm(null,a,n,f,l);break e}else if(x===Ir){a.tag=10,a.type=n,a=og(null,a,l);break e}}throw a=p(n)||n,Error(s(306,a,""))}}return a;case 0:return Gf(n,a,a.type,a.pendingProps,l);case 1:return f=a.type,x=ka(f,a.pendingProps),ng(n,a,f,x,l);case 3:e:{if(xe(a,a.stateNode.containerInfo),n===null)throw Error(s(387));var S=a.pendingProps;x=a.memoizedState,f=x.element,Ho(n,a),me(a,S,null,l);var D=a.memoizedState;if(S=D.cache,Le(a,an,S),S!==x.cache&&F(a,[an],l,!0),Re(),S=D.element,kn&&x.isDehydrated)if(x={element:S,isDehydrated:!1,cache:D.cache},a.updateQueue.baseState=x,a.memoizedState=x,a.flags&256){a=ig(n,a,S,l);break e}else if(S!==f){f=ie(Error(s(424)),a),he(f),a=ig(n,a,S,l);break e}else for(kn&&(tn=p_(a.stateNode.containerInfo),Rn=a,wt=!0,ua=null,Di=!0),l=Gx(a,null,S,l),a.child=l;l;)l.flags=l.flags&-3|134221824,l=l.sibling;else{if(re(),S===f){a=Pr(n,a,l);break e}Sn(n,a,S,l)}a=a.child}return a;case 26:if(Li)return Cs(n,a),n===null?(l=Px(a.type,null,a.pendingProps,null))?a.memoizedState=l:wt||(a.stateNode=Nx(a.type,a.pendingProps,ca.current,a)):a.memoizedState=Px(a.type,n.memoizedProps,a.pendingProps,n.memoizedState),null;case 27:if(rn)return De(a),n===null&&rn&&wt&&(f=a.stateNode=Fx(a.type,a.pendingProps,ca.current,On.current,!1),Rn=a,Di=!0,tn=x_(a.type,f,tn)),Sn(n,a,a.pendingProps.children,l),Cs(n,a),n===null&&(a.flags|=4194304),a.child;case 5:return n===null&&wt&&(k_(a.type,a.pendingProps,On.current),(x=f=tn)&&(f=v_(f,a.type,a.pendingProps,Di),f!==null?(a.stateNode=f,Rn=a,tn=h_(f),Di=!1,x=!0):x=!1),x||Te(a)),De(a),x=a.type,S=a.pendingProps,D=n!==null?n.memoizedProps:null,f=S.children,Oc(x,S)?f=null:D!==null&&Oc(x,D)&&(a.flags|=32),a.memoizedState!==null&&(x=Fn(n,a,za,null,null,l),or?Dr._currentValue=x:Dr._currentValue2=x),Cs(n,a),Sn(n,a,f,l),a.child;case 6:return n===null&&wt&&(O_(a.pendingProps,On.current),(n=l=tn)&&(l=y_(l,a.pendingProps,Di),l!==null?(a.stateNode=l,Rn=a,tn=null,n=!0):n=!1),n||Te(a)),null;case 13:return rg(n,a,l);case 4:return xe(a,a.stateNode.containerInfo),f=a.pendingProps,n===null?a.child=qa(a,null,f,l):Sn(n,a,f,l),a.child;case 11:return $m(n,a,a.type,a.pendingProps,l);case 7:return f=a.pendingProps,Cs(n,a),Sn(n,a,f,l),a.child;case 8:return Sn(n,a,a.pendingProps.children,l),a.child;case 12:return Sn(n,a,a.pendingProps.children,l),a.child;case 10:return og(n,a,l);case 9:return x=a.type._context,f=a.pendingProps.children,oe(a),x=Se(x),f=f(x),a.flags|=1,Sn(n,a,f,l),a.child;case 14:return Zm(n,a,a.type,a.pendingProps,l);case 15:return Jm(n,a,a.type,a.pendingProps,l);case 19:return jf(n,a,l);case 31:return Dy(n,a,l);case 22:return Km(n,a,l,a.pendingProps);case 24:return oe(a),f=Se(an),n===null?(x=qt(),x===null&&(x=Qt,S=Ve(),x.pooledCache=S,S.refCount++,S!==null&&(x.pooledCacheLanes|=l),x=S),a.memoizedState={parent:f,cache:x},Vo(a),Le(a,an,x)):((n.lanes&l)!==0&&(Ho(n,a),me(a,null,null,l),Re()),x=n.memoizedState,S=a.memoizedState,x.parent!==f?(x={parent:f,cache:f},a.memoizedState=x,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=x),Le(a,an,f)):(f=S.cache,Le(a,an,f),f!==x.cache&&F(a,[an],l,!0))),Sn(n,a,a.pendingProps.children,l),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),f=a.pendingProps,f.name!=null&&f.name!=="auto"?a.flags|=n===null?18882560:18874368:wt&&X(a),n!==null&&n.memoizedProps.name!==f.name?a.flags|=4194816:Cs(n,a),Sn(n,a,f.children,l),a.child;case 29:throw a.pendingProps}throw Error(s(156,a.tag))}function Wi(n){n.flags|=4}function Tc(n){lr&&(n.flags|=8)}function cg(n,a){if(n!==null&&n.child===a.child)return!1;if((a.flags&16)!==0)return!0;for(n=a.child;n!==null;){if((n.flags&8218)!==0||(n.subtreeFlags&8218)!==0)return!0;n=n.sibling}return!1}function Zf(n,a,l,f){if(nn)for(l=a.child;l!==null;){if(l.tag===5||l.tag===6)Od(n,l.stateNode);else if(!(l.tag===4||rn&&l.tag===27)&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===a)break;for(;l.sibling===null;){if(l.return===null||l.return===a)return;l=l.return}l.sibling.return=l.return,l=l.sibling}else if(lr)for(var x=a.child;x!==null;){if(x.tag===5){var S=x.stateNode;l&&f&&(S=Ex(S,x.type,x.memoizedProps)),Od(n,S)}else if(x.tag===6)S=x.stateNode,l&&f&&(S=Tx(S,x.memoizedProps)),Od(n,S);else if(x.tag!==4){if(x.tag===22&&x.memoizedState!==null)S=x.child,S!==null&&(S.return=x),Zf(n,x,!0,!0);else if(x.child!==null){x.child.return=x,x=x.child;continue}}if(x===a)break;for(;x.sibling===null;){if(x.return===null||x.return===a)return;x=x.return}x.sibling.return=x.return,x=x.sibling}}function ug(n,a,l,f){var x=!1;if(lr)for(var S=a.child;S!==null;){if(S.tag===5){var D=S.stateNode;l&&f&&(D=Ex(D,S.type,S.memoizedProps)),Mx(n,D)}else if(S.tag===6)D=S.stateNode,l&&f&&(D=Tx(D,S.memoizedProps)),Mx(n,D);else if(S.tag!==4){if(S.tag===22&&S.memoizedState!==null)x=S.child,x!==null&&(x.return=S),ug(n,S,!0,!0),x=!0;else if(S.child!==null){S.child.return=S,S=S.child;continue}}if(S===a)break;for(;S.sibling===null;){if(S.return===null||S.return===a)return x;S=S.return}S.sibling.return=S.return,S=S.sibling}return x}function fg(n,a){if(lr&&cg(n,a)){n=a.stateNode;var l=n.containerInfo,f=Sx();ug(f,a,!1,!1),n.pendingChildren=f,Wi(a),o_(l,f)}}function Jf(n,a,l,f){if(nn)n.memoizedProps!==f&&Wi(a);else if(lr){var x=n.stateNode,S=n.memoizedProps;if((n=cg(n,a))||S!==f){var D=On.current;S=s_(x,l,S,f,!n,null),S===x?a.stateNode=x:(Tc(a),px(S,l,f,D)&&Wi(a),a.stateNode=S,n&&Zf(S,a,!1,!1))}else a.stateNode=x}}function Kf(n,a,l,f,x){if((n.mode&32)!==0&&(l===null?bb(a,f):_b(a,l,f))){if(n.flags|=16777216,(x&335544128)===x||Bd(a,f))if(gx(n.stateNode,a,f))n.flags|=8192;else if(qg())n.flags|=8192;else throw Xa=Jc,th}else n.flags&=-16777217}function dg(n,a){if(H_(a)){if(n.flags|=16777216,!Dx(a))if(qg())n.flags|=8192;else throw Xa=Jc,th}else n.flags&=-16777217}function Ac(n,a){a!==null&&(n.flags|=4),n.flags&16384&&(a=n.tag!==22?L():536870912,n.lanes|=a,Ks|=a)}function Xo(n,a){if(!wt)switch(n.tailMode){case"visible":break;case"collapsed":for(var l=n.tail,f=null;l!==null;)l.alternate!==null&&(f=l),l=l.sibling;f===null?a||n.tail===null?n.tail=null:n.tail.sibling=null:f.sibling=null;break;default:for(a=n.tail,l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?n.tail=null:l.sibling=null}}function en(n){var a=n.alternate!==null&&n.alternate.child===n.child,l=0,f=0;if(a)for(var x=n.child;x!==null;)l|=x.lanes|x.childLanes,f|=x.subtreeFlags&1206910976,f|=x.flags&1206910976,x.return=n,x=x.sibling;else for(x=n.child;x!==null;)l|=x.lanes|x.childLanes,f|=x.subtreeFlags,f|=x.flags,x.return=n,x=x.sibling;return n.subtreeFlags|=f,n.childLanes=l,a}function zy(n,a,l){var f=a.pendingProps;switch(j(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(a),null;case 1:return en(a),null;case 3:return l=a.stateNode,f=null,n!==null&&(f=n.memoizedState.cache),a.memoizedState.cache!==f&&(a.flags|=2048),pe(an),Ee(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(n===null||n.child===null)&&(ce(a)?Wi(a):n===null||n.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,ae())),fg(n,a),en(a),null;case 26:if(Li){var x=a.type,S=a.memoizedState;return n===null?(Wi(a),S!==null?(en(a),dg(a,S)):(en(a),Kf(a,x,null,f,l))):S?S!==n.memoizedState?(Wi(a),en(a),dg(a,S)):(en(a),a.flags&=-16777217):(S=n.memoizedProps,nn?S!==f&&Wi(a):Jf(n,a,x,f),en(a),Kf(a,x,S,f,l)),null}case 27:if(rn){if(Ne(a),l=ca.current,x=a.type,n!==null&&a.stateNode!=null)nn?n.memoizedProps!==f&&Wi(a):Jf(n,a,x,f);else{if(!f){if(a.stateNode===null)throw Error(s(166));return en(a),a.subtreeFlags&=-33554433,null}n=On.current,ce(a)?ve(a,n):(n=Fx(x,f,l,n,!0),a.stateNode=n,Wi(a))}return en(a),a.subtreeFlags&=-33554433,null}case 5:if(Ne(a),x=a.type,n!==null&&a.stateNode!=null)Jf(n,a,x,f);else{if(!f){if(a.stateNode===null)throw Error(s(166));return en(a),a.subtreeFlags&=-33554433,null}if(S=On.current,ce(a))ve(a,S),I_(a.stateNode,x,f,S)&&(a.flags|=64);else{var D=db(x,f,ca.current,S,a);Tc(a),Zf(D,a,!1,!1),a.stateNode=D,px(D,x,f,S)&&Wi(a)}}return en(a),a.subtreeFlags&=-33554433,Kf(a,a.type,n===null?null:n.memoizedProps,a.pendingProps,l),null;case 6:if(n&&a.stateNode!=null)l=n.memoizedProps,nn?l!==f&&Wi(a):lr&&(l!==f?(n=ca.current,l=On.current,Tc(a),a.stateNode=mx(f,n,l,a)):a.stateNode=n.stateNode);else{if(typeof f!="string"&&a.stateNode===null)throw Error(s(166));if(n=ca.current,l=On.current,ce(a)){if(!kn)throw Error(s(176));if(n=a.stateNode,l=a.memoizedProps,f=null,x=Rn,x!==null)switch(x.tag){case 27:case 5:f=x.memoizedProps}M_(n,l,a,f)||Te(a,!0)}else Tc(a),a.stateNode=mx(f,n,l,a)}return en(a),null;case 31:if(l=a.memoizedState,n===null||n.memoizedState!==null){if(f=ce(a),l!==null){if(n===null){if(!f)throw Error(s(318));if(!kn)throw Error(s(556));if(n=a.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(s(557));w_(n,a)}else re(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;en(a),n=!1}else l=ae(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=l),n=!0;if(!n)return a.flags&256?(It(a),a):(It(a),null);if((a.flags&128)!==0)throw Error(s(558))}return en(a),null;case 13:if(f=a.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(x=ce(a),f!==null&&f.dehydrated!==null){if(n===null){if(!x)throw Error(s(318));if(!kn)throw Error(s(344));if(x=a.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(s(317));E_(x,a)}else re(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;en(a),x=!1}else x=ae(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=x),x=!0;if(!x)return a.flags&256?(It(a),a):(It(a),null)}return It(a),(a.flags&128)!==0?(a.lanes=l,a):(l=f!==null,n=n!==null&&n.memoizedState!==null,l&&(f=a.child,x=null,f.alternate!==null&&f.alternate.memoizedState!==null&&f.alternate.memoizedState.cachePool!==null&&(x=f.alternate.memoizedState.cachePool.pool),S=null,f.memoizedState!==null&&f.memoizedState.cachePool!==null&&(S=f.memoizedState.cachePool.pool),S!==x&&(f.flags|=2048)),l!==n&&l&&(a.child.flags|=8192),Ac(a,a.updateQueue),en(a),null);case 4:return Ee(),fg(n,a),n===null&&gb(a.stateNode.containerInfo),a.flags|=67108864,en(a),null;case 10:return pe(a.type),en(a),null;case 19:if(Ht(a),f=a.memoizedState,f===null)return en(a),null;if(x=(a.flags&128)!==0,S=f.rendering,S===null)if(x)Xo(f,!1);else{if(dn!==0||n!==null&&(n.flags&128)!==0)for(n=a.child;n!==null;){if(S=lt(n),S!==null){for(a.flags|=128,Xo(f,!1),n=S.updateQueue,a.updateQueue=n,Ac(a,n),a.subtreeFlags=0,n=l,l=a.child;l!==null;)nx(l,n),l=l.sibling;return jt(a,Vn.current&1|2),wt&&ne(a,f.treeForkCount),a.child}n=n.sibling}f.tail!==null&&li()>fl&&(a.flags|=128,x=!0,Xo(f,!1),a.lanes=4194304)}else{if(!x)if(n=lt(S),n!==null){if(a.flags|=128,x=!0,n=n.updateQueue,a.updateQueue=n,Ac(a,n),Xo(f,!0),f.tail===null&&f.tailMode!=="collapsed"&&f.tailMode!=="visible"&&!S.alternate&&!wt)return en(a),null}else 2*li()-f.renderingStartTime>fl&&l!==536870912&&(a.flags|=128,x=!0,Xo(f,!1),a.lanes=4194304);f.isBackwards?(S.sibling=a.child,a.child=S):(n=f.last,n!==null?n.sibling=S:a.child=S,f.last=S)}if(f.tail!==null){n=f.tail;e:{for(l=n;l!==null;){if(l.alternate!==null){l=!1;break e}l=l.sibling}l=!0}return f.rendering=n,f.tail=n.sibling,f.renderingStartTime=li(),n.sibling=null,S=Vn.current,S=x?S&1|2:S&1,f.tailMode==="visible"||f.tailMode==="collapsed"||!l||wt?jt(a,S):(l=S,_(Bn,a),_(Vn,l),ei===null&&(ei=a)),wt&&ne(a,f.treeForkCount),n}return en(a),null;case 22:case 23:return It(a),ct(),f=a.memoizedState!==null,n!==null?n.memoizedState!==null!==f&&(a.flags|=8192):f&&(a.flags|=8192),f?(l&536870912)!==0&&(a.flags&128)===0&&(en(a),a.subtreeFlags&6&&(a.flags|=8192)):en(a),l=a.updateQueue,l!==null&&Ac(a,l.retryQueue),l=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),f=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(f=a.memoizedState.cachePool.pool),f!==l&&(a.flags|=2048),n!==null&&g(Wa),null;case 24:return l=null,n!==null&&(l=n.memoizedState.cache),a.memoizedState.cache!==l&&(a.flags|=2048),pe(an),en(a),null;case 25:return null;case 30:return a.flags|=33554432,en(a),null}throw Error(s(156,a.tag))}function ky(n,a){switch(j(a),a.tag){case 1:return n=a.flags,n&65536?(a.flags=n&-65537|128,a):null;case 3:return pe(an),Ee(),n=a.flags,(n&65536)!==0&&(n&128)===0?(a.flags=n&-65537|128,a):null;case 26:case 27:case 5:return Ne(a),null;case 31:if(a.memoizedState!==null){if(It(a),a.alternate===null)throw Error(s(340));re()}return n=a.flags,n&65536?(a.flags=n&-65537|128,a):null;case 13:if(It(a),n=a.memoizedState,n!==null&&n.dehydrated!==null){if(a.alternate===null)throw Error(s(340));re()}return n=a.flags,n&65536?(a.flags=n&-65537|128,a):null;case 19:return Ht(a),n=a.flags,n&65536?(a.flags=n&-65537|128,n=a.memoizedState,n!==null&&(n.rendering=null,n.tail=null),a.flags|=4,a):null;case 4:return Ee(),null;case 10:return pe(a.type),null;case 22:case 23:return It(a),ct(),n!==null&&g(Wa),n=a.flags,n&65536?(a.flags=n&-65537|128,a):null;case 24:return pe(an),null;case 25:return null;default:return null}}function hg(n,a){switch(j(a),a.tag){case 3:pe(an),Ee();break;case 26:case 27:case 5:Ne(a);break;case 4:Ee();break;case 31:a.memoizedState!==null&&It(a);break;case 13:It(a);break;case 19:Ht(a);break;case 10:pe(a.type);break;case 22:case 23:It(a),ct(),n!==null&&g(Wa);break;case 24:pe(an)}}function qo(n,a){try{var l=a.updateQueue,f=l!==null?l.lastEffect:null;if(f!==null){var x=f.next;l=x;do{if((l.tag&n)===n){f=void 0;var S=l.create,D=l.inst;f=S(),D.destroy=f}l=l.next}while(l!==x)}}catch(q){Bt(a,a.return,q)}}function ia(n,a,l){try{var f=a.updateQueue,x=f!==null?f.lastEffect:null;if(x!==null){var S=x.next;f=S;do{if((f.tag&n)===n){var D=f.inst,q=D.destroy;if(q!==void 0){D.destroy=void 0,x=a;var we=l,Ue=q;try{Ue()}catch(Be){Bt(x,we,Be)}}}f=f.next}while(f!==S)}}catch(Be){Bt(a,a.return,Be)}}function pg(n){var a=n.updateQueue;if(a!==null){var l=n.stateNode;try{Qe(a,l)}catch(f){Bt(n,n.return,f)}}}function mg(n,a,l){l.props=ka(n.type,n.memoizedProps),l.state=n.memoizedState;try{l.componentWillUnmount()}catch(f){Bt(n,a,f)}}function rr(n,a){try{var l=n.ref;if(l!==null){switch(n.tag){case 26:case 27:case 5:var f=Ko(n.stateNode);break;case 30:var x=n.stateNode,S=W(n.memoizedProps,x);(x.ref===null||x.ref.name!==S)&&(x.ref=bx(S)),f=x.ref;break;case 7:n.stateNode===null&&(n.stateNode=i_(n)),f=n.stateNode;break;default:f=n.stateNode}typeof l=="function"?n.refCleanup=l(f):l.current=f}}catch(D){Bt(n,a,D)}}function Un(n,a){var l=n.ref,f=n.refCleanup;if(l!==null)if(typeof f=="function")try{f()}catch(x){Bt(n,a,x)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(x){Bt(n,a,x)}else l.current=null}function gg(){var n=Zn;return Zn=!1,n}function Yo(n,a){if((n.tag===5||n.tag===27||n.tag===6)&&n.alternate===null&&a!==null)for(var l=0;l<a.length;l++)_x(n.stateNode,a[l])}function xg(n){for(var a=n.return;a!==null&&(ed(a)&&_x(n.stateNode,a.stateNode),!Qf(a));)a=a.return}function jo(n){for(var a=n.return;a!==null&&(ed(a)&&a_(n.stateNode,a.stateNode),!Qf(a));)a=a.return}function Qf(n){return n.tag===5||n.tag===3||(rn?n.tag===27:!1)}function ed(n){return n&&n.tag===7&&n.stateNode!==null}function td(n){var a=n.type,l=n.memoizedProps,f=n.stateNode;try{zb(f,a,l,n)}catch(x){Bt(n,n.return,x)}}function nd(n,a,l){try{kb(n.stateNode,n.type,l,a,n)}catch(f){Bt(n,n.return,f)}}function vg(n){return n.tag===5||n.tag===3||(Li?n.tag===26:!1)||(rn?n.tag===27&&ks(n.type):!1)||n.tag===4}function id(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||vg(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(rn&&n.tag===27&&ks(n.type)||n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function rd(n,a,l,f){var x=n.tag;if(x===5||x===6)x=n.stateNode,a?Bb(l,x,a):Fb(l,x),Yo(n,f),Zn=!0;else if(x!==4&&(rn&&x===27&&(Yo(n,f),f=null,ks(n.type)&&(l=n.stateNode,a=null)),n=n.child,n!==null))for(rd(n,a,l,f),n=n.sibling;n!==null;)rd(n,a,l,f),n=n.sibling}function Cc(n,a,l,f){var x=n.tag;if(x===5||x===6)x=n.stateNode,a?Ob(l,x,a):Db(l,x),Yo(n,f),Zn=!0;else if(x!==4&&(rn&&x===27&&(Yo(n,f),f=null,ks(n.type)&&(l=n.stateNode)),n=n.child,n!==null))for(Cc(n,a,l,f),n=n.sibling;n!==null;)Cc(n,a,l,f),n=n.sibling}function ad(n,a){if(n.tag===5||rn&&n.tag===27)Yo(n,a);else if(n.tag!==4&&(n=n.child,n!==null))for(ad(n,a),n=n.sibling;n!==null;)ad(n,a),n=n.sibling}function yg(n,a,l){n=n.containerInfo;try{wx(n,l)}catch(f){Bt(a,a.return,f)}}function bg(n){var a=n.stateNode,l=n.memoizedProps;try{W_(n.type,l,a,n)}catch(f){Bt(n,n.return,f)}}function _g(n){(n.tag===30||(n.subtreeFlags&33554432)!==0)&&(nu=!0)}function Sg(){var n=fr;return fr=null,n}function Rs(n,a,l,f,x){return ci=0,Mg(n.child,a,l,f,x)}function Mg(n,a,l,f,x){if(!nn)return!1;for(var S=!1;n!==null;){if(n.tag===5){var D=n.stateNode;if(f!==null){var q=Vd(D);f.push(q),Bc(q)&&(S=!0)}else S||Bc(Vd(D))&&(S=!0);nu=!0,yx(D,ci===0?a:a+"_"+ci,l),ci++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x||Mg(n.child,a,l,f,x)&&(S=!0));n=n.sibling}return S}function ar(n,a){if(nn)for(;n!==null;)n.tag===5?Yb(n.stateNode,n.memoizedProps):(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&a||ar(n.child,a)),n=n.sibling}function Rc(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if((n.tag!==22||n.memoizedState===null)&&(Rc(n),n.tag===30&&(n.flags&18874368)!==0&&n.stateNode.paired)){var a=n.memoizedProps;if(a.name==null||a.name==="auto")throw Error(s(544));var l=a.name;a=Q(a.default,a.share),a!=="none"&&(Rs(n,l,a,null,!1)||ar(n.child,!1))}n=n.sibling}}function sd(n,a){if(n.tag===30){var l=n.stateNode,f=n.memoizedProps,x=W(f,l),S=Q(f.default,l.paired?f.share:f.enter);S!=="none"?Rs(n,x,S,null,!1)?(Rc(n),l.paired||a||Is(n,f.onEnter)):ar(n.child,!1):Rc(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)sd(n,a),n=n.sibling;else Rc(n)}function od(n){if(Mi!==null&&Mi.size!==0){var a=Mi;if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var l=n.memoizedProps,f=l.name;if(f!=null&&f!=="auto"){var x=a.get(f);if(x!==void 0){var S=Q(l.default,l.share);if(S!=="none"&&(Rs(n,f,S,null,!1)?(S=n.stateNode,x.paired=S,S.paired=x,Is(n,l.onShare)):ar(n.child,!1)),a.delete(f),a.size===0)break}}}od(n)}n=n.sibling}}}function ld(n){if(n.tag===30){var a=n.memoizedProps,l=W(a,n.stateNode),f=Mi!==null?Mi.get(l):void 0,x=Q(a.default,f!==void 0?a.share:a.exit);x!=="none"&&(Rs(n,l,x,null,!1)?f!==void 0?(x=n.stateNode,f.paired=x,x.paired=f,Mi.delete(l),Is(n,a.onShare)):Is(n,a.onExit):ar(n.child,!1)),Mi!==null&&od(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)ld(n),n=n.sibling;else Mi!==null&&od(n)}function wg(n){for(n=n.child;n!==null;){if(n.tag===30){var a=n.memoizedProps,l=W(a,n.stateNode);a=Q(a.default,a.update),n.flags&=-5,a!=="none"&&Rs(n,l,a,n.memoizedState=[],!1)}else(n.subtreeFlags&33554432)!==0&&wg(n);n=n.sibling}}function cd(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var a=n.stateNode;a.paired!==null&&(a.paired=null,ar(n.child,!1))}cd(n)}n=n.sibling}}function Pc(n){if(n.tag===30)n.stateNode.paired=null,ar(n.child,!1),cd(n);else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)Pc(n),n=n.sibling;else cd(n)}function Eg(n){for(n=n.child;n!==null;)n.tag===30?ar(n.child,!1):(n.subtreeFlags&33554432)!==0&&Eg(n),n=n.sibling}function ud(n,a,l,f,x,S,D){if(!nn)return!1;for(var q=!1;a!==null;){if(a.tag===5){var we=a.stateNode;if(S!==null&&ci<S.length){var Ue=S[ci],Be=Vd(we);(Bc(Ue)||Bc(Be))&&(q=!0),(n.flags&4)===0&&Jb(Ue,Be)&&(n.flags|=4),Kb(Ue,Be)&&(n.flags|=32)}else n.flags|=32;(n.flags&4)!==0&&yx(we,ci===0?l:l+"_"+ci,x),q&&(n.flags&4)!==0||(fr===null&&(fr=[]),fr.push(we,ci===0?f:f+"_"+ci,a.memoizedProps)),ci++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&D?n.flags|=a.flags&32:ud(n,a.child,l,f,x,S,D)&&(q=!0));a=a.sibling}return q}function Tg(n,a){for(n=n.child;n!==null;){if(n.tag===30){var l=n.memoizedProps,f=n.stateNode,x=W(l,f),S=Q(l.default,l.update),D;D=n.memoizedState,n.memoizedState=null,f=n;var q=n.child;ci=0,x=ud(f,q,x,x,S,D,!1),(n.flags&4)!==0&&x&&Is(n,l.onUpdate)}else(n.subtreeFlags&33554432)!==0&&Tg(n);n=n.sibling}}function Oy(n,a,l){for(ub(n.containerInfo),n=(l&335544064)===l,Ln=a,a=n?9270:1024;Ln!==null;){if(l=Ln,n){var f=l.deletions;if(f!==null)for(var x=0;x<f.length;x++)n&&ld(f[x])}if(l.alternate===null&&(l.flags&2)!==0)n&&_g(l),Lc(n);else{if(l.tag===22){if(f=l.alternate,l.memoizedState!==null){f!==null&&f.memoizedState===null&&n&&ld(f),Lc(n);continue}else if(f!==null&&f.memoizedState!==null){n&&_g(l),Lc(n);continue}}f=l.child,(l.subtreeFlags&a)!==0&&f!==null?(f.return=l,Ln=f):(n&&wg(l),Lc(n))}}Mi=null}function Lc(n){for(;Ln!==null;){var a=Ln,l=n,f=a.alternate,x=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((x&1024)!==0&&f!==null){l=void 0,x=f.memoizedProps,f=f.memoizedState;var S=a.stateNode;try{var D=ka(a.type,x);l=S.getSnapshotBeforeUpdate(D,f),S.__reactInternalSnapshotBeforeUpdate=l}catch(q){Bt(a,a.return,q)}}break;case 3:(x&1024)!==0&&nn&&n_(a.stateNode.containerInfo);break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:l&&f!==null&&(l=W(f.memoizedProps,f.stateNode),x=a.memoizedProps,x=Q(x.default,x.update),x!=="none"&&Rs(f,l,x,f.memoizedState=[],!0));break;default:if((x&1024)!==0)throw Error(s(163))}if(f=a.sibling,f!==null){f.return=a.return,Ln=f;break}Ln=a.return}}function Ag(n,a,l){var f=l.flags;switch(l.tag){case 0:case 11:case 15:sr(n,l),f&4&&qo(5,l);break;case 1:if(sr(n,l),f&4)if(n=l.stateNode,a===null)try{n.componentDidMount()}catch(D){Bt(l,l.return,D)}else{var x=ka(l.type,a.memoizedProps);a=a.memoizedState;try{n.componentDidUpdate(x,a,n.__reactInternalSnapshotBeforeUpdate)}catch(D){Bt(l,l.return,D)}}f&64&&pg(l),f&512&&rr(l,l.return);break;case 3:if(sr(n,l),f&64&&(f=l.updateQueue,f!==null)){if(n=null,l.child!==null)switch(l.child.tag){case 27:case 5:n=Ko(l.child.stateNode);break;case 1:n=l.child.stateNode}try{Qe(f,n)}catch(D){Bt(l,l.return,D)}}break;case 27:rn&&a===null&&f&4&&bg(l);case 26:case 5:if(sr(n,l),a===null){if(f&4)td(l);else if(f&64){n=l.type,a=l.memoizedProps,x=l.stateNode;try{C_(x,n,a,l)}catch(D){Bt(l,l.return,D)}}}f&512&&rr(l,l.return);break;case 12:sr(n,l);break;case 31:sr(n,l),f&4&&Pg(n,l);break;case 13:sr(n,l),f&4&&Lg(n,l),f&64&&(f=l.memoizedState,f!==null&&(f=f.dehydrated,f!==null&&(l=$y.bind(null,l),c_(f,l))));break;case 22:if(f=l.memoizedState!==null||Pn,!f){var S=a!==null&&a.memoizedState!==null||Wt;a=Pn,x=Wt,Pn=f,(Wt=S)&&!x?(f=rn?2:0,(l.subtreeFlags&8772)!==0&&(f|=1),Xi(n,l,f)):sr(n,l),Pn=a,Wt=x}break;case 30:sr(n,l),f&512&&rr(l,l.return);break;case 7:f&512&&rr(l,l.return);default:sr(n,l)}}function fd(n,a){if(nn)for(n=n.child;n!==null;)Cg(n,a),n=n.sibling}function Cg(n,a){if(nn)switch(n.tag){case 5:case 26:try{var l=n.stateNode;a?Gb(l):Xb(n.stateNode,n.memoizedProps)}catch(S){Bt(n,n.return,S)}dd(n,a);break;case 6:try{var f=n.stateNode;a?Wb(f):qb(f,n.memoizedProps),Zn=!0}catch(S){Bt(n,n.return,S)}break;case 18:try{var x=n.stateNode;a?U_(x):z_(n.stateNode)}catch(S){Bt(n,n.return,S)}break;case 22:case 23:n.memoizedState===null&&fd(n,a);break;default:fd(n,a)}}function dd(n,a){if(nn&&n.subtreeFlags&67108864)for(n=n.child;n!==null;){var l=n,f=a;if(nn)switch(l.tag){case 4:Cg(l,f);break;case 22:l.memoizedState===null&&dd(l,f);break;default:dd(l,f)}n=n.sibling}}function Rg(n){var a=n.alternate;a!==null&&(n.alternate=null,Rg(a)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(a=n.stateNode,a!==null&&yb(a)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function xi(n,a,l){for(l=l.child;l!==null;)hd(n,a,l),l=l.sibling}function hd(n,a,l){if(_i&&typeof _i.onCommitFiberUnmount=="function")try{_i.onCommitFiberUnmount(tl,l)}catch{}switch(l.tag){case 26:if(Li){Wt||Un(l,a),xi(n,a,l),l.memoizedState?Ix(l.memoizedState):l.stateNode&&(Wt||Xd(l.stateNode));break}case 27:if(rn){Wt||Un(l,a),jo(l);var f=vn,x=ui;ks(l.type)&&(vn=l.stateNode,ui=!1),xi(n,a,l),Ux(l.stateNode,l.type,l.memoizedProps),vn=f,ui=x;break}case 5:Wt||Un(l,a),jo(l);case 6:if(l.tag===6&&jo(l),nn){if(f=vn,x=ui,vn=null,xi(n,a,l),vn=f,ui=x,vn!==null)if(ui)try{Hb(vn,l.stateNode),Zn=!0}catch(S){Bt(l,a,S)}else try{Vb(vn,l.stateNode),Zn=!0}catch(S){Bt(l,a,S)}}else xi(n,a,l);break;case 18:nn&&vn!==null&&(ui?F_(vn,l.stateNode):D_(vn,l.stateNode));break;case 4:nn?(f=vn,x=ui,vn=l.stateNode.containerInfo,ui=!0,xi(n,a,l),vn=f,ui=x):(lr&&yg(l.stateNode,l,Sx()),xi(n,a,l));break;case 0:case 11:case 14:case 15:ia(2,l,a),Wt||ia(4,l,a),xi(n,a,l);break;case 1:Wt||(Un(l,a),f=l.stateNode,typeof f.componentWillUnmount=="function"&&mg(l,a,f)),xi(n,a,l);break;case 21:xi(n,a,l);break;case 22:Wt=(f=Wt)||l.memoizedState!==null,xi(n,a,l),Wt=f;break;case 30:Un(l,a),xi(n,a,l);break;case 7:Wt||Un(l,a),xi(n,a,l);break;default:xi(n,a,l)}}function Pg(n,a){if(kn&&a.memoizedState===null&&(n=a.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{P_(n)}catch(l){Bt(a,a.return,l)}}}function Lg(n,a){if(kn&&a.memoizedState===null&&(n=a.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{L_(n)}catch(l){Bt(a,a.return,l)}}function By(n){switch(n.tag){case 31:case 13:case 19:var a=n.stateNode;return a===null&&(a=n.stateNode=new qx),a;case 22:return n=n.stateNode,a=n._retryCache,a===null&&(a=n._retryCache=new qx),a;default:throw Error(s(435,n.tag))}}function Ic(n,a){var l=By(n);a.forEach(function(f){if(!l.has(f)){l.add(f);var x=Zy.bind(null,n,f);f.then(x,x)}})}function zn(n,a,l){var f=a.deletions;if(f!==null)for(var x=0;x<f.length;x++){var S=f[x],D=n,q=a;if(nn){var we=q;e:for(;we!==null;){switch(we.tag){case 27:if(rn){if(ks(we.type)){vn=we.stateNode,ui=!1;break e}break}case 5:vn=we.stateNode,ui=!1;break e;case 3:case 4:vn=we.stateNode.containerInfo,ui=!0;break e}we=we.return}if(vn===null)throw Error(s(160));hd(D,q,S),vn=null,ui=!1}else hd(D,q,S);D=S.alternate,D!==null&&(D.return=null),S.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)Ig(a,n,l),a=a.sibling}function Ig(n,a,l){var f=n.alternate,x=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(x&4&&(f=n.updateQueue,f=f!==null?f.events:null,f!==null))for(var S=0;S<f.length;S++){var D=f[S];D.ref.impl=D.nextImpl}zn(a,n,l),$n(n),x&4&&(ia(3,n,n.return),qo(3,n),ia(5,n,n.return));break;case 1:zn(a,n,l),$n(n),x&512&&(Wt||f===null||Un(f,f.return)),x&64&&Pn&&(n=n.updateQueue,n!==null&&(a=n.callbacks,a!==null&&(x=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=x===null?a:x.concat(a))));break;case 26:if(Li){S=qi,zn(a,n,l),$n(n),x&512&&(Wt||f===null||Un(f,f.return)),x&4&&(l=f!==null?f.memoizedState:null,x=n.memoizedState,f===null?x===null?n.stateNode===null?n.stateNode=Pn?Nx(n.type,n.memoizedProps,a.containerInfo,n):B_(S,n.type,n.memoizedProps,n):Pn||Wd(S,n.type,n.stateNode):n.stateNode=Lx(S,x,n.memoizedProps):l!==x?(l===null?(a=f.stateNode,a===null||Wt||Xd(a)):Ix(l),x===null?Pn||Wd(S,n.type,n.stateNode):Lx(S,x,n.memoizedProps)):x===null&&n.stateNode!==null&&nd(n,n.memoizedProps,f.memoizedProps));break}case 27:if(rn){zn(a,n,l),$n(n),x&512&&(Wt||f===null||Un(f,f.return)),f!==null&&x&4&&nd(n,n.memoizedProps,f.memoizedProps);break}case 5:if(S=dr,dr=!1,zn(a,n,l),dr=S,$n(n),x&512&&(Wt||f===null||Un(f,f.return)),nn){if(n.flags&32){a=n.stateNode;try{vx(a),Zn=!0}catch(Be){Bt(n,n.return,Be)}}x&4&&n.stateNode!=null&&(a=n.memoizedProps,nd(n,a,f!==null?f.memoizedProps:a)),x&1024&&(oh=!0)}else lr&&n.alternate!==null&&(n.alternate.stateNode=n.stateNode);break;case 6:if(zn(a,n,l),$n(n),x&4&&nn){if(n.stateNode===null)throw Error(s(162));a=n.memoizedProps,x=f!==null?f.memoizedProps:a,l=n.stateNode;try{Ub(l,x,a),Zn=!0}catch(Be){Bt(n,n.return,Be)}}break;case 3:if(Zn=!1,Li?(V_(),S=qi,qi=Vc(a.containerInfo),zn(a,n,l),qi=S):zn(a,n,l),$n(n),x&4){if(nn&&kn&&f!==null&&f.memoizedState.isDehydrated)try{R_(a.containerInfo)}catch(Be){Bt(n,n.return,Be)}if(lr){x=a.containerInfo,a=a.pendingChildren;try{wx(x,a),Zn=!0}catch(Be){Bt(n,n.return,Be)}}}oh&&(oh=!1,Ng(n)),Zn=!1;break;case 4:f=dr,dr=Pn,S=gg(),Li?(D=qi,qi=Vc(n.stateNode.containerInfo),zn(a,n,l),$n(n),qi=D):(zn(a,n,l),$n(n)),Zn&&ll&&(iu=!0),Zn=S,dr=f,x&4&&lr&&yg(n.stateNode,n,n.stateNode.pendingChildren);break;case 12:zn(a,n,l),$n(n);break;case 31:zn(a,n,l),$n(n),x&4&&(a=n.updateQueue,a!==null&&(n.updateQueue=null,Ic(n,a)));break;case 13:zn(a,n,l),$n(n),n.child.flags&8192&&n.memoizedState!==null!=(f!==null&&f.memoizedState!==null)&&(cu=li()),x&4&&(a=n.updateQueue,a!==null&&(n.updateQueue=null,Ic(n,a)));break;case 22:S=n.memoizedState!==null,D=f!==null&&f.memoizedState!==null;var q=Pn,we=Wt,Ue=dr;Pn=q||S,dr=Ue||S,Wt=we||D,zn(a,n,l),Wt=we,dr=Ue,Pn=q,$n(n),x&8192&&(a=n.stateNode,a._visibility=S?a._visibility&-2:a._visibility|1,!S||f===null||D||Pn||Wt||(a=rn?2:0,l=D||Wt,f=Pn,D=Wt,Pn=S||Pn,Wt=l,ra(n,a),Pn=f,Wt=D),nn&&(S||!dr)&&fd(n,S)),x&4&&(a=n.updateQueue,a!==null&&(x=a.retryQueue,x!==null&&(a.retryQueue=null,Ic(n,x))));break;case 19:zn(a,n,l),$n(n),x&4&&(a=n.updateQueue,a!==null&&(n.updateQueue=null,Ic(n,a)));break;case 30:x&512&&(Wt||f===null||Un(f,f.return)),x=gg(),S=ll,D=(l&335544064)===l,q=n.memoizedProps,ll=D&&Q(q.default,q.update)!=="none",zn(a,n,l),$n(n),D&&f!==null&&Zn&&(n.flags|=4),ll=S,Zn=x;break;case 21:break;case 7:x&512&&(Wt||f===null||Un(f,f.return)),f&&f.stateNode!==null&&r_(n,f.stateNode);default:zn(a,n,l),$n(n)}}function $n(n){var a=n.flags;if(a&2){try{for(var l,f=n.return;f!==null;){if(vg(f)){l=f;break}f=f.return}f=null;for(var x=n.return;x!==null;){if(ed(x)){var S=x.stateNode;f===null?f=[S]:f.push(S)}if(Qf(x))break;x=x.return}var D=f;if(nn){if(l==null)throw Error(s(160));switch(l.tag){case 27:if(rn){var q=l.stateNode,we=id(n);Cc(n,we,q,D);break}case 5:var Ue=l.stateNode;l.flags&32&&(vx(Ue),l.flags&=-33);var Be=id(n);Cc(n,Be,Ue,D);break;case 3:case 4:var $e=l.stateNode.containerInfo,it=id(n);rd(n,it,$e,D);break;default:throw Error(s(161))}}else ad(n,D)}catch(Et){Bt(n,n.return,Et)}n.flags&=-3}a&4096&&(n.flags&=-4097)}function Ng(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var a=n;Ng(a),a.tag===5&&a.flags&1024&&Eb(a.stateNode),n=n.sibling}}function Ps(n,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)Dg(a,n),a=a.sibling;else Tg(a)}function Dg(n,a){var l=n.alternate;if(l===null)sd(n,!1);else switch(n.tag){case 3:if(lh=hr=!1,Sg(),Ps(a,n),!hr&&!iu){if(n=fr,n!==null)for(var f=0;f<n.length;f+=3)jb(n[f],n[f+1],n[f+2]);$b(a.containerInfo),lh=!0}fr=null;break;case 5:Ps(a,n);break;case 4:f=hr,hr=!1,Ps(a,n),hr&&(iu=!0),hr=f;break;case 22:n.memoizedState===null&&(l.memoizedState!==null?sd(n,!1):Ps(a,n));break;case 30:f=hr;var x=Sg();hr=!1,Ps(a,n),hr&&(n.flags|=4);var S=n.memoizedProps,D=n.stateNode;a=W(S,D),D=W(l.memoizedProps,D);var q=Q(S.default,S.update);q==="none"?l=!1:(S=l.memoizedState,l.memoizedState=null,l=n.child,ci=0,l=ud(n,l,a,D,q,S,!0),ci!==(S===null?0:S.length)&&(n.flags|=32)),(n.flags&4)!==0&&l?(Is(n,n.memoizedProps.onUpdate),fr=x):x!==null&&(x.push.apply(x,fr),fr=x),hr=(n.flags&32)!==0?!0:f;break;default:Ps(a,n)}}function sr(n,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)Ag(n,a.alternate,a),a=a.sibling}function ra(n,a){for(n=n.child;n!==null;){var l=n,f=a;switch(l.tag){case 0:case 11:case 14:case 15:ia(4,l,l.return),ra(l,f);break;case 1:Un(l,l.return);var x=l.stateNode;typeof x.componentWillUnmount=="function"&&mg(l,l.return,x),ra(l,f);break;case 27:rn&&(f&2)!==0&&Ux(l.stateNode,l.type,l.memoizedProps);case 5:Un(l,l.return),l.tag!==5&&l.tag!==27||jo(l),ra(l,f);break;case 6:jo(l);break;case 26:Un(l,l.return),Li&&(x=l.stateNode,l.memoizedState!==null||x===null||Wt||Xd(x)),ra(l,f);break;case 22:l.memoizedState===null&&ra(l,f);break;case 30:Un(l,l.return),ra(l,f);break;case 7:Un(l,l.return);default:ra(l,f)}n=n.sibling}}function Xi(n,a,l){for(l=(a.subtreeFlags&8772)!==0?l:l&-2,a=a.child;a!==null;){var f=a.alternate,x=n,S=a,D=S.flags,q=(l&1)!==0;switch(S.tag){case 0:case 11:case 15:Xi(x,S,l),qo(4,S);break;case 1:if(Xi(x,S,l),f=S,x=f.stateNode,typeof x.componentDidMount=="function")try{x.componentDidMount()}catch(Be){Bt(f,f.return,Be)}if(f=S,x=f.updateQueue,x!==null){var we=f.stateNode;try{var Ue=x.shared.hiddenCallbacks;if(Ue!==null)for(x.shared.hiddenCallbacks=null,x=0;x<Ue.length;x++)qe(Ue[x],we)}catch(Be){Bt(f,f.return,Be)}}q&&D&64&&pg(S),rr(S,S.return);break;case 27:rn&&(l&2)!==0&&bg(S);case 5:S.tag!==5&&S.tag!==27||xg(S),Xi(x,S,l),q&&f===null&&D&4&&td(S),rr(S,S.return);break;case 6:xg(S);break;case 26:Li&&(we=S.stateNode,S.memoizedState!==null||we===null||Pn||Wd(Vc(we.ownerDocument),S.type,we)),Xi(x,S,l),q&&f===null&&D&4&&td(S),rr(S,S.return);break;case 12:Xi(x,S,l);break;case 31:Xi(x,S,l),q&&D&4&&Pg(x,S);break;case 13:Xi(x,S,l),q&&D&4&&Lg(x,S);break;case 22:S.memoizedState===null&&Xi(x,S,l),rr(S,S.return);break;case 30:Xi(x,S,l),rr(S,S.return);break;case 7:rr(S,S.return);default:Xi(x,S,l)}a=a.sibling}}function pd(n,a){var l=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),n=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(n=a.memoizedState.cachePool.pool),n!==l&&(n!=null&&n.refCount++,l!=null&&et(l))}function md(n,a){n=null,a.alternate!==null&&(n=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==n&&(a.refCount++,n!=null&&et(n))}function Pi(n,a,l,f){var x=(l&335544064)===l;if(a.subtreeFlags&(x?10262:10256))for(a=a.child;a!==null;)Fg(n,a,l,f),a=a.sibling;else x&&Eg(a)}function Fg(n,a,l,f){var x=(l&335544064)===l;x&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&Pc(a);var S=a.flags;switch(a.tag){case 0:case 11:case 15:Pi(n,a,l,f),S&2048&&qo(9,a);break;case 1:Pi(n,a,l,f);break;case 3:Pi(n,a,l,f),x&&nn&&lh&&Zb(n.containerInfo),S&2048&&(n=null,a.alternate!==null&&(n=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==n&&(a.refCount++,n!=null&&et(n)));break;case 12:if(S&2048){Pi(n,a,l,f),n=a.stateNode;try{var D=a.memoizedProps,q=D.id,we=D.onPostCommit;typeof we=="function"&&we(q,a.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(Ue){Bt(a,a.return,Ue)}}else Pi(n,a,l,f);break;case 31:Pi(n,a,l,f);break;case 13:Pi(n,a,l,f);break;case 23:break;case 22:D=a.stateNode,q=a.alternate,a.memoizedState!==null?(x&&q!==null&&q.memoizedState===null&&Pc(q),D._visibility&2?Pi(n,a,l,f):$o(n,a)):(x&&q!==null&&q.memoizedState!==null&&Pc(a),D._visibility&2?Pi(n,a,l,f):(D._visibility|=2,Ls(n,a,l,f,(a.subtreeFlags&10256)!==0||!1))),S&2048&&pd(q,a);break;case 24:Pi(n,a,l,f),S&2048&&md(a.alternate,a);break;case 30:x&&(x=a.alternate,x!==null&&(ar(x.child,!0),ar(a.child,!0))),Pi(n,a,l,f);break;default:Pi(n,a,l,f)}}function Ls(n,a,l,f,x){for(x=x&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var S=n,D=a,q=l,we=f,Ue=D.flags;switch(D.tag){case 0:case 11:case 15:Ls(S,D,q,we,x),qo(8,D);break;case 23:break;case 22:var Be=D.stateNode;D.memoizedState!==null?Be._visibility&2?Ls(S,D,q,we,x):$o(S,D):(Be._visibility|=2,Ls(S,D,q,we,x)),x&&Ue&2048&&pd(D.alternate,D);break;case 24:Ls(S,D,q,we,x),x&&Ue&2048&&md(D.alternate,D);break;default:Ls(S,D,q,we,x)}a=a.sibling}}function $o(n,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var l=n,f=a,x=f.flags;switch(f.tag){case 22:$o(l,f),x&2048&&pd(f.alternate,f);break;case 24:$o(l,f),x&2048&&md(f.alternate,f);break;default:$o(l,f)}a=a.sibling}}function aa(n,a,l){if(n.subtreeFlags&ja)for(n=n.child;n!==null;)Ug(n,a,l),n=n.sibling}function Ug(n,a,l){switch(n.tag){case 26:if(aa(n,a,l),n.flags&ja)if(n.memoizedState!==null)G_(l,qi,n.memoizedState,n.memoizedProps);else{var f=n.stateNode,x=n.type;n=n.memoizedProps,((a&335544128)===a||Bd(x,n))&&xx(l,f,x,n)}break;case 5:aa(n,a,l),n.flags&ja&&(f=n.stateNode,x=n.type,n=n.memoizedProps,((a&335544128)===a||Bd(x,n))&&xx(l,f,x,n));break;case 3:case 4:Li?(f=qi,qi=Vc(n.stateNode.containerInfo),aa(n,a,l),qi=f):aa(n,a,l);break;case 22:n.memoizedState===null&&(f=n.alternate,f!==null&&f.memoizedState!==null?(f=ja,ja=16777216,aa(n,a,l),ja=f):aa(n,a,l));break;case 30:(n.flags&ja)!==0&&(f=n.memoizedProps.name,f!=null&&f!=="auto"&&(x=n.stateNode,x.paired=null,Mi===null&&(Mi=new Map),Mi.set(f,x))),aa(n,a,l);break;default:aa(n,a,l)}}function zg(n){var a=n.alternate;if(a!==null&&(n=a.child,n!==null)){a.child=null;do a=n.sibling,n.sibling=null,n=a;while(n!==null)}}function Zo(n){var a=n.deletions;if((n.flags&16)!==0){if(a!==null)for(var l=0;l<a.length;l++){var f=a[l];Ln=f,Og(f,n)}zg(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)kg(n),n=n.sibling}function kg(n){switch(n.tag){case 0:case 11:case 15:Zo(n),n.flags&2048&&ia(9,n,n.return);break;case 3:Zo(n);break;case 12:Zo(n);break;case 22:var a=n.stateNode;n.memoizedState!==null&&a._visibility&2&&(n.return===null||n.return.tag!==13)?(a._visibility&=-3,Nc(n)):Zo(n);break;default:Zo(n)}}function Nc(n){var a=n.deletions;if((n.flags&16)!==0){if(a!==null)for(var l=0;l<a.length;l++){var f=a[l];Ln=f,Og(f,n)}zg(n)}for(n=n.child;n!==null;){switch(a=n,a.tag){case 0:case 11:case 15:ia(8,a,a.return),Nc(a);break;case 22:l=a.stateNode,l._visibility&2&&(l._visibility&=-3,Nc(a));break;default:Nc(a)}n=n.sibling}}function Og(n,a){for(;Ln!==null;){var l=Ln;switch(l.tag){case 0:case 11:case 15:ia(8,l,a);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var f=l.memoizedState.cachePool.pool;f!=null&&f.refCount++}break;case 24:et(l.memoizedState.cache)}if(f=l.child,f!==null)f.return=l,Ln=f;else e:for(l=n;Ln!==null;){f=Ln;var x=f.sibling,S=f.return;if(Rg(f),f===l){Ln=null;break e}if(x!==null){x.return=S,Ln=x;break e}Ln=S}}}function gd(n){var a=mb(n);if(a!=null){if(typeof a.memoizedProps["data-testname"]!="string")throw Error(s(364));return a}if(n=Cb(n),n===null)throw Error(s(362));return n.stateNode.current}function xd(n,a){var l=n.tag;switch(a.$$typeof){case ru:if(n.type===a.value)return!0;break;case au:e:{for(a=a.value,n=[n,0],l=0;l<n.length;){var f=n[l++],x=f.tag,S=n[l++],D=a[S];if(x!==5&&x!==26&&x!==27||!el(f)){for(;D!=null&&xd(f,D);)S++,D=a[S];if(S===a.length){a=!0;break e}else for(f=f.child;f!==null;)n.push(f,S),f=f.sibling}}a=!1}return a;case su:if((l===5||l===26||l===27)&&Lb(n.stateNode,a.value))return!0;break;case lu:if((l===5||l===6||l===26||l===27)&&(n=Pb(n),n!==null&&0<=n.indexOf(a.value)))return!0;break;case ou:if((l===5||l===26||l===27)&&(n=n.memoizedProps["data-testname"],typeof n=="string"&&n.toLowerCase()===a.value.toLowerCase()))return!0;break;default:throw Error(s(365))}return!1}function vd(n){switch(n.$$typeof){case ru:return"<"+(p(n.value)||"Unknown")+">";case au:return":has("+(vd(n)||"")+")";case su:return'[role="'+n.value+'"]';case lu:return'"'+n.value+'"';case ou:return'[data-testname="'+n.value+'"]';default:throw Error(s(365))}}function Bg(n,a){var l=[];n=[n,0];for(var f=0;f<n.length;){var x=n[f++],S=x.tag,D=n[f++],q=a[D];if(S!==5&&S!==26&&S!==27||!el(x)){for(;q!=null&&xd(x,q);)D++,q=a[D];if(D===a.length)l.push(x);else for(x=x.child;x!==null;)n.push(x,D),x=x.sibling}}return l}function yd(n,a){if(!Qo)throw Error(s(363));n=gd(n),n=Bg(n,a),a=[],n=Array.from(n);for(var l=0;l<n.length;){var f=n[l++],x=f.tag;if(x===5||x===26||x===27)el(f)||a.push(f.stateNode);else for(f=f.child;f!==null;)n.push(f),f=f.sibling}return a}function vi(){return(Rt&2)!==0&&Ft!==0?Ft&-Ft:ut.T!==null?ke():xb()}function Vg(){if(Ei===0)if((Ft&536870912)===0||wt){var n=Gc;Gc<<=1,(Gc&3932160)===0&&(Gc=262144),Ei=n}else Ei=536870912;return n=Bn.current,n!==null&&(n.flags|=32),Ei}function Is(n,a){if(a!=null){var l=n.stateNode,f=l.ref;f===null&&(f=l.ref=bx(W(n.memoizedProps,l))),eo===null&&(eo=[]),eo.push(a.bind(null,f))}}function oi(n,a,l){(n===Qt&&(Yt===2||Yt===9)||n.cancelPendingCommit!==null)&&(Ns(n,0),sa(n,Ft,Ei,!1)),I(n,l),((Rt&2)===0||n!==Qt)&&(n===Qt&&((Rt&2)===0&&($a|=l),dn===4&&sa(n,Ft,Ei,!1)),ze(n))}function Hg(n,a,l){if((Rt&6)!==0)throw Error(s(327));var f=!l&&(a&127)===0&&(a&n.expiredLanes)===0||w(n,a),x=f?Gy(n,a):_d(n,a,!0),S=f;do{if(x===0){Js&&!f&&sa(n,a,0,!1);break}else{if(l=n.current.alternate,S&&!Vy(l)){x=_d(n,a,!1),S=!1;continue}if(x===2){if(S=a,n.errorRecoveryDisabledLanes&S)var D=0;else D=n.pendingLanes&-536870913,D=D!==0?D:D&536870912?536870912:0;if(D!==0){a=D;e:{var q=n;x=ul;var we=kn&&q.current.memoizedState.isDehydrated;if(we&&(Ns(q,D).flags|=256),D=_d(q,D,!1),D!==2&&D!==6){if(ch&&!we){q.errorRecoveryDisabledLanes|=S,$a|=S,x=4;break e}S=fi,fi=x,S!==null&&(fi===null?fi=S:fi.push.apply(fi,S))}x=D}if(S=!1,x!==2)continue}}if(x===1){Ns(n,0),sa(n,a,0,!0);break}e:{switch(f=n,S=x,S){case 0:case 1:throw Error(s(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:sa(f,a,Ei,!ha);break e;case 2:fi=null;break;case 3:case 5:break;default:throw Error(s(329))}if((a&62914560)===a&&(x=cu+300-li(),10<x)){if(sa(f,a,Ei,!ha),v(f,0,!0)!==0)break e;pr=a,f.timeoutHandle=hb(Gg.bind(null,f,l,fi,uu,fh,a,Ei,$a,Ks,ha,S,"Throttled",-0,0),x);break e}Gg(f,l,fi,uu,fh,a,Ei,$a,Ks,ha,S,null,-0,0)}}break}while(!0);ze(n)}function Gg(n,a,l,f,x,S,D,q,we,Ue,Be,$e,it,Et){n.timeoutHandle=Ba;var kt=a.subtreeFlags,ga=(S&335544064)===S;if($e=null,(ga||kt&8192||(kt&16785408)===16785408)&&($e=Sb(),Mi=null,Ug(a,S,$e),ga&&Mb($e,n.containerInfo),kt=(S&62914560)===S?cu-li():(S&4194048)===S?Yx-li():0,kt=wb($e,kt),kt!==null)){pr=S,n.cancelPendingCommit=kt(Kg.bind(null,n,a,S,l,f,x,D,q,we,Ue,Be,$e,null,it,Et)),sa(n,S,D,!Ue);return}Kg(n,a,S,l,f,x,D,q,we,Ue,Be,$e)}function Vy(n){for(var a=n;;){var l=a.tag;if((l===0||l===11||l===15)&&a.flags&16384&&(l=a.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var f=0;f<l.length;f++){var x=l[f],S=x.getSnapshot;x=x.value;try{if(!Si(S(),x))return!1}catch{return!1}}if(l=a.child,a.subtreeFlags&16384&&l!==null)l.return=a,a=l;else{if(a===n)break;for(;a.sibling===null;){if(a.return===null||a.return===n)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function sa(n,a,l,f){a=T(n,a),a&=~uh,a&=~$a,n.suspendedLanes|=a,n.pingedLanes&=~a,f&&(n.warmLanes|=a),f=n.expirationTimes;for(var x=a;0<x;){var S=31-bi(x),D=1<<S;f[S]=-1,x&=~D}l!==0&&C(n,l,a)}function Wg(){return(Rt&6)===0?(He(0),!1):!0}function bd(){if(Pt!==null){if(Yt===0)var n=Pt.return;else n=Pt,Fr=Va=null,jn(n),Ys=null,sl=0,n=Pt;for(;n!==null;)hg(n.alternate,n),n=n.return;Pt=null}}function Ns(n,a){var l=n.timeoutHandle;return l!==Ba&&(n.timeoutHandle=Ba,pb(l)),l=n.cancelPendingCommit,l!==null&&(n.cancelPendingCommit=null,l()),pr=0,bd(),Qt=n,Pt=l=Lr(n.current,null),Ft=a,Yt=0,wi=null,ha=!1,Js=w(n,a),ch=!1,Ks=Ei=uh=$a=pa=dn=0,fi=ul=null,fh=!1,zr=T(n,a),Tr(),l}function Xg(n,a){yt=null,ut.H=tu,a===qs||a===Zc?(a=nr(),Yt=3):a===th?(a=nr(),Yt=4):Yt=a===ah?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,wi=a,Pt===null&&(dn=1,_c(n,ie(a,n.current)))}function qg(){var n=Bn.current;return n===null?!0:(Ft&4194048)===Ft?ei===null:(Ft&62914560)===Ft||(Ft&536870912)!==0?n===ei:!1}function Yg(){var n=ut.H;return ut.H=tu,n===null?tu:n}function jg(){var n=ut.A;return ut.A=sS,n}function Dc(){dn=4,ha||(Ft&4194048)!==Ft&&Bn.current!==null||(Js=!0),(pa&134217727)===0&&($a&134217727)===0||Qt===null||sa(Qt,Ft,Ei,!1)}function _d(n,a,l){var f=Rt;Rt|=2;var x=Yg(),S=jg();(Qt!==n||Ft!==a)&&(uu=null,Ns(n,a)),a=!1;var D=dn;e:do try{if(Yt!==0&&Pt!==null){var q=Pt,we=wi;switch(Yt){case 8:bd(),D=6;break e;case 3:case 2:case 9:case 6:Bn.current===null&&(a=!0);var Ue=Yt;if(Yt=0,wi=null,Ds(n,q,we,Ue),l&&Js){D=0;break e}break;default:Ue=Yt,Yt=0,wi=null,Ds(n,q,we,Ue)}}Hy(),D=dn;break}catch(Be){Xg(n,Be)}while(!0);return a&&n.shellSuspendCounter++,Fr=Va=null,Rt=f,ut.H=x,ut.A=S,Pt===null&&(Qt=null,Ft=0,Tr()),D}function Hy(){for(;Pt!==null;)$g(Pt)}function Gy(n,a){var l=Rt;Rt|=2;var f=Yg(),x=jg();Qt!==n||Ft!==a?(uu=null,fl=li()+500,Ns(n,a)):Js=w(n,a);e:do try{if(Yt!==0&&Pt!==null){a=Pt;var S=wi;t:switch(Yt){case 1:Yt=0,wi=null,Ds(n,a,S,1);break;case 2:case 9:if(pc(S)){Yt=0,wi=null,Zg(a);break}a=function(){Yt!==2&&Yt!==9||Qt!==n||(Yt=7),ze(n)},S.then(a,a);break e;case 3:Yt=7;break e;case 4:Yt=5;break e;case 7:pc(S)?(Yt=0,wi=null,Zg(a)):(Yt=0,wi=null,Ds(n,a,S,7));break;case 5:var D=null;switch(Pt.tag){case 26:D=Pt.memoizedState;case 5:case 27:var q=Pt,we=q.type,Ue=q.pendingProps;if(D?Dx(D):gx(q.stateNode,we,Ue)){Yt=0,wi=null;var Be=q.sibling;if(Be!==null)Pt=Be;else{var $e=q.return;$e!==null?(Pt=$e,Fc($e)):Pt=null}break t}}Yt=0,wi=null,Ds(n,a,S,5);break;case 6:Yt=0,wi=null,Ds(n,a,S,6);break;case 8:bd(),dn=6;break e;default:throw Error(s(462))}}Wy();break}catch(it){Xg(n,it)}while(!0);return Fr=Va=null,ut.H=f,ut.A=x,Rt=l,Pt!==null?0:(Qt=null,Ft=0,Tr(),dn)}function Wy(){for(;Pt!==null&&!Y_();)$g(Pt)}function $g(n){var a=lg(n.alternate,n,zr);n.memoizedProps=n.pendingProps,a===null?Fc(n):Pt=a}function Zg(n){var a=n,l=a.alternate;switch(a.tag){case 15:case 0:a=tg(l,a,a.pendingProps,a.type,void 0,Ft);break;case 11:a=tg(l,a,a.pendingProps,a.type.render,a.ref,Ft);break;case 5:jn(a);var f=a;kn&&f===Rn&&(wt?(U(f),f.tag===5&&f.stateNode!=null&&(tn=f.stateNode)):(U(f),wt=!0));default:hg(l,a),a=Pt=nx(a,zr),a=lg(l,a,zr)}n.memoizedProps=n.pendingProps,a===null?Fc(n):Pt=a}function Ds(n,a,l,f){Fr=Va=null,jn(a),Ys=null,sl=0;var x=a.return;try{if(Ny(n,x,a,l,Ft)){dn=1,_c(n,ie(l,n.current)),Pt=null;return}}catch(S){if(x!==null)throw Pt=x,S;dn=1,_c(n,ie(l,n.current)),Pt=null;return}a.flags&32768?(wt||f===1?n=!0:Js||(Ft&536870912)!==0?n=!1:(ha=n=!0,(f===2||f===9||f===3||f===6)&&(f=Bn.current,f!==null&&f.tag===13&&(f.flags|=16384))),Jg(a,n)):Fc(a)}function Fc(n){var a=n;do{if((a.flags&32768)!==0){Jg(a,ha);return}n=a.return;var l=zy(a.alternate,a,zr);if(l!==null){Pt=l;return}if(a=a.sibling,a!==null){Pt=a;return}Pt=a=n}while(a!==null);dn===0&&(dn=5)}function Jg(n,a){do{var l=ky(n.alternate,n);if(l!==null){l.flags&=32767,Pt=l;return}if(l=n.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!a&&(n=n.sibling,n!==null)){Pt=n;return}Pt=n=l}while(n!==null);dn=6,Pt=null}function Kg(n,a,l,f,x,S,D,q,we,Ue,Be,$e){n.cancelPendingCommit=null;do Jo();while(sn!==0);if((Rt&6)!==0)throw Error(s(327));if(a!==null){if(a===n.current)throw Error(s(177));n===Qt&&(Pt=Qt=null,Ft=0),Za=a,Yi=n,pr=l,hh=x,jx=f,Xy(n,a,l,D,q,we,$e)}}function Xy(n,a,l,f,x,S,D){var q=a.lanes|a.childLanes;if(dh=q,q|=nh,k(n,l,q,f,x,S),eo=null,(l&335544064)===l?(to=le(n),f=10262):(to=null,f=10256),(a.subtreeFlags&f)!==0||(a.flags&f)!==0?(n.callbackNode=null,n.callbackPriority=0,Jy(jd,function(){return Ed(),null})):(n.callbackNode=null,n.callbackPriority=0),nu=!1,f=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||f){f=ut.T,ut.T=null,x=Nr(),Cn(2),S=Rt,Rt|=4;try{Oy(n,a,l)}finally{Rt=S,Cn(x),ut.T=f}}sn=1,nu?Qs=Qb(D,n.containerInfo,to,Sd,Md,Yy,wd,Ed,qy,null,null):(Sd(),Md(),wd())}function qy(n){if(sn!==0){var a=Yi.onRecoverableError;a(n,{componentStack:null})}}function Yy(){sn===3&&(sn=0,Dg(Za,Yi),sn=4)}function Sd(){if(sn===1){sn=0;var n=Yi,a=Za,l=pr,f=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||f){f=ut.T,ut.T=null;var x=Nr();Cn(2);var S=Rt;Rt|=4;try{ll=iu=!1,Ig(a,n,l),fb(n.containerInfo)}finally{Rt=S,Cn(x),ut.T=f}}n.current=a,sn=2}}function Md(){if(sn===2){sn=0;var n=Yi,a=Za,l=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||l){l=ut.T,ut.T=null;var f=Nr();Cn(2);var x=Rt;Rt|=4;try{Ag(n,a.alternate,a)}finally{Rt=x,Cn(f),ut.T=l}}sn=3}}function wd(){if(sn===4||sn===3){sn=0;var n=Qs;Qs=null,j_();var a=Yi,l=Za,f=pr,x=jx,S=(f&335544064)===f?10262:10256;if((l.subtreeFlags&S)!==0||(l.flags&S)!==0?sn=5:(sn=0,Za=Yi=null,Qg(a,a.pendingLanes)),S=a.pendingLanes,S===0&&(ma=null),H(f),l=l.stateNode,_i&&typeof _i.onCommitFiberRoot=="function")try{_i.onCommitFiberRoot(tl,l,void 0,(l.current.flags&128)===128)}catch{}if(x!==null){l=ut.T,S=Nr(),Cn(2),ut.T=null;try{for(var D=a.onRecoverableError,q=0;q<x.length;q++){var we=x[q];D(we.value,{componentStack:we.stack})}}finally{ut.T=l,Cn(S)}}if(x=eo,D=to,to=null,x!==null&&(eo=null,D===null&&(D=[]),n!==null))for(we=0;we<x.length;we++)l=(0,x[we])(D),l!==void 0&&t_(n,l);(pr&3)!==0&&Jo(),ze(a),S=a.pendingLanes,(f&261930)!==0&&(S&42)!==0?a===fu?dl++:(dl=0,fu=a):(dl=0,fu=null),kn&&N_(),He(0)}}function Qg(n,a){(n.pooledCacheLanes&=a)===0&&(a=n.pooledCache,a!=null&&(n.pooledCache=null,et(a)))}function Jo(){return Qs!==null&&(e_(Qs),Qs=null),Sd(),Md(),wd(),Ed()}function Ed(){if(sn!==5)return!1;var n=Yi,a=dh;dh=0;var l=H(pr),f=32>l?32:l;l=ut.T;var x=Nr();try{Cn(f),ut.T=null,f=hh,hh=null;var S=Yi,D=pr;if(sn=0,Za=Yi=null,pr=0,(Rt&6)!==0)throw Error(s(331));var q=Rt;if(Rt|=4,kg(S.current),Fg(S,S.current,D,f),Rt=q,He(0,!1),_i&&typeof _i.onPostCommitFiberRoot=="function")try{_i.onPostCommitFiberRoot(tl,S)}catch{}return!0}finally{Cn(x),ut.T=l,Qg(n,a)}}function ex(n,a,l){a=ie(l,a),a=Hf(n.stateNode,a,2),n=z(n,a,2),n!==null&&(I(n,2),ze(n))}function Bt(n,a,l){if(n.tag===3)ex(n,n,l);else for(;a!==null;){if(a.tag===3){ex(a,n,l);break}else if(a.tag===1){var f=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(ma===null||!ma.has(f))){n=ie(l,n),l=Ym(2),f=z(a,l,2),f!==null&&(jm(l,f,a,n),I(f,2),ze(f));break}}a=a.return}}function Td(n,a,l){var f=n.pingCache;if(f===null){f=n.pingCache=new oS;var x=new Set;f.set(a,x)}else x=f.get(a),x===void 0&&(x=new Set,f.set(a,x));x.has(l)||(ch=!0,x.add(l),n=jy.bind(null,n,a,l),a.then(n,n))}function jy(n,a,l){var f=n.pingCache;f!==null&&f.delete(a),n.pingedLanes|=n.suspendedLanes&l,n.warmLanes&=~l,Qt===n&&(Ft&l)===l&&((dn===4||dn===3&&(Ft&62914560)===Ft&&300>li()-cu)&&(Rt&2)===0?Ns(n,0):uh|=l,Ks===Ft&&(Ks=0)),ze(n)}function tx(n,a){a===0&&(a=L()),n=Ar(n,a),n!==null&&(I(n,a),ze(n))}function $y(n){var a=n.memoizedState,l=0;a!==null&&(l=a.retryLane),tx(n,l)}function Zy(n,a){var l=0;switch(n.tag){case 31:case 13:var f=n.stateNode,x=n.memoizedState;x!==null&&(l=x.retryLane);break;case 19:f=n.stateNode;break;case 22:f=n.stateNode._retryCache;break;default:throw Error(s(314))}f!==null&&f.delete(a),tx(n,l)}function Jy(n,a){return Xc(n,a)}function Ky(n,a,l,f){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ad(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Lr(n,a){var l=n.alternate;return l===null?(l=t(n.tag,a,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=a,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&1206910976,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,a=n.dependencies,l.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l.refCleanup=n.refCleanup,l}function nx(n,a){n.flags&=1206910978;var l=n.alternate;return l===null?(n.childLanes=0,n.lanes=a,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=l.childLanes,n.lanes=l.lanes,n.child=l.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=l.memoizedProps,n.memoizedState=l.memoizedState,n.updateQueue=l.updateQueue,n.type=l.type,a=l.dependencies,n.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),n}function Uc(n,a,l,f,x,S){var D=0;if(f=n,typeof f=="function")Ad(f)&&(D=1);else if(typeof f=="string")D=Li&&rn?Rx(n,l,On.current)?26:zx(n)?27:5:Li?Rx(n,l,On.current)?26:5:rn&&zx(n)?27:5;else e:switch(f){case zd:return n=t(31,l,a,x),n.elementType=zd,n.lanes=S,n;case Us:return Oa(l.children,x,S,a);case cx:D=8,x|=24;break;case Id:return n=t(12,l,a,x|2),n.elementType=Id,n.lanes=S,n;case Dd:return n=t(13,l,a,x),n.elementType=Dd,n.lanes=S,n;case Fd:return n=t(19,l,a,x),n.elementType=Fd,n.lanes=S,n;case nb:case kd:return n=x|32,n=t(30,l,a,n),n.elementType=kd,n.lanes=S,n.stateNode={autoName:null,paired:null,clones:null,ref:null},n;default:if(typeof f=="object"&&f!==null)switch(f.$$typeof){case Ir:D=10;break e;case ux:D=9;break e;case Nd:D=11;break e;case Ud:D=14;break e;case oa:D=16,f=null;break e}D=29,l=Error(s(130,n===null?"null":typeof n,"")),f=null}return a=t(D,l,a,x),a.elementType=n,a.type=f,a.lanes=S,a}function Oa(n,a,l,f){return n=t(7,n,f,a),n.lanes=l,n}function Cd(n,a,l){return n=t(6,n,null,a),n.lanes=l,n}function ix(n){var a=t(18,null,null,0);return a.stateNode=n,a}function Rd(n,a,l){return a=t(4,n.children!==null?n.children:[],n.key,a),a.lanes=l,a.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},a}function Qy(n,a,l,f,x,S,D,q,we){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=Ba,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=E(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=E(0),this.hiddenUpdates=E(null),this.identifierPrefix=f,this.onUncaughtError=x,this.onCaughtError=S,this.onRecoverableError=D,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=we,this.transitionTypes=null,this.incompleteTransitions=new Map}function rx(n,a,l,f,x,S,D,q,we,Ue,Be,$e){return n=new Qy(n,a,l,D,we,Ue,Be,$e,q),a=1,S===!0&&(a|=24),S=t(3,null,null,a),n.current=S,S.stateNode=n,a=Ve(),a.refCount++,n.pooledCache=a,a.refCount++,S.memoizedState={element:f,isDehydrated:l,cache:a},Vo(S),n}function ax(n){return n?(n=Bs,n):Bs}function sx(n){var a=n._reactInternals;if(a===void 0)throw typeof n.render=="function"?Error(s(188)):(n=Object.keys(n).join(","),Error(s(268,n)));return n=u(a),n=n!==null?d(n):null,n===null?null:Ko(n.stateNode)}function ox(n,a,l,f,x,S){x=ax(x),f.context===null?f.context=x:f.pendingContext=x,f=ir(a),f.payload={element:l},S=S===void 0?null:S,S!==null&&(f.callback=S),l=z(n,f,a),l!==null&&(oi(l,n,a),ue(l,n,a))}function lx(n,a){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<a?l:a}}function Pd(n,a){lx(n,a),(n=n.alternate)&&lx(n,a)}var Ct={},eb=V,yi=F5,Ld=Object.assign,tb=Symbol.for("react.element"),zc=Symbol.for("react.transitional.element"),Fs=Symbol.for("react.portal"),Us=Symbol.for("react.fragment"),cx=Symbol.for("react.strict_mode"),Id=Symbol.for("react.profiler"),ux=Symbol.for("react.consumer"),Ir=Symbol.for("react.context"),Nd=Symbol.for("react.forward_ref"),Dd=Symbol.for("react.suspense"),Fd=Symbol.for("react.suspense_list"),Ud=Symbol.for("react.memo"),oa=Symbol.for("react.lazy"),zd=Symbol.for("react.activity"),nb=Symbol.for("react.legacy_hidden"),ib=Symbol.for("react.memo_cache_sentinel"),kd=Symbol.for("react.view_transition"),rb=Symbol.for("react.recoverable"),fx=Symbol.iterator,dx=Symbol.for("react.optimistic_key"),ab=Symbol.for("react.client.reference"),kc=Array.isArray,ut=eb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,sb=e.rendererVersion,ob=e.rendererPackageName,hx=e.extraDevToolsConfig,Ko=e.getPublicInstance,lb=e.getRootHostContext,cb=e.getChildHostContext,ub=e.prepareForCommit,fb=e.resetAfterCommit,db=e.createInstance;e.cloneMutableInstance;var Od=e.appendInitialChild,px=e.finalizeInitialChildren,Oc=e.shouldSetTextContent,mx=e.createTextInstance;e.cloneMutableTextInstance;var hb=e.scheduleTimeout,pb=e.cancelTimeout,Ba=e.noTimeout,or=e.isPrimaryRenderer;e.warnsIfNotActing;var nn=e.supportsMutation,lr=e.supportsPersistence,kn=e.supportsHydration,mb=e.getInstanceFromNode;e.beforeActiveInstanceBlur;var gb=e.preparePortalMount;e.prepareScopeUpdate,e.getInstanceFromScope;var Cn=e.setCurrentUpdatePriority,Nr=e.getCurrentUpdatePriority,xb=e.resolveUpdatePriority;e.trackSchedulerEvent,e.resolveEventType,e.resolveEventTimeStamp;var vb=e.shouldAttemptEagerTransition,yb=e.detachDeletedInstance;e.requestPostPaintCallback;var bb=e.maySuspendCommit,_b=e.maySuspendCommitOnUpdate,Bd=e.maySuspendCommitInSyncRender,gx=e.preloadInstance,Sb=e.startSuspendingCommit,xx=e.suspendInstance,Mb=e.suspendOnActiveViewTransition,wb=e.waitForCommitToBeReady;e.getSuspendedCommitReason;var zs=e.NotPendingTransition,Dr=e.HostTransitionContext,Eb=e.resetFormInstance;e.bindToConsole;var Tb=e.supportsMicrotasks,Ab=e.scheduleMicrotask,Qo=e.supportsTestSelectors,Cb=e.findFiberRoot,Rb=e.getBoundingRect,Pb=e.getTextContent,el=e.isHiddenSubtree,Lb=e.matchAccessibilityRole,Ib=e.setFocusIfFocusable,Nb=e.setupIntersectionObserver,Db=e.appendChild,Fb=e.appendChildToContainer,Ub=e.commitTextUpdate,zb=e.commitMount,kb=e.commitUpdate,Ob=e.insertBefore,Bb=e.insertInContainerBefore,Vb=e.removeChild,Hb=e.removeChildFromContainer,vx=e.resetTextContent,Gb=e.hideInstance,Wb=e.hideTextInstance,Xb=e.unhideInstance,qb=e.unhideTextInstance,yx=e.applyViewTransitionName,Yb=e.restoreViewTransitionName,jb=e.cancelViewTransitionName,$b=e.cancelRootViewTransitionName,Zb=e.restoreRootViewTransitionName;e.cloneRootViewTransitionContainer,e.removeRootViewTransitionClone;var Vd=e.measureInstance;e.measureClonedInstance;var Bc=e.wasInstanceInViewport,Jb=e.hasInstanceChanged,Kb=e.hasInstanceAffectedParent,Qb=e.startViewTransition;e.startGestureTransition;var e_=e.stopViewTransition,t_=e.addViewTransitionFinishedListener;e.getCurrentGestureOffset;var bx=e.createViewTransitionInstance,n_=e.clearContainer,i_=e.createFragmentInstance,r_=e.updateFragmentInstanceFiber,_x=e.commitNewChildToFragmentInstance,a_=e.deleteChildFromFragmentInstance,s_=e.cloneInstance,Sx=e.createContainerChildSet,Mx=e.appendChildToContainerChildSet,o_=e.finalizeContainerChildren,wx=e.replaceContainerChildren,Ex=e.cloneHiddenInstance,Tx=e.cloneHiddenTextInstance,Hd=e.isSuspenseInstancePending,Gd=e.isSuspenseInstanceFallback,l_=e.getSuspenseInstanceFallbackErrorDetails,c_=e.registerSuspenseInstanceRetry,u_=e.canHydrateFormStateMarker,f_=e.isFormStateMarkerMatching,Ax=e.getNextHydratableSibling,d_=e.getNextHydratableSiblingAfterSingleton,h_=e.getFirstHydratableChild,p_=e.getFirstHydratableChildWithinContainer,m_=e.getFirstHydratableChildWithinActivityInstance,g_=e.getFirstHydratableChildWithinSuspenseInstance,x_=e.getFirstHydratableChildWithinSingleton,v_=e.canHydrateInstance,y_=e.canHydrateTextInstance,b_=e.canHydrateActivityInstance,__=e.canHydrateSuspenseInstance,S_=e.hydrateInstance,M_=e.hydrateTextInstance,w_=e.hydrateActivityInstance,E_=e.hydrateSuspenseInstance,T_=e.getNextHydratableInstanceAfterActivityInstance,A_=e.getNextHydratableInstanceAfterSuspenseInstance,C_=e.commitHydratedInstance,R_=e.commitHydratedContainer,P_=e.commitHydratedActivityInstance,L_=e.commitHydratedSuspenseInstance,I_=e.finalizeHydratedChildren,N_=e.flushHydrationEvents;e.clearActivityBoundary;var D_=e.clearSuspenseBoundary;e.clearActivityBoundaryFromContainer;var F_=e.clearSuspenseBoundaryFromContainer,U_=e.hideDehydratedBoundary,z_=e.unhideDehydratedBoundary,Cx=e.shouldDeleteUnhydratedTailInstances;e.diffHydratedPropsForDevWarnings,e.diffHydratedTextForDevWarnings,e.describeHydratableInstanceForDevWarnings;var k_=e.validateHydratableInstance,O_=e.validateHydratableTextInstance,Li=e.supportsResources,Rx=e.isHostHoistableType,Vc=e.getHoistableRoot,Px=e.getResource,Lx=e.acquireResource,Ix=e.releaseResource,B_=e.hydrateHoistable,Wd=e.mountHoistable,Xd=e.unmountHoistable,Nx=e.createHoistableInstance,V_=e.prepareToCommitHoistables,H_=e.mayResourceSuspendCommit,Dx=e.preloadResource,G_=e.suspendResource,rn=e.supportsSingletons,Fx=e.resolveSingletonInstance,W_=e.acquireSingletonInstance,Ux=e.releaseSingletonInstance,zx=e.isHostSingletonType,ks=e.isSingletonScope,qd=[],Os=-1,Bs={},bi=Math.clz32?Math.clz32:M,X_=Math.log,q_=Math.LN2,Hc=256,Gc=262144,Wc=4194304,Xc=yi.unstable_scheduleCallback,Yd=yi.unstable_cancelCallback,Y_=yi.unstable_shouldYield,j_=yi.unstable_requestPaint,li=yi.unstable_now,kx=yi.unstable_ImmediatePriority,$_=yi.unstable_UserBlockingPriority,jd=yi.unstable_NormalPriority,Z_=yi.unstable_IdlePriority,J_=yi.log,K_=yi.unstable_setDisableYieldValue,tl=null,_i=null,Q_=0,Si=typeof Object.is=="function"?Object.is:te,Ox=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},eS=Object.prototype.hasOwnProperty,$d,Bx,Zd=!1,Vx=new WeakMap,Vs=[],Hs=0,qc=null,nl=0,Ii=[],Ni=0,la=null,cr=1,ur="",On=y(null),il=y(null),ca=y(null),Yc=y(null),Rn=null,tn=null,wt=!1,ua=null,Di=!1,Jd=Error(s(519)),jc=y(null),Va=null,Fr=null,tS=typeof AbortController<"u"?AbortController:function(){var n=[],a=this.signal={aborted:!1,addEventListener:function(l,f){n.push(f)}};this.abort=function(){a.aborted=!0,n.forEach(function(l){return l()})}},nS=yi.unstable_scheduleCallback,iS=yi.unstable_NormalPriority,an={$$typeof:Ir,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0},rl=null,Gs=null,Ws=null,Kd=!1,$c=!1,Qd=!1,Ha=0,al=null,eh=0,Ga=0,Xs=null,Hx=ut.S;ut.S=function(n,a){if(Yx=li(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&Fe(n,a),rl!==null)for(var l=Gs;l!==null;)_e(l,rl),l=l.next;if(l=n.types,l!=null){for(var f=Gs;f!==null;)_e(f,l),f=f.next;if(Ga!==0){f=rl,f===null&&(f=rl=[]);for(var x=0;x<l.length;x++){var S=l[x];f.indexOf(S)===-1&&f.push(S)}}}Hx!==null&&Hx(n,a)};var Wa=y(null),qs=Error(s(460)),th=Error(s(474)),Zc=Error(s(542)),Jc={then:function(){}},Xa=null,Ys=null,sl=0,qa=Bo(!0),Gx=Bo(!1),Fi=[],js=0,nh=0,fa=!1,ih=!1,da=y(null),Kc=y(0),Bn=y(null),ei=null,Vn=y(0),Ur=0,yt=null,$t=null,gn=null,Qc=!1,$s=!1,Ya=!1,eu=0,ol=0,Zs=null,rS=0,tu={readContext:Se,use:gc,useCallback:pt,useContext:pt,useEffect:pt,useImperativeHandle:pt,useLayoutEffect:pt,useInsertionEffect:pt,useMemo:pt,useReducer:pt,useRef:pt,useState:pt,useDebugValue:pt,useDeferredValue:pt,useTransition:pt,useSyncExternalStore:pt,useId:pt,useHostTransitionStatus:pt,useFormState:pt,useActionState:pt,useOptimistic:pt,useMemoCache:pt,useCacheRefresh:pt,useEffectEvent:pt},Wx={readContext:Se,use:gc,useCallback:function(n,a){return Gt().memoizedState=[n,a===void 0?null:a],n},useContext:Se,useEffect:Cm,useImperativeHandle:function(n,a,l){l=l!=null?l.concat([n]):null,vc(4194308,4,Im.bind(null,a,n),l)},useLayoutEffect:function(n,a){return vc(4194308,4,n,a)},useInsertionEffect:function(n,a){vc(4,2,n,a)},useMemo:function(n,a){var l=Gt();a=a===void 0?null:a;var f=n();if(Ya){G(!0);try{n()}finally{G(!1)}}return l.memoizedState=[f,a],f},useReducer:function(n,a,l){var f=Gt();if(l!==void 0){var x=l(a);if(Ya){G(!0);try{l(a)}finally{G(!1)}}}else x=a;return f.memoizedState=f.baseState=x,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:x},f.queue=n,n=n.dispatch=Iy.bind(null,yt,n),[f.memoizedState,n]},useRef:function(n){var a=Gt();return n={current:n},a.memoizedState=n},useState:function(n){n=Df(n);var a=n.queue,l=Vm.bind(null,yt,a);return a.dispatch=l,[n.memoizedState,l]},useDebugValue:zf,useDeferredValue:function(n,a){var l=Gt();return kf(l,n,a)},useTransition:function(){var n=Df(!1);return n=zm.bind(null,yt,n.queue,!0,!1),Gt().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,a,l){var f=yt,x=Gt();if(wt){if(l===void 0)throw Error(s(407));l=l()}else{if(l=a(),Qt===null)throw Error(s(349));(Ft&127)!==0||dm(f,a,l)}x.memoizedState=l;var S={value:l,getSnapshot:a};return x.queue=S,Cm(pm.bind(null,f,S,n),[n]),f.flags|=2048,As(9,{destroy:void 0},hm.bind(null,f,S,l,a),null),l},useId:function(){var n=Gt(),a=Qt.identifierPrefix;if(wt){var l=ur,f=cr;l=(f&~(1<<32-bi(f)-1)).toString(32)+l,a="_"+a+"R_"+l,l=eu++,0<l&&(a+="H"+l.toString(32)),a+="_"}else l=rS++,a="_"+a+"r_"+l.toString(32)+"_";return n.memoizedState=a},useHostTransitionStatus:Of,useFormState:Mm,useActionState:Mm,useOptimistic:function(n){var a=Gt();a.memoizedState=a.baseState=n;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=l,a=Bf.bind(null,yt,!0,l),l.dispatch=a,[n,a]},useMemoCache:Lf,useCacheRefresh:function(){return Gt().memoizedState=Ly.bind(null,yt)},useEffectEvent:function(n){var a=Gt(),l={impl:n};return a.memoizedState=l,function(){if((Rt&2)!==0)throw Error(s(440));return l.impl.apply(void 0,arguments)}}},Xx={readContext:Se,use:gc,useCallback:Dm,useContext:Se,useEffect:Uf,useImperativeHandle:Nm,useInsertionEffect:Pm,useLayoutEffect:Lm,useMemo:Fm,useReducer:xc,useRef:Am,useState:function(){return xc(Rr)},useDebugValue:zf,useDeferredValue:function(n,a){var l=Dt();return Um(l,$t.memoizedState,n,a)},useTransition:function(){var n=xc(Rr)[0],a=Dt().memoizedState;return[typeof n=="boolean"?n:gi(n),a]},useSyncExternalStore:fm,useId:Om,useHostTransitionStatus:Of,useFormState:wm,useActionState:wm,useOptimistic:function(n,a){var l=Dt();return xm(l,$t,n,a)},useMemoCache:Lf,useCacheRefresh:Bm,useEffectEvent:Rm},aS={readContext:Se,use:gc,useCallback:Dm,useContext:Se,useEffect:Uf,useImperativeHandle:Nm,useInsertionEffect:Pm,useLayoutEffect:Lm,useMemo:Fm,useReducer:Nf,useRef:Am,useState:function(){return Nf(Rr)},useDebugValue:zf,useDeferredValue:function(n,a){var l=Dt();return $t===null?kf(l,n,a):Um(l,$t.memoizedState,n,a)},useTransition:function(){var n=Nf(Rr)[0],a=Dt().memoizedState;return[typeof n=="boolean"?n:gi(n),a]},useSyncExternalStore:fm,useId:Om,useHostTransitionStatus:Of,useFormState:Tm,useActionState:Tm,useOptimistic:function(n,a){var l=Dt();return $t!==null?xm(l,$t,n,a):(l.baseState=n,[n,l.queue.dispatch])},useMemoCache:Lf,useCacheRefresh:Bm,useEffectEvent:Rm},rh={enqueueSetState:function(n,a,l){n=n._reactInternals;var f=vi(),x=ir(f);x.payload=a,l!=null&&(x.callback=l),a=z(n,x,f),a!==null&&(oi(a,n,f),ue(a,n,f))},enqueueReplaceState:function(n,a,l){n=n._reactInternals;var f=vi(),x=ir(f);x.tag=1,x.payload=a,l!=null&&(x.callback=l),a=z(n,x,f),a!==null&&(oi(a,n,f),ue(a,n,f))},enqueueForceUpdate:function(n,a){n=n._reactInternals;var l=vi(),f=ir(l);f.tag=2,a!=null&&(f.callback=a),a=z(n,f,l),a!==null&&(oi(a,n,l),ue(a,n,l))}},ah=Error(s(461)),xn=!1,sh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null},Zn=!1,nu=!1,Mi=null,fr=null,ci=0,Pn=!1,Wt=!1,dr=!1,oh=!1,qx=typeof WeakSet=="function"?WeakSet:Set,Ln=null,hr=!1,ll=!1,iu=!1,lh=!1,vn=null,ui=!1,qi=null,ja=8192,sS={getCacheForType:function(n){var a=Se(an),l=a.data.get(n);return l===void 0&&(l=n(),a.data.set(n,l)),l},cacheSignal:function(){return Se(an).controller.signal}},ru=0,au=1,su=2,ou=3,lu=4;if(typeof Symbol=="function"&&Symbol.for){var cl=Symbol.for;ru=cl("selector.component"),au=cl("selector.has_pseudo_class"),su=cl("selector.role"),ou=cl("selector.test_id"),lu=cl("selector.text")}var oS=typeof WeakMap=="function"?WeakMap:Map,Rt=0,Qt=null,Pt=null,Ft=0,Yt=0,wi=null,ha=!1,Js=!1,ch=!1,zr=0,dn=0,pa=0,$a=0,uh=0,Ei=0,Ks=0,ul=null,fi=null,fh=!1,cu=0,Yx=0,fl=1/0,uu=null,ma=null,sn=0,Yi=null,Za=null,pr=0,dh=0,hh=null,jx=null,Qs=null,eo=null,to=null,dl=0,fu=null;return Ct.attemptContinuousHydration=function(n){if(n.tag===13||n.tag===31){var a=Ar(n,67108864);a!==null&&oi(a,n,67108864),Pd(n,67108864)}},Ct.attemptHydrationAtCurrentPriority=function(n){if(n.tag===13||n.tag===31){var a=vi();a=O(a);var l=Ar(n,a);l!==null&&oi(l,n,a),Pd(n,a)}},Ct.attemptSynchronousHydration=function(n){switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var a=b(n.pendingLanes);if(a!==0){for(n.pendingLanes|=2,n.entangledLanes|=2;a;){var l=1<<31-bi(a);n.entanglements[1]|=l,a&=~l}ze(n),(Rt&6)===0&&(fl=li()+500,He(0))}}break;case 31:case 13:a=Ar(n,2),a!==null&&oi(a,n,2),Wg(),Pd(n,2)}},Ct.batchedUpdates=function(n,a){return n(a)},Ct.createComponentSelector=function(n){return{$$typeof:ru,value:n}},Ct.createContainer=function(n,a,l,f,x,S,D,q,we,Ue){return rx(n,a,!1,null,l,f,S,null,D,q,we,Ue)},Ct.createHasPseudoClassSelector=function(n){return{$$typeof:au,value:n}},Ct.createHydrationContainer=function(n,a,l,f,x,S,D,q,we,Ue,Be,$e,it,Et){var kt;return n=rx(l,f,!0,n,x,S,q,Et,we,Ue,Be,$e),n.context=ax(null),l=n.current,f=vi(),f=O(f),x=ir(f),x.callback=(kt=a)!=null?kt:null,z(l,x,f),a=f,n.current.lanes=a,I(n,a),ze(n),n},Ct.createPortal=function(n,a,l){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Fs,key:f==null?null:f===dx?dx:""+f,children:n,containerInfo:a,implementation:l}},Ct.createRoleSelector=function(n){return{$$typeof:su,value:n}},Ct.createTestNameSelector=function(n){return{$$typeof:ou,value:n}},Ct.createTextSelector=function(n){return{$$typeof:lu,value:n}},Ct.defaultOnCaughtError=function(n){console.error(n)},Ct.defaultOnRecoverableError=function(n){Ox(n)},Ct.defaultOnUncaughtError=function(n){Ox(n)},Ct.deferredUpdates=function(n){var a=ut.T,l=Nr();try{return Cn(32),ut.T=null,n()}finally{Cn(l),ut.T=a}},Ct.discreteUpdates=function(n,a,l,f,x){var S=ut.T,D=Nr();try{return Cn(2),ut.T=null,n(a,l,f,x)}finally{Cn(D),ut.T=S,Rt===0&&(fl=li()+500)}},Ct.findAllNodes=yd,Ct.findBoundingRects=function(n,a){if(!Qo)throw Error(s(363));a=yd(n,a),n=[];for(var l=0;l<a.length;l++)n.push(Rb(a[l]));for(a=n.length-1;0<a;a--){l=n[a];for(var f=l.x,x=f+l.width,S=l.y,D=S+l.height,q=a-1;0<=q;q--)if(a!==q){var we=n[q],Ue=we.x,Be=Ue+we.width,$e=we.y,it=$e+we.height;if(f>=Ue&&S>=$e&&x<=Be&&D<=it){n.splice(a,1);break}else if(f!==Ue||l.width!==we.width||it<S||$e>D){if(!(S!==$e||l.height!==we.height||Be<f||Ue>x)){Ue>f&&(we.width+=Ue-f,we.x=f),Be<x&&(we.width=x-Ue),n.splice(a,1);break}}else{$e>S&&(we.height+=$e-S,we.y=S),it<D&&(we.height=D-$e),n.splice(a,1);break}}}return n},Ct.findHostInstance=sx,Ct.findHostInstanceWithNoPortals=function(n){return n=u(n),n=n!==null?h(n):null,n===null?null:Ko(n.stateNode)},Ct.findHostInstanceWithWarning=function(n){return sx(n)},Ct.flushPassiveEffects=Jo,Ct.flushSyncFromReconciler=function(n){var a=Rt;Rt|=1;var l=ut.T,f=Nr();try{if(Cn(2),ut.T=null,n)return n()}finally{Cn(f),ut.T=l,Rt=a,(Rt&6)===0&&He(0)}},Ct.flushSyncWork=Wg,Ct.focusWithin=function(n,a){if(!Qo)throw Error(s(363));for(n=gd(n),a=Bg(n,a),a=Array.from(a),n=0;n<a.length;){var l=a[n++],f=l.tag;if(!el(l)){if((f===5||f===26||f===27)&&Ib(l.stateNode))return!0;for(l=l.child;l!==null;)a.push(l),l=l.sibling}}return!1},Ct.getFindAllNodesFailureDescription=function(n,a){if(!Qo)throw Error(s(363));var l=0,f=[];n=[gd(n),0];for(var x=0;x<n.length;){var S=n[x++],D=S.tag,q=n[x++],we=a[q];if((D!==5&&D!==26&&D!==27||!el(S))&&(xd(S,we)&&(f.push(vd(we)),q++,q>l&&(l=q)),q<a.length))for(S=S.child;S!==null;)n.push(S,q),S=S.sibling}if(l<a.length){for(n=[];l<a.length;l++)n.push(vd(a[l]));return`findAllNodes was able to match part of the selector:
  `+(f.join(" > ")+`

No matching component was found for:
  `)+n.join(" > ")}return null},Ct.getPublicRootInstance=function(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 27:case 5:return Ko(n.child.stateNode);default:return n.child.stateNode}},Ct.injectIntoDevTools=function(){var n={bundleType:0,version:sb,rendererPackageName:ob,currentDispatcherRef:ut,reconcilerVersion:"19.3.0"};if(hx!==null&&(n.rendererConfig=hx),typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u")n=!1;else{var a=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(a.isDisabled||!a.supportsFiber)n=!0;else{try{tl=a.inject(n),_i=a}catch{}n=!!a.checkDCE}}return n},Ct.isAlreadyRendering=function(){return(Rt&6)!==0},Ct.observeVisibleRects=function(n,a,l,f){if(!Qo)throw Error(s(363));n=yd(n,a);var x=Nb(n,l,f).disconnect;return{disconnect:function(){x()}}},Ct.shouldError=function(){return null},Ct.shouldSuspend=function(){return!1},Ct.startHostTransition=function(n,a,l,f){if(n.tag!==5)throw Error(s(476));var x=km(n).queue;zm(n,x,a,zs,l===null?r:function(){var S=km(n);return S.next===null&&(S=n.alternate.memoizedState),Go(n,S.next.queue,{},vi()),l(f)})},Ct.updateContainer=function(n,a,l,f){var x=a.current,S=vi();return ox(x,S,n,a,l,f),S},Ct.updateContainerSync=function(n,a,l,f){return ox(a.current,2,n,a,l,f),2},Ct},i.exports.default=i.exports,Object.defineProperty(i.exports,"__esModule",{value:!0})})(M1)),M1.exports}var E1;function dC(){return E1||(E1=1,S1.exports=fC()),S1.exports}var hC=dC();const pC=uC(hC),J3={},Rf=i=>`${i[0].toUpperCase()}${i.slice(1)}`;function mC(i){return i in J3}function Q0(i){return J3[i]}function gC(i){const e=pC(i);return e.injectIntoDevTools(),e}const K3=0,xC=/^three(?=[A-Z])/;function Q3(i,e){const t=Rf(i),r=Q0(t);if(i!=="primitive"&&!r)throw new Error(`R3F: ${t} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);if(i==="primitive"&&!e.object)throw new Error("R3F: Primitives without 'object' are invalid!");if(e.args!==void 0&&!Array.isArray(e.args))throw new Error("R3F: The args prop must be an array!")}function vC(i,e,t){var r;return i=mC(Rf(i))?i:i.replace(xC,""),Q3(i,e),i==="primitive"&&(r=e.object)!=null&&r.__r3f&&delete e.object.__r3f,uf(e.object,t,i,e)}function yC(i){if(!i.isHidden){var e;i.props.attach&&(e=i.parent)!=null&&e.object?df(i.parent,i):di(i.object)&&(i.previousVisible=i.object.visible,i.object.visible=!1),i.isHidden=!0,uc(i)}}function ey(i){if(i.isHidden){var e;if(i.props.attach&&(e=i.parent)!=null&&e.object)ff(i.parent,i);else if(di(i.object)){var t;i.object.visible=(t=i.previousVisible)!=null?t:!0}i.previousVisible=void 0,i.isHidden=!1,uc(i)}}function em(i,e,t){const r=e.root.getState();if(!(!i.parent&&i.object!==r.scene)){if(!e.object){var s,o;const c=Q0(Rf(e.type));e.object=(s=e.props.object)!=null?s:new c(...(o=e.props.args)!=null?o:[]),e.object.__r3f=e}if(us(e.object,e.props),e.props.attach)ff(i,e);else if(di(e.object)&&di(i.object)){const c=i.object.children.indexOf(t?.object);if(t&&c!==-1){const u=i.object.children.indexOf(e.object);if(u!==-1){i.object.children.splice(u,1);const d=u<c?c-1:c;i.object.children.splice(d,0,e.object)}else e.object.parent=i.object,i.object.children.splice(c,0,e.object),e.object.dispatchEvent({type:"added"}),i.object.dispatchEvent({type:"childadded",child:e.object})}else i.object.add(e.object)}for(const c of e.children)em(e,c);uc(e)}}function Kh(i,e){if(e){if(e.parent===i){const t=i.children.indexOf(e);t!==-1&&i.children.splice(t,1)}e.parent=i,i.children.push(e),em(i,e)}}function T1(i,e,t){if(!e||!t)return;if(e.parent===i){const s=i.children.indexOf(e);s!==-1&&i.children.splice(s,1)}e.parent=i;const r=i.children.indexOf(t);r!==-1?i.children.splice(r,0,e):i.children.push(e),em(i,e,t)}function ty(i){if(typeof i.dispose=="function"){const e=()=>{try{i.dispose()}catch{}};typeof IS_REACT_ACT_ENVIRONMENT<"u"?e():qr.unstable_scheduleCallback(qr.unstable_IdlePriority,e)}}function h0(i,e,t){if(!e)return;const r=!!e.parent;e.parent=null;const s=i.children.indexOf(e);s!==-1&&i.children.splice(s,1),e.props.attach?df(i,e):di(e.object)&&di(i.object)&&(i.object.remove(e.object),j5($0(e),e.object));const o=e.props.dispose!==null&&t!==!1;for(let u=e.children.length-1;u>=0;u--){const d=e.children[u];h0(e,d,o)}if(e.children.length=0,delete e.object.__r3f,o&&e.type!=="primitive"&&e.object.type!=="Scene"&&ty(e.object),t===void 0&&r){var c;const u=(c=e.root)==null||c.getState==null?void 0:c.getState();u&&u.internal.frames===0&&u.invalidate()}}function bC(i,e){for(const t of[i,i.alternate])if(t!==null)if(typeof t.ref=="function"){t.refCleanup==null||t.refCleanup();const r=t.ref(e);typeof r=="function"&&(t.refCleanup=r)}else t.ref&&(t.ref.current=e)}const nc=[];function _C(){if(nc.length!==0)try{SC()}finally{nc.length=0}}function SC(){for(const[t]of nc){const r=t.parent;if(r){t.props.attach?df(r,t):di(t.object)&&di(r.object)&&r.object.remove(t.object);for(const s of t.children)s.props.attach?df(t,s):di(s.object)&&di(t.object)&&t.object.remove(s.object)}t.isHidden&&ey(t),t.object.__r3f&&delete t.object.__r3f,t.type!=="primitive"&&ty(t.object)}for(const[t,r,s]of nc){t.props=r;const o=t.parent;if(o){var i,e;const c=Q0(Rf(t.type)),u=t.object;t.object=(i=t.props.object)!=null?i:new c(...(e=t.props.args)!=null?e:[]),t.object.__r3f=t,bC(s,t.object),Y5($0(t),u,t.object),us(t.object,t.props),t.props.attach?ff(o,t):di(t.object)&&di(o.object)&&o.object.add(t.object);for(const d of t.children)d.props.attach?ff(t,d):di(d.object)&&di(t.object)&&t.object.add(d.object);uc(t)}}}const Qh=()=>{},A1={};let Bu=K3;function MC(i){switch(i){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return _1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return b1;case"message":switch(qr.unstable_getCurrentPriorityLevel()){case qr.unstable_ImmediatePriority:return _1;case qr.unstable_UserBlockingPriority:return b1;case qr.unstable_NormalPriority:case qr.unstable_LowPriority:return Zu;case qr.unstable_IdlePriority:return rC;default:return Zu}default:return Zu}}function wC(i){typeof queueMicrotask=="function"?queueMicrotask(i):typeof Promise<"u"?Promise.resolve().then(i).catch(e=>{setTimeout(()=>{throw e})}):setTimeout(i)}const So=gC({isPrimaryRenderer:!1,warnsIfNotActing:!1,supportsMutation:!0,supportsPersistence:!1,supportsHydration:!1,createInstance:vC,removeChild:h0,appendChild:Kh,appendInitialChild:Kh,insertBefore:T1,appendChildToContainer(i,e){const t=i.getState().scene.__r3f;!e||!t||Kh(t,e)},removeChildFromContainer(i,e){const t=i.getState().scene.__r3f;!e||!t||h0(t,e)},insertInContainerBefore(i,e,t){const r=i.getState().scene.__r3f;!e||!t||!r||T1(r,e,t)},getRootHostContext:()=>A1,getChildHostContext:()=>A1,commitUpdate(i,e,t,r,s){var o,c,u;Q3(e,r);let d=!1;if((i.type==="primitive"&&t.object!==r.object||((o=r.args)==null?void 0:o.length)!==((c=t.args)==null?void 0:c.length)||(u=r.args)!=null&&u.some((h,m)=>{var p;return h!==((p=t.args)==null?void 0:p[m])}))&&(d=!0),d)nc.push([i,f0(r),s]);else{const h=V5(i,r),m=i.props.attach;i.props=f0(r),m!==void 0?i.props.attach=m:delete i.props.attach,Object.keys(h).length&&us(i.object,h)}},finalizeInitialChildren:()=>!1,commitMount(){},getPublicInstance:i=>i?.object,prepareForCommit:()=>null,preparePortalMount:i=>uf(i.getState().scene,i,"",{}),resetAfterCommit:_C,shouldSetTextContent:()=>!1,clearContainer:()=>!1,hideInstance:yC,unhideInstance:ey,createTextInstance:Qh,hideTextInstance:Qh,unhideTextInstance:Qh,supportsMicrotasks:!0,scheduleMicrotask:wC,scheduleTimeout:typeof setTimeout=="function"?setTimeout:void 0,cancelTimeout:typeof clearTimeout=="function"?clearTimeout:void 0,noTimeout:-1,getInstanceFromNode:()=>null,beforeActiveInstanceBlur(){},afterActiveInstanceBlur(){},detachDeletedInstance(){},prepareScopeUpdate(){},getInstanceFromScope:()=>null,shouldAttemptEagerTransition:()=>!1,trackSchedulerEvent:()=>{},resolveEventType:()=>null,resolveEventTimeStamp:()=>-1.1,requestPostPaintCallback(){},maySuspendCommit:()=>!1,preloadInstance:()=>!0,suspendInstance(){},waitForCommitToBeReady:()=>null,NotPendingTransition:null,HostTransitionContext:ye.createContext(null),setCurrentUpdatePriority(i){Bu=i},getCurrentUpdatePriority(){return Bu},resolveUpdatePriority(){var i;if(Bu!==K3)return Bu;const e=typeof window<"u"?(i=window.event)==null?void 0:i.type:void 0;return e===void 0?Zu:MC(e)},resetFormInstance(){},rendererPackageName:"@react-three/fiber",rendererVersion:cC.version,applyViewTransitionName(i,e,t){},restoreViewTransitionName(i,e){},cancelViewTransitionName(i,e,t){},cancelRootViewTransitionName(i){},restoreRootViewTransitionName(i){},InstanceMeasurement:null,measureInstance:i=>null,wasInstanceInViewport:i=>!0,hasInstanceChanged:(i,e)=>!1,hasInstanceAffectedParent:(i,e)=>!1,suspendOnActiveViewTransition(i,e){},startViewTransition(i,e,t,r,s,o,c,u,d,h,m){return r(),s(),m?.(),c(),null},startGestureTransition(i,e,t,r,s,o,c,u,d,h){return c(),u(),h?.(),null},stopViewTransition(i){},addViewTransitionFinishedListener(i,e){e()},createViewTransitionInstance:i=>null,getCurrentGestureOffset(i){throw new Error("startGestureTransition is not yet supported in react-three-fiber.")},cloneMutableInstance(i,e){return i},cloneMutableTextInstance(i){return i},cloneRootViewTransitionContainer(i){throw new Error("Not implemented.")},removeRootViewTransitionClone(i,e){throw new Error("Not implemented.")},createFragmentInstance:i=>null,updateFragmentInstanceFiber(i,e){},commitNewChildToFragmentInstance(i,e){},deleteChildFromFragmentInstance(i,e){},measureClonedInstance:i=>null,maySuspendCommitOnUpdate:(i,e,t)=>!1,maySuspendCommitInSyncRender:(i,e)=>!1,startSuspendingCommit:()=>null,getSuspendedCommitReason:(i,e)=>null}),Ia=new Map;function hf(i,e){const t=i.state;switch(e.type){case"use":return t.status==="disposed"?!1:(i.state={status:"open"},!0);case"unmount":return t.status==="disposed"?!1:(i.state={status:"closing",token:e.token},!0);case"dispose":return t.status!=="closing"||t.token!==e.token?!1:(i.state={status:"disposed"},!0)}}function EC(i){const e=Ia.get(i),t=e?.fiber,r=e?.store;e&&console.warn("R3F.createRoot should only be called once!");const s=typeof reportError=="function"?reportError:console.error,o=r||tC(tm,iy),c=t||So.createContainer(o,iC,null,!1,null,"",s,s,s,null),u=e||{fiber:c,store:o,state:{status:"open"},ready:$5(void 0),configuration:{},ownsRenderer:!1};e||Ia.set(i,u);let d=!1;return{get ready(){return u.ready},configure(h={}){if(!hf(u,{type:"use"}))return Z5(new Error("R3F: Cannot configure a root after disposal has started."));const m=u.ready,{promise:p,resolve:y,reject:g}=J5();u.ready=p;const _=b=>{const v=o.getState();v.gl||(u.ownsRenderer=!K0(h.gl),v.set({gl:b})),oC(u,i,h),!u.unwatchDpr&&(h.dpr===void 0||Array.isArray(h.dpr))&&(u.unwatchDpr=lC(u)),y(this)},M=()=>{try{var b;const v=(b=o.getState().gl)!=null?b:K5(i,h.gl);J0(v)?Promise.resolve(v).then(_).catch(g):_(v)}catch(v){g(v)}};return m.status==="pending"?m.then(M,g):M(),p},render(h){if(!hf(u,{type:"use"}))return o;if(!o.getState().gl&&u.ready.status==="fulfilled"&&this.configure(),u.ready.status==="rejected")throw u.ready.reason;const m=()=>{var p;if(u.state.status!=="open"||u.ready.status==="rejected")return;if(u.ready.status==="pending"){u.ready.then(m,s);return}const y=(p=u.configuration.previous)==null?void 0:p.onCreated,g=X3.jsx(TC,{store:o,children:h,onCreated:y,rootElement:i});if(d){So.updateContainer(g,c,null,x1);return}d=!0,So.updateContainerSync(g,c,null,x1),So.flushSyncWork()};return m(),o},unmount(){Ia.get(i)===u&&AC(i)}}}function TC({store:i,children:e,onCreated:t,rootElement:r}){return j0(()=>{const s=i.getState();s.set(o=>({internal:{...o.internal,active:!0}})),t&&t(s),i.getState().events.connected||s.events.connect==null||s.events.connect(r)},[]),X3.jsx(j3.Provider,{value:i,children:e})}function Sl(i){try{return i()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}function AC(i,e){const t=Ia.get(i),r=Symbol("unmount");if(!t||!hf(t,{type:"unmount",token:r}))return;const s=()=>{var o;if(t.ready.status==="pending"){t.ready.then(s,s);return}if(!hf(t,{type:"dispose",token:r}))return;Ia.delete(i);const c=t.store.getState();c.internal.active=!1,Sl(()=>t.unwatchDpr==null?void 0:t.unwatchDpr()),Sl(()=>c.events.disconnect==null?void 0:c.events.disconnect()),(o=c.gl)!=null&&o.xr&&Sl(()=>c.xr.disconnect()),c.scene&&Sl(()=>O5(c.scene));const u=Sl(()=>eC(c.gl,t.ownsRenderer));J0(u)&&u.then(()=>{})};So.updateContainer(null,t.fiber,null,()=>{t.state.status!=="closing"||t.state.token!==r||So.updateContainer(null,t.fiber,null,s)})}const CC=new Set,RC=new Set,PC=new Set;function ep(i,e){if(i.size)for(const{callback:t}of i.values())t(e)}function Bl(i,e){switch(i){case"before":return ep(CC,e);case"after":return ep(RC,e);case"tail":return ep(PC,e)}}let tp,np;function p0(i,e,t){let r=e.clock.getDelta();e.frameloop==="never"&&typeof i=="number"&&(r=i-e.clock.elapsedTime,e.clock.oldTime=e.clock.elapsedTime,e.clock.elapsedTime=i),tp=e.internal.subscribers;for(let s=0;s<tp.length;s++)np=tp[s],np.ref.current(np.store.getState(),r,t);return!e.internal.priority&&e.gl.render&&e.gl.render(e.scene,e.camera),e.internal.frames=Math.max(0,e.internal.frames-1),e.frameloop==="always"?1:e.internal.frames}let pf=!1,m0=!1,ip,C1,vo;function ny(i){C1=requestAnimationFrame(ny),pf=!0,ip=0,Bl("before",i),m0=!0;for(const t of Ia.values()){var e;vo=t.store.getState(),vo.internal.active&&(vo.frameloop==="always"||vo.internal.frames>0)&&!((e=vo.gl.xr)!=null&&e.isPresenting)&&(ip+=p0(i,vo))}if(m0=!1,Bl("after",i),ip===0)return Bl("tail",i),pf=!1,cancelAnimationFrame(C1)}function tm(i,e=1){var t;if(!i)return Ia.forEach(r=>tm(r.store.getState(),e));(t=i.gl.xr)!=null&&t.isPresenting||!i.internal.active||i.frameloop==="never"||(e>1?i.internal.frames=Math.min(60,i.internal.frames+e):m0?i.internal.frames=2:i.internal.frames=1,pf||(pf=!0,requestAnimationFrame(ny)))}function iy(i,e=!0,t,r){if(e&&Bl("before",i),t)p0(i,t,r);else for(const s of Ia.values())p0(i,s.store.getState());e&&Bl("after",i)}const Jr=2*Math.PI,Jt=(i=0,e=0,t=0)=>new Y(i,e,t),fc=Jt(0,2.22,0),LC=Jt(.18,1.54,.04);function wn(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function ry(i){return 1.57*Math.pow(Math.max(0,1-i),.83)+.025}function ds(i){const e=.48+Jr*(3.3*i+.31*i*i)+.14*Math.sin(i*12),r=ry(i)*(.96+.075*Math.cos(2*e+.4))+.067*Math.sin(Math.PI*i);return Jt(r*Math.cos(e),-1.78+3.75*i-.105*(1-i)*Math.cos(e+.8)-.053*Math.sin(i*11),r*Math.sin(e))}class R1{constructor(){this.xyz=[],this.rgb=[],this.triangles=[]}vertex(e,t,r){const s=this.xyz.length/3;this.xyz.push(e.x,e.y,e.z);const o=r*255;return this.rgb.push(Math.min(255,t[0]*o),Math.min(255,t[1]*o),Math.min(255,t[2]*o)),s}face(e,t,r){this.triangles.push(e,t,r)}finish(){const e=new vt;return e.setAttribute("position",new Ze(this.xyz,3)),e.setAttribute("color",new i0(this.rgb,3,!0)),e.setIndex(this.triangles),e}}const mf=[[.16,.43,.265],[.19,.42,.32],[.26,.36,.36],[.14,.35,.245],[.3,.38,.38]],rp=[[.106,.275,.185],[.12,.245,.22],[.142,.255,.27],[.13,.315,.205]],P1=[1,.82,.6],L1=[.72,.64,1],ap=[.71,.86,1],IC=[.96,.66,.77],gf=[[-1.74,1.55,9,.22],[-1.29,1.47,8,1.13],[-.86,1.3,8,.46],[-.43,1.15,7,.98],[.008,.97,7,.17],[.4,.83,6,1.28],[.77,.65,6,.52],[1.1,.49,5,.95],[1.39,.35,5,.23],[1.64,.23,4,1.03],[1.83,.145,3,.55]];function sp(i,e,t,r,s=.12){const o=Jt(),c=Jt(),u=Jt(),d=Jt();let h=0;for(let m=0;m<e.length;m++){const p=m/(e.length-1);o.subVectors(e[Math.min(m+1,e.length-1)],e[Math.max(0,m-1)]).normalize(),c.set(-o.z,0,o.x),c.lengthSq()<1e-4?c.set(1,0,0):c.normalize(),u.crossVectors(o,c).normalize();const y=t*(1-(1-s)*p),g=.28+.72*xt.smoothstep(p,0,.3),_=i.vertex(d.copy(e[m]).addScaledVector(c,y),r,g*(.76+.2*p));if(i.vertex(d.copy(e[m]).addScaledVector(c,-y*.5).addScaledVector(u,y*.866),r,g),i.vertex(d.copy(e[m]).addScaledVector(c,-y*.5).addScaledVector(u,-y*.866),r,g*.61),m)for(let M=0;M<3;M++){const b=(M+1)%3;i.face(h+M,h+b,_+b),i.face(h+M,_+b,_+M)}h=_}}function Vl(i,e,t,r,s,o){const c=Jt(e.z-t.z,0,t.x-e.x).normalize(),u=e.clone().lerp(t,.48);u.y-=r*.33;const d=i.vertex(e,s,.27*o),h=i.vertex(u.clone().addScaledVector(c,r),s,.65*o),m=i.vertex(u.clone().add(Jt(0,r*.68,0)),s,1.16*o),p=i.vertex(u.clone().addScaledVector(c,-r),s,.38*o),y=i.vertex(t,s,1.28*o);i.face(d,h,m),i.face(d,m,p),i.face(h,y,m),i.face(m,y,p)}function xf(i){const e=(i+2.23)/4.33,t=Math.sin(Math.PI*Math.max(0,Math.min(1,e)));return Jt(.15*t*Math.sin(e*8.9-.6),i,.093*t*Math.cos(e*8.2+.1))}function _o(i,e,t,r,s,o,c,u,d){const h=t.clone().sub(e),m=h.length();h.multiplyScalar(1/m);const p=Jt(-h.z,0,h.x).normalize(),y=Jt().crossVectors(p,h),g=Jt(),_=Jt(),M=Jt(),b=Jt(),v=Jt(),w=e.clone().lerp(t,.48);w.y-=r*.28,Vl(i,e,w,r*.27,s,o*.68),Vl(i,w,t,r*.21,s,o*.9);const T=u()*Jr;for(let A=0;A<c;A++){const L=(A+.34)/c;g.copy(e).addScaledVector(h,m*L),g.y-=r*.28*Math.sin(Math.PI*L);const E=i.vertex(g,s,o*(.4+.19*L)),I=r*(.65+.35*Math.sin(Math.PI*L))*(1-.54*L);for(let k=0;k<5;k++){const C=T+A*2.39996+k*Jr/5+(u()-.5)*.36;_.copy(p).multiplyScalar(Math.cos(C)).addScaledVector(y,Math.sin(C)),M.crossVectors(h,_);const R=I*(.8+.35*u()),N=m*(.22+.15*u())*(1-.46*L);b.copy(g).addScaledVector(h,N).addScaledVector(_,R),v.copy(g).addScaledVector(h,N*.4).addScaledVector(_,R*.45).addScaledVector(M,R*(.21+.09*u()));const O=o*(.68+.38*Math.max(0,_.y)+.14*u()),H=i.vertex(v,s,O),G=i.vertex(b,s,O*(1.09+.14*L));i.face(E,H,G),A===c-2&&k===1&&d.push(b.clone())}}}function NC(i,e,t){const r=wn(72036);gf.forEach(([o,c,u,d],h)=>{const m=h/(gf.length-1),p=Jr/u,y=Math.max(3,u-1);for(let g=0;g<y;g++){const _=d+(g+.52)*Jr/y+(r()-.5)*p*.32,M=c*(.68+.24*r()),b=xf(o+.19*(1-.54*m)+(r()-.5)*.14),v=Jt(Math.cos(_),0,Math.sin(_)),w=Jt(-v.z,0,v.x),T=(r()-.5)*.43*M,A=(.17+.29*r())*(1-.72*m),L=R=>{const N=b.clone().addScaledVector(v,M*R).addScaledVector(w,T*R*R);return N.y-=A*(.66*R+.69*Math.sin(Math.PI*R)),N},E=rp[(h+g)%rp.length],I=.89+.23*r(),k=Math.max(3,Math.round(6-2.8*m)),C=.115*(1-.53*m)+.018;_o(i,L(.04),L(.58),C,E,I,t?4:6,r,e);for(let R=0;R<k;R++){const N=.12+.74*R/(k-1);for(const O of[-1,1]){const H=L(N+.018*r()),G=L(Math.min(1.05,N+.28+.1*r()));G.addScaledVector(w,O*(.12+.16*Math.sin(Math.PI*N))*M*(.76+.31*r())),G.y+=(r()-.65)*(.26-.12*m)-.072*(1-m)*Math.sin(_*2.4+N*4);const W=(.102+.047*r())*(1-.48*m)*(1-.27*N);_o(i,H,G,W,E,I*(.89+.21*N),t?5:7,r,e)}}_o(i,L(.71),L(1.1),C*.72,mf[(g+h)%mf.length],I,5,r,e)}});const s=[[.25,.4,.4],[.29,.38,.47],[.22,.39,.345]];for(const[o,c,u,d,h]of[[-.95,.92,.53,.74,5],[-.26,.78,.49,1.68,4],[.34,.63,.4,-.39,4],[.87,.4,.31,.53,3]])for(let m=0;m<h;m++){const p=d+m*Jr/h,y=(m%2?-.88:.71)+.16*r(),g=u*(.79+.32*r()),_=xf(o+.11*Math.sin(p)),M=rp[(m+1)%4],b=v=>{const w=p+y*v,T=(.05+c*.93*v)*(.97+.04*Math.sin(3*v));return Jt(_.x*(1-v)+Math.cos(w)*T,_.y-g*(.38*v+.65*v*v)+.042*Math.sin(Jr*v),_.z*(1-v)+Math.sin(w)*T)};for(let v=0;v<5;v++){const w=v*.17+.018,T=b(w),A=b(w+.27);_o(i,T,A,.1*(1-.28*w),M,1.03,t?4:6,r,e);for(const L of[-1,1]){const E=b(Math.min(1.1,w+.31+.07*r())),I=p+y*w,k=(.09+.1*Math.sin(Math.PI*w))*c;E.x-=Math.sin(I)*L*k,E.z+=Math.cos(I)*L*k,E.y-=g*(.17+.13*r());const C=(m+2*v+(L===1?0:1))%5===0;_o(i,A.clone().lerp(T,.68),E,(.11-.033*w)*(.77+.21*r()),C?s[m%3]:M,C?.93:.95,t?4:6,r,e)}}}}function DC(i=!1){const e=wn(2601206),t=new R1,r=new R1,s=[],o=[],c=[];for(let p=0;p<9;p++){const y=[],g=i?36:48;for(let _=0;_<g;_++){const M=_/(g-1),b=-2.28+4.33*M+.095*Math.sin(p*2.4)*(1-M),v=Jr*p/9+M*(4.1+p*.08),w=Math.pow(Math.max(0,Math.sin(Math.PI*Math.min(1,M/.24))),1.4),T=Math.sin(Math.PI*M)*(.042+.025*Math.sin(v))+.071*w+.014,A=xf(b);A.x+=Math.cos(v)*T+.16*Math.sin(p*2.3+M*13)*Math.pow(1-M,7),A.z+=Math.sin(v)*T,y.push(A),_%2===0&&o.push(A)}sp(r,y,p%3===0?.0095:.0058,p%3===0?P1:p%3===1?L1:ap,.3)}const u=[7,6,5,5,4,3,3,2,2,1,0],d=[2,4,0,1,2,0,3,4,2,0,4,1,2],h=wn(39204),m=wn(632166);return gf.forEach(([p,y,g,_],M)=>{const b=M/(gf.length-1),v=Jr/g;for(let w=0;w<g;w++){const T=_+(w+(e()-.5)*.21)*v,A=y*(.77+.32*e()),L=p+(e()-.5)*(.16-.065*b)+(.069-.038*b)*Math.sin(T*1.8+M),E=(.31+.36*e())*(M%3===1?-.85:1),I=(.095+.11*e())*(1-.52*b),k=(.112+.14*e())*(1-.52*b),C=xf(L+.22-.12*b),R=Q=>{const te=T+E*(.25*Q+.75*Q*Q),se=A*Q;return Jt(C.x*(1-Q)+se*Math.cos(te),C.y-(.27-.15*b)*Q-I*Math.sin(Math.PI*Q)+k*Math.pow(Q,3.4),C.z*(1-Q)+se*Math.sin(te))},N=i?10:12,O=Array.from({length:N+1},(Q,te)=>R(te/N)),H=(M+w)%3===0;sp(r,O,(H?.018:.012)*(1-.32*b),H?P1:w%2?L1:ap),o.push(...O.slice(2)),s.push(O[N]);const G=Math.max(4,Math.round((i?8:10)-3*b)),W=mf[(M+w)%mf.length],K=.81+.31*e();for(let Q=0;Q<G;Q++){const te=.14+.75*Q/(G-1),se=R(te);for(const $ of[-1,1]){const B=T+E*te,J=Jt(-Math.sin(B)*$,0,Math.cos(B)*$),ie=R(Math.min(1,te+.23+.06*e())),ne=(.14+.13*Math.sin(Math.PI*te))*(1-.5*te)*A*(.83+.24*e())+.025,fe=(.066+.099*e())*(1-.28*b),X=Te=>{const ve=se.clone().lerp(ie,Te);return ve.addScaledVector(J,ne*(.62*Te+.38*Te*Te)),ve.y+=fe*Te*Te-.04*Math.sin(Math.PI*Te),ve},j=X(1),de=X(.52),xe=Jt(0,.012,0);if(Vl(t,se,de,.022*(1-.39*b),W,.78*K),Vl(t,de,j,.019*(1-.39*b),W,.87*K),Q%3===0||Q===G-1){const Te=i?2:4,ve=Array.from({length:Te+1},(U,ce)=>X(ce/Te).add(xe));sp(r,ve,.0048*(1-.25*b),H?IC:ap,.23),o.push(ve[Te/2],ve[Te])}if(s.push(de,j),Q%2===0){const Te=X(.18),ve=X(1);Te.y-=.032*(1-.45*b),ve.y+=(m()-.42)*(.16-.1*b),_o(t,Te,ve,(.085+.048*m())*(1-.4*b),W,K*(.82+.24*te),i?4:6,m,s)}const Ee=i?3:4,De=j.clone().sub(se).normalize(),Ne=Jt(-De.z,0,De.x).normalize();for(let Te=0;Te<Ee;Te++){const ve=.07+.83*(Te+.25*e())/Ee,U=X(ve);for(const ce of[-1,1]){const re=(.105+.05*e())*(1-.47*ve)*(1-.42*b),ae=U.clone().addScaledVector(De,re*(.75+.5*ve)).addScaledVector(Ne,ce*re*(.54+.34*Math.sin(Math.PI*ve)));ae.y+=re*(.37+.42*e()),Vl(t,U,ae,(.01+.006*e())*(1-.34*b),W,K*(.72+.34*te+.13*ve)),Te%2===0&&s.push(ae)}}}}if(Math.floor((w+1)*u[M]/g)>Math.floor(w*u[M]/g)){const Q=c.length,te=R(.74+.22*h()),se=(.067+.041*h()+(Q%7===1?.019:0))*(1-.44*b);te.y-=se*2.25,c.push({position:te,radius:se,finish:d[Q%d.length],map:Pa[Q*7%Pa.length]})}}}),NC(t,s,i),{foliage:t.finish(),filigree:r.finish(),tips:s,seams:o,jewels:c}}function FC(){const i=[],e=[],t=[],r=[],s=[],o=(b,v,w,T)=>{for(const A of[b,v,w])i.push(A.x,A.y,A.z),e.push(T);t.push(1,0,0,0,1,0,0,0,1)},c=(b,v,w,T,A=0)=>Array.from({length:10},(L,E)=>{const I=Math.PI/2+E*Math.PI/5+A,k=E%2===0,C=k?b*(E===0?1.07:1):v;return Jt(C*Math.cos(I),C*Math.sin(I),k?w:T)}),u=c(.362,.15,-.014,-.014),d=c(.349,.143,.013,.014),h=c(.215,.119,.107,.045,-.079),m=c(.061,.05,.151,.151,.065),p=c(.195,.095,-.071,-.064,.048),y=Jt(0,.002,.152),g=Jt(0,0,-.16);for(let b=0;b<10;b++){const v=(b+1)%10;o(u[b],u[v],d[v],1),o(u[b],d[v],d[b],1),o(d[b],d[v],h[b],0),o(h[b],d[v],h[v],0),b%2?(o(h[b],h[v],m[v],0),o(h[b],m[v],m[b],0)):(o(h[b],h[v],m[b],0),o(m[b],h[v],m[v],0)),o(m[b],m[v],y,2),o(u[v],u[b],p[b],0),o(u[v],p[b],p[v],0),o(p[v],p[b],g,0);const w=b%2?h[b]:d[b];r.push(w.x,w.y,w.z+.008),s.push((b*.61803399+.43)%1,3.8+b*1.7%3.1,b%2?.68:1)}const _=new vt;_.setAttribute("position",new Ze(i,3)),_.setAttribute("facetEdge",new Ze(t,3)),_.setAttribute("cut",new Ze(e,1)),_.computeVertexNormals();const M=new vt;return M.setAttribute("position",new Ze(r,3)),M.setAttribute("timing",new Ze(s,3)),{gem:_,sparks:M}}const Pa=[[-1.26,.92],[-.91,1.16],[-.62,.74],[-.26,.91],[.18,1.54],[.68,1.19],[1.13,1.36],[1.39,.62],[.91,.27],[.32,.35],[-.08,.02],[-.71,.24],[-1.29,-.06],[-1.42,-.61],[-.83,-.88],[-.36,-.69],[.11,-1.03],[.68,-.69],[1.18,-.91],[1.42,-1.36],[.57,-1.63],[-.16,-1.66],[-.75,-1.38]].map(([i,e],t)=>Jt(i,e,Math.sin(t*2.24)*.14)),g0=[[0,1,2,3,4,5,6],[7,8,9,10,11,12,13,14],[10,15,16,17,18,19],[14,22,21,20,19],[3,9],[16,21]],I1=i=>new St(i).convertLinearToSRGB(),Yr=[["#79d49c","#ffcc83"],["#69baca","#b1dced"],["#92afd9","#edcfef"],["#d4abc0","#ffd5bc"],["#bfd69a","#ffd38c"]].map(([i,e])=>({needle:I1(i),silk:I1(e)}));function UC(){return{uNeedleFoot:{value:Yr[0].needle.clone()},uNeedleTop:{value:Yr[0].needle.clone()},uSilkFoot:{value:Yr[0].silk.clone()},uSilkTop:{value:Yr[0].silk.clone()}}}function N1(i,e,t){const r=Math.max(0,i)/4.6,s=Math.floor(r)%Yr.length,o=Yr[(s+1)%Yr.length],c=xt.smootherstep(r%1,.09,.93);e.copy(Yr[s].needle).lerp(o.needle,c),t.copy(Yr[s].silk).lerp(o.silk,c)}function zC(i,e){N1(e,i.uNeedleFoot.value,i.uSilkFoot.value),N1(e-.92,i.uNeedleTop.value,i.uSilkTop.value)}const vf=1.55,ay=5.35,sy=5.8,dc=-2.385,yf=Math.PI*2,vs=-1.88,Pf=2.105,Lo=dc+.085,ic=.1,rc=vs+(Pf-vs)*ic,nm=xt.smoothstep,bf=xt.lerp,D1=xt.clamp,Qi=(i,e,t)=>new Y(i,e,t);function oy(i){return .48+yf*(3.3*i+.31*i*i)+.14*Math.sin(i*12)+1.15*(1-nm(i,0,.22))}function ly(i,e){const t=oy(e),r=(1.57*Math.pow(1-e,.83)+.025)*(.96+.075*Math.cos(2*t+.4))+.067*Math.sin(Math.PI*e)+.095*(1-e)+.023,s=e<ic?bf(Lo,rc,e/ic):bf(vs,Pf,e);return i.set(Math.cos(t)*r,s,Math.sin(t)*r)}const kC=Qi(.07,-.43,1.52),cy=Qi(.12,dc+.01,1.62),F1=ly(Qi(0,0,0),0),op=ly(Qi(0,0,0),1);new Da(kC,Qi(.1,-.53,1.6),Qi(.39,dc+.04,1.69),cy);new Da(cy,Qi(.05,dc+.005,1.62),Qi(-.015,Lo-.035,F1.z),F1);new Da(op,Qi(op.x-.035,2.14,op.z-.03),Qi(.018,2.22,.014),Qi(0,2.22,0));function uy(i,e,t){const r=D1(e<rc?ic*(e-Lo)/(rc-Lo):(e-vs)/(Pf-vs),0,1),s=((Math.abs(i)+Math.abs(t)>1e-6?Math.atan2(t,i):0)-oy(r))/yf,o=D1(r+(s-Math.floor(s+.5))/3.5,0,1),c=nm(Math.hypot(i,t),.035,.42);return vf+(ay-vf)*bf(r,o,.22+.64*c)}function OC(i){const e=i.getAttribute("position"),t=new Float32Array(e.count);for(let r=0;r<t.length;r++)t[r]=uy(e.getX(r),e.getY(r),e.getZ(r));return i.setAttribute("passAt",new Wn(t,1)),i}const im=.093,BC=.2,fy=.22;function VC(i,e,t,r=0){return t>=1||r>=1?1:bf(nm(t*sy,i+e,i+e+fy),1,r)}const HC=`
  float closestPass(vec3 p){
    float angle=abs(p.x)+abs(p.z)>.000001?atan(p.z,p.x):0.;
    float h=clamp(p.y<${rc} ? ${ic}*(p.y-(${Lo}))/${rc-Lo} : (p.y-(${vs}))/${Pf-vs},0.,1.);
    float winding=.48+${yf}*(3.30*h+.31*h*h)+.14*sin(h*12.)+1.15*(1.-smoothstep(0.,.22,h));
    float delta=(angle-winding)/${yf};
    float nearest=clamp(h+(delta-floor(delta+.5))/3.5,0.,1.);
    float radial=smoothstep(.035,.42,length(p.xz));
    return ${vf}+${(ay-vf).toFixed(2)}*mix(h,nearest,.22+.64*radial);
  }
`;function GC(){return{...UC(),uOpeningTime:{value:0},uWaterTime:{value:0},uShore:{value:2.5},uWaterStart:{value:new Xe},uTime:{value:0},uMorph:{value:0},uGrowth:{value:0},uFinish:{value:0},uGuide:{value:0},uCrownFlash:{value:0},uReturn:{value:-1},uStarScale:{value:0},uPixel:{value:120},uTouch:{value:new Y},uTouchedAt:{value:-100},uHover:{value:0},uHoverAt:{value:new Y(20,20,20)}}}const WC=HC+`
  uniform float uGrowth,uFinish;
  float revealAt(float passTime,float lag){
    if(uGrowth>=1. || uFinish>=1.)return 1.;
    float t=uGrowth*${sy};
    return mix(smoothstep(passTime+lag,passTime+lag+${fy},t),1.,uFinish);
  }
  float ornamentGrowth(vec3 pivot){return revealAt(closestPass(pivot),${BC});}
  vec3 growPoint(vec3 p,float growth){
    p.xz*=.75+.25*growth;
    p.y-=(1.-growth)*(.065+.12*min(length(p.xz),1.5));
    return p;
  }
`;function XC(i,e,t){const r=.75+.25*t,s=e.x*r,o=e.z*r;return i.set(s,e.y-(1-t)*(.065+.12*Math.min(Math.hypot(s,o),1.5)),o)}const hc=WC+`
  uniform float uTime,uMorph,uPixel,uTouchedAt,uHover;
  uniform vec3 uTouch,uHoverAt;
  uniform vec3 uNeedleFoot,uNeedleTop,uSilkFoot,uSilkTop;
  float treeHeight(float y){return clamp((y+1.90)/3.90,0.,1.);}
  vec3 silkAt(float y){return mix(uSilkFoot,uSilkTop,treeHeight(y));}
  float wave(vec3 p){
    float age = uTime-uTouchedAt;
    if(age<0. || age>4.)return 0.;
    float d = distance(p,uTouch);
    return exp(-abs(d-age*1.75)*8.-age*1.4);
  }
  vec3 bend(vec3 p,float pulse,float growth){
    float sway = sin(uTime*.74+p.y*1.26)*.009;
    float hovered = uHover>.001 ? uHover*exp(-dot(p-uHoverAt,p-uHoverAt)*3.1) : 0.;
    if(uGrowth<1.)p=growPoint(p,growth);
    return p + vec3(sway+pulse*.045,hovered*.045+pulse*.06,sway*.3+hovered*.04);
  }
`;function qC(i){return new Lt({uniforms:i,side:Gn,vertexColors:!0,vertexShader:hc+`
      varying vec3 tint;
      varying float section,arrived,edgeBlue;
      void main(){
        float pulse=wave(position);
        arrived=uFinish;
        vec3 p = bend(position,pulse,arrived);
        vec3 radial=normalize(mat3(modelViewMatrix)*vec3(p.x,.24,p.z));
        float height=clamp((p.y+1.98)/4.13,0.,1.);
        float envelope=max(.09,1.72*(1.-.93*height));
        float outer=smoothstep(.22,1.08,dot(p.xz,p.xz)/(envelope*envelope));
        float tip=smoothstep(.06,.39,color.g);
        float key=max(0.,dot(radial,normalize(vec3(-.62,.51,.72))));
        float moon=max(0.,dot(radial,normalize(vec3(.87,.38,.28))));
        float rim=moon*moon*outer;
        edgeBlue=outer*tip*(.18+.56*moon+.37*key);
        float value=dot(color,vec3(.15,.76,.09));
        vec3 dye=mix(uNeedleFoot,uNeedleTop,height);
        tint=dye*value*(1.07+.50*key+.26*outer);
        tint+=mix(dye,vec3(.79,.87,1.),.52)*rim*(.032+.15*tip);
        tint+=mix(dye,vec3(1.,.86,.64),.42)*key*outer*tip*.12;
        tint+=vec3(.009,.012,.029)*(.72+.28*height);
        tint += vec3(.19,.13,.036)*pulse;
        tint*=.58+.42*arrived;
        tint+=vec3(.22,.14,.062)*sin(3.14159*arrived)*(.34+.66*tip);
        section=position.y;
        p.xz*=1.-.11*uMorph;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`uniform float uMorph;varying vec3 tint; varying float section,arrived,edgeBlue;
      void main(){
        if(arrived<=.001)discard;
        if(arrived<.994 || uMorph>.0001){
          float d=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453);
          float fade=clamp(uMorph*1.85-(section+2.)*.065,0.,1.);
          if(fade>d || arrived<d)discard;
        }
        gl_FragColor=vec4(tint,1.);
      }`})}function YC(i){return new Lt({uniforms:i,side:Sr,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Xn,vertexShader:hc+`varying vec3 ink;varying float alpha;
      void main(){
        float pulse=wave(position),g=uFinish;vec3 p=bend(position,pulse,g);
        vec3 v=(modelViewMatrix*vec4(p,1.)).xyz;
        float glimmer=.5+.5*cos(7.2*p.y+4.*p.x-uTime*.88);
        ink=mix(color,silkAt(p.y)*max(max(color.r,color.g),color.b),.39)*(.84+.16*glimmer)+vec3(.19,.13,.08)*pulse;
        float spine=(1.-smoothstep(.10,.24,length(p.xz)))*smoothstep(-1.89,-1.43,p.y)*(1.-smoothstep(.68,1.34,p.y));
        ink*=1.-spine*(.23+.30*pow(.5+.5*sin(p.y*7.4+.9),2.));
        alpha=(.50+.30*glimmer)*(1.-smoothstep(.07,.72,uMorph))*g;
        gl_Position=projectionMatrix*vec4(v,1.);
      }`,fragmentShader:"varying vec3 ink;varying float alpha;void main(){gl_FragColor=vec4(ink,alpha);}"})}function jC(i=!1){const e=[],t=[],r=[],s=i?310:440,o=i?3:4,c=new Y(0,1,0);for(let d=0;d<=s;d++){const h=d/s,m=ds(h),p=ds(Math.min(1,h+.001)).sub(ds(Math.max(0,h-.001))).normalize(),y=new Y(m.x,0,m.z).normalize(),g=.37+.97*Math.sin(h*32+.24),_=c.clone().multiplyScalar(Math.cos(g)).addScaledVector(y,Math.sin(g));_.addScaledVector(p,-_.dot(p)).normalize();for(let M=0;M<=o;M++){const b=.28+.72*xt.smoothstep(Math.min(h,1-h),0,.014),v=M/o,w=m.clone().addScaledVector(_,(v-.5)*(.062+.09*(1-h))*b).addScaledVector(y,.02*Math.sin(v*Math.PI));if(e.push(w.x,w.y,w.z),t.push(h,v),d>0&&M>0){const T=d*(o+1)+M;r.push(T-o-2,T-1,T,T-o-2,T,T-o-1)}}}const u=new vt;return u.setAttribute("position",new Ze(e,3)),u.setAttribute("uv",new Ze(t,2)),u.setIndex(r),u.computeVertexNormals(),OC(u)}function $C(i){return new Lt({uniforms:i,side:Gn,transparent:!0,depthWrite:!1,blending:Xn,vertexShader:hc+`attribute float passAt;varying vec2 coord;varying vec3 norm;varying float arrived;void main(){
      coord=uv; norm=normalize(normalMatrix*normal);arrived=revealAt(passAt,${im});
      gl_Position=projectionMatrix*modelViewMatrix*vec4(bend(position,wave(position),arrived),1.);
    }`,fragmentShader:`varying vec2 coord;varying vec3 norm;varying float arrived;uniform float uTime,uMorph;
      uniform vec3 uSilkFoot,uSilkTop;
      void main(){
        float c=coord.y, t=coord.x;
        float weave=c-.49-.24*sin(t*53.+.7*sin(t*15.));
        float thread=exp(-weave*weave*210.);
        float envelope=pow(max(0.,sin(c*3.14159)),1.4);
        float window=.30+.70*pow(.5+.5*sin(t*49.+norm.y),2.);
        float travelling=pow(max(0.,cos(t*33.-uTime*.91)),10.);
        vec3 col=mix(uSilkFoot,uSilkTop,t);
        col=mix(col,vec3(1.,.93,.80),.28*travelling);
        float hem=exp(-abs(c-.82)*29.);
        float opacity=envelope*(.40+.60*window)*(.18+thread*(.44+.30*travelling))+hem*.21;
        gl_FragColor=vec4(col,opacity*(1.-smoothstep(.02,.69,uMorph))*arrived);
      }`})}function ZC(i){return new Lt({uniforms:i,vertexShader:`attribute float cut;attribute vec3 facetEdge;varying vec3 norm,site,mvPos,bary;varying float finish;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        norm=normalMatrix*normal;site=position;mvPos=mv.xyz;finish=cut;bary=facetEdge;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`varying vec3 norm,site,mvPos,bary;varying float finish;uniform float uTime,uGuide,uCrownFlash;
      void main(){
        vec3 n=normalize(norm),eye=normalize(-mvPos);
        vec3 reflection=reflect(-eye,n);
        vec3 key=normalize(vec3(-.46,.62,.67)),moon=normalize(vec3(.78,.36,.46));
        float front=max(0.,dot(n,key)),edge=pow(1.-max(0.,dot(n,eye)),2.);
        float lamp=exp(-4.8*abs(reflection.y+.42*reflection.x-.23));
        float sky=exp(-5.6*abs(reflection.y-.72*reflection.x+.34));
        float foil=clamp(.43+.69*dot(n,normalize(vec3(-.68,.34,.39))),0.,1.);
        vec3 rgb=mix(vec3(.24,.25,.43),vec3(.74,.56,.49),foil);
        rgb+=vec3(.12,.10,.07)*front+vec3(.16,.19,.32)*sky;
        rgb+=vec3(.25,.22,.18)*lamp+edge*vec3(.15,.18,.26);
        if(finish>.5 && finish<1.5){
          rgb=mix(vec3(.51,.31,.22),vec3(1.,.87,.61),.49+.49*dot(n,key));
        }else{
          // Look through each crown face at a differently oriented part of the
          // five pavilion cuts. Back reflections divide even a broad, front-facing facet.
          vec3 ray=refract(-eye,n,.65);
          vec2 deep=site.xy+ray.xy*(site.z+.115)/max(.44,-ray.z);
          float sector=atan(deep.y+.0004,deep.x)+.314;
          float wedge=cos(5.*sector);
          float folded=length(deep)*(.78+.22*wedge);
          float seam=folded+.030*wedge;
          float mirror=smoothstep(.061,.065,seam)-smoothstep(.142,.147,seam);
          float inner=smoothstep(-.045,.06,wedge);
          float silver=mirror*(.31+.59*inner);
          vec3 back=mix(vec3(.23,.25,.46),vec3(.95,.83,.70),silver);
          back=mix(back,vec3(.72,.81,.98),smoothstep(.12,.125,folded)*(.46-.31*inner));
          rgb=mix(rgb,back,(finish>1.5?.53:.32)+.12*(1.-front));
          float glancing=1.-smoothstep(.001,.009,abs(seam-.104));
          rgb+=glancing*(.15+.17*inner)*vec3(.88,.83,1.);
          float flake=dot(normalize(vec3(-.54,.73,.44)),reflection);
          rgb+=vec3(.24,.20,.16)*smoothstep(.33,.91,flake);
          vec3 glint=normalize(key+vec3(.08*sin(uTime*.59),.06*cos(uTime*.71),0.));
          float fire=pow(max(0.,dot(reflection,glint)),26.);
          rgb+=vec3(.59,.47,.30)*fire+vec3(.28,.33,.43)*pow(max(0.,dot(reflection,moon)),21.);
          vec3 pixel=bary/max(fwidth(bary),vec3(.0001));
          float bevel=1.-smoothstep(.02,1.12,min(min(pixel.x,pixel.y),pixel.z));
          rgb+=bevel*(.085+.32*lamp)*mix(vec3(.83,.72,.74),vec3(.93,.91,1.),sky);
        }
        rgb=mix(rgb,vec3(1.,.89,.73)*(.64+.34*front)+.18*rgb,.63*uGuide);
        rgb+=vec3(.25,.20,.13)*uCrownFlash*(.36+.64*front);
        gl_FragColor=vec4(rgb,1.);
      }`})}function JC(i){return new Lt({uniforms:i,transparent:!0,depthWrite:!1,blending:Xn,vertexShader:`attribute vec3 timing;uniform float uTime,uPixel,uStarScale,uCrownFlash;varying vec3 fire;
      void main(){
        float beat=fract(uTime/timing.y+timing.x);
        float flash=1.-smoothstep(.016,.145,abs(beat-.5));
        flash*=flash;
        if(timing.x>.425 && timing.x<.435)flash=max(flash,uCrownFlash);
        fire=vec3(flash,timing.x,timing.z);
        gl_PointSize=max(2.,uPixel*(.057+flash*.40)*timing.z*uStarScale);
        vec4 mv=modelViewMatrix*vec4(position,1.);
        mv.z+=.006;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`varying vec3 fire;void main(){
      vec2 p=(gl_PointCoord-.5)*2.;float d=dot(p,p);
      if(d>1.)discard;
      float a=.28+fire.y*.47;
      vec2 v=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
      float rays=(exp(-abs(v.x)*42.)*exp(-abs(v.y)*3.1)+exp(-abs(v.y)*45.)*exp(-abs(v.x)*3.8))*fire.x;
      float core=exp(-d*44.),glow=exp(-d*7.);
      vec3 c=mix(vec3(1.,.79,.66),vec3(.80,.91,1.),fire.y);
      gl_FragColor=vec4(mix(c,vec3(1.,.97,.90),core),(.20+.80*fire.x)*(.92*core+.32*glow+1.1*rays));
    }`})}function KC(i){return new Lt({side:Sr,uniforms:{uFinish:{value:i}},vertexShader:`varying vec3 vn,local,viewPos;void main(){
      vec4 p=vec4(position,1.);vec3 n=normal;
      #ifdef USE_INSTANCING
        p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
      #endif
      vec4 mv=modelViewMatrix*p;
      vn=normalMatrix*n;local=position;viewPos=mv.xyz;gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float uFinish;varying vec3 vn,local,viewPos;
      void main(){
        vec3 n=normalize(vn),v=normalize(-viewPos),r=reflect(-v,n);
        vec3 moon=normalize(vec3(.78,.54,.31)),warm=normalize(vec3(-.51,.64,.81));
        vec3 shadow,body;
        if(uFinish<.5){shadow=vec3(.26,.119,.052);body=vec3(.98,.69,.30);}
        else if(uFinish<1.5){shadow=vec3(.22,.034,.081);body=vec3(.83,.22,.34);}
        else if(uFinish<2.5){shadow=vec3(.19,.006,.029);body=vec3(.89,.095,.165);}
        else if(uFinish<3.5){shadow=vec3(.15,.18,.29);body=vec3(.68,.76,.90);}
        else{shadow=vec3(.22,.26,.34);body=vec3(.84,.88,.91);}
        float sky=smoothstep(-.46,.86,r.y),fres=pow(1.-max(0.,dot(n,v)),2.65);
        float lat=normalize(local).y,lon=atan(local.z,local.x);
        vec3 col=mix(shadow,body,.18+.76*sky);
        // The same tilted band and cool rim cross all four finishes.
        float band=r.y-.36*r.x-.27-.11*r.z;
        float milky=exp(-band*band*22.)*(.50+.5*r.x);
        col+=vec3(.20,.22,.33)*milky+vec3(.19,.22,.34)*pow(max(0.,dot(n,moon)),4.);
        col+=vec3(.22,.12,.13)*pow(max(0.,dot(n,normalize(vec3(-.72,-.48,.63)))),4.);
        col+=fres*mix(vec3(.23,.16,.18),vec3(.31,.36,.51),clamp(n.x*.7+.48,0.,1.));
        float mainGlint=pow(max(0.,dot(r,warm)),36.),blueGlint=pow(max(0.,dot(r,moon)),47.);
        col+=vec3(1.,.88,.70)*mainGlint+vec3(.66,.72,.97)*blueGlint;
        if(uFinish<.5){
          float bands=abs(abs(lat+.04)-.27);
          float lattice=abs(abs(sin(lon*5.))*.29-abs(lat+.04));
          float gold=1.-smoothstep(.009,.024+fwidth(lat)*.6,min(bands,lattice));
          col=mix(col,vec3(.99,.80,.48)*(.67+.33*sky),.68*gold);
        }else if(uFinish<1.5){
          col+=vec3(.16,.076,.073)*cos(lon*10.)*(1.-abs(lat));
        }else if(uFinish<2.5){
          float stripe=abs(abs(lat+.10+.18*cos(lon*3.))-.042);
          float gilding=1.-smoothstep(.012,.033+fwidth(lat)*.45,stripe);
          col=mix(col,vec3(.98,.67,.35)*(.52+.48*sky),gilding*.69);
        }else if(uFinish>3.5){
          float flute=.5+.5*cos(lon*12.+1.4*lat);
          col+=vec3(.19,.17,.14)*pow(flute,4.)*(1.-abs(lat));
          col+=vec3(.17,.19,.22)*exp(-abs(r.y+.45*r.x+.34)*12.);
        }
        gl_FragColor=vec4(col,1.);
      }`})}function QC(i,e,t){const r=wn(512),s=e.filter(g=>g.y<-2),o=[],c=[],u=[],d=[],h=(g,_,M,b,v)=>{o.push(g.x,g.y,g.z),c.push(_.x,_.y,_.z),u.push(M,b,v),d.push({tree:g,map:_,seed:b,kind:v,pass:uy(g.x,g.y,g.z)})};function m(g){if(g%4===0){const b=g0[Math.floor(r()*g0.length)],v=Math.floor(r()*(b.length-1));return Pa[b[v]].clone().lerp(Pa[b[v+1]],r()).add(new Y((r()-.5)*.12,(r()-.5)*.12,(r()-.5)*.22))}const _=r()*Math.PI*2,M=Math.sqrt(r());return new Y(Math.cos(_)*M*1.88,Math.sin(_)*M*2.15,(r()-.5)*1)}for(let g=0;g<230;g++){const _=(g+.5)/230,M=ds(_),b=new Y(M.x,.45,M.z).normalize();M.addScaledVector(b,.018),M.y+=.032,h(M,m(g),g%13===0?.18:.065+r()*.038,_,g%13===0?2:1)}for(let g=0;g<1450;g++){const _=i[Math.floor(r()*i.length)].clone();_.y+=r()*.07,_.x+=(r()-.5)*.055;const M=g%31===0?.145+r()*.12:.023+r()*.066;h(_,m(g),M,r(),g%31===0?2:0)}for(let g=0;g<5600;g++){const _=g>=3400&&g<3530,M=_?s:g>=1250&&g<3400?e:i,b=M[Math.floor(r()*M.length)].clone(),v=r()*Math.PI*2,w=r()*.105;b.x+=Math.cos(v)*w,b.z+=Math.sin(v)*w,b.y+=r()*.085;const T=g<680,A=g>=680&&g<786;if(T){const G=(g+r())/680;b.copy(ds(G));const W=Math.max(.05,Math.hypot(b.x,b.z)),K=(r()+r()+r()-1.5)*(.034+.04*(1-G)),Q=.016+.033*Math.sin(G*53)+(r()-.5)*.044;b.x+=b.x/W*Q,b.z+=b.z/W*Q,b.y+=K+.018*Math.sin(G*61)}else if(A){const G=Math.max(.05,Math.hypot(b.x,b.z)),W=.14+r()*.27;b.x+=b.x/G*W,b.z+=b.z/G*W,b.y+=(r()-.38)*.25}else if(_){const G=r(),W=G*4.9-.72;b.x+=Math.cos(W)*G*.22,b.z+=Math.sin(W)*G*.15,b.y-=.018+.055*G}const L=.05+Math.pow(r(),.69)*2.19,E=g%3,I=r()+r()+r()-1.5,k=E*Math.PI*2/3+L*1.98+I*(.38+.17*L),C=Math.cos(k)*L,R=Math.sin(k)*L,N=(r()+r()+r()-1.5)*(.13+.25*(1-L/2.25)),O=new Y(C*1.23-R*.24,R*.79+C*.34,R*.66+N),H=T?.036+r()*.074:A?.14+r()*.21:_?.04+r()*.058:.022+r()*.053;h(b,O,H,r(),T?5:A?6:_?1:4)}for(let g=0;g<Pa.length;g++)h(i[g*9],Pa[g],.17+g%4*.027,r(),3);const p=new vt;p.setAttribute("position",new Ze(o,3)),p.setAttribute("destination",new Ze(c,3)),p.setAttribute("properties",new Ze(u,3)),p.setAttribute("passAt",new Ze(d.map(g=>g.pass),1));const y=new Lt({uniforms:t,transparent:!0,depthWrite:!1,blending:Xn,vertexShader:hc+`
      attribute vec3 destination,properties;attribute float passAt;uniform float uReturn,uWaterTime;
      varying float amount,kind;varying vec3 lampTint;
      void main(){
        float s=properties.y;
        float m=smoothstep(0.,1.,uMorph);
        float pulse=wave(position);
        vec3 pos;float grow=revealAt(passAt,${im});
        if(m<=0.)pos=bend(position,pulse,grow);
        else {
          pos=destination;
          if(m<1.){
            pos=mix(bend(position,pulse,grow),destination,m);
            pos+=sin(m*3.14159)*vec3(sin(s*123.+m*4.),cos(s*65.+m*3.),sin(s*37.))*(.63+.78*s);
          }
          pos.y+=sin(uTime*.35+s*29.)*.017*m;
        }
        float flicker=.72+.28*sin(uTime*(1.55+s)+s*109.);
        float flow=pow(max(cos(properties.y*66.-uTime*2.3),0.),11.);
        kind=properties.z;
        amount=flicker+flow*.65*step(.6,kind)+pulse*1.5;
        if(kind>2.5&&kind<3.5)amount*=smoothstep(.12,.74,m);
        if(kind>3.5)amount=flicker*mix(.42,.90,m)+sin(m*3.14159)*(.3+.7*s)+pulse*.6;
        if(kind>4.5&&kind<5.5)amount=flicker*mix(.89,.72,m)+flow*.26+pulse;
        if((kind>.5&&kind<2.5)||(kind>4.5&&kind<5.5))
          amount*=1.-(1.-m)*.58*smoothstep(1.12,1.97,position.y);
        if(kind>5.5)amount=flicker*mix(.53,.34,m);
        if(uReturn>=0. && kind<2.5){
          float height=clamp((position.y+1.96)/4.00,0.,1.);
          float rising=1.-smoothstep(.018,.145,abs(height-uReturn));
          amount+=rising*(.29+.63*step(.8,s))*(1.-m);
        }
        // A few candles already trace the garland. The surrounding pin lights
        // warm up one group at a time as the ornaments settle onto their boughs.
        float trim=smoothstep(4.95+.62*s,6.65+.24*s,uWaterTime);
        float filament=(kind>.5&&kind<1.5)||(kind>4.5&&kind<5.5) ? .76 : .32+.30*step(.73,s);
        amount*=mix(mix(filament,1.,trim),1.,max(m,uFinish));
        if(m>.5 && kind<.5)amount*=.62;
        if(uGrowth<1. && uFinish<1.){
          float lead=smoothstep(0.,.46,grow)*(1.-smoothstep(.46,1.,grow));
          amount=amount*grow+lead*(kind>3.5?.24:.56);
        }
        gl_PointSize=max(2.,properties.x*uPixel*(.93+amount*.39)*(1.-.27*m));
        // A point has one tint across its entire halo. Only the pearl
        // core, rays and falloff depend on the fragment coordinates.
        float hue=s;
        vec3 c=mix(vec3(1.,.70,.52),vec3(1.,.88,.67),hue);
        if(hue>.76)c=mix(vec3(1.,.66,.70),vec3(.78,.81,1.),(hue-.76)/.24);
        if(kind>3.5){
          vec3 fir=mix(vec3(.51,.61,.93),vec3(.95,.76,.67),hue);
          vec3 nebula=hue<.58?mix(vec3(.34,.50,.91),vec3(.84,.86,1.),hue*1.70):
             mix(vec3(.72,.46,.58),vec3(1.,.80,.47),hue);
          c=mix(fir,nebula,uMorph);
          if(kind>4.5)c=mix(mix(vec3(.97,.59,.65),vec3(1.,.86,.61),hue),nebula,uMorph);
          if(kind>5.5)c=mix(vec3(.70,.75,1.),vec3(1.,.68,.68),hue);
        }
        float dyed=(kind>.5&&kind<1.5)||(kind>4.5&&kind<5.5)? .81 : .36;
        lampTint=mix(c,silkAt(position.y),dyed*(1.-uMorph));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
      }`,fragmentShader:`
      varying float amount,kind;varying vec3 lampTint;uniform float uMorph;
      void main(){
        vec2 q=(gl_PointCoord-.5)*2.;
        float d=length(q);
        if(d>1.)discard;
        float core=exp(-d*d*41.);
        float halo=pow(max(0.,1.-d),2.95)*.48;
        float glint=0.;
        if(kind>1.5&&kind<3.5){
          glint=(exp(-abs(q.x)*33.)*exp(-abs(q.y)*4.)+exp(-abs(q.y)*36.)*exp(-abs(q.x)*5.))*.53;
        }
        if(kind>5.5){core*=.68;halo*=1.1;}
        vec3 c=lampTint;
        float pearl=kind>4.5&&kind<5.5?.33:.68;
        c=mix(c,mix(vec3(1.,.90,.73),vec3(.91,.94,1.),uMorph*.8),core*pearl);
        gl_FragColor=vec4(c,clamp((core+halo+glint)*amount,0.,1.));
      }`});return{geometry:p,material:y,hits:d}}function dy(i,e){return VC(i.pass,im,e.uGrowth.value,e.uFinish.value)}function eR(i,e,t,r){const s=e.tree,o=r.uTime.value,c=o-r.uTouchedAt.value,u=c>=0&&c<=4?Math.exp(-Math.abs(s.distanceTo(r.uTouch.value)-c*1.75)*8-c*1.4):0,d=r.uHover.value>.001?r.uHover.value*Math.exp(-s.distanceToSquared(r.uHoverAt.value)*3.1):0,h=Math.sin(o*.74+s.y*1.26)*.009;r.uGrowth.value<1?XC(i,s,dy(e,r)):i.copy(s),i.x+=h+u*.045,i.y+=d*.045+u*.06,i.z+=h*.3+d*.04,i.lerp(e.map,t);const m=e.seed,p=Math.sin(t*Math.PI)*(.63+.78*m);return i.x+=p*Math.sin(m*123+t*4),i.y+=p*Math.cos(m*65+t*3)+Math.sin(o*.35+m*29)*.017*t,i.z+=p*Math.sin(m*37),i}function tR(i){const e=wn(44142),t=[],r=[];for(let c=0;c<225;c++)t.push((e()-.5)*9,(e()-.5)*6,(e()-.5)*4),r.push(e(),e(),c%17===0?1:0);const s=new vt;s.setAttribute("position",new Ze(t,3)),s.setAttribute("properties",new Ze(r,3));const o=new Lt({transparent:!0,depthWrite:!1,uniforms:i,blending:Xn,vertexShader:hc+`attribute vec3 properties;varying vec2 alpha;
      void main(){vec3 p=position;float s=properties.x;
        p.y=mod(p.y+3.-uTime*(.035+s*.082),6.)-3.;
        p.x+=.12*sin(s*23.+uTime*(.17+s*.21));
        alpha=vec2((.16+.27*properties.y)*(.65+.35*sin(s*33.+uTime*.9)),properties.z);
        gl_PointSize=max(2.,uPixel*(.019+.035*s+properties.z*(.10+.09*properties.y)));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 alpha;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;
      float a=mix(exp(-d*d*5.),exp(-d*d*2.)*.46,alpha.y)*(1.-smoothstep(.68,1.,d));
      gl_FragColor=vec4(mix(vec3(.71,.78,.98),vec3(1.,.78,.51),alpha.y),a*alpha.x);}`});return{geometry:s,material:o}}const Ml=new Y;function zi(i,e,t,r,s,o){const c=2*Math.PI*s/4,u=Math.max(o-2*s,0),d=Math.PI/4;Ml.copy(e),Ml[r]=0,Ml.normalize();const h=.5*c/(c+u),m=1-Ml.angleTo(i)/d;return Math.sign(Ml[t])===1?m*h:u/(c+u)+h+h*(1-m)}class rm extends Ms{constructor(e=1,t=1,r=1,s=2,o=.1){const c=s*2+1;if(o=Math.min(e/2,t/2,r/2,o),super(1,1,1,c,c,c),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:r,segments:s,radius:o},c===1)return;const u=this.toNonIndexed();this.index=null,this.attributes.position=u.attributes.position,this.attributes.normal=u.attributes.normal,this.attributes.uv=u.attributes.uv;const d=new Y,h=new Y,m=new Y(e,t,r).divideScalar(2).subScalar(o),p=this.attributes.position.array,y=this.attributes.normal.array,g=this.attributes.uv.array,_=p.length/6,M=new Y,b=.5/c;for(let v=0,w=0;v<p.length;v+=3,w+=2)switch(d.fromArray(p,v),h.copy(d),h.x-=Math.sign(h.x)*b,h.y-=Math.sign(h.y)*b,h.z-=Math.sign(h.z)*b,h.normalize(),p[v+0]=m.x*Math.sign(d.x)+h.x*o,p[v+1]=m.y*Math.sign(d.y)+h.y*o,p[v+2]=m.z*Math.sign(d.z)+h.z*o,y[v+0]=h.x,y[v+1]=h.y,y[v+2]=h.z,Math.floor(v/_)){case 0:M.set(1,0,0),g[w+0]=zi(M,h,"z","y",o,r),g[w+1]=1-zi(M,h,"y","z",o,t);break;case 1:M.set(-1,0,0),g[w+0]=1-zi(M,h,"z","y",o,r),g[w+1]=1-zi(M,h,"y","z",o,t);break;case 2:M.set(0,1,0),g[w+0]=1-zi(M,h,"x","z",o,e),g[w+1]=zi(M,h,"z","x",o,r);break;case 3:M.set(0,-1,0),g[w+0]=1-zi(M,h,"x","z",o,e),g[w+1]=1-zi(M,h,"z","x",o,r);break;case 4:M.set(0,0,1),g[w+0]=1-zi(M,h,"x","y",o,e),g[w+1]=1-zi(M,h,"y","x",o,t);break;case 5:M.set(0,0,-1),g[w+0]=zi(M,h,"x","y",o,e),g[w+1]=1-zi(M,h,"y","x",o,t);break}}static fromJSON(e){return new rm(e.width,e.height,e.depth,e.segments,e.radius)}}const ni=(i,e,t)=>new Y(i,e,t),Ju=2*Math.PI,nR=1,lp=2,iR=3;function cp(i,e,t,r=!1,s=!1){const o=[],c=[];for(let d=0;d<i;d++)for(let h=0;h<e;h++){const m=t(d,Ju*h/e);if(o.push(m.x,m.y,m.z),d===i-1&&!s)continue;const p=(d+1)%i*e,y=d*e+h,g=d*e+(h+1)%e,_=p+h,M=p+(h+1)%e;r?c.push(y,_,g,g,_,M):c.push(y,g,_,g,M,_)}const u=new vt;return u.setAttribute("position",new Ze(o,3)),u.setIndex(c),u.computeVertexNormals(),u}const jr=[[0,-.11,.078,.055],[-.005,-.16,.079,.061],[-.006,-.203,.075,.063],[-.003,-.246,.07,.061],[.004,-.28,.066,.059],[.005,-.308,.065,.06],[-.002,-.331,.064,.063],[-.02,-.351,.062,.065],[-.046,-.366,.059,.062],[-.077,-.374,.056,.058],[-.11,-.377,.052,.054],[-.143,-.375,.049,.051],[-.169,-.369,.045,.046],[-.188,-.363,.037,.039],[-.202,-.358,.024,.027],[-.21,-.355,.004,.006]];function up(i,e){const[t,r,s,o]=jr[i],c=jr[Math.max(i-1,0)],u=jr[Math.min(i+1,jr.length-1)],d=u[0]-c[0],h=u[1]-c[1],m=Math.hypot(d,h),p=1+.037*Math.cos(e*3+i*.27)+.016*Math.sin(e*5-i*.39),y=s*Math.cos(e)*p;return ni(t-h/m*y,r+d/m*y,o*Math.sin(e)*p)}function rR(i,e,t,r){const s="#bc7c42",o="#e6bb78",c="#f4e6ce",u=[ni(-.042,-.108,-.027),ni(-.021,-.029,-.009),ni(-.006,.006,-.009),ni(.009,.007,.006),ni(.024,-.028,.012),ni(.034,-.088,.009)];e(u,.008,t,17),e(u.map(g=>g.clone().add(ni(0,0,.006))),.0024,o,17),i(cp(jr.length,24,up),t,lp),i(cp(5,24,(g,_)=>{const M=g+11,b=up(M,_),v=jr[M];return ni(v[0]+(b.x-v[0])*1.027,v[1]+(b.y-v[1])*1.027,b.z*1.027)}),"#90263b",lp);const d=Array.from({length:25},(g,_)=>up(11,Ju*_/24).add(ni(-.001,0,0)));e(d,.0027,s,24);const h=[[.074,.055,-.123],[.074,.055,-.084],[.08,.06,-.071],[.093,.072,-.076],[.1,.077,-.093],[.099,.076,-.131],[.096,.073,-.152],[.091,.069,-.16],[.081,.059,-.153],[.077,.056,-.139]],m=(g,_)=>{const[M,b,v]=h[g],w=Math.cos(9*_+.55)+.4*Math.sin(6*_-.3),T=1+.017*Math.sin(11*_+g*.1),A=.006*Math.cos(_-.7)+.003*Math.sin(_*3);return ni(M*Math.cos(_)*T,v+A+(g>=5&&g<=8?.0046:.0018)*w,b*Math.sin(_)*T)};i(cp(h.length,52,m,!1,!0),c,iR);const p=new La(1,20,10);p.scale(.076,.025,.057),i(p,"#661e31",lp,ni(0,-.119,0));for(const g of[-1,1]){const _=(v,w,T=.002)=>{let A=1;for(;A<5&&w<jr[A+1][1];)A++;const L=jr[A],E=jr[A+1],I=xt.clamp((w-L[1])/(E[1]-L[1]),0,1),k=xt.lerp(L[0],E[0],I),C=xt.lerp(L[2],E[2],I),R=xt.lerp(L[3],E[3],I);return ni(v,w,g*(R*Math.sqrt(Math.max(0,1-((v-k)/C)**2))*1.045+T))},M=r?-1:1,b=(v,w,T)=>{e(v.map(([A,L])=>_(M*A,L)),w,T,Math.max(4,v.length*2))};if(r)for(let T=0;T<6;T++){const A=.22+T*Ju/6,L=Math.cos(A),E=Math.sin(A),I=(k,C=0)=>[-.002+.045*(k*L-C*E),-.227+.045*(k*E+C*L)];b([I(.04),I(.55),I(1)],.0028,o);for(const k of[-1,1])b([I(.52),I(.72,k*.2)],.0021,o)}else{const v=[-.032,-.279],w=[.026,-.187],T=A=>[xt.lerp(v[0],w[0],A),xt.lerp(v[1],w[1],A)];b(Array.from({length:7},(A,L)=>T(L/6)),.0031,o);for(let A=0;A<3;A++){const[L,E]=T(.18+.24*A);b([[L,E],[L-.012,E+.014],[L-.016,E+.03],[L-.005,E+.018],[L,E]],.0025,o),b([[L,E],[L+.015,E+.012],[L+.03,E+.015],[L+.017,E+.003],[L,E]],.0025,o)}}}for(const g of[-.147,-.142]){const _=Array.from({length:41},(M,b)=>{const v=b*Ju/40,w=m(5,v);return ni(w.x*1.007,w.y+(g-h[5][2]),w.z*1.007)});e(_,.0019,"#d4bf99",40)}const y=new La(.01,8,6);i(y,o,nR,ni(.037,-.101,.069))}const Dn=(i=0,e=0,t=0)=>new Y(i,e,t),_f=1;function U1(i,e,t,r){const s=[],o=[],c=[];for(let d=0;d<=16;d++){const h=d/16;for(let m=0;m<5;m++){const p=t(h,m*.5-1);s.push(p.x,p.y,p.z),m===4&&c.push(p);const y=d*5+m;d&&m&&o.push(y-6,y-1,y,y-6,y,y-5)}}const u=new vt;u.setAttribute("position",new Ze(s,3)),u.setIndex(o),u.computeVertexNormals(),i(u,r,_f),e(c,.0027,"#e4ae73",16)}function aR(i,e){for(const s of[-1,1]){const o=new Da(Dn(0,-.065,.008),Dn(s*.2,.155,-.07),Dn(s*.3,-.020000000000000004,.105),Dn(s*.005,-.07300000000000001,.046));U1(i,e,(c,u)=>{const d=Math.sin(Math.PI*c),h=o.getPoint(c),m=.018+.024*d;return h.x+=s*u*m*.2,h.y+=u*m*(.56+.33*Math.cos(c*4.3)),h.z+=u*m*(.81-.23*c)+.014*(1-u*u)*d,h},s<0?"#b8223a":"#ca3349"),U1(i,e,(c,u)=>{const d=c-.15*(1-Math.abs(u))*Math.pow(c,8),h=s*(.32+1.32*d),m=.026+.012*d;return Dn(s*(.018+.123*d+.028*Math.sin(6*d))+u*m*Math.cos(h),-.065-(s<0?.252:.205)*d+.019*Math.sin(6.1*d),.024+.059*Math.sin(3.5*d+.22)+u*m*Math.sin(h)+.009*(1-u*u))},s<0?"#9f2136":"#bc3046")}const r=new La(1,12,8);r.scale(.041,.042,.035),i(r,"#ae263b",_f,Dn(0,-.065,.043)),e([Dn(-.019,-.065+.028,.057),Dn(-.005,-.065+.002,.079),Dn(.016,-.065-.031,.055)],.0048,"#eac28c",7)}function sR(i,e){const t=Dn(0,-.202,.026),r=.155,s=[];function o(d,h,m){const p=h.clone().sub(d).normalize(),y=Dn(-p.y,p.x).multiplyScalar(m),g=d.clone().lerp(h,.48),_=g.clone().add(y),M=g.clone().sub(y),b=g.clone(),v=g.clone();b.z+=m*.89,v.z-=m*.64;for(const w of[d,M,b,M,h,b,h,_,b,_,d,b,M,d,v,h,M,v,_,h,v,d,_,v])s.push(w.x,w.y,w.z)}for(let d=0;d<6;d++){const h=Math.PI/2+d*Math.PI/3,m=Dn(Math.cos(h),Math.sin(h)),p=Dn(-m.y,m.x),y=(g,_=0)=>t.clone().addScaledVector(m,r*g).addScaledVector(p,r*_);o(y(.04),y(1),.015);for(const g of[-1,1])o(y(.35),y(.58,.235*g),.0105),o(y(.6),y(.8,.17*g),.0085)}const c=new vt;c.setAttribute("position",new Ze(s,3)),c.computeVertexNormals(),i(c,"#d0e6f5",_f);const u=new Tf(.035);u.scale(1,1,.64),i(u,"#fff2ca",_f,t),e([Dn(0,.009),Dn(-.014,-.026,.014),Dn(0,t.y+r,.026)],.0044,"#dabe91",7)}function oR(i,e,t,r,s,o){const c=[[-1.35,1.98,1],[-1.46,4.16,.89],[-1.23,-.43,.96],[-1.01,.86,.91],[-.8,2.79,.9],[-.65,5.08,.86],[-.48,1.53,.91],[-.28,3.68,.85],[-.1,-.14,.83],[.24,2.27,.83],[.48,4.47,.76],[.75,.96,.74],[1.04,3.1,.7],[1.36,1.72,.64]],u=[...e.map(d=>d.position),...t];c.forEach(([d,h,m],p)=>{const y=p%2===0,g=Dn(0,y?-.097:-.202,y?.04:.026),_=ry((d+1.8)/3.78)*.96,M=Dn(_*Math.cos(h),d,_*Math.sin(h));let b=i[0],v=1/0;for(const w of i){let T=w.distanceToSquared(M);if(!(T>=v)){for(const A of u){const L=(w.x-A.x)**2+(w.y+g.y*m-A.y)**2+(w.z-A.z)**2;T+=3.8*Math.max(0,(.29*m)**2-L)}T<v&&(v=T,b=w)}}u.push(r(b,m,(p%3-1)*.145,g)),y?aR(s,o):sR(s,o)})}const Nn=(i=0,e=0,t=0)=>new Y(i,e,t),Wr=1,hy="#dba85d",py="#f4e5c9",lR="#a6273e",cR="#226048",hs=dc,x0=1.6,v0=.58,z1=.39;function Vu(i,e,t,r){const s=Math.atan2(i,e)+t,o=Math.cos(s),c=Math.sin(s),u=r.map(d=>({...d,x:i+o*d.x+c*d.z,z:e-c*d.x+o*d.z,yaw:s+d.yaw}));return u.map(d=>{const h=d.level>0?u[0]:d;return{...d,anchor:Nn(h.x,hs,h.z)}})}const my=[...Vu(-.83,.79,.08,[{x:0,z:0,w:.68,h:.275,d:.48,yaw:0,paper:lR,ribbon:hy,level:0,bow:.29},{x:-.145,z:.018,w:.31,h:.21,d:.28,yaw:.11,paper:py,ribbon:"#9b3746",level:.282,bow:-.09}]),...Vu(.94,.68,-.08,[{x:-.19,z:-.058,w:.47,h:.352,d:.39,yaw:-.14,paper:cR,ribbon:"#dfaf67",level:0,bow:-.1},{x:.286,z:.107,w:.37,h:.196,d:.3,yaw:.27,paper:"#d6ae76",ribbon:"#8f3145",level:0,bow:.09}]),...Vu(.72,-.92,-.06,[{x:0,z:0,w:.62,h:.242,d:.49,yaw:0,paper:"#cfb085",ribbon:"#882c40",level:0,bow:.29},{x:-.146,z:-.015,w:.285,h:.236,d:.29,yaw:-.15,paper:"#35665c",ribbon:"#ead2a6",level:.249,bow:-.06}]),...Vu(-.86,-.76,.16,[{x:-.201,z:.065,w:.49,h:.196,d:.36,yaw:-.17,paper:"#903749",ribbon:"#ead2a6",level:0,bow:-.12},{x:.273,z:-.068,w:.334,h:.308,d:.315,yaw:.22,paper:"#486250",ribbon:"#d9a65e",level:0,bow:.09}])];function uR(i,e){const t=[],r=[],s=[],o=[],c=[];for(const{x:h,z:m,w:p,d:y,yaw:g}of[...my.filter(_=>_.level===0),{x:0,z:0,w:0,d:0,yaw:0}]){const _=t.length/3,M=Math.cos(g),b=Math.sin(g);for(const[v,w]of[[-1,-1],[-1,1],[1,-1],[1,1]]){const T=v*(p*.5+.35),A=w*(y*.5+.35);t.push(h+M*T+b*A,hs-.006,m-b*T+M*A),r.push(T,A),s.push(.5*p,.5*y),o.push(h,hs,m)}c.push(_,_+1,_+2,_+1,_+3,_+2)}const u=new vt;u.setIndex(c);for(const[h,m,p]of[["position",t,3],["footXY",r,2],["halfSize",s,2],["pivot",o,3]])u.setAttribute(h,new Ze(m,p));const d=new Lt({uniforms:{...i,uDecorationAge:e},transparent:!0,depthWrite:!1,side:Gn,vertexShader:`attribute vec2 footXY,halfSize;attribute vec3 pivot;uniform float uMorph,uFinish,uDecorationAge;
      varying vec2 foot,box;varying float opacity;
      void main(){
        bool trunk=halfSize.x==0.;
        float g=trunk?1.:mix(smoothstep(${x0},${x0+v0},uDecorationAge),1.,uFinish);
        float scale=g*(1.-smoothstep(.04,.75,uMorph));
        vec3 p=trunk?position:pivot+(position-pivot)*scale;
        p.y=position.y;
        foot=footXY;box=halfSize;opacity=g*(1.-smoothstep(.02,.72,uMorph));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`varying vec2 foot,box;varying float opacity;uniform float uDecorationAge,uFinish;
      void main(){
        if(box.x==0.){
          float glow=exp(-dot(foot,foot)*38.)*(1.-smoothstep(.23,.34,length(foot)));
          float grounded=max(uFinish,smoothstep(1.49,1.85,uDecorationAge));
          gl_FragColor=vec4(.86,.64,.42,glow*.18*opacity*grounded);
        }else{
          vec2 edge=abs(foot)-box+.035;
          float distance=max(0.,length(max(edge,vec2(0.)))+min(max(edge.x,edge.y),0.)-.035);
          float contact=exp(-distance*distance*440.),halo=exp(-distance*distance*53.);
          gl_FragColor=vec4(mix(vec3(.52,.34,.19),vec3(.11,.066,.070),contact),(.20*halo+.31*contact)*opacity);
        }
      }`});return new cn(u,d)}function fR(i,e,t){const r=[],s=[],o=[],c=[],u=[],d=[],h=[],m=[],p=[],y=[],g=[],_={value:0};let M=x0,b=0;const v=new pn,w=new pn,T=new bt,A=new Xt,L=Nn(),E=Nn(),I=new St,k=Nn();function C(B,J,ie,ne=Nn(),fe=new Hi){w.position.copy(ne),w.rotation.copy(fe),w.updateMatrix(),A.multiplyMatrices(v.matrix,w.matrix),T.getNormalMatrix(A),I.set(J).convertLinearToSRGB();const X=B.attributes.position,j=B.attributes.normal,de=r.length/3;for(let xe=0;xe<X.count;xe++)L.fromBufferAttribute(X,xe).applyMatrix4(A),E.fromBufferAttribute(j,xe).applyMatrix3(T).normalize(),r.push(L.x,L.y,L.z),s.push(E.x,E.y,E.z),o.push(I.r*255,I.g*255,I.b*255),c.push(k.x,k.y,k.z),u.push(ie),p.push(M,b);if(B.index)for(const xe of B.index.array)d.push(de+xe);else for(let xe=0;xe<X.count;xe++)d.push(de+xe);B.dispose()}function R(B,J,ie,ne,fe,X,j,de,xe=0){C(xe?new rm(B,J,ie,1,xe):new Ms(B,J,ie),ne,fe,Nn(X,j,de))}function N(B,J,ie,ne=10){const fe=new C3(B);C(new Y0(fe,ne,J,4,!1),ie,Wr)}function O(B,J,ie,ne,fe,X,j){const de=new Da(Nn(0,J,.008),Nn(ne*B*.54,J+B*1.07,-B*.29),Nn(ne*B*1.87,J+B*.26,B*.18),Nn(ne*.012,J+.002,.021)),xe=[],Ee=[];for(let Ne=0;Ne<=16;Ne++){const Te=Ne/16,ve=de.getPoint(Te),U=Math.sin(Math.PI*Te),ce=Nn(.26*ne*U,.44*U,1).normalize().multiplyScalar(ie*.5*(.53+.47*U));for(let re=0;re<5;re++){const ae=re*.5-1,he=ve.clone().addScaledVector(ce,ae);he.y+=ie*.12*(1-ae*ae)*U;const Le=he.x*Math.cos(X)+he.z*Math.sin(X),pe=he.z*Math.cos(X)-he.x*Math.sin(X);xe.push(Le+j,he.y,pe);const Pe=Ne*5+re;Ne&&re&&Ee.push(Pe-6,Pe-5,Pe-1,Pe-5,Pe,Pe-1)}}const De=new vt;De.setAttribute("position",new Ze(xe,3)),De.setIndex(Ee),De.computeVertexNormals(),C(De,fe,Wr)}function H(B,J,ie,ne,fe,X,j){const de=[],xe=[];for(let De=0;De<=10;De++)for(let Ne=0;Ne<3;Ne++){const Te=(De-(De===10&&Ne===1?1.6:0))/10,ve=B+X*ie*(.19*Te+.041*Math.sin(4*Te))+(Ne-1)*fe*.34,U=J+.015+.035*(1-Te)+.014*Math.sin(6*Te+.2*X)+.005*(Ne===1?1:0),ce=X*ne*.34*Te;de.push(ve,U,ce);const re=De*3+Ne;De&&Ne&&xe.push(re-4,re-3,re-1,re-3,re,re-1)}const Ee=new vt;Ee.setAttribute("position",new Ze(de,3)),Ee.setIndex(xe),Ee.computeVertexNormals(),C(Ee,j,Wr)}function G({x:B,z:J,w:ie,h:ne,d:fe,yaw:X,paper:j,ribbon:de,level:xe,bow:Ee,anchor:De}){k.copy(De),v.position.set(B,hs+xe,J),v.rotation.set(0,X,0),v.scale.setScalar(1),v.updateMatrix(),m.push(k.clone()),h.push(v.position.clone().add(Nn(0,ne*.52,0))),y.push(M),g.push(b);const Ne=ne*.19,Te=ie*.137,ve=ie*Ee;R(ie,ne-Ne*.7,fe,j,0,0,(ne-Ne*.7)/2,0,.014),R(ie+.016,Ne,fe+.016,j,0,0,ne-Ne/2,0,.01);for(const re of[-1,1])R(Te,ne,.009,de,Wr,ve,ne/2,re*(fe/2+.009)),R(.009,ne,Te*.8,de,Wr,re*(ie/2+.009),ne/2,0);R(ie+.018,.008,Te*.8,de,Wr,0,ne+.002,0),R(Te,.009,fe+.018,de,Wr,ve,ne+.005,0);const U=new St(j).lerp(new St("#ffdc9b"),.22).getHexString();for(const re of[-1,1])R(ie*.93,.005,.006,"#"+U,0,0,ne-Ne+.008,re*(fe/2+.009)),R(.006,.005,fe*.93,"#"+U,0,re*(ie/2+.009),ne-Ne+.008,0),H(ve,ne,ie,fe,Te,re,de);const ce=Ee>.2?.195:.25;if(O(ie*ce,ne+.025,Te*.89,-1,de,-.26,ve),O(ie*(ce-.015),ne+.021,Te*.84,1,de,-.26,ve),R(Te*.68,.041,Te*.71,de,Wr,ve,ne+.035,.015,.009),ie>.42){const re=new cf;re.moveTo(-.036,0),re.lineTo(-.036,-.08),re.lineTo(.035,-.08),re.lineTo(.035,0),re.lineTo(.014,.025),re.lineTo(-.014,.025),re.closePath();const ae=new s0;ae.absarc(0,.009,.0058,0,Math.PI*2,!0),re.holes.push(ae);const he=Nn(ie*.18,ne-.045,fe/2+.022),Le=new Hi(-.09,0,-.31);C(new W0(re,{depth:.006,bevelEnabled:!1}),py,0,he,Le);const pe=new cf;for(let Pe=0;Pe<8;Pe++){const F=Math.PI*.5+Pe*Math.PI/4,P=Pe%2?.004:.015,Z=P*Math.cos(F),oe=P*Math.sin(F)*1.25-.04;Pe?pe.lineTo(Z,oe):pe.moveTo(Z,oe)}pe.closePath(),C(new X0(pe).translate(0,0,.0067),"#ab783f",Wr,he,Le),N([Nn(ve,ne+.056,.022),Nn(ie*.12,ne+.042,fe*.28),Nn(0,.009,.007).applyEuler(Le).add(he)],.0037,hy,8)}}my.forEach(G),[[-.88,-.5,.99,1.05],[.7,.15,.77,.96],[.95,-1.1,-1.03,1.06],[-.49,.63,-.59,.91]].forEach(([B,J,ie,ne],fe)=>{M=[6.92,7.4,7.12,7.69][fe],b=fe%2?.26:-.23;const X=Nn(B,J,ie),j=i.reduce((de,xe)=>xe.distanceToSquared(X)<de.distanceToSquared(X)?xe:de,i[0]);k.copy(j),v.position.copy(j),v.rotation.set(.018,Math.atan2(j.x,j.z)+(fe%2?.27:-.23),B<0?-.12:.105,"YXZ"),v.scale.setScalar(ne),v.updateMatrix(),m.push(k.clone()),h.push(Nn(-.012,-.23,.026).applyMatrix4(v.matrix)),y.push(M),g.push(b),rR(C,N,fe%2?"#b83044":"#ba3045",fe%2===1)});let K=0;oR(i,e,h,(B,J,ie,ne)=>(M=6.84+(K*.618033989+.13)%1*1.04,b=K%2?.18:-.21,K++,k.copy(B),v.position.copy(B),v.rotation.set(.04,Math.atan2(B.x,B.z),ie,"YXZ"),v.scale.setScalar(J),v.updateMatrix(),m.push(B.clone()),h.push(ne.applyMatrix4(v.matrix)),y.push(M),g.push(b),ne),C,N);const Q=new vt;Q.setAttribute("position",new Ze(r,3)),Q.setIndex(d),Q.setAttribute("normal",new Ze(s,3)),Q.setAttribute("color",new i0(o,3,!0)),Q.setAttribute("pivot",new Ze(c,3)),Q.setAttribute("finish",new i0(u,1)),Q.setAttribute("arrival",new Ze(p,2));const te=new Lt({uniforms:{...t,uDecorationAge:_},side:Gn,vertexColors:!0,vertexShader:`attribute vec3 pivot;attribute float finish;attribute vec2 arrival;uniform float uMorph,uFinish,uDecorationAge;
      varying vec3 col,norm,site,eye;varying float surface;
      void main(){
        float span=arrival.y==0.?${v0}:${z1};
        float grow=mix(smoothstep(arrival.x,arrival.x+span,uDecorationAge),1.,uFinish);
        float show=grow*(1.-smoothstep(.04,.75,uMorph));
        float angle=arrival.y*(1.-grow),s=sin(angle),c=cos(angle);
        mat2 turn=mat2(c,s,-s,c);
        vec3 local=position-pivot,normalAt=normal;
        local.xy=turn*local.xy;normalAt.xy=turn*normalAt.xy;
        vec3 p=pivot+local*show;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        norm=normalMatrix*normalAt;eye=-mv.xyz;col=color;site=position-pivot;surface=finish;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`varying vec3 col,norm,site,eye;varying float surface;
      void main(){
        vec3 n=normalize(norm)*(gl_FrontFacing?1.:-1.);
        vec3 l=normalize(vec3(-.54,.81,.69)),v=normalize(eye);
        float key=max(0.,dot(n,l)),rim=pow(1.-abs(dot(n,v)),2.);
        vec3 rgb=col*(.54+.44*key)+vec3(.036,.039,.075)*(.4+rim);
        if(surface<.5){
          float weave=cos((site.x+site.y*.74+site.z*.59)*93.);
          rgb+=col*weave*.022;
        }else if(surface<1.5){
          float silk=pow(max(0.,dot(normalize(l+v),n)),11.);
          float silver=smoothstep(.015,.09,col.b-col.r);
          vec3 glint=mix(vec3(.57,.32,.19),vec3(.76,.83,.93),silver);
          rgb=col*(.54+.43*key)+glint*silk+rim*mix(vec3(.14,.085,.07),vec3(.23,.25,.29),silver);
        }else if(surface<2.5){
          float nap=dot(site,vec3(315.,161.,99.));
          float texture=sin(nap+1.8*sin(dot(site,vec3(113.,65.,192.))))*(1.-smoothstep(.8,3.2,fwidth(nap)));
          float grazing=pow(1.-abs(dot(n,v)),1.6);
          rgb=col*(.49+.45*key+.025*texture)+grazing*vec3(.19,.059,.065)+vec3(.05,.009,.013)*key;
        }else{
          float fleck=sin(site.x*193.+2.3*sin(site.z*129.))*sin(site.y*206.+site.z*64.);
          rgb+=vec3(.040,.033,.031)*fleck*(1.-smoothstep(.7,3.,fwidth(site.y*206.)))+vec3(.10,.084,.054)*rim;
        }
        gl_FragColor=vec4(rgb,1.);
      }`});function se(B){const J=g[B]===0?v0:z1;return xt.lerp(xt.smoothstep(_.value,y[B],y[B]+J),1,t.uFinish.value)}function $(B,J,ie){const ne=m[J],fe=ie*(1-xt.smoothstep(t.uMorph.value,.04,.75)),X=g[J]*(1-ie),j=Math.cos(X),de=Math.sin(X),xe=h[J].x-ne.x,Ee=h[J].y-ne.y;return B.set(ne.x+fe*(j*xe-de*Ee),ne.y+fe*(de*xe+j*Ee),ne.z+fe*(h[J].z-ne.z))}return{mesh:new cn(Q,te),sites:h,anchors:m,locate:$,visibleAt:se,age:_}}const k1=4,Ku=1.95,O1=`
  uniform float uWaterTime,uShore,uMorph;uniform vec2 uWaterStart;
  uniform vec3 uSilkFoot;
  float ageOf(float lane){
    float next=4.56+lane*1.34;
    if(uWaterTime<next){
      float launch=lane*(.27+.09*lane);
      return min(.9999,(uWaterTime-launch)/(4.46+.22*lane));
    }
    return 1.+(uWaterTime-next)/5.36;
  }
  vec2 sourceOf(float lane,float age){
    if(age>=1.)return vec2(0.);
    float settle=1.-smoothstep(.12,.87,age+.13*lane);
    return uWaterStart/vec2(1.,${Ku})*settle;
  }
  float strength(float age){
    if(age<0.)return 0.;
    float p=fract(age);
    float rise=age<1. ? .036 : .10;
    return smoothstep(0.,rise,p)*(1.-smoothstep(.73,1.,p))*(1.-smoothstep(.02,.65,uMorph));
  }
  float crest(float p,vec2 dir){
    vec2 twice=vec2(dir.x*dir.x-dir.y*dir.y,2.*dir.x*dir.y);
    float lean=uWaterTime*.39+2.2*p;
    float slosh=twice.x*sin(lean)+twice.y*cos(lean);
    float small=dir.y*(3.*dir.x*dir.x-dir.y*dir.y);
    float billow=1.-pow(1.-p,1.65);
    float ruffle=sin(11.*dir.x+8.*dir.y+1.9*p+uWaterTime*.37);
    return .055+(.95*uShore-.055)*billow+(.045*slosh+.027*small+.012*ruffle)*p;
  }
  vec3 moonlight(float reflection){
    vec3 glimmer=mix(vec3(.76,.87,1.),vec3(1.,.88,.66),.22+.61*reflection);
    return mix(glimmer,uSilkFoot,.12);
  }
`;function dR(i,e,t){const r=new ai,s=new ta(2,2).rotateX(-Math.PI/2),o=new cn(s,new Lt({uniforms:i,transparent:!0,depthWrite:!1,blending:Xn,side:Gn,forceSinglePass:!0,vertexShader:`uniform float uShore;varying vec2 site;
      void main(){
        site=position.xz*(uShore+.13);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(site.x,${e-.022},site.y*${Ku},1.);
      }`,fragmentShader:O1+`
      varying vec2 site;
      void main(){
        float r=length(site);
        vec2 dir=site/max(.01,r);
        float pixel=clamp(fwidth(r)*.52,.004,.055);
        float reflection=.5+.5*(dir.x*.77+dir.y*.63);
        float ink=0.;
        for(int i=0;i<${k1};i++){
          float lane=float(i),age=ageOf(lane);
          if(age<0.)continue;
          vec2 fromSource=site-sourceOf(lane,age);
          float reach=length(fromSource),distanceToFront=reach-crest(fract(age),fromSource/max(.01,reach));
          vec2 ray=fromSource/max(.01,reach);
          float edge=1.-smoothstep(.003,pixel+.013,abs(distanceToFront));
          float echo=1.-smoothstep(.002,pixel+.010,abs(distanceToFront+.068+.018*ray.x));
          float swell=exp(-abs(distanceToFront+.036)*19.);
          float lobe=.5+.5*sin(ray.y*6.3+ray.x*3.2+lane*2.1+fract(age)*3.);
          float chops=.5+.5*sin(26.*ray.x+18.*ray.y+lane*3.8+uWaterTime*.87);
          float glancing=.22+.49*lobe*lobe+.29*chops;
          ink+=strength(age)*glancing*(edge*.65+echo*.21*lobe+swell*.11);
        }
        // The branch lights break into short reflected strokes on the near
        // surface, displaced sideways as the water moves beneath the parcels.
        float drift=.050*sin(site.y*14.-uWaterTime*1.65)+.024*sin(site.y*26.+uWaterTime);
        float x=site.x+drift;
        float shafts=exp(-abs(x)*6.)+.67*exp(-abs(x+.79)*8.)+.61*exp(-abs(x-.72)*8.);
        float flecks=.19+.81*smoothstep(.14,.89,sin(site.y*42.+sin(x*8.)+drift*12.));
        float wash=shafts*flecks*exp(-r*r*.62)*smoothstep(-.28,.68,site.y)*.47;
        wash*=smoothstep(.1,1.5,uWaterTime)*(1.-smoothstep(.02,.65,uMorph));
        // The travelling star has a short, warm reflection of its own. The
        // contact stretches it toward the viewer, then the first wave breaks it.
        float hitAge=max(0.,uWaterTime);
        float touch=0.;
        if(hitAge<1.60){
          vec2 impactSite=site-uWaterStart/vec2(1.,${Ku});
          float hit=smoothstep(.0,.10,hitAge)*(1.-smoothstep(.43,1.60,hitAge));
          float reach=.12+.54*smoothstep(.0,.42,hitAge);
          float wobble=.030*sin(impactSite.y*30.-hitAge*8.);
          float streak=exp(-abs(impactSite.x+wobble)*21.)*exp(-abs(impactSite.y-.05)/reach);
          float slivers=mix(1.,.16+.84*smoothstep(-.20,.66,sin(impactSite.y*49.-hitAge*5.)),smoothstep(.12,.56,hitAge));
          touch=hit*streak*slivers*.64*(1.-smoothstep(.02,.65,uMorph));
        }
        float alpha=ink+wash+touch;
        vec3 rgb=(moonlight(reflection)*ink+mix(uSilkFoot,vec3(.90,.84,.65),.33)*wash+vec3(1.,.80,.53)*touch)/max(.0001,alpha);
        gl_FragColor=vec4(rgb,min(.88,alpha));
      }`}));o.frustumCulled=!1,o.renderOrder=-2,r.add(o);const c=wn(251210),u=t?490:590,d=[],h=[];for(let y=0;y<k1;y++)for(let g=0;g<u;g++){const _=(g+c())*Math.PI*2/u+.83*y;d.push(Math.cos(_),0,Math.sin(_));const M=g%4===0;h.push(y,(c()+c()-1)*(M?.24:.091),c(),M?1:0)}const m=new vt;m.setAttribute("position",new Ze(d,3)),m.setAttribute("variation",new Ze(h,4));const p=new Ri(m,new Lt({uniforms:i,transparent:!0,depthWrite:!1,blending:Xn,vertexShader:O1+`
      attribute vec4 variation;uniform float uPixel;varying vec3 tint;varying float power,glint;
      void main(){
        float age=ageOf(variation.x),p=fract(age),seed=variation.z;
        float r=crest(p,position.xz)+variation.y*(.36+p);
        float flicker=.5+.5*sin(uWaterTime*(1.75+seed*1.3)+seed*114.);
        glint=smoothstep(.69,.97,flicker)*step(.81,seed);
        float arc=.67+.33*sin(position.x*4.8+position.z*5.3+p*3.+variation.x);
        power=strength(age)*(.58+.67*flicker+.52*glint)*arc;
        tint=mix(moonlight(seed),vec3(1.,.96,.88),.34+glint*.45);
        float spray=variation.w*seed*(.024+.065*sin(p*3.14159));
        vec2 xz=position.xz*r+sourceOf(variation.x,age);
        vec3 point=vec3(xz.x,${e-.01}+spray,xz.y*${Ku});
        gl_PointSize=max(1.4,uPixel*(.010+.020*seed+.063*glint));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
      }`,fragmentShader:`varying vec3 tint;varying float power,glint;
      void main(){
        vec2 q=2.*gl_PointCoord-1.;float d=dot(q,q);
        if(d>1.)discard;
        float tips=abs(q.x)+abs(q.y);
        float star=glint*(exp(-abs(q.x)*23.-abs(q.y)*2.3)+exp(-abs(q.y)*26.-abs(q.x)*3.1));
        float grain=mix(exp(-d*4.1),exp(-tips*4.3)+.78*star,glint);
        gl_FragColor=vec4(tint,min(1.,power*grain)*(1.-smoothstep(.78,1.,d)));
      }`}));return p.frustumCulled=!1,p.renderOrder=-1,r.add(p),r}const B1=new WeakMap;function hR(i){let e=B1.get(i);return e||(e={time:0,x:.5,y:.5,quiet:!1},B1.set(i,e)),e}const Io=1.01,ln=4.04,mn=4.92,gt=10.95,Ki=13,Mr=-.235,ac=gt-.36,y0=-2.385,Hl=(i,e,t)=>xt.smoothstep(t,i,e),b0=Math.PI*2,pR=new Y(0,1,0),Na=new Y(-.1,.34,1.62),mR=ds(0);function am(i){if(i<0){const s=(i-Mr)/-Mr,o=.48+b0*3.3*i-Io,c=1.63+.065*Math.sin(Math.PI*s)-.053*Hl(.66,1,s),u=xt.lerp(y0+.012,mR.y,Hl(0,.76,s))+.15*Math.sin(s*Math.PI);return new Y(c*Math.cos(o),u,c*Math.sin(o)+.67*(1-Hl(.24,.65,s)))}const e=ds(i).applyAxisAngle(pR,Io),t=Math.exp(-(((i-.076)/.041)**2)),r=1+(1.155/Math.hypot(e.x,e.z)-1)*t;return e.x*=r,e.z*=r,e.y-=.075*t,e}const sc=am(Mr),gR=new Da(Na,Na.clone().add(new Y(.023,-.61,.04)),sc.clone().add(new Y(.55,.39,.16)),sc),xR=am(1),vR=new Da(xR,new Y(.012,2.06,.018),new Y(-.019,2.17,.015),fc),No=520,_0=Array.from({length:No+1},(i,e)=>am(Mr+(1-Mr)*e/No)),gy=i=>Mr+.151*(i-.23*(1-Math.exp(-i/.23))),yR=1-gy(ac-mn);function xy(i){if(i<mn)return-1;const e=Math.min(i,ac)-mn;return gy(e)+yR*Hl(2.34,ac-mn,e)}function Sf(i,e){if(i<ln)return e.copy(Na);if(i<mn)return gR.getPoint(Math.pow((i-ln)/(mn-ln),1.24),e);if(i>=ac)return vR.getPoint(Hl(ac,gt,i),e);const t=(xy(i)-Mr)/(1-Mr)*No,r=Math.max(0,Math.min(No-1,Math.floor(t)));return e.lerpVectors(_0[r],_0[r+1],t-r)}const as=80,Qu=128,S0=4,fp=new Float32Array(as*Qu*S0).fill(NaN),bR=_0.map(i=>{const e=Math.hypot(i.x,i.z);return{y:i.y,cos:i.x/e,sin:i.z/e}});function sm(i,e,t){const r=Math.atan2(t,i)-Io,s=(Math.round(r/b0*as)%as+as)%as,o=xt.clamp(Math.round((e-y0)/4.7*(Qu-1)),0,Qu-1),c=xt.clamp(Math.round(Math.hypot(i,t)*3),0,S0-1),u=(o*as+s)*S0+c;if(!Number.isNaN(fp[u]))return fp[u];const d=y0+o*4.7/(Qu-1),h=s*b0/as,m=Math.cos(h),p=Math.sin(h);let y=1/0,g=0;for(let _=0;_<=No;_+=2){const M=bR[_],b=d-M.y,v=2.3*b*b+(1-m*M.cos-p*M.sin)*c/3*.42;v<y&&(y=v,g=_)}return fp[u]=Mr+g/No*(1-Mr)}const wa=(i,e,t)=>xt.smoothstep(t,i,e),dp={transparent:!0,depthWrite:!1,blending:Xn};function _R(i,e){const t=new ai,r={value:0},s={value:0},o={time:i,px:e,power:r,headLight:s},c=148,u=new Wn(new Float32Array(c*6),3),d=[],h=[];for(let C=0;C<c;C++)d.push(C/(c-1),-1,C/(c-1),1),C>0&&h.push(C*2-2,C*2-1,C*2,C*2-1,C*2+1,C*2);const m=new vt;m.setAttribute("position",u.setUsage(ev)),m.setAttribute("strip",new Ze(d,2)),m.setIndex(h);const p=new cn(m,new Lt({...dp,side:Gn,uniforms:o,vertexShader:`
      attribute vec2 strip;varying vec2 s;
      void main(){s=strip;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
      varying vec2 s;uniform float time,power;
      void main(){
        float age=s.x,v=s.y,edge=abs(v);
        float taper=(1.-smoothstep(.02,1.,age))*(1.-edge*edge);
        float offset=.32*sin(age*11.+time*1.23)*sin(age*3.1416);
        float core=exp(-abs(v-offset)*5.);
        float thread=exp(-abs(v+.34*sin(age*13.+time*.18))*21.);
        float lace=exp(-abs(v-.49*sin(age*16.+.55))*24.);
        float light=.36*exp(-edge*edge*2.4)+.84*core+.63*thread+.48*lace;
        vec3 gold=mix(vec3(1.,.49,.16),vec3(1.,.88,.66),core);
        vec3 pearl=mix(gold,vec3(.99,.965,.90),clamp(core*.62+thread*.42,0.,1.));
        gl_FragColor=vec4(pearl,light*taper*power);
      }
    `}));p.frustumCulled=!1,p.renderOrder=6,t.add(p);const y=406,g=wn(3317),_=new Float32Array(y*4);for(let C=0;C<y;C++)_.set([C/(y-1),g(),g(),g()],4*C);const M=new vt,b=new Wn(new Float32Array(y*3),3);M.setAttribute("position",b.setUsage(ev)),M.setAttribute("grain",new Wn(_,4));const v=new Ri(M,new Lt({...dp,uniforms:o,vertexShader:`attribute vec4 grain;uniform float time,px,power;varying vec3 ink;varying float glow;
      void main(){
        float flicker=.40+.60*pow(.5+.5*sin(time*7.6+grain.y*87.),4.);
        glow=power*flicker*(1.-grain.x)*(.61+.39*grain.z);
        ink=mix(vec3(1.,.57,.20),vec3(1.,.96,.82),grain.z);
        gl_PointSize=max(1.15,px*(.007+.037*grain.z*grain.z+.032*step(.96,grain.z)));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec3 ink;varying float glow;void main(){
        vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;
        gl_FragColor=vec4(ink,glow*exp(-3.8*d));}`}));v.frustumCulled=!1,v.renderOrder=6,t.add(v);const w=new cn(new ta(1,1),new Lt({...dp,uniforms:o,vertexShader:`varying vec2 st;void main(){
      st=uv*2.-1.;vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);
      mv.xy+=position.xy;gl_Position=projectionMatrix*mv;}`,fragmentShader:`varying vec2 st;uniform float time,headLight;void main(){
      float r=length(st),d=dot(st,st);if(r>1.)discard;
      float angle=.35+.10*sin(time*2.1);
      vec2 q=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*st;
      float ray=.70*(exp(-abs(q.x)*155.-abs(q.y)*14.)+exp(-abs(q.y)*188.-abs(q.x)*10.));
      float white=exp(-d*4900.),core=exp(-d*700.);
      float halo=.46*exp(-r*11.)+.53*core;
      vec3 color=mix(vec3(1.,.59,.27),vec3(1.,.985,.94),clamp(ray+white+core*.5,0.,1.));
      gl_FragColor=vec4(color,headLight*(ray+white+halo));}`}));w.frustumCulled=!1,w.renderOrder=7,t.add(w);const T=Array.from({length:c},()=>new Y),A=new Y,L=new Y,E=new Y,I=new Y;function k(C,R){if(t.visible=C>ln-.43&&C<gt+.27,!t.visible)return;Sf(Math.max(ln,Math.min(gt,C)),w.position),s.value=wa(ln-.43,ln-.02,C)*(1-wa(gt-.11,gt+.04,C))*(.95+.08*Math.sin(C*4.6));const N=1-.31*Math.exp(-(((C-7.27)/.33)**2))-.16*wa(7.85,8.53,C);if(r.value=N*wa(ln-.01,ln+.2,C)*(1-wa(gt-.04,gt+.26,C)),p.visible=v.visible=C>ln&&r.value>1e-4,!p.visible)return;I.setFromMatrixColumn(R.matrixWorld,2);const O=wa(mn-.04,mn+.53,C),H=wa(gt-2.25,gt-.08,C),G=xt.lerp(.47,.97,O)*(1-.46*H);for(let W=0;W<c;W++){const K=Math.max(ln,Math.min(gt,C-W/(c-1)*G));Sf(K,T[W])}for(let W=0;W<c;W++){const K=W/(c-1),Q=T[W];A.subVectors(T[Math.max(0,W-1)],T[Math.min(c-1,W+1)]),L.crossVectors(A,I).normalize();const te=wa(-1.1,1.25,Q.x*I.x+Q.z*I.z),se=.15+.85*Math.sin(Math.pow(K,.62)*Math.PI),$=(.052+.168*te)*se*(.49+.51*O)*(1-.58*H);E.copy(Q).addScaledVector(L,-$),u.setXYZ(W*2,E.x,E.y,E.z),E.copy(Q).addScaledVector(L,$),u.setXYZ(W*2+1,E.x,E.y,E.z)}u.needsUpdate=!0;for(let W=0;W<y;W++){const K=W*4,Q=_[K],te=_[K+1],se=_[K+2],$=_[K+3];if(C-Q*G<ln){b.setXYZ(W,0,-30,0);continue}const B=Q*(c-1),J=Math.floor(B);E.lerpVectors(T[J],T[Math.min(c-1,J+1)],B-J);const ie=(.017+.21*Q)*(.29+.76*se)*(1-.52*H);E.x+=ie*Math.sin(te*18.85+C*.36),E.y+=ie*($-.51)*2.22-.047*Q*Q,E.z+=ie*Math.cos($*18.85+C*.4),b.setXYZ(W,E.x,E.y,E.z)}b.needsUpdate=!0}return{group:t,update:k}}const vy=`
  varying vec3 ink;
  varying float lum,star;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r=dot(p,p);
    if(r>1.)discard;
    vec2 q=mat2(.977,.213,-.213,.977)*p;
    float blades=.63*exp(-abs(q.x*q.y)*103.-r*4.8);
    float point=exp(-r*(4.35+146.*star));
    gl_FragColor=vec4(ink,lum*(point+star*(.23*exp(-r*6.6)+blades)));
  }
`;function SR(i,e,t){const r=new ai,s=wn(283624),o={time:i,px:e,releaseAt:{value:ln},impactAt:{value:mn},crownAt:{value:gt}};function c(T,A,L,E){const I=new vt;I.setAttribute("position",new Ze(T,3)),I.setAttribute("grain",new Ze(A,4));const k=new Lt({transparent:!0,depthWrite:!1,blending:Xn,uniforms:o,vertexShader:`
        attribute vec4 grain;
        uniform float time,px,releaseAt,impactAt,crownAt;
        varying vec3 ink;
        varying float lum,star;
        void sparkle(vec3 p,float width){
          if(lum<.003){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
          gl_PointSize=max(1.13,px*width);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        }
      `+L,fragmentShader:vy}),C=new Ri(I,k);return C.frustumCulled=!1,C.renderOrder=E,r.add(C),C}const u=[],d=[];for(let T=0;T<1320;T++)u.push(T%2===0?-1:1,0,0),d.push(T<2?0:s(),s(),s(),s());for(let T=0;T<960;T++)u.push((s()*2-1)*Math.PI,1,0),d.push(s(),s(),s(),s());for(let T=0;T<316;T++)u.push((T%2===0?-1:1)*(.83+1.46*s()),2,1.7*s()),d.push(s(),s(),s(),s());const h=c(u,d,t+`
    void main(){
      vec3 p;
      float bright=pow(.5+.5*sin(time*7.+grain.y*43.),6.);
      float width;
      if(position.y<.5){
        float s=position.x;
        float age=grain.x;
        float lag=age*(.62+.14*grain.z);
        float clock=time-lag;
        float enter=smoothstep(.36,1.98,clock);
        float fall=smoothstep(3.03,releaseAt+.06,clock);
        float spin=clamp((clock-1.73)*1.78,-1.56,4.);
        float breadth=1.62*(1.-fall);
        p.x=s*mix(1.69-.86*sin(3.14159*enter),breadth*cos(spin),enter);
        p.z=s*1.13*sin(spin)*(1.-fall);
        p.y=mix(-2.64,1.059,enter)*(1.-fall)+.255*p.x+.26*p.z;
        float spread=.007+age*(.032+.142*grain.w);
        float flutter=clock*3.7+age*12.;
        p.x+=spread*(sin(grain.y*41.+flutter)+.56*cos(flutter));
        p.y+=spread*(sin(grain.z*19.)+sin(flutter));
        p.z+=spread*cos(grain.w*26.);
        star=1.-step(.00001,age);
        float back=smoothstep(-.91,.56,p.z);
        lum=(.21+.8*grain.w+.47*bright)*(.46+.54*back)*(1.-age);
        lum*=.61+.39*smoothstep(.3,1.2,enter+.5*back);
        lum+=star*(.74+.23*back);
        lum*=smoothstep(.26,.84,clock)*(1.-smoothstep(releaseAt-.20,releaseAt+.18,time));
        ink=mix(vec3(.39,.76,1.),vec3(1.,.71,.41),step(0.,s));
        ink=mix(ink,vec3(1.,.95,.82),.26*bright+.48*star);
        width=mix(.008+.03*grain.z*grain.z+.017*bright,.54,star);
      }else if(position.y<1.5){
        float a=time<(2.99+.11*grain.w)?time-2.24:time-3.07;
        a-=.055+.13*grain.z;
        float age=max(0.,a);
        float impulse=(1.-exp(-age*3.1))*(.17+.42*grain.y);
        vec3 rim=contour(position.x);
        p=rim+vec3(rim.x,rim.y-1.12,0.)*impulse;
        p.z+=.17*p.x+(grain.w-.5)*1.63*impulse;
        p.y-=.23*age*age;
        star=step(.975,grain.x)*bright*.68;
        ink=mix(vec3(.46,.70,1.),vec3(1.,.86,.65),grain.y);
        lum=(.12+.7*bright+.25*grain.w)*smoothstep(0.,.092,a)*(1.-smoothstep(.19,.69,a));
        width=.014+.022*grain.z+.135*star;
      }else{
        float t=clamp((time-1.95*grain.x+.5)/(2.46+.61*grain.y),0.,1.);
        float u=t*t*(3.-2.*t);
        float front=position.z/1.7;
        float curl=.32*sin(6.28*u+grain.w)*sign(position.x);
        p.x=mix(position.x,.23*position.x,u)+curl;
        p.y=mix(-3.49+grain.y*2.28,.56+grain.w,u);
        p.z=position.z;
        star=step(.925,grain.z)*bright*.71;
        lum=smoothstep(.0,.27,t)*(1.-smoothstep(.57,1.,t))*(.096+.34*bright+.24*star);
        width=.013+.053*grain.y*grain.y+.186*star+.126*pow(front,12.);
        ink=mix(vec3(.39,.63,1.),vec3(1.,.74,.46),grain.w);
      }
      sparkle(p,width);
    }
  `,6);h.position.copy(Na);const m=[],p=[];for(let T=0;T<415;T++){const A=s()*Math.PI*2,L=.3+s()*1.51;m.push(L*Math.cos(A),.42+1.98*s()**1.61,L*Math.sin(A)),p.push(s(),s(),s(),s())}const y=c(m,p,`
    void main(){
      float age=time-impactAt-.107*grain.x;
      float t=max(0.,age);
      vec3 p=vec3(position.x*t*(1.-.39*t),position.y*t-3.46*t*t,position.z*t);
      float w=.5+.5*sin(time*9.+grain.y*18.);
      star=step(.953,grain.y)*w;
      ink=mix(vec3(.38,.81,1.),vec3(1.,.78,.44),grain.z);
      lum=smoothstep(0.,.045,t)*(1.-smoothstep(.14,.69,t))*smoothstep(-.023,.021,p.y)*(.29+.68*w);
      sparkle(p,.012+.038*grain.w+.21*star);
    }
  `,6);y.position.copy(sc);const g=[],_=[],M=new Y,b=10320;for(let T=0;T<b;T++){const A=xt.lerp(ln,gt,(T+s())/b);Sf(A,M),g.push(M.x,M.y,M.z),_.push(A,s(),s(),s())}const v=c(g,_,`
    void main(){
      float at=grain.x;
      float age=time-at;
      float vanish=smoothstep(crownAt-1.47,crownAt,at);
      float hero=exp(-pow(abs((at-7.21)/.49),2.));
      float guard=(1.-.49*hero)*(1.-.52*vanish);
      float flicker=.5+.5*sin(63.*grain.z+time*9.42);
      float twinkle=pow(flicker,6.);
      float spread=grain.y;
      float side=step(.46,grain.w)*2.-1.;
      float delay=side>0.?.084:.166;
      delay*=guard*(.35+.65*smoothstep(impactAt-.02,impactAt+.43,time));
      float lead=age+delay;
      vec3 p=position;
      float size;
      if(grain.y<.43){
        float offset=sin(12.*at+side*1.46+lead*6.2);
        float level=smoothstep(releaseAt,releaseAt+.27,at)*guard;
        float dust=(.013+.053*abs(lead))*grain.z;
        p.x+=level*(.062*offset+cos(grain.w*174.)*dust);
        p.y+=level*(side*.066+.075*cos(at*10.+side*1.39)+sin(grain.z*172.)*dust);
        p.z+=level*(.092*sin(at*8.+side*2.49)+dust*grain.w);
        float beam=exp(-pow(abs(lead/.027),2.));
        star=step(.955,grain.z)*beam;
        float tail=smoothstep(-.035,.011,lead)*(1.-smoothstep(.01,.216,lead));
        lum=(.19+.67*grain.w+.21*flicker)*tail+.83*beam;
        lum*=.45+.42*guard;
        size=.008+.022*grain.z+.012*beam+.161*star;
        ink=mix(vec3(1.,.52,.16),vec3(.61,.88,1.),step(0.,side));
        ink=mix(ink,vec3(1.,.89,.65),.51*beam);
      }else{
        float interval=.63+.81*grain.w;
        float t=clamp(age/interval,0.,1.);
        float whoosh=(1.-exp(-5.*t))*guard;
        float a=grain.z*62.+.96*age;
        float radius=(.048+.35*pow(grain.y,4.))*whoosh;
        p.x+=radius*cos(a);
        p.z+=radius*sin(a);
        p.y+=radius*(.62+sin(a*1.27))-.23*t*t;
        float flight=smoothstep(.01,.094,age)*(1.-smoothstep(.09,1.,t));
        star=step(.925,grain.w)*twinkle*flight;
        lum=flight*(.116+.84*twinkle)*(.46+.60*grain.y);
        size=.008+.018*grain.w+.014*twinkle+.119*star;
        ink=mix(vec3(1.,.46,.10),vec3(1.,.91,.64),grain.z);
        ink=mix(ink,vec3(.47,.88,1.),step(.83,grain.y)*.71);
      }
      lum*=smoothstep(releaseAt,releaseAt+.17,time)*(1.-smoothstep(crownAt-.02,crownAt+.56,time));
      sparkle(p,size*guard);
    }
  `,6);function w(T){if(h.visible=T>.24&&T<ln+.2,y.visible=T>mn-.04&&T<mn+.92,v.visible=T>ln-.01&&T<gt+.57,v.visible){const A=b/(gt-ln),L=Math.max(0,Math.floor((T-ln-1.45)*A)),E=Math.min(b,Math.ceil((T-ln+.25)*A));v.geometry.setDrawRange(L,E-L)}}return{group:r,update:w}}function MR(i,e){const t=wn(26124),r=[],s=[],o=new Y(0,1,0),c=(g,_,M)=>new Y(g,_,M).applyAxisAngle(o,-Io-.12),u=c(-.018,.036,e.radius+.024).add(e.position);for(let g=0;g<312;g++)r.push(t()-.5,t()-.5,t()-.5),s.push(g/312,t(),t());const d=new vt;d.setAttribute("position",new Ze(r,3)),d.setAttribute("seed",new Ze(s,3));const h=new Lt({transparent:!0,depthWrite:!1,blending:Xn,uniforms:{uTime:i.uTime,uPixel:i.uPixel,start:{value:fc},end:{value:u},from:{value:c(1.66,1.84,.72)},to:{value:c(1.8,-.93,1.64)}},vertexShader:`
      attribute vec3 seed;
      uniform float uTime,uPixel;
      uniform vec3 start,end,from,to;
      varying vec3 ink;
      varying float lum,star;
      void main(){
        float t=uTime-14.06,lag=seed.x;
        float v=smoothstep(.0,1.50,t-lag*.62),b=1.-v;
        vec3 a=b*b*b*start+3.*b*b*v*from+3.*b*v*v*to+v*v*v*end;
        a+=position*(.015+.31*lag)*(.3+.7*sin(3.14159*v));
        float sparkle=pow(.5+.5*cos(seed.y*47.+t*8.),4.);
        star=1.-step(.001,lag);
        float stop=smoothstep(1.41,1.56,t)*(1.-smoothstep(1.56,1.97,t));
        ink=mix(vec3(.44,.79,1.),vec3(1.,.735,.34),.31+.57*v);
        ink=mix(ink,vec3(1.,.95,.81),star*.68);
        lum=(star+.13+.41*sparkle+.24*seed.z)*(1.-lag)*smoothstep(.07,.37,t-.6*lag);
        lum*=(1.-smoothstep(1.43,2.06,t))*(1.-.77*v*v*v*v)+star*stop*.88;
        float width=mix(.011+.022*seed.z+.038*sparkle,.49+.31*stop,star);
        gl_PointSize=max(1.,uPixel*width);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(a,1.);
      }`,fragmentShader:vy}),m=new Ri(d,h);m.frustumCulled=!1,m.renderOrder=7,m.visible=!1;let p=!1;function y(g,_){g>=Ki&&_&&(p=!0),m.visible=!p&&g>14.06&&g<16.13}return{object:m,update:y}}const om={transparent:!0,depthWrite:!1,blending:Xn},lm=`
  float writingAt(float t){
    return 1.-pow(1.-clamp((t-.018)/1.52,0.,1.),1.80);
  }
  vec3 contour(float a) {
    float sn=sin(a);
    float h=(13.*cos(a)-5.*cos(2.*a)-2.*cos(3.*a)-cos(4.*a))/16.;
    return vec3(1.27*sn*sn*sn,(h+1.0625)*1.18,0.);
  }
`,wR=`
  attribute vec4 grain;
  attribute float angle;
  uniform float time, px, releaseAt, cloud;
  varying vec3 ink;
  varying float energy, flare;
  ${lm}
  float beat(float t) {
    float a=(t-2.24)/.135,b=(t-3.07)/.12;
    return exp(-a*a)+.54*exp(-b*b);
  }
  void main(){
    float arc=abs(angle)/3.141593;
    float advance=writingAt(time);
    float etched=smoothstep(arc-.052,arc+.035,advance);
    float settle=smoothstep(.02,.37,advance-arc+.05);
    float nearTip=(arc-advance)/.069;
    float chase=exp(-nearTip*nearTip)*(1.-smoothstep(1.40,1.72,time));
    float shell=grain.z, height=position.y/2.21;
    float turn=mix(-.155,.145,smoothstep(.9,3.06,time))-.11*smoothstep(3.06,4.22,time);
    float beatAt=beat(time-.085*shell);
    vec3 rim=contour(angle);
    vec3 p=mix(rim,position,.42+.58*settle);
    // Inner clouds first follow the two writing tips, then settle behind the rim.
    p.x+=(1.-settle)*(grain.x-.5)*(.09+.17*(1.-shell));
    p.y+=(1.-settle)*(grain.w-.5)*(.10+.19*(1.-shell));
    p.z+=(1.-settle)*sin(angle*4.+grain.y*6.283)*.12;
    p.x*=1.+.055*beatAt; p.y*=1.+.044*beatAt;
    p.x+=.017*sin(position.y*4.+time*2.2+grain.x*7.)*(1.-shell);
    p.z+=height*.047*sin(position.y*4.+time*2.1);
    p.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p.xz;
    float dissolve=smoothstep(releaseAt+.02,releaseAt+1.07,time);
    p.x+=dissolve*(grain.y-.52)*.75*height;
    p.y+=dissolve*(.24+.63*grain.w)*height;
    p.z+=dissolve*.22*sin(grain.y*34.);

    float focus=smoothstep(-.30,.23,p.z);
    ink=mix(vec3(.47,.71,1.),vec3(.94,.74,.91),grain.x*.78+.18*focus);
    ink=mix(ink,vec3(1.,.91,.79),.30*shell+.43*pow(grain.w,5.)+.24*chase);
    flare=pow(.5+.5*sin(time*4.2+grain.x*63.),17.)*step(.952,grain.w);
    float build=etched*mix(settle*.80+.20,1.,shell)*smoothstep(.065,.23,time);
    float depthLight=mix(.73,1.09,focus);
    energy=build*(1.-dissolve)*(.24+grain.y*.57+.42*flare)*mix(.48,1.,shell);
    energy*=depthLight*(1.+.53*beatAt+.87*chase);
    ink=mix(ink,vec3(1.,.845,.69),.49*beatAt*shell);
    energy*=mix(1.,smoothstep(.23,.63,time),cloud);
    float size=.0075+.012*grain.x+.015*grain.y*grain.y+.072*flare;
    gl_PointSize=max(1.,px*mix(size,.096+.184*grain.x,cloud));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
`;function ER(i,e){const t=wn(84031),r=[],s=[],o=[],c=[],u=[],d=[];for(let m=0;m<8800;m++){const p=(t()*2-1)*Math.PI,y=m<3350,g=m<6200,_=2*t()-1;let M=y?1+(t()+t()+t()-1.5)*(.012+.048*t()):Math.sqrt(g?1-_*_:t());m>=6200&&m<7480&&(M=.56+.32*Math.cos(p*2+Math.floor(t()*4)*.43)+.046*t());const b=(13*Math.cos(p)-5*Math.cos(2*p)-2*Math.cos(3*p)-Math.cos(4*p))/16,v=1.27*Math.sin(p)**3*M+(t()+t()-1)*.022,w=(b*M+1.0625)*1.18+(t()-.5)*.023,T=_*(y?.05:.44)*(1-.54*Math.abs(b)),A=[t(),t(),y?1:0,t()];r.push(v,w,T),s.push(...A),o.push(p),!y&&m%7===0&&(c.push(v,w,T),u.push(...A),d.push(p))}const h=new ai;h.position.copy(Na);for(const m of[!0,!1]){const p=new vt;p.setAttribute("position",new Ze(m?c:r,3)),p.setAttribute("grain",new Ze(m?u:s,4)),p.setAttribute("angle",new Ze(m?d:o,1));const y=new Lt({...om,uniforms:{time:i,px:e,releaseAt:{value:ln},cloud:{value:Number(m)}},vertexShader:wR,fragmentShader:m?`varying vec3 ink;varying float energy;
         void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;
           gl_FragColor=vec4(ink,energy*.24*(exp(-4.2*d)-.015));}`:`varying vec3 ink;varying float energy,flare;
         void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;
           float rays=exp(-abs(q.x*q.y)*74.-d*3.6);
           gl_FragColor=vec4(ink,energy*(exp(-4.4*d)+.4*flare*rays));}`}),g=new Ri(p,y);g.renderOrder=m?3:4,h.add(g)}return h}function TR(i,e){const r=wn(2273),s=[],o=[];for(let h=0;h<910;h++)s.push(h<2?0:r(),r(),r(),r()),o.push(h%2===0?-1:1);const c=new vt;c.setAttribute("position",new Ze(new Float32Array(910*3),3)),c.setAttribute("grain",new Ze(s,4)),c.setAttribute("sideSign",new Ze(o,1));const u=new Lt({...om,uniforms:{time:i,px:e},vertexShader:`
    attribute vec4 grain;attribute float sideSign;uniform float time,px;
    varying float lumen,glint;varying vec3 ink;
    ${lm}
    void main(){
      float lag=grain.x*.37,clock=max(0.,time-lag);
      float f=writingAt(clock);
      vec3 p=contour(sideSign*f*3.141593);
      float inrush=1.-smoothstep(0.,.24,clock);
      p+=inrush*vec3(-.11,.085,.19);
      float extent=grain.x*(.024+.129*grain.x);
      p.x+=.066*grain.x*sin(lag*21.+time*4.6)*sideSign;
      p.y+=.061*grain.x*cos(lag*21.+time*4.6);
      p+=vec3(sin(grain.w*37.+time),cos(grain.y*39.-time*2.),sin(grain.z*52.))*extent;
      float turn=-.155+.045*smoothstep(.70,1.58,clock);
      p.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p.xz;
      float head=1.-smoothstep(.00,.14,grain.x);
      glint=step(grain.x,.00001);
      float leaderVisible=mix(1.,smoothstep(.025,.17,time),step(.0,sideSign));
      lumen=leaderVisible*(.38+.61*grain.z+.33*head)*(.10+.9*pow(1.-grain.x,1.3));
      lumen*=mix(smoothstep(lag+.025,lag+.15,time),1.,glint)*(1.-smoothstep(1.53,1.78,time));
      ink=mix(vec3(.42,.73,1.),vec3(1.,.87,.64),.14+.68*head+.20*grain.w);
      gl_PointSize=max(1.,px*mix(.009+.031*grain.z*grain.z+.028*head,.69,glint));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    varying float lumen,glint;varying vec3 ink;
    void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;
      vec2 s=mat2(.984,.178,-.178,.984)*q;
      float rays=exp(-abs(s.x)*84.-abs(s.y)*4.)+exp(-abs(s.y)*96.-abs(s.x)*5.);
      float stamp=exp(-r*680.)+.35*exp(-r*14.)+.80*rays;
      gl_FragColor=vec4(ink,lumen*mix(exp(-4.*r),stamp,glint));
    }`}),d=new Ri(c,u);return d.position.copy(Na),d.frustumCulled=!1,d.renderOrder=6,d}function AR(i,e){const t=wn(22819),r=[],s=[];for(let d=0;d<62;d++)r.push((t()-.5)*6,(t()-.36)*5,1+2.8*t()),s.push(t(),t(),t());const o=new vt;o.setAttribute("position",new Ze(r,3)),o.setAttribute("seed",new Ze(s,3));const c=new Lt({...om,uniforms:{time:i,px:e},vertexShader:`
    attribute vec3 seed;uniform float time,px;varying float power,sharp;
    void main(){
      vec3 p=position;float depth=clamp((p.z-1.)/2.8,0.,1.);
      float drift=1.-exp(-time*1.22);
      p.x+=drift*(.19+.85*depth);p.y+=drift*(.13+.49*depth);
      p.x+=.037*sin(time+seed.y*13.);
      power=(.10+.61*seed.y*seed.y)*(.34+.66*pow(.5+.5*cos(seed.x*36.+time*2.6),2.));
      power*=1.-smoothstep(.82,2.43,time);
      sharp=1.-depth*depth;
      gl_PointSize=max(1.,px*(.025+.082*depth+.145*pow(seed.z,5.)));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`varying float power,sharp;void main(){
      vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.)discard;
      float light=.36*exp(-4.*d)+sharp*exp(-d*34.);
      gl_FragColor=vec4(.85,.81,1.,power*light);}`}),u=new Ri(o,c);return u.renderOrder=5,u}function CR(){const i=new ai,e={value:0},t={value:100},r=ER(e,t),s=TR(e,t),o=AR(e,t),c=_R(e,t),u=SR(e,t,lm);i.add(r,s,o,c.group,u.group);function d(h,m,p){e.value=h,t.value=m,r.visible=h<ln+1.09,s.visible=h<1.8,o.visible=h<2.44,c.update(h,p),u.update(h)}return{group:i,update:d}}const Hu=[gt+.58,gt+1.01,gt+1.64];function RR(i){const e=new ai,t=wn(36419),r=[],s=[],o=[];let c=0;for(let p=0;p<3;p++){p===2&&(c=s.length/4);const y=[119,135,60][p],g=t()*6.28;for(let _=0;_<y;_++){const M=g+_*2.399963+t()*.092,b=2*(_+.5)/y-1,v=Math.sqrt(1-b*b),w=_%4===0,T=_%13===0,A=(.82+t()*.27)*(w?.58:1)*v,L=Math.cos(M)*A,E=Math.sin(M)*A,I=(1.05+t()*.59)*(p===1?1.13:p===2?.8:1.16),k=t(),C=t(),R=p===1?39:32;for(let N=0;N<=R;N++){const O=N===0?0:((N-.47+t()*.9)/R)**1.36;r.push(L,E,b),s.push(p,O,I,k),o.push(C,t(),T?1:0,w?1:0)}}for(let _=0;_<144;_++)r.push(0,0,0),s.push(p,_/144,-1,t()),o.push(t(),t(),0,0);r.push(0,0,0),s.push(p,0,-2,0),o.push(0,0,0,0)}const u=new vt;u.setAttribute("position",new Ze(r,3)),u.setAttribute("timing",new Ze(s,4)),u.setAttribute("pigment",new Ze(o,4));const d=new Lt({transparent:!0,depthWrite:!1,blending:Xn,uniforms:{...i,cues:{value:new Y(...Hu)},distant:{value:0},pxRatio:{value:window.devicePixelRatio>1?1.25:1}},vertexShader:`
      attribute vec4 timing,pigment;
      uniform vec2 view,bursts[3],star;
      uniform vec3 cues;
      uniform float now,pxRatio,distant;
      varying vec3 tint;
      varying float glow,spark;
      void main(){
        int id=int(timing.x);
        vec2 origin=bursts[id];
        float age=now-cues[id],lag=timing.y,life=timing.z,seed=timing.w;
        float extent=min(view.x,view.y);
        float gain=pxRatio*clamp(extent/385.,.92,1.85);
        float r=(id==0?.206:id==1?.212:.123)*extent*(1.-.39*distant);
        vec2 p=origin;
        float size=1.;
        float tip=1.-step(.0001,lag);
        vec3 pearl=vec3(1.,.944,.80);
        vec3 honey=vec3(1.,.557,.20);
        spark=0.;
        glow=0.;
        tint=pearl;
        if(life< -1.5){
          size=(id==2?.153:.233)*extent*pxRatio;
          spark=.74;
          glow=.83*smoothstep(-.045,.004,age)*(1.-smoothstep(.018,.27,age));
        }else if(life<0.){
          float fly=(age+.464-.19*lag)/.464;
          float v=clamp(fly,0.,1.);
          vec2 from=star;
          p=mix(from,origin,v);
          p.y-=sin(v*3.14159)*.073*extent/view.y;
          p+=vec2(sin(36.*seed),cos(29.*seed))*lag*lag*6.2/view;
          glow=smoothstep(.0,.23,fly)*(1.-smoothstep(.94,1.08,fly))*(.33+.66*seed)*(1.-lag);
          size=mix(1.6+1.78*seed,13.,tip)*gain;
          spark=tip;
          tint=mix(honey,pearl,1.-lag);
        }else{
          float a=age-.046*seed;
          float t=max(0.,a-lag*(id==1?.56:.54));
          // Launch and flash above have independent timing. Only skip the
          // trail calculation when its rise or fade makes the glow zero.
          if(t==0. || a>=life){
            gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;
          }
          float fade=1.-smoothstep(life*.48,life,a);
          float gravity=(id==1?.283:.168)*t*t;
          float distance=(1.-exp(-t*(2.52+.47*seed)))*(1.+position.z*.089);
          vec2 local=position.xy*distance;
          local.y+=gravity;
          local.x+=.075*t*t+.021*sin(t*5.+seed*13.)*t;
          local+=vec2(cos(pigment.y*29.),sin(pigment.y*18.))*(.004+.022*t)*lag;
          p+=local*r/view;
          float sparkle=.5+.5*sin(18.*a+seed*267.+pigment.y*5.);
          float strobe=mix(.82+.18*sparkle,.27+.82*sparkle*sparkle,smoothstep(.38,.98,a));
          float tail=(1.-lag*.84)*(.42+.61*pigment.y);
          glow=smoothstep(0.,.078,t)*fade*strobe*(tail*.52+tip*.95);
          glow*=.48+.52*smoothstep(.023,.255,t);
          spark=pigment.z*tip*(.36+.62*sparkle);
          size=(tip*(2.86+9.*spark)+1.68+pigment.y*1.19)*gain;
          size*=id==2?.77:1.;
          vec3 hue=id==0?mix(honey,vec3(1.,.79,.46),seed):
            id==1?mix(vec3(1.,.205,.39),vec3(1.,.65,.51),pigment.x):
              mix(vec3(.30,.75,1.),vec3(.76,.55,1.),seed);
          vec3 core=id==1?vec3(1.,.75,.34):vec3(.72,.81,1.);
          hue=mix(hue,core,pigment.w*.86);
          tint=mix(hue,pearl,.32*tip+.58*(1.-smoothstep(.08,.33,t)));
        }
        if(distant>0.){
          glow*=life<0. ? 0. : .53;
          size*=.79;
          tint=mix(tint,pearl,.35);
        }
        if(view.x>=view.y && id==0)glow*=1.-smoothstep(.39,.463,p.y);
        if(glow<.002)p=vec2(-1.);
        gl_PointSize=max(1.,size);
        gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,.997,1.);
      }
    `,fragmentShader:`
      varying vec3 tint;
      varying float glow,spark;
      void main(){
        vec2 p=2.*gl_PointCoord-1.;
        float d=dot(p,p);if(d>1.)discard;
        float rays=exp(-abs(p.x*p.y)*134.-d*6.);
        float shape=exp(-d*(4.7+spark*61.))+.38*spark*rays+.21*spark*exp(-d*5.4);
        gl_FragColor=vec4(tint,glow*shape);
      }
    `}),h=new Ri(u,d);h.frustumCulled=!1,h.renderOrder=-15,e.add(h);function m(p,y,g,_){const M=i.bursts.value,b=i.dream.value,v=p-(gt+15.8),w=v%41,T=w>=18.4,A=T?w-18.4:w,L=v>=0&&A<1.42;if(e.visible=p===0||!_&&(p>gt+.055&&p<Hu[2]+1.42||L),!e.visible){b.set(0,0,0);return}if(d.uniforms.distant.value=L?1:0,d.uniforms.cues.value.z=L?p-A:Hu[2],u.setDrawRange(L?c:0,1/0),L){M[2].set(T?.155:.845,g>=y?T?.39:.31:T?.26:.36),b.set(0,0,.14*Math.exp(-((A/.32)**2)));return}g>=y?(M[0].set(.209,.264),M[1].set(.784,.318),M[2].set(.143,.407)):(M[0].set(.238,.224),M[1].set(.723,.413),M[2].set(.861,Math.max(.244,86/g+.119)));for(let E=0;E<3;E++){const I=p-Hu[E];b.setComponent(E,(E===2?.61:1)*xt.smoothstep(I,-.03,.059)*(.68*Math.exp(-((I/.178)**2))+.41*Math.exp(-((I/.64)**2))))}}return{group:e,update:m}}const PR=[[[-.23,.075],[-.05,.159],[.067,.193],[.154,.192],[.109,.216],[.188,.237],[.294,.261],[.492,.337],[.698,.285],[.923,.175],[.809,.204],[.82,.18],[.933,.141],[1.23,.042]],[[-.21,.57],[.023,.659],[.195,.618],[.279,.59],[.198,.587],[.127,.597],[.217,.558],[.526,.531],[.75,.462],[.835,.431],[.97,.351],[.902,.362],[.848,.394],[.956,.367],[1.24,.28]]];function LR(){const i=[],e=[],t=[],r=[-.28,-.068,.04,.14,.25,.4,.58,.78,1];let s=0;PR.forEach((c,u)=>{for(let h=0;h<=560;h++){const m=h/560,p=(c.length-1)*m,y=Math.min(c.length-2,Math.floor(p)),g=p-y,_=E=>c[xt.clamp(y+E,0,c.length-1)],[M,b,v,w]=[_(-1),_(0),_(1),_(2)],T=E=>.5*(2*b[E]+(v[E]-M[E])*g+(2*M[E]-5*b[E]+4*v[E]-w[E])*g*g+(-M[E]+3*b[E]-3*v[E]+w[E])*g*g*g),A=T(0),L=T(1);for(const E of r)i.push(A,L,u),e.push(m,E);if(h>0)for(let E=0;E<r.length-1;E++){const I=s-r.length+E;t.push(I,s+E,s+E+1,I,s+E+1,I+1)}s+=r.length}});const o=new vt;return o.setAttribute("position",new Ze(i,3)),o.setAttribute("uv",new Ze(e,2)),o.setIndex(t),o}const hp={transparent:!0,depthWrite:!1,blending:r3,blendSrc:Rl,blendDst:Rl,blendSrcAlpha:Rl,blendDstAlpha:Rl},oc=`
  uniform float now,scale,quiet,heart,strike,reveal,glory,water,parallax;
  uniform vec2 view,center,star,guide;
  uniform vec3 uNeedleFoot;
  float sq(float x){return x*x;}
  float flash(float v,float a,float w){return exp(-sq((v-a)/w));}
  float echo(float t){return flash(t,2.24,.189)+.81*flash(t,3.07,.168);}
  vec4 glass(vec3 level){return vec4(level,.66*max(level.x,max(level.y,level.z)));}
`,IR=oc+`
  varying vec4 aura;
  varying vec3 color;
  void main(){
    float u=uv.x,h=uv.y,layer=position.z;
    float k=layer*3.4;
    float x=position.x,side=abs(x-.5)*2.;
    float flowing=.62*now+1.24*sin(.21*now+k);
    float wave=echo(now-.036-.245*side);
    float waviness=sin(25.*u-flowing+k+sin(9.*u+now*.25));
    float drift=sin(u*13.+flowing*.77+k);
    float lace=.66*sin(u*67.+waviness+now*.68)+.34*sin(128.*u-flowing+.4*drift);
    vec2 base=position.xy;
    base.x=mix(base.x,1.29*u-.14,.26);
    float travel=smoothstep(3.8,6.65,now)-.36*smoothstep(8.35,10.81,now);
    base.x+=.027*drift+.008*waviness+.0028*lace+parallax*(1.33-.47*layer);
    base.y+=.032*drift+.009*waviness+.003*lace;
    base.y+=mix(.216,.074,layer)*travel+.022*sin(now*.43+k+u*6.1);
    base.y-=wave*(.017+.009*drift)+.029*strike+.037*glory;
    base.y+=.055*(1.-smoothstep(0.,2.2,now));
    float blade=.7+.17*sin(11.*u+now*.63)+.19*waviness+.11*lace;
    float lengthY=(.36-.063*layer)*(.92+.45*wave+.23*strike)*blade;
    float lean=(.29-.47*x)+.063*drift+.093*layer;
    vec2 point=base+vec2(lengthY*h*lean*(view.y/view.x)+h*h*.036*drift,-lengthY*h);
    float sideLight=mix(.21+.65*smoothstep(.04,.85,side),.71+.23*side,heart*.81);
    float gap=distance((base-center)*vec2(view.x/view.y,1.),vec2(0.));
    float openSky=mix(.46,1.,smoothstep(.07,.245,gap));
    float arrive=(.085+.915*smoothstep(.01,1.42,now-.22*side));
    float level=arrive*(.46+.078*heart+.21*strike+.18*glory+.54*wave);
    level*=mix(1.,1.19,smoothstep(5.11,6.66,now)-smoothstep(8.55,10.6,now));
    level*=mix(1.,1.055+.115*sin(now*.32+1.7*k),reveal)+.062*sin(.78*now+k);
    level*=sideLight*(.73+.26*drift+.145*lace+.15*waviness)*mix(1.,openSky,heart)*quiet;
    float blue=.43+.36*sin(9.*u+1.98*layer+now*.87)+.19*drift;
    vec3 green=mix(vec3(.075,.98,.76),vec3(.16,.67,1.),blue);
    float violet=clamp(.17+.25*layer+.30*drift+.28*heart-.28*strike,0.,.85);
    color=mix(green,vec3(.80,.41,1.),violet);
    color=mix(color,mix(vec3(.21,.71,.92),uNeedleFoot,.81),.44*reveal);
    color+=vec3(.168,.075,.158)*wave;
    aura=vec4(u,h,level,k);
    gl_Position=vec4(point.x*2.-1.,1.-point.y*2.,.999,1.);
  }
`,NR=oc+`
  varying vec4 aura;
  varying vec3 color;
  void main(){
    float u=aura.x,h=aura.y;
    float v=u*294.+sin(108.*u-now*.58)+3.5*sin(u*31.+now*.42);
    float rays=.79+.14*sin(v)+.093*sin(3.4*v+1.1)+.056*sin(6.76*v);
    float beam=.77+.23*sin(118.*u+1.6*sin(u*46.-now*.72)+aura.w-now);
    float anchor=exp(-sq((h-.034)*12.2));
    float silk=smoothstep(-.085,.097,h)*exp(-max(0.,h)*3.17)*(1.-smoothstep(.52,1.,h));
    float strand=.32*anchor+silk*(.47+.54*beam);
    float fog=.17*exp(-sq((h-.126)*3.15))*smoothstep(-.28,-.1,h);
    // Foreshortened strands fade at the tangent; a return fold has no hard seam.
    float aspect=abs(dFdx(u))*view.x;
    float edge=.94/(1.+1.21*aspect*aspect);
    float glow=aura.z*(fog+strand*rays)*edge;
    vec3 tint=mix(color,vec3(.55,.40,1.),.81*smoothstep(.05,.72,h));
    gl_FragColor=glass(tint*glow);
  }
`,DR=oc+`
  varying vec2 screen;
  uniform vec3 dream;
  uniform vec2 bursts[3];
  float hash(vec2 p){
    vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
  }
  float noise(vec2 p){
    vec2 ip=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(ip),hash(ip+vec2(1.,0.)),f.x),mix(hash(ip+vec2(0.,1.)),hash(ip+vec2(1.)),f.x),f.y);
  }
  float halo(vec2 p,vec2 r){return exp(-dot(p/r,p/r));}
  vec3 atmosphere(vec2 s,vec2 ratio,float w,float depth,float wet){
    vec2 q=(s-center)*ratio;
    float edge=abs(s.x-.5)*2.;
    float lift=echo(now-.12*length(q));
    vec2 p=vec2((s.x-parallax)*1.78+s.y*.8,s.y*3.35)+vec2(w*.38,w*.24);
    float tide=noise(p+vec2(.35*sin(p.y+w),w*.12));
    float cloud=tide*.66+.34*noise(p*3.36+vec2(w,.43*tide));
    float haze=.32+.9*cloud;
    vec3 bluer=mix(vec3(.091,.087,.34),vec3(.091,.37,.48),tide);
    vec3 dusk=mix(vec3(.46,.119,.343),bluer,.25+.64*cloud);
    float y=.41+.14*sin(w+1.9*s.x)+.021*edge;
    float soft=halo(s-vec2(.73-.40*sin(w),y),vec2(.72,.31));
    vec3 light=dusk*(.058+.15*soft)*haze;
    float passage=smoothstep(4.04,5.68,now)*(1.-smoothstep(8.88,10.95,now));
    if(passage>0.){
      vec2 behind=mix(star,vec2(.5,water),.32);
      float treeHeight=max(.18,(water-star.y)*ratio.y);
      vec2 air=(s-behind)*ratio/treeHeight;
      float breath=halo(air,vec2(.356,.565));
      float rim=halo(air+vec2(.089,.132),vec2(.19,.296));
      light+=mix(vec3(.238,.39,.73),vec3(.16,.61,.69),cloud)*passage*breath*haze*.382;
      light+=vec3(.275,.50,.632)*rim*passage*(.086+.103*cloud);
    }
    if(heart!=0.)light+=vec3(.22,.075,.31)*halo(q,vec2(.58,.44))*heart*(.29+.42*lift);
    if(heart!=0.||lift!=0.)light+=vec3(.94,.61,.86)*halo(q,vec2(.22,.152))*(.053*heart+.122*lift);
    light+=vec3(.13,.72,.72)*halo(s-vec2(.40+.32*sin(w*1.7),.62-.13*reveal),vec2(.68,.19))
        *haze*(.054+.14*strike+.04*reveal);
    light+=vec3(.23,.48,.86)*halo(s-vec2(-.06,.22),vec2(.37,.26))*(.07+.24*lift);
    if(scale!=0.)light+=vec3(1.,.51,.22)*halo((s-guide)*ratio,vec2(.31,.22))*scale;
    light+=vec3(1.,.62,.39)*halo((s-star)*ratio,vec2(.45,.27))*(.17*glory+.041*reveal);
    if(depth>-.13&&wet>0.){
      float shelf=exp(-sq((depth+.057)*15.))*haze;
      light+=mix(vec3(.46,.25,.49),vec3(.21,.67,.76),tide)*wet*shelf*(.055+.053*edge);
    }
    return light;
  }
  void main(){
    vec2 s=screen;
    vec2 ratio=view/min(view.x,view.y);
    float w=now*.14;
    // The waterline moves with the camera. Only the transition band needs
    // both noise fields once the lake has fully arrived.
    float depth=s.y-water;
    float wet=smoothstep(4.47,5.56,now);
    float lakeMix=wet*smoothstep(-.052,.034,depth);
    vec3 light=vec3(0.);
    if(lakeMix<1.)light=atmosphere(s,ratio,w,depth,wet);
    vec3 shine=vec3(0.);
    for(int i=0;i<3;i++){
      vec3 c=i==0?vec3(1.,.52,.23):i==1?vec3(1.,.36,.65):vec3(.44,.85,1.);
      vec2 a=bursts[i];
      float weight=dream[i];
      if(weight==0.)continue;
      if(lakeMix<1.)light+=c*weight*halo((s-a)*ratio,vec2(.24,.20))*.255;
      if(lakeMix>0.)shine+=c*weight*exp(-sq((s.x-a.x)*9.4));
    }
    if(lakeMix>0.){
      float chop=noise(vec2(s.x*8.8+now*.37,depth*186.-now*1.73));
      float detail=noise(vec2(s.x*37.-now*.51,depth*461.+now*2.7));
      float shimmer=pow(max(0.,.7*chop+.3*detail),4.);
      float pos=s.x+.105*(chop-.5)+.014*sin(depth*187.+w);
      vec3 lake=mix(vec3(.116,.5,.65),vec3(.39,.22,.63),.5+.45*sin(13.*pos+now*.62));
      lake*=.042+.36*shimmer;
      lake+=shine*(.067+1.57*shimmer);
      lake+=vec3(.84,.53,.26)*exp(-sq(11.*(pos-.5)))*(.28+glory)*(.021+.44*shimmer)*reveal;
      light=mix(light,lake*exp(-max(0.,depth)*4.3),lakeMix);
    }
    light*=quiet*(.16+.84*smoothstep(.01,1.24,now));
    light+=(hash(gl_FragCoord.xy)-.5)*.0037;
    gl_FragColor=glass(max(vec3(0.),light));
  }
`;function FR(i){const e=new ai,t={now:{value:0},view:{value:new Xe},center:{value:new Xe},star:{value:new Xe},parallax:{value:0},heart:{value:0},strike:{value:0},glory:{value:0},water:{value:1},quiet:{value:1},reveal:{value:0},guide:{value:new Xe},scale:{value:0},uNeedleFoot:i.uNeedleFoot,dream:{value:new Y},bursts:{value:[new Xe,new Xe,new Xe]}},r=new cn(new ta(2,2),new Lt({...hp,uniforms:t,fragmentShader:DR,vertexShader:"varying vec2 screen;void main(){screen=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,.999,1.);}"}));r.renderOrder=-21,r.frustumCulled=!1;const s=new cn(LR(),new Lt({...hp,uniforms:t,side:Gn,forceSinglePass:!0,vertexShader:IR,fragmentShader:NR}));s.renderOrder=-20,s.frustumCulled=!1;const o=wn(8893),c=[],u=[];for(let v=0;v<570;v++)c.push(o()*1.09-.045,o()*.85-.04,o()),u.push(o(),o(),o());const d=new vt;d.setAttribute("position",new Ze(c,3)),d.setAttribute("seed",new Ze(u,3));const h=new Ri(d,new Lt({...hp,uniforms:{...t,pixel:{value:window.devicePixelRatio>1?1.36:1}},vertexShader:oc+`
      attribute vec3 seed;
      uniform float pixel;
      varying float strength,flare;
      varying vec3 tint;
      void main(){
        float z=position.z;
        vec2 at=position.xy+z*vec2(.024*sin(.16*now+seed.x),.034*cos(.28*now+seed.y));
        at.x+=parallax*(.57+.37*z);
        float r=length((at-center)*view/min(view.x,view.y));
        float ring=echo(now-.61*r);
        float gleam=pow(.5+.5*sin(now*(.92+seed.z*1.08)+seed.y*47.),8.);
        flare=step(.905,seed.x)*(.23+.77*gleam+.50*ring);
        strength=(.103+.44*gleam+.74*ring+.14*seed.z)*quiet*(1.-smoothstep(water-.14,water+.03,at.y));
        strength*=smoothstep(0.,.88,now);
        tint=mix(vec3(.56,.84,1.),vec3(1.,.82,.66),seed.z);
        gl_PointSize=pixel*(1.25+2.63*z*z+flare*19.5);
        gl_Position=vec4(at.x*2.-1.,1.-at.y*2.,.998,1.);
      }`,fragmentShader:oc+`
      varying float strength,flare;
      varying vec3 tint;
      void main(){vec2 p=2.*gl_PointCoord-1.;float d=dot(p,p);if(d>1.)discard;
        float s=exp(-d*(4.6+67.*flare))+.70*flare*exp(-d*3.9-66.*abs(p.x*p.y));
        gl_FragColor=glass(tint*s*strength);}`}));h.frustumCulled=!1,h.renderOrder=-18;const m=RR(t);e.add(r,s,h,m.group);const p=Na.clone().add(new Y(0,1.32,0)),y=new Y(0,-2.385,0),g=new Y,_=xt.smoothstep;function M(v,w,T){g.copy(v).project(w),T.set(.5+.5*g.x,.5-.5*g.y)}function b(v,w,T,A,L,E,I){t.now.value=v,t.view.value.set(T,A),t.parallax.value=w.matrixWorld.elements[8]*.211*Math.min(1,A/T),t.heart.value=_(v,.28,1.75)*(1-_(v,3.92,5.2)),t.strike.value=Math.exp(-(((v-mn-.27)/.83)**2)),t.glory.value=Math.exp(-(((v-gt-.11)/.45)**2)),t.quiet.value=xt.damp(t.quiet.value,E?.24:1,6,I),t.reveal.value=_(v,9.76,11.72),M(p,w,t.center.value),M(fc,w,t.star.value),M(L,w,t.guide.value),t.water.value=.5-.5*g.copy(y).project(w).y,t.scale.value=.109*_(v,3.68,4.53)*(1-_(v,10.59,gt))*(.84+.23*L.z),m.update(v,T,A,E)}return{group:e,update:b,firelight:t.dream}}const Ta=xt.smootherstep,yo=xt.lerp;function yy(i){return .185*Ta(i,ln,6.5)*(1-Ta(i,6.08,gt))}function by(i,e,t=!1){const r=i<=e,s=t?Math.min(118,e*.195):86,o=r?.15*e+27:0,c=r?Math.min(.872*e,e-s):e,u=Math.min(e/(t&&!r?6.06:5.76),i/3.72,Math.max(.001,(c-o)/5.075)),d=Math.max(0,o+2.57*u-.5*e);return{zoom:u,shift:d,y:.035+d/(u*.99458)}}function M0(i,e,t,r,s,o=0){const c=1-Ta(e,ln-.16,5.68),u=Ta(e,6.02,12.17),d=yy(e),h=Math.min(t/3.94,r/5.84),m=Math.min(t/4.38,r/6.91,s.zoom),p=yo(yo(m,h,c),s.zoom,u),y=Math.min(t*.225,Math.max(.17*t,.31*r-.01*t)),g=-.025*c-(t>r?y*o/p:0),_=Math.min(.24*r,.357*r-82),M=.5*r+s.shift-1.81*s.zoom,b=Math.max(.055*r,M-_+Math.min(20,.035*r)),v=yo(-.096,-.189,Ta(t/r,.57,1.5)),w=yo(yo(.07,v,Ta(e,3.89,5.36)),s.y,Ta(e,6.11,11.46))-(t<=r?b*o/p:0),T=yo(2.04+.24*(1-c),1.045,Ta(e,5.37,gt)),A=g+10*Math.sin(d),L=w+T,E=10*Math.cos(d);(i.zoom!==p||i.position.x!==A||i.position.y!==L||i.position.z!==E)&&(i.zoom=p,i.position.set(A,L,E),i.lookAt(g,w,0),i.updateProjectionMatrix(),i.updateMatrixWorld())}function UR(i){return{uHelix:{value:-1},uLeader:{value:new Y},uVeil:{value:0},uRest:{value:0},uHeadLight:{value:0},uFirelight:i}}const zR=`
  attribute float litAt;
  uniform vec3 uLeader;
  uniform float uHelix,uVeil,uRest,uHeadLight;
  varying float vLit,vNear;
  void receiveLight(vec3 p){
    vLit=max(uRest,smoothstep(litAt-.012,litAt+.026,uHelix));
    if(uHeadLight==0.){vNear=0.;return;}
    vec3 d=(modelMatrix*vec4(p,1.)).xyz-uLeader;
    vNear=uHeadLight*(exp(-dot(d,d)*4.4)+.27*exp(-dot(d-vec3(0.,.20,-.22),d-vec3(0.,.20,-.22))*2.9));
  }`,kR="varying float vLit,vNear;uniform float uVeil,uRest;";function OR(i,e,t){const r=i.getAttribute(e),s=new Float32Array(r.count),o=new Map;for(let c=0;c<s.length;c++){if(t){s[c]=t(c);continue}const u=r.getX(c),d=r.getY(c),h=r.getZ(c),m=((Math.round(u*14)+64)*144+Math.round(d*14)+64)*144+Math.round(h*14)+64;let p=o.get(m);p===void 0&&(p=sm(u,d,h),o.set(m,p)),s[c]=p}i.setAttribute("litAt",new Wn(s,1))}function ko(i,e,t,r="position",s){OR(i,r,s),Object.assign(e.uniforms,t),e.vertexShader=zR+e.vertexShader.replace("void main(){","void main(){receiveLight("+r+");"),e.fragmentShader=kR+e.fragmentShader}function BR(i,e,t){ko(i,e,t),e.transparent=!0,e.forceSinglePass=!0,e.fragmentShader=e.fragmentShader.replace("gl_FragColor=vec4(tint,1.);",`
    float strength=dot(tint,vec3(.19,.71,.10));
    vec3 unlit=vec3(.009,.021,.039)+strength*vec3(.055,.158,.225);
    unlit+=edgeBlue*vec3(.113,.308,.405);
    vec3 fir=mix(unlit,tint,vLit)+vNear*(.12+1.44*strength)*vec3(.82,.52,.21);
    float low=1.-smoothstep(-1.80,.60,section);
    float opacity=max(vLit,uVeil*(.345+.37*low+.13*edgeBlue)+vNear*.63);
    if(opacity<.009)discard;
    gl_FragColor=vec4(fir,clamp(opacity,0.,1.));`)}function VR(i,e,t){ko(i,e,t),e.fragmentShader=e.fragmentShader.replace("vec4(ink,alpha)","vec4(mix(ink,vec3(.84,.62,.36),vNear*.46),alpha*(.034*uVeil+.966*vLit+.50*vNear))")}function HR(i,e,t){const r=i.getAttribute("uv");ko(i,e,t,"position",s=>r.getX(s)),e.fragmentShader=e.fragmentShader.replace("gl_FragColor=vec4(col,opacity",`
    col=mix(col,vec3(1.,.81,.50),.40*vLit*(1.-uRest));
    opacity*=vLit+.45*vNear;
    gl_FragColor=vec4(col,opacity`)}function GR(i,e,t){ko(i,e,t);const r=i.getAttribute("litAt");for(let s=0;s<230;s++)r.setX(s,(s+.5)/230);for(let s=0;s<680;s++)r.setX(1680+s,(s+.5)/680);e.vertexShader=e.vertexShader.replace("gl_PointSize=max(2.",`
    float thread=(kind>.5 && kind<2.5)||(kind>4.5 && kind<5.5)?1.:0.;
    float hot=vNear*(.23+.75*thread);
    amount=amount*(vLit+hot)*(1.+.31*thread*(1.-uRest));
    if(amount==0.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
    gl_PointSize=max(2.`),e.fragmentShader=e.fragmentShader.replace("gl_FragColor=vec4(c,",`
    c=mix(c,vec3(1.,.79,.47),.26*vLit*(1.-uRest));
    gl_FragColor=vec4(c,`)}function WR(i,e,t){ko(i,e,t,"pivot"),e.transparent=!0,e.forceSinglePass=!0,e.fragmentShader=e.fragmentShader.replace("gl_FragColor=vec4(rgb,1.);",`
    float opacity=max(vLit,uVeil*.18+vNear*.55);
    if(opacity<.009)discard;
    float light=mix(.065,.64+.36*uRest,vLit);
    gl_FragColor=vec4(rgb*(light+.32*vNear)+vec3(.007,.010,.018)*(1.-vLit),clamp(opacity,0.,1.));`)}function XR(i,e,t){ko(i,e,t,"pivot"),e.fragmentShader=e.fragmentShader.replace(/}\s*$/,"gl_FragColor.a*=vLit;}")}function _y(i,e){return e===8?.076:sm(i.position.x,i.position.y,i.position.z)}function qR(i,e,t,r){const s=new Float32Array(t.length*2);t.forEach((o,c)=>{s[c*2]=_y(o,c),s[c*2+1]=c===8?1:0;const u=new St(o.finish>=3?"#d0d8de":"#e9bc76");for(const d of i)d.setColorAt(c,u)});for(const o of i)o.geometry.setAttribute("hanger",new Jl(s,2));e.onBeforeCompile=o=>{Object.assign(o.uniforms,r),o.vertexShader=`attribute vec2 hanger;
varying vec2 vHanger;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vHanger=hanger;
`),o.fragmentShader=`uniform float uHelix,uVeil,uRest;
varying vec2 vHanger;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
      float diff=uHelix-vHanger.x;
      float lit=max(uRest,smoothstep(-.025,.021,diff));
      float glint=exp(-pow(abs(diff)/.041,2.))*(1.-uRest);
      float sight=max(lit,uVeil*(.29+.39*vHanger.y)+glint*.68);
      float metalLight=max(lit,glint*.68);
      diffuseColor.a*=sight*(.038+.962*metalLight);
      if(diffuseColor.a<.024)discard;
      outgoingLight*=.25+.75*metalLight;
      #include <opaque_fragment>
    `)}}function YR(i,e,t,r){i.setAttribute("jewelPhase",new Jl(new Float32Array(r.map(({j:s,i:o})=>_y(s,o))),1)),i.setAttribute("hero",new Jl(new Float32Array(r.map(({i:s})=>s===8?1:0)),1)),Object.assign(e.uniforms,t),e.transparent=!0,e.vertexShader="attribute float jewelPhase,hero;varying float vSeat,vHero;"+e.vertexShader.replace("vec4 p=","vSeat=jewelPhase;vHero=hero;vec4 p="),e.fragmentShader="uniform vec3 uFirelight;uniform float uHelix,uVeil,uRest;varying float vSeat,vHero;"+e.fragmentShader.replace("gl_FragColor=vec4(col,1.);",`
    float diff=uHelix-vSeat,lit=max(uRest,smoothstep(-.025,.021,diff));
    float glint=exp(-pow(abs(diff)/.041,2.))*(1.-uRest);
    float curve=n.x-clamp(diff*27.,-1.4,1.4)+.43*n.y*n.y+.27*n.y;
    float glass=exp(-curve*curve*155.)*smoothstep(-.68,-.22,n.y)*(1.-smoothstep(.64,.98,n.y));
    float bloom=exp(-curve*curve*9.);
    float light=.082+.10*vHero+.75*lit+.21*glint;
    col=col*mix(light,1.,uRest)+vec3(.012,.007,.016)*(1.-lit);
    float crescent=pow(max(0.,dot(n,vec3(-.734,.55,.394))),11.);
    col+=vec3(.12,.285,.40)*crescent*mix(.9,1.56,vHero)*(1.-lit);
    col+=glint*(.32+.68*vHero)*(vec3(.30,.12,.045)*bloom+vec3(1.,.85,.55)*glass);
    float amber=pow(max(0.,dot(n,vec3(-.68,.39,.62))),13.);
    float rose=pow(max(0.,dot(n,vec3(.65,.22,.72))),17.);
    float ice=pow(max(0.,dot(n,vec3(-.72,.14,.68))),23.);
    col+=.72*(vec3(1.,.61,.31)*amber*uFirelight.x+vec3(1.,.42,.62)*rose*uFirelight.y+vec3(.49,.87,1.)*ice*uFirelight.z);
    float opacity=max(lit,uVeil*(.46+.23*vHero)+glint*.63);
    if(opacity<.009)discard;
    gl_FragColor=vec4(col,clamp(opacity,0.,1.));`)}function jR(i,e){i.uHelix.value=xy(e),Sf(e,i.uLeader.value),i.uVeil.value=xt.smoothstep(e,3.15,5.21),i.uHeadLight.value=xt.smoothstep(e,mn-.45,mn+.12)*(1-xt.smoothstep(e,gt-.06,gt+.37)),i.uRest.value=xt.smoothstep(e,gt-.08,gt+1.18)}function $R(i,e,t,r,s){const o=[],c=[];function u(p,y,g){p.y>-.31||(o.push(p.x,p.y,p.z),c.push(sm(p.x,p.y,p.z),y,(g*.618033989+.37)%1))}for(let p=0;p<i.length;p+=9)u(i[p],0,p);for(let p=0;p<1680;p+=2)u(e[p].tree,1,p);const d=new vt;d.setAttribute("position",new Ze(o,3)),d.setAttribute("trait",new Ze(c,3));const h=new Lt({uniforms:{...r,...s},transparent:!0,depthWrite:!1,blending:Xn,vertexShader:`attribute vec3 trait;uniform float uHelix,uWaterTime,uPixel,uRest,uMorph;uniform vec3 uLeader,uSilkFoot;
      varying vec3 tint;varying float opacity;
      void main(){
        vec3 p=(modelMatrix*vec4(position,1.)).xyz;
        float lit=max(uRest,smoothstep(trait.x-.015,trait.x+.025,uHelix));
        vec3 d=p-uLeader;float nearby=exp(-dot(d,d)*3.1)*(1.-uRest);
        float reach=p.y-(${t});
        p.y=${t}-reach;
        float shake=sin(p.y*47.+p.z*15.-uWaterTime*2.2)+.36*sin(p.y*64.+uWaterTime);
        p.x+=.025*shake*(.4+reach);
        float chop=.45+.55*smoothstep(-.77,.85,shake);
        float mirror=exp(-1.52*reach)*(.55+.45*smoothstep(-.91,.81,p.z));
        opacity=(.036+.66*lit+.47*nearby)*mirror*chop*smoothstep(.0,.23,uWaterTime)*(1.-smoothstep(.02,.65,uMorph));
        tint=mix(vec3(.20,.41,.34),mix(uSilkFoot,vec3(.92,.84,.72),.23),trait.y);
        gl_PointSize=clamp(uPixel*(.030+.053*trait.y+.049*trait.z)*(.81+.34*reach),1.5,62.);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`varying vec3 tint;varying float opacity;
      void main(){vec2 q=gl_PointCoord*2.-1.;float d=q.x*q.x+13.*q.y*q.y;
        if(d>1.)discard;gl_FragColor=vec4(tint,exp(-2.6*d)*opacity);}`}),m=new Ri(d,h);return m.frustumCulled=!1,m.renderOrder=-2,m}const pp=(i,e)=>Math.min(e,Math.max(0,i));function ZR(i,e,t,r,s){const o=((i.x-.5)/.56+.5)*e-.5,c=((i.y-.55)/.42+.5)*t-.5;if(o<-.94||o>e-.06||c<-.94||c>t-.06)return;const u=Math.floor(s/e),d=(g,_,M)=>_>=0&&Math.abs(g-_)<.63?_:pp(Math.round(g),M-1),h=d(c,u,t),m=Math.min(e,r-h*e),p=(e-m)/2,y=d(o-p,h===u?s%e:-1,m);if(!(o-p<-.94||o-p>m-.06))return{index:h*e+y,dx:pp(o-p-y+.5,1)-.5,dy:pp(c-h+.5,1)-.5}}const wl=20;function JR({photos:i,mode:e,active:t,bridge:r}){const s=ye.useRef(null),[o,c]=ye.useState(e),[u,d]=ye.useState(0),h=Math.ceil(i.length/wl),m=Math.min(u,Math.max(0,h-1)),p=ye.useMemo(()=>i.slice(m*wl,(m+1)*wl),[i,m]);return ye.useEffect(()=>{e&&c(!0)},[e]),ye.useLayoutEffect(()=>{const y=s.current;if(!y)return;const g=Array.from(y.querySelectorAll("[data-nebula-photo]")),_=p.map(Q=>({id:Q.id,x:0,y:0})),M=p.map(()=>({halfW:0,halfH:0,tilt:0,turn:0}));let b=0,v=0,w=0,T=0,A=0,L=0;const E=y.querySelector(".palm-star"),I=y.querySelector(".picked-index");let k=NaN,C=-1,R=-1,N=!1,O=0,H,G=!1;function W(Q){R=-1,Q!==C&&(C>=0&&delete g[C].dataset.gestureAim,Q>=0&&(g[Q].dataset.gestureAim="true"),C=Q,y.dataset.focused=String(C>=0),I.textContent=Q>=0?String(m*wl+Q+1).padStart(2,"0"):"—")}const K={update(Q,te,se){const $=Math.min(1,Math.max(0,(se-.28)/.67)),B=$*$*(3-2*$);if(B<=.005){k!==0&&(k=0,N=!1,y.style.visibility="hidden",y.style.opacity="0",y.dataset.revealed="false");return}const J=Q!==b||te!==v;if(!J&&Math.abs(se-k)<.001)return;k=se;const ie=B>.32&&g.length>0;if(N=B>.89&&g.length>0,y.style.visibility="visible",y.style.opacity=String(B),y.dataset.revealed=ie?"true":"false",J){H=void 0,W(-1),b=Q,v=te;const ne=Q/te>1.14;A=Math.min(p.length||1,ne?5:4),L=Math.ceil(p.length/A)||1;const fe=Math.min(ne?Q*.8:Q*.93,1120),X=te*(ne?.77:.69)/L;w=Math.min(fe/A,X/.9),T=Math.min(w*(ne?.9:1.12),X),O=te*(ne?.47:.505)}g.forEach((ne,fe)=>{const X=p[fe],j=Math.floor(fe/A),de=fe%A,xe=Math.min(A,p.length-j*A),Ee=de-(xe-1)/2,De=j-(L-1)/2,Ne=Ee/Math.max(1,(A-1)/2),Te=fe*2.39996,ve=Math.cos(Ne*1.13),U=Q*.5+(Ee+.027*Math.sin(Te))*w,ce=O+(De+.105*Ne*Ne+.042*Math.cos(Te))*T,re=Q*.5+Math.sin(Te)*Math.min(Q,te)*.17,ae=te*(.27+.49*(fe*.618%1)),he=.16*(fe*.618034%1),Le=Math.max(0,Math.min(1,(B-he)/(1-he))),pe=Le*Le*(3-2*Le),Pe=Math.sin(pe*Math.PI),F=re+(U-re)*pe+Math.sin(Te)*Pe*w*.29,P=ae+(ce-ae)*pe-Pe*T*.38;_[fe].x=F,_[fe].y=P;const Z=X.width/Math.max(1,X.height),oe=w*.84,Se=T*.82,be=Math.max(18,Math.min(oe,Se*Z)),Je=Math.max(18,Math.min(Se,oe/Math.max(.01,Z))),Ve=(.035+.965*pe)*(.96+.045*ve),et=(Math.sin(Te)*2.8+Ne*2)*pe+Pe*13*Math.sin(Te),_e=(1-pe)*68*(Ne<0?-1:1),le=M[fe];le.halfW=Math.round(be)*Ve/2,le.halfH=Math.round(Je)*Ve/2,le.tilt=et*Math.PI/180,le.turn=_e*Math.PI/180,ne.style.opacity=String(Math.min(1,Le*3)),ne.style.setProperty("--turn",_e+"deg"),J&&(ne.style.width=Math.round(be)+"px",ne.style.height=Math.round(Je)+"px"),ne.style.transform="translate3d("+F.toFixed(2)+"px,"+P.toFixed(2)+"px,0) translate(-50%,-50%) perspective(700px) rotateY(var(--turn)) rotate("+et.toFixed(2)+"deg) scale("+Ve.toFixed(3)+")",ne.style.zIndex=String(4+Math.round(3*ve))})},nearest(Q,te){if(N)for(let se=0;se<_.length;se++){const $=_[se],{halfW:B,halfH:J,tilt:ie,turn:ne}=M[se],fe=Q-$.x,X=te-$.y,j=fe/(Math.cos(ne)-fe*Math.sin(ne)/700),de=X*(1+j*Math.sin(ne)/700),xe=Math.cos(ie),Ee=Math.sin(ie);if(Math.abs(xe*j+Ee*de)<=B&&Math.abs(xe*de-Ee*j)<=J)return $}},aim(Q){if(!N||!Q){W(-1),H=void 0;return}if(G!==Q.holding&&(G=Q.holding,y.dataset.holding=String(G)),G)return R=-1,_[C];if(H===Q)return _[C];H=Q;const te=ZR(Q,A,L,p.length,C);if(te&&C!==-1&&te.index!==C&&te.index!==R)return R=te.index,_[C];if(W(te?.index??-1),!te)return;const se=_[C],$=se.x+te.dx*w*.85,B=se.y+te.dy*T*.85;return E.style.transform="translate3d("+$.toFixed(1)+"px,"+B.toFixed(1)+"px,0)",se}};return r.current=K,()=>{r.current===K&&(r.current=null)}},[r,p,o,m]),!o||!p.length?null:V.createElement("div",{ref:s,"data-nebula-wall":"",className:"nebula-photographs","aria-label":"星云照片墙","aria-hidden":!e},V.createElement("style",null,`
      .nebula-photographs{position:absolute;inset:0;z-index:2;pointer-events:none;visibility:hidden;opacity:0}
      .nebula-photographs .nebula-print{position:absolute;left:0;top:0;display:block;padding:2px;min-width:0;min-height:0;border:1px solid #dabe87;border-radius:1px;overflow:visible;background:#ece1c6;box-shadow:0 3px 11px #030c0dbd;transform-origin:center;will-change:transform}
      .nebula-print img{display:block;width:100%;height:100%;object-fit:contain;background:#101b19;pointer-events:none}
      .nebula-photographs .nebula-pages{position:absolute;z-index:14;bottom:1%;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:8px;color:#f0d9ac;background:#10241ee8;border:1px solid #96825f78;border-radius:3px;padding:0 4px;pointer-events:auto;font:12px/1.2 system-ui;white-space:nowrap}
      .nebula-pages button{width:44px;height:44px;min-height:44px;padding:0;color:inherit}
      .nebula-pages svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.5}
    `),p.map((y,g)=>V.createElement("div",{key:y.id,"data-nebula-photo":y.id,className:"nebula-print"},V.createElement("img",{alt:"照片 "+(m*wl+g+1),src:y.thumb,draggable:!1,loading:"lazy",decoding:"async"}))),V.createElement("div",{className:"palm-star","aria-hidden":"true"},V.createElement("i",null)),V.createElement("div",{className:"palm-caption","aria-hidden":"true"},V.createElement("div",{className:"palm-count"},V.createElement("b",{className:"picked-index"},"—"),V.createElement("span",null,"/"),String(i.length).padStart(2,"0")),V.createElement("p",{className:"palm-guide"},"移掌选片",V.createElement("span",null,"·"),"捏合打开",V.createElement("span",null,"·"),"握拳收起"),V.createElement("p",{className:"palm-away"},"手掌移回镜头前")),h>1&&V.createElement("div",{className:"nebula-pages","data-nebula-control":"",role:"group","aria-label":"照片墙翻页"},V.createElement("button",{"data-nebula-prev":"",type:"button",tabIndex:e&&t?0:-1,"aria-label":"上一页星云照片",disabled:m===0,onClick:()=>d(m-1)},V.createElement("svg",{viewBox:"0 0 20 20"},V.createElement("path",{d:"m12 4-6 6 6 6"}))),V.createElement("span",{"aria-live":"polite"},m+1," / ",h),V.createElement("button",{"data-nebula-next":"",type:"button",tabIndex:e&&t?0:-1,"aria-label":"下一页星云照片",disabled:m===h-1,onClick:()=>d(m+1)},V.createElement("svg",{viewBox:"0 0 20 20"},V.createElement("path",{d:"m8 4 6 6-6 6"})))))}function KR(i){return new Aw({color:i,metalness:.63,roughness:.27})}function cm(){return window.innerWidth<=759||window.matchMedia("(pointer: coarse)").matches||/Macintosh|iPad/.test(navigator.userAgent)&&navigator.maxTouchPoints>0}let Mo;const Mf=new WeakMap,Sy=i=>[i.sky.group,i.opening.group,i.flurries];let w0=!1;function ZP(){if(!cm()||w0)return;function i(){if(w0||document.hidden)return;Mo??=My(!0);const e=dS();if(!e||Mf.has(e))return;const t=new W3({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"});t.shadowMap.type=Dl,t.toneMapping=R0,Mf.set(e,t);const r=new cc,s=new w3;s.add(Mo.all);for(const o of Sy(Mo))t.compile(o,r,s);s.remove(Mo.all)}window.requestIdleCallback?window.requestIdleCallback(i):window.setTimeout(i,120)}function QR(){w0=!0;const i=Mo;Mo=void 0;const e=cm();return i&&e?i:My(e)}function My(i){const e=new ai,t=new ai,r=GC(),s=DC(!0),o=QC(s.tips,s.seams,r),c=tR(r);r.uFinish.value=1,r.uGrowth.value=1;const u=FR(r),d=UR(u.firelight),h=CR();e.add(u.group);const m=fR(s.seams,s.jewels,r);WR(m.mesh.geometry,m.mesh.material,d),m.age.value=12;const p=dR(r,hs,i),y={value:1};for(const ae of p.children){const he=ae.material;he.uniforms.uWaveLight=y,he.fragmentShader="uniform float uWaveLight;"+he.fragmentShader.replace(/}\s*$/,"gl_FragColor.a*=uWaveLight;}")}const g=.86,_=new cn(new ta(2,2).rotateX(-Math.PI/2),new Lt({uniforms:r,transparent:!0,depthWrite:!1,blending:Xn,side:Gn,vertexShader:`uniform vec2 uWaterStart;uniform float uWaterTime;varying vec2 ray;
      void main(){
        ray=position.xz;
        float radius=.038+.72*(1.-exp(-max(0.,uWaterTime)*2.2));
        vec2 p=uWaterStart+ray*radius;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,${hs+.006},p.y,1.);
      }`,fragmentShader:`uniform float uWaterTime;varying vec2 ray;
      void main(){
        float r=length(ray),pixel=clamp(fwidth(r)*.65,.012,.13);
        float crest=1.-smoothstep(.012,.024+pixel,abs(r-.92));
        float echo=1.-smoothstep(.008,.022+pixel,abs(r-.65));
        float flash=exp(-8.*r*r-uWaterTime*13.);
        float strength=(.79*crest+.24*echo+flash)*(1.-smoothstep(.23,${g},uWaterTime));
        gl_FragColor=vec4(mix(vec3(.71,.80,.97),vec3(1.,.82,.57),.38+.34*ray.x),strength);
      }`}));_.frustumCulled=!1,_.renderOrder=-1,p.add(_);const M=new ai,b=qC(r);BR(s.foliage,b,d);const v=new cn(s.filigree,YC(r));v.renderOrder=2,VR(s.filigree,v.material,d),M.add(new cn(s.foliage,b),v);const w=new cn(jC(i),$C(r));HR(w.geometry,w.material,d),GR(o.geometry,o.material,d);const T=new Ri(o.geometry,o.material);T.frustumCulled=!1,T.renderOrder=3;const A=new Ri(c.geometry,c.material);A.frustumCulled=!1,A.renderOrder=4,Object.assign(c.material.uniforms,d),c.material.fragmentShader="uniform float uRest;"+c.material.fragmentShader.replace("a*alpha.x","a*alpha.x*(.12+.88*uRest)");const L=KR("#ffffff"),E=new pn;L.transparent=!0;const I=s.jewels,k=new La(1,40,28),C=i?new La(1,40,16):k.clone(),R=C.getAttribute("position");for(let ae=0;ae<R.count;ae++){const he=R.getX(ae),Le=R.getY(ae),pe=R.getZ(ae),Pe=Math.atan2(pe,he),F=(.8-.17*Le)*(.975+.025*Math.cos(Pe*10));R.setXYZ(ae,he*F,Le*1.16-.16,pe*F)}C.computeVertexNormals();const N=new Tf(1,1);N.scale(.8,1.14,.8),N.translate(0,-.14,0),N.computeVertexNormals();const O=[0,1,2,3,4].map(ae=>{const he=I.map((F,P)=>({j:F,i:P})).filter(({j:F})=>F.finish===ae),Le=KC(ae),pe=ae===3?N:ae===1?C:ae===I[8].finish?k:i?new La(1,20,14):k.clone();YR(pe,Le,d,he);const Pe=new Pl(pe,Le,he.length);return Pe.frustumCulled=!1,t.add(Pe),{mesh:Pe,entries:he}}),H=new Pl(new of(.275,.37,.3,12),L,I.length),G=new Pl(new q0(.18,.032,4,8),L,I.length),W=new Pl(new of(.019,.019,.88,5),L,I.length);for(const ae of[H,G,W])ae.frustumCulled=!1;qR([H,G,W],L,I,d),t.add(H,G,W);const K=I.map(ae=>ae.position.clone()),Q=new Float32Array(I.length).fill(1);function te(ae){const he=1-xt.smoothstep(ae,0,.92);O.forEach(({mesh:Le,entries:pe})=>{pe.forEach(({j:Pe,i:F},P)=>{const Z=K[F].lerpVectors(Pe.position,Pe.map,ae),oe=Pe.radius*he;E.position.copy(Z),E.scale.setScalar(oe),E.updateMatrix(),Le.setMatrixAt(P,E.matrix);for(const[Se,be]of[[H,1.025],[G,1.31],[W,1.83]])E.position.copy(Z),E.position.y+=oe*be,E.updateMatrix(),Se.setMatrixAt(F,E.matrix)}),Le.instanceMatrix.needsUpdate=!0,Le.visible=ae<.965});for(const Le of[H,G,W])Le.instanceMatrix.needsUpdate=!0,Le.visible=ae<.965}te(0);const se=new ai;se.position.copy(fc);const $=FC(),B=new cn($.gem,ZC(r));B.rotation.y=-.17,B.renderOrder=2;const J=new Ri($.sparks,JC(r));J.renderOrder=5,B.add(J),se.add(B);const ie=new cn(new ta(1.53,1.53),new Lt({uniforms:r,transparent:!0,blending:Xn,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float uTime,uGuide,uCrownFlash;
      void main(){float d=length(q);float f=(exp(-d*d*5.9)*.28+exp(-d*7.)*.22)*(1.-smoothstep(.74,1.,d));
        vec3 tone=mix(vec3(.53,.52,.87),vec3(1.,.79,.62),exp(-d*2.7));
        tone=mix(tone,vec3(1.,.84,.66),.72*uGuide);
        gl_FragColor=vec4(tone,f*(.97+.68*uGuide+.64*uCrownFlash+.03*sin(uTime*.82)));}`}));ie.position.z=-.12,se.add(ie),ie.renderOrder=1;const ne=[];function fe(ae,he){ne.push(ae.x,ae.y,ae.z,he.x,he.y,he.z)}g0.forEach(ae=>ae.slice(1).forEach((he,Le)=>fe(Pa[ae[Le]],Pa[he])));const X=new vt;X.setAttribute("position",new Ze(ne,3));const j=new r0({color:"#d3aa72",transparent:!0,opacity:0,depthWrite:!1}),de=new Av(X,j),xe=new vt,Ee=[];for(let ae=0;ae<180;ae++){const he=ae*Math.PI/90,Le=(ae+.8)*Math.PI/90,pe=(Pe,F)=>Ee.push(Math.sin(Pe)*F,Math.cos(Pe)*F,0);pe(he,1.92),pe(Le,1.92),ae%3===0&&(pe(he,1.92),pe(he,ae%15===0?1.84:1.89))}for(const[ae,he,Le,pe,Pe,F]of[[2.54,.99,.4,.82,-1.59,4.83],[2.18,1.38,-.48,.69,1.18,3.73]]){const P=Math.cos(Le),Z=Math.sin(Le),oe=Se=>{const be=ae*Math.cos(Se),Je=he*Math.sin(Se);Ee.push(be*P-Je*Z,be*Z+Je*P,pe*Math.sin(Se))};for(let Se=0;Se<112;Se++)oe(Pe+F*Se/112),oe(Pe+F*(Se+1)/112)}xe.setAttribute("position",new Ze(Ee,3));const De=new r0({color:"#aaaac8",transparent:!0,opacity:0,depthWrite:!1}),Ne=new Av(xe,De);Ne.position.z=-.45;const Te=uR(r,m.age);XR(Te.geometry,Te.material,d);const ve=$R(s.tips,o.hits,hs,d,r);t.add(M,w,T,se,m.mesh,Te,de,Ne,ve),e.add(h.group,p,t,A,new Pw("#ced6ff","#35354a",1.15));const U=new Uv("#f5ceb4",2.25);U.position.set(-3,5,4),e.add(U);const ce=new Uv("#a4b5ef",2.7);ce.position.set(3,3,-1),e.add(ce);const re=MR(r,I[8]);return t.add(re.object),{all:e,tree:t,sky:u,keepsake:re,ripples:p,impact:_,impactEnd:g,compact:i,waveLight:y,foliage:M,ribbon:w,star:se,flurries:A,contact:Te,exposure:d,opening:h,jewels:I,posed:K,jewelVisible:Q,holiday:m,lights:o,uniforms:r,poseJewels:te,chart:de,chartInk:j,dialInk:De,dialMesh:Ne}}function eP({mode:i,active:e,opened:t,pinned:r=!1,onOpen:s,host:o,gesture:c,wall:u,entry:d,letterCue:h,onDrawn:m,overlaySettled:p,budget:y}){const{size:g,camera:_,gl:M,invalidate:b,scene:v}=nC();ye.useEffect(()=>{if(!p)return;let B=0,J=performance.now(),ie=!1;function ne(fe){if(B=requestAnimationFrame(ne),ie){ie=!1;return}fe-J>=49&&(J=fe,ie=!0,b())}return B=requestAnimationFrame(ne),()=>cancelAnimationFrame(B)},[p,b]);const w=ye.useMemo(QR,[]),T=ye.useRef({active:e,pinned:r,onOpen:s,opened:t,mode:i});T.current={active:e,pinned:r,onOpen:s,opened:t,mode:i};const A=ye.useRef({id:-1,x:0,y:0,last:0,drag:!1,rotation:Io,yaw:Io,pitch:0,pitchGoal:0,hover:0,elapsed:0,poseTime:0,autoYaw:0,progress:0,lastPose:-1,nextAnchors:0,exposureTime:-1,paletteTime:0}),L=ye.useRef({source:c,turn:c?.current?.turn??0,pinch:c?.current?.pinch??0,tracking:!1,nextAim:0}),E=A.current,I=ye.useMemo(()=>({x:0,y:0}),[]),k=ye.useMemo(()=>new Y,[]),C=ye.useMemo(()=>new Xt,[]),R=ye.useMemo(()=>new Y,[]),N=ye.useMemo(()=>new Y,[]),O=ye.useMemo(()=>({x:0,y:0}),[]),H=ye.useRef(null),G=ye.useMemo(()=>by(g.width,g.height,w.compact),[g.width,g.height,w]),W=ye.useRef(g);W.current=g;const K=ye.useRef(null);ye.useLayoutEffect(()=>{const B=o.current,J=B?.closest(".stage");if(!B||!J)return;const ie=hR(J);function ne(){const X=B.getBoundingClientRect(),j=J.getBoundingClientRect();j.width&&j.height&&(K.current={cue:ie,left:X.left-j.left,top:X.top-j.top,width:j.width,height:j.height})}const fe=new ResizeObserver(ne);return fe.observe(B),fe.observe(J),ne(),()=>{fe.disconnect(),K.current=null}},[o]),ye.useLayoutEffect(()=>{r&&(E.rotation=E.yaw)},[r,E]),ye.useLayoutEffect(()=>{const B=_,{width:J,height:ie}=g,ne=o.current?.closest(".gift-room");ne?.style.setProperty("--tree-unit",G.zoom+"px"),ne?.style.setProperty("--tree-shift",G.shift+"px"),M0(B,d.current.time,J,ie,G,h.current),B.updateProjectionMatrix(),B.updateMatrixWorld(),w.uniforms.uPixel.value=B.zoom*M.getPixelRatio(),w.uniforms.uShore.value=Math.min(2.68,g.width*.55/G.zoom)},[_,g,w,M,G,d]),ye.useLayoutEffect(()=>{let B=0,J=!1;const ie=Sy(w);if(w.compact&&M.extensions.has("KHR_parallel_shader_compile")){const X=Promise.all(ie.map(de=>M.compileAsync(de,_,v)));w.all.visible=!1;const j=()=>{J||(w.all.visible=!0,b())};X.then(j,j)}else if(w.compact)for(const X of ie)M.compile(X,_,v);else M.compile(w.all,_);const ne=v.onAfterRender,fe=function(...X){if(!w.all.visible){ne.apply(v,X);return}if(v.onAfterRender=ne,ne.apply(v,X),m(),w.compact){let j=function(){if(M.getContext().isContextLost()||d.current.time>=3.15)return;const Ee=Math.min(xe+3,de.length);for(;xe<Ee;)M.compile(de[xe++],_,v);xe<de.length&&(B=requestAnimationFrame(j))};const de=[...w.tree.children,w.ripples];let xe=0;B=requestAnimationFrame(j)}};return v.onAfterRender=fe,b(),()=>{J=!0,cancelAnimationFrame(B),w.all.visible=!0,v.onAfterRender===fe&&(v.onAfterRender=ne)}},[w,m,M,_,v,b]);function Q(B){const J=w.tree.matrixWorld.elements;return J[2]*B.x+J[6]*B.y+J[10]*B.z+J[14]>=-.1}function te(B,J){k.copy(B).applyMatrix4(C),J.x=(k.x*.5+.5)*W.current.width,J.y=(.5-k.y*.5)*W.current.height}function se(){H.current||(H.current=o.current?.querySelector('[data-winter-hotspot="0"]')??null);const B=H.current;if(!B||(B.disabled=!d.current.ready||!w.star.visible||!!T.current.pinned||T.current.mode,B.disabled))return;te(w.star.position,I);const J="translate3d("+Math.round(I.x-22)+"px,"+Math.round(I.y-22)+"px,0)";B.style.transform!==J&&(B.style.transform=J)}function $(B,J,ie,ne){let fe=ie*ie,X=!1;function j(xe,Ee){if(Ee&&!Q(xe))return;te(xe,O);const De=(B-O.x)**2+(J-O.y)**2;De<fe&&(fe=De,R.copy(xe),X=!0)}if(E.progress<.5){for(let xe=0;xe<w.posed.length;xe++)w.jewelVisible[xe]>.42&&j(w.posed[xe],!0);for(let xe=0;xe<w.holiday.sites.length;xe++){const Ee=w.holiday.anchors[xe],De=w.holiday.visibleAt(xe);De<=.42||(w.holiday.locate(N,xe,De),j(N,Ee.y>-2))}}const de=xt.smoothstep(E.progress,0,1);for(let xe=0;xe<w.lights.hits.length;xe++){const Ee=w.lights.hits[xe];Ee.kind===3&&de<.12||Ee.kind===4&&!ne&&xe%11!==0||dy(Ee,w.uniforms)<.24||j(eR(N,Ee,de,w.uniforms),E.progress<.55)}return X?R:null}return ye.useEffect(()=>{const B=o.current;if(!B)return;const J=w.uniforms,ie={x:0,y:0};let ne=null,fe=null;function X(ce){if(fe=null,ce.touches.length<2||(ve(),!d.current.ready||T.current.pinned||ce.touches.length!==2))return;const[re,ae]=Array.from(ce.touches),he=(re.clientX+ae.clientX)/2,Le=(re.clientY+ae.clientY)/2;let pe;if(T.current.mode){const Pe=B.getBoundingClientRect();if(pe=u.current?.nearest(he-Pe.left,Le-Pe.top)?.id,!pe)return}fe={x:he,y:Le,photoId:pe,distance:Math.hypot(re.clientX-ae.clientX,re.clientY-ae.clientY)}}function j(ce){if(!fe||ce.touches.length!==2||T.current.pinned||!T.current.active)return;const[re,ae]=Array.from(ce.touches);if(Math.hypot(re.clientX-ae.clientX,re.clientY-ae.clientY)-fe.distance<Math.max(27,.18*fe.distance))return;const Le=B.getBoundingClientRect(),pe=fe.x-Le.left,Pe=fe.y-Le.top,{photoId:F}=fe;if(fe=null,T.current.mode){const oe=u.current?.nearest(pe,Pe);oe&&oe.id===F&&T.current.onOpen("photo",{x:Le.left+oe.x,y:Le.top+oe.y},oe.id);return}if(F)return;const P=$(pe,Pe,30,!0);P&&te(P,ie);const Z=P?ie:{x:pe,y:Pe};T.current.onOpen("photo",{x:Le.left+Z.x,y:Le.top+Z.y})}function de(){fe=null}function xe(ce,re=!1){const ae=B.getBoundingClientRect(),he=ce.clientX-ae.left,Le=ce.clientY-ae.top;if(T.current.pinned||T.current.mode)return null;if(w.star.visible&&Math.hypot(he-I.x,Le-I.y)<=22)return{v:w.star.position,letter:!0};const pe=$(he,Le,22,re);return pe?{v:pe,letter:!1}:null}function Ee(ce){if(!T.current.active||!T.current.opened||!ce.isPrimary||ce.button!==0||T.current.pinned||ce.target.closest("[data-nebula-control]")||(E.id=ce.pointerId,E.x=E.last=ce.clientX,E.y=ce.clientY,E.drag=!1,ce.target.setPointerCapture(ce.pointerId),ne=null,!d.current.ready))return;const re=xe(ce,!0);if(re){te(re.v,ie);const ae=B.getBoundingClientRect();re.letter&&(ne={x:ae.left+ie.x,y:ae.top+ie.y}),J.uTouch.value.copy(re.v),J.uTouchedAt.value=E.elapsed}}let De=0;function Ne(ce){if(T.current.active)if(ce.pointerId===E.id&&(!E.drag&&Math.hypot(ce.clientX-E.x,ce.clientY-E.y)>7&&(E.drag=!0),E.drag&&!T.current.pinned&&(E.rotation+=(ce.clientX-E.last)*.009,E.pitchGoal=xt.clamp((ce.clientY-E.y)*.0016,-.19,.19)),E.last=ce.clientX),d.current.ready&&!E.drag&&performance.now()-De>65){const re=xe(ce);De=performance.now(),E.hover=re?1:0,re&&J.uHoverAt.value.copy(re.v),B.style.cursor=re?.letter?"pointer":T.current.pinned?"default":"grab"}else E.drag&&(B.style.cursor=T.current.pinned?"default":"grabbing")}function Te(ce){if(ce.pointerId!==E.id)return;const re=T.current.active&&!E.drag&&Math.hypot(ce.clientX-E.x,ce.clientY-E.y)<=7,ae=ne;ne=null,E.id=-1,E.drag=!1,E.pitchGoal=0,B.style.cursor=T.current.pinned?"default":"grab",re&&ae&&T.current.onOpen("letter",ae)}function ve(){ne=null,E.id=-1,E.drag=!1,E.pitchGoal=0,E.hover=0}function U(){E.hover=0}return B.addEventListener("touchstart",X,{passive:!0}),B.addEventListener("touchmove",j,{passive:!0}),B.addEventListener("touchend",de),B.addEventListener("touchcancel",de),B.addEventListener("pointerdown",Ee),B.addEventListener("pointermove",Ne),B.addEventListener("pointerup",Te),B.addEventListener("pointercancel",ve),B.addEventListener("pointerleave",U),()=>{B.removeEventListener("touchstart",X),B.removeEventListener("touchmove",j),B.removeEventListener("touchend",de),B.removeEventListener("touchcancel",de),B.removeEventListener("pointerdown",Ee),B.removeEventListener("pointermove",Ne),B.removeEventListener("pointerup",Te),B.removeEventListener("pointercancel",ve),B.removeEventListener("pointerleave",U)}},[o,w,_]),Z3(({viewport:B},J)=>{if(document.hidden)return;const ie=y===0?B.dpr:p?.8:y===2?.85:1;M.getPixelRatio()!==ie&&M.setPixelRatio(ie);const ne=Math.min(J,p?.25:.065);E.elapsed=d.current.ready?Math.max(Ki,E.elapsed)+ne:d.current.time;const fe=E.elapsed,X=c?.current,j=L.current;let de=!1;j.tracking&&!X?.tracking&&(E.hover=0),X?(j.source===c&&e&&!r&&X.tracking&&(i||(E.rotation+=X.turn-j.turn),de=X.pinch>j.pinch),j.source=c,j.turn=X.turn,j.pinch=X.pinch,j.tracking=X.tracking):(j.source=void 0,j.tracking=!1),!r&&(d.current.ready||d.current.manual)&&(E.poseTime+=ne,E.autoYaw+=ne*(.035-.016*E.progress),E.progress=xt.damp(E.progress,i?1:0,2.65,Math.min(J,.25)),Math.abs(E.progress-Number(i))<7e-4&&(E.progress=Number(i)),E.yaw=xt.damp(E.yaw,E.rotation,9,ne),E.pitch=xt.damp(E.pitch,E.pitchGoal,6,ne));const xe=E.progress,Ee=E.poseTime,De=d.current.ready?Ki:Math.min(Ki,d.current.time),Ne=xt.smoothstep,Te=xt.lerp;E.exposureTime!==De&&(jR(w.exposure,De),E.exposureTime=De);const ve=_;M0(ve,De,g.width,g.height,G,h.current),w.uniforms.uPixel.value=ve.zoom*M.getPixelRatio(),w.opening.group.visible=De<Ki,w.opening.group.visible&&w.opening.update(De,w.uniforms.uPixel.value,ve),d.current.ready&&!r&&!i&&(E.paletteTime+=Math.min(J,.25)),zC(w.uniforms,Math.max(0,E.paletteTime-1.2)),w.sky.update(fe,ve,g.width,g.height,w.exposure.uLeader.value,r||i,ne),w.keepsake.update(fe,r||i||E.drag||!!X?.tracking||d.current.manual);const U=E.yaw+.12*Math.sin(Ee*.115)+E.autoYaw;if(w.tree.rotation.set(E.pitch*.8,U,Math.sin(Ee*.32)*.0023),t&&!r&&!i){const Z=w.uniforms.uWaterTime,oe=De>=gt;w.waveLight.value=oe?1:Te(1,.065,Ne(De,mn+.2,6.49)),w.uniforms.uWaterStart.value.set(oe?0:sc.x,oe?0:sc.z),Z.value=d.current.ready?Math.max(Z.value+Math.min(J,.25),Ki-gt):Math.max(0,De-(oe?gt:mn))}w.ripples.rotation.x=w.tree.rotation.x,w.ripples.visible=!!t&&xe<.65&&w.uniforms.uWaterTime.value>0;const ce=Math.min(1,W.current.width*.94/(G.zoom*3.84));w.tree.scale.setScalar(1+(ce-1)*xe),w.tree.visible=!!t&&(!w.compact||w.exposure.uVeil.value>0),w.compact&&(w.impact.visible=w.uniforms.uWaterTime.value<w.impactEnd),w.uniforms.uTime.value=fe,w.uniforms.uMorph.value=xe,w.uniforms.uOpeningTime.value=De,w.uniforms.uHover.value=xt.damp(w.uniforms.uHover.value,E.hover,7,ne),w.foliage.visible=xe<.76,w.ribbon.visible=xe<.7,w.holiday.mesh.visible=xe<.75;const re=De<gt?0:Math.exp(-(((De-gt)/.25)**2));w.uniforms.uGuide.value=.69*re,w.uniforms.uCrownFlash.value=re,w.uniforms.uReturn.value=-1,w.contact.visible=De>=mn&&xe<.75,w.star.visible=!!t&&De>=gt,w.star.position.copy(fc).lerp(LC,xe);const ae=(1-xe*.58)*(.85+.15*Ne(De,gt,gt+.16)+.065*re);w.uniforms.uStarScale.value=ae,w.star.scale.setScalar(ae),w.star.rotation.y=-w.tree.rotation.y+Math.sin(Ee*.63)*.18,w.star.rotation.z=Math.sin(Ee*.46)*.035,E.lastPose!==xe&&(w.poseJewels(xe),E.lastPose=xe),w.chartInk.opacity=xt.smoothstep(xe,.45,.99)*.51,w.dialInk.opacity=xt.smoothstep(xe,.53,.99)*.29,w.chart.visible=w.chartInk.opacity>.001,w.dialMesh.visible=w.dialInk.opacity>.001,w.dialMesh.rotation.z=Ee*.012,w.tree.updateWorldMatrix(!0,!1),C.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse).multiply(w.tree.matrixWorld);const he=K.current;if(he){const Z=he.cue;t?!r&&!i&&(Z.quiet=!0,Z.time+=Math.min(J,.25),te(w.star.position,O),Z.x=(he.left+O.x)/he.width,Z.y=(he.top+O.y)/he.height):(Z.time=0,Z.quiet=!1)}if(fe>=E.nextAnchors&&(se(),E.nextAnchors=fe+1/36),u.current?.update(g.width,g.height,xe),!X?.tracking||!e||r){u.current?.aim();return}if(i){const Z=u.current?.aim(X.palm);if(de&&Z&&o.current){const oe=o.current.getBoundingClientRect();s("photo",{x:oe.left+Z.x,y:oe.top+Z.y},Z.id)}return}if(u.current?.aim(),!de&&fe<j.nextAim)return;j.nextAim=fe+.07;const Le=o.current?.getBoundingClientRect();if(!Le)return;const pe=o.current?.closest(".stage")?.getBoundingClientRect()??Le,Pe=pe.left+xt.clamp(X.x,0,1)*pe.width-Le.left,F=pe.top+xt.clamp(X.y,0,1)*pe.height-Le.top,P=$(Pe,F,30,!1);E.hover=P?1:0,P&&w.uniforms.uHoverAt.value.copy(P),de&&P&&(te(P,O),s("photo",{x:Le.left+O.x,y:Le.top+O.y}))}),ye.useEffect(()=>()=>{const B=new Set,J=new Set;w.all.traverse(ie=>{if("geometry"in ie&&B.add(ie.geometry),"material"in ie){const ne=ie.material;for(const fe of Array.isArray(ne)?ne:[ne])J.add(fe)}ie instanceof Pl&&ie.dispose()}),B.forEach(ie=>ie.dispose()),J.forEach(ie=>ie.dispose())},[w]),V.createElement("primitive",{object:w.all})}function tP({level:i,setLevel:e}){const t=ye.useRef({seconds:0,count:0,first:!0});return Z3((r,s)=>{const o=t.current;if(document.hidden||s<=0){o.seconds=o.count=0,o.first=!0;return}if(o.first){o.first=!1;return}if(o.seconds+=Math.min(s,.2),o.count++,o.seconds<(i===2?3.6:1.4))return;const c=o.seconds/o.count;c>1/19?e(2):i===0&&c>1/27||i===2&&c<1/34?e(1):i===1&&c<1/50&&e(0),o.seconds=o.count=0}),null}function nP({children:i,mobile:e,playing:t}){const r=ye.useRef(null),[s,o]=ye.useState(null),c=ye.useRef(null),u=V.useContext(n3);return ye.useLayoutEffect(()=>{const d=r.current,h=uS();h.style.display="block",d.appendChild(h);const m=EC(h),p=Mf.get(h);Mf.delete(h);let y=!0;const g=d.getBoundingClientRect();m.configure({gl:p?()=>p:void 0,orthographic:!0,frameloop:"demand",dpr:[1,e?1.25:1.5],camera:{position:[0,.29,10],near:.1,far:30,zoom:100},size:{width:g.width,height:g.height,top:g.top,left:g.left},onCreated:({gl:M})=>M.setClearColor(0,0)}).then(()=>{y&&o(m)},()=>{y&&u()});const _=new ResizeObserver(()=>{const M=c.current?.getState();if(!M)return;const{width:b,height:v,top:w,left:T}=d.getBoundingClientRect();b&&v&&(M.size.width!==b||M.size.height!==v)&&M.setSize(b,v,w,T)});return _.observe(d),()=>{y=!1,_.disconnect(),c.current=null,m.unmount(),h.remove()}},[]),ye.useLayoutEffect(()=>{if(!s)return;c.current=s.render(V.createElement(fS,{recover:u},i));const d=c.current.getState(),h=t?"always":"demand";d.frameloop!==h&&d.setFrameloop(h)}),V.createElement("div",{ref:r,style:{position:"absolute",inset:0,overflow:"hidden"}})}function iP(i){const e=ye.useRef(null),t=ye.useRef(null),[r,s]=ye.useState(()=>!document.hidden);ye.useEffect(()=>{const m=()=>s(!document.hidden);return document.addEventListener("visibilitychange",m),()=>document.removeEventListener("visibilitychange",m)},[]);const o=r&&i.active&&i.running,c=o&&i.pinned&&i.overlaySettled,[u,d]=ye.useState(0),h=cm();return V.createElement("div",{className:"winter-sculpture",ref:e,style:{position:"absolute",inset:0,touchAction:"none",cursor:i.pinned?"default":"grab",userSelect:"none"}},V.createElement("style",null,".winter-sculpture .winter-hit{position:absolute;top:0;left:0;width:44px;height:44px;min-height:44px;min-width:44px;background:transparent;border:0;padding:0;border-radius:50%;color:#ffe4a5;touch-action:none;box-shadow:none;cursor:pointer}.winter-sculpture .winter-hit:disabled{visibility:hidden;pointer-events:none}.winter-sculpture .winter-hit:hover{background:transparent}.winter-sculpture .winter-hit:focus-visible{outline:1px solid #ffe4a5;outline-offset:2px;box-shadow:0 0 18px #efcb7860}"),V.createElement(nP,{mobile:h,playing:o&&!c},h&&o&&!i.pinned&&V.createElement(tP,{level:u,setLevel:d}),V.createElement(eP,{...i,budget:h?u:0,overlaySettled:c,host:e,wall:t})),V.createElement("button",{className:"winter-hit",type:"button","data-winter-hotspot":"0","aria-label":"树顶星星，展信",disabled:!0,onClick:m=>{if(m.detail===0&&i.active){const p=m.currentTarget.getBoundingClientRect();i.onOpen("letter",{x:p.left+p.width/2,y:p.top+p.height/2})}}}),i.photos?.length?V.createElement(JR,{photos:i.photos,mode:i.mode,active:i.active,bridge:t}):null)}const rP="/winter-card-entry/assets/christmas-sleigh-U_MrZuum.webp";function yr(i,e,t,r,s,o){const c=i.createRadialGradient(e,t,0,e,t,r);c.addColorStop(0,"rgba("+s+","+o+")"),c.addColorStop(.27,"rgba("+s+","+o*.44+")"),c.addColorStop(1,"rgba("+s+",0)"),i.fillStyle=c,i.fillRect(e-r,t-r,r*2,r*2)}function*aP(i,e,t){const r=wn(251224),s=[],o=t>e,c=t*(o?.722:.794),u=Math.min(e/890,t/680),d=(_,M,b)=>{const v=i.createLinearGradient(0,_,0,M);return b.forEach((w,T)=>v.addColorStop(T/(b.length-1),w)),v},h=(_,M)=>{i.fillStyle=_,i.beginPath(),i.moveTo(M[0],M[1]);for(let b=2;b<M.length;b+=2)i.lineTo(M[b],M[b+1]);i.closePath(),i.fill()};i.fillStyle=d(c-t*.27,c,["#81759c00","#bea7c012","#95b9ed57","#819fc469"]),i.fillRect(0,c-t*.27,e,t*.27);function m(_,M,b,v){const w=[],T=_.length-1;let A=0;const L=Array.from({length:6},(E,I)=>{const k=2**I*u*2.4,C=Array.from({length:Math.ceil(e/k)+2},()=>r()-.5);return R=>{const N=R/k,O=Math.floor(N);return(C[O]+(C[O+1]-C[O])*(N-O))*k**.81}});for(let E=0;E<=e;E++){const I=E/e*T,k=Math.min(T-1,Math.floor(I)),C=I-k;A=A*.835+(r()-.5)*u*1.4,w[E]=c-t*(_[k]+(_[k+1]-_[k])*C)+A+L.reduce((R,N)=>R+N(E)*.63,0)}i.fillStyle=d(c-.2*t,c,[M,b]),i.beginPath(),i.moveTo(0,c),w.forEach((E,I)=>i.lineTo(I,E)),i.lineTo(e,c),i.fill();for(let E=1;E<e-1;E++){const I=w[E],k=Math.max(3,Math.round(12*u)),C=(w[Math.min(e,E+k)]-w[Math.max(0,E-k)])/k,R=Math.max(.02,Math.min(1,.31+C*.69)),N=(c-I)*(.06+r()*.17)*R,O=N*(.7*r()-.48);i.globalAlpha=v*(.26+.53*r())*R,h("#cedeff",[E,I,E+2.2*u,I+.7,E+O*.6+u,I+N*.57,E+O,I+N,E-.6*u,I+N*.29]),N>4&&r()<.52&&(i.globalAlpha*=.54,h("#b7ccea",[E,I+N*.5,E+u*2,I+N*.56,E+O,I+N*(1+r())]))}i.globalAlpha=1}m([.146,.12,.161,.133,.096,.154,.08,.087,.105,.137,.102,.157,.103,.134,.187,.14,.15],"#3e5078","#1c2e47",.49),yield,m([.116,.073,.098,.072,.086,.041,.029,.074,.056,.108,.077,.118,.104],"#2b3f60","#14263d",.145),yield;const p=(_,M,b,v)=>{i.fillStyle=v,i.beginPath(),i.moveTo(_,M-b);for(const w of[-1,1]){i.moveTo(_,M-b);for(let T=1;T<=7;T++){const A=b*T/7;i.lineTo(_+w*A*(.12+r()*.11),M-b+A),i.lineTo(_+w*A*.065,M-b+A*.91)}i.lineTo(_,M),i.closePath()}i.fill()};for(let _=0;_<3;_++){const M=["#233651","#1a2b40","#0e1b30"][_];for(let b=0;b<e;b++){const v=Math.abs(b/e-.5)*2,w=(1-.31*_)*(.028+.065*v+.019*Math.sin(b/e*19+_)+.006*Math.sin(b/e*55)),T=c-t*w;i.fillStyle=M,i.fillRect(b,T,1,c-T+1),r()<.44&&p(b,T+2,t*(.003+r()*.018),M)}yield}for(const _ of[.094,.23,.74,.9])for(let M=0;M<36;M++){const b=e*(_+(r()+r()-1)*.09),v=c-t*(.006+r()*.038),w=.18+r()*.52;yr(i,b,v,u*(2+r()*6),"252,157,78",w*.44),i.fillStyle="rgba(255,211,147,"+w+")",i.fillRect(b,v,u*1.4,u*.9)}function y(_,M,b,v){i.save(),i.translate(_,M),i.scale((r()>.5?1:-1)*b*(.74+.52*r()),b),!v&&r()>.61&&(i.fillStyle="#2a2b3d",i.fillRect(-6,-6,17,6),i.fillStyle="#ffba75",i.fillRect(-3,-4,1.7,2.5),i.fillRect(6,-4,1.7,2.5),i.translate(0,-6)),i.fillStyle="#222639",i.fillRect(-6,-8,17,9),i.fillStyle="#413443",i.fillRect(-6,-8,10,8),h("#533c41",[-6,-8,-1,-14,4,-8]),h(r()>.52?"#91a0b9":"#5b6b88",[-9,-7,-1,-15,8,-15,14,-7,3,-7,-1,-13,-6,-7]),h("#d6dbdf",[-9,-7,-1,-15,8,-15,-1,-14,-7,-7]),i.fillStyle="#263044",i.fillRect(7,-17,2,5),v&&(i.fillStyle="#343849",i.fillRect(-5,-23,7,16),h("#171e33",[-7,-21,-1.5,-37,4,-21]),h("#8aa4bf",[-7,-21,-1.5,-37,-4,-21]),i.fillStyle="#ffd699",i.fillRect(-2,-39,1,4),i.fillRect(-3.5,-38,4,.8),i.fillRect(-2.5,-19,2,4),yr(i,-1.5,-18,8,"255,180,78",.47));for(const T of[-4,0,6,9])i.fillStyle=r()<.28?"#24243b":r()<.52?"#d88351":"#ffe09f",i.fillRect(T,-5.4,1.5,2.6);i.restore(),s.push({x:_,y:M-4*b,r:b,phase:r()*6.28}),yr(i,_,M-4*b,15*b,"255,156,71",.33)}const g=o?[.053,.944]:[.092,.219,.731,.883,.962];yield;for(const _ of g){const M=Math.floor(r()*3)+2,b=_===g[0]||_===g[o?1:3];yr(i,_*e,c-t*.02,u*65,"255,168,94",.09);for(let v=0;v<11;v++){const w=_*e+u*(r()+r()-1)*90;y(w,c-t*(.014+r()*.021),u*(.21+.28*r()),!1)}for(let v=-M;v<=M;v++){const w=_*e+u*(v*22+(r()-.5)*5);if(w<0||w>e||v!==0&&r()>.67)continue;const T=u*(v===0&&b?1.04:.45+.48*r());y(w,c-t*(.003+r()*.012),T,v===0&&b),r()>.51&&p(w+u*(8+r()*4),c,u*(5+r()*18),"#0c172b")}}for(let _=0;_<156;_++){const M=r()*e,b=Math.pow(Math.abs(2*M/e-1),11);p(M,c-1,t*(.004+r()*.03+b*r()*.127),"#0b192b")}i.fillStyle=d(c,c+t*.22,["#192b41","#101c32ea","#080f1eef"]),i.fillRect(0,c,e,t-c),yield,i.fillStyle="#c2d6f733",i.fillRect(0,c,e,1);for(let _=0;_<1700;_++){const M=r()*e,b=r();i.fillStyle="rgba(135,171,202,"+(.015+r()*.098)*(1-.8*b)+")",i.fillRect(M,c+(t-c)*b,(.002+r()*.022)*e,.45+r()*.6)}return{shore:c,lights:s}}const ls=2*Math.PI,V1=i=>{const e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)};function sP(i,e,t,r,s){for(const{x:o,y:c,r:u,phase:d}of r){const h=.7+.17*Math.sin(e*1.58+d)+.13*Math.sin(e*2.4+2*d);if(yr(i,o,c,13*u,"255,168,76",.48*h),!(u<Math.min(.6,s/1400))){i.fillStyle="#ffcd83";for(let m=0;m<22;m++){const p=m/22,y=e*(1.2+p)+d+m*3.6,g=u*(1.4+p*10)*(1+Math.sin(y)*.65),_=u*(1+11*p)*Math.cos(m*2.7+d+e*.8);i.globalAlpha=(1-p)**1.6*h*(.29+.18*Math.sin(y)),i.fillRect(o-g/2+_,t+1+s*(.104+.037*Math.cos(d))*p**1.3,g,.58+.87*p)}i.globalAlpha=1}}}function oP(i,e,t,r,s){const o=s>r,c=o?7.3:8.65,u=o?10.8:12.1;if(t<0||!e.naturalWidth)return;const d=Math.floor(t/u),h=(t-d*u)/c;if(h>1.16)return;const p=(o?Math.min(r*.39,s*.221):Math.min(r*.217,s*.408,372))*[1,.9,1.04][d%3],y=p*e.naturalHeight/e.naturalWidth,g=d%3*2.1,_=r+p*1.15,M=I=>I*_-p*.575,b=I=>s*((o?.325:.255)+(o?.026:.044)*Math.sin(ls*I+g+.55)+.013*Math.sin(I*3*ls+g))+y*.025*Math.sin(I*8*ls),v=I=>Math.atan2(b(I+.002)-b(I-.002),_*.004)*.64,w=I=>{const k=v(I);return{x:M(I)-p*.42*Math.cos(k)-y*.38*Math.sin(k),y:b(I)+y*.38*Math.cos(k)-p*.42*Math.sin(k)}},T=1.52/c,A=p/310;i.save(),i.globalCompositeOperation="lighter";for(let I=0;I<2;I++)for(let k=0;k<46;k++){const C=k/46,R=h-T*C,N=w(R),O=y*(.24*C*C+.066*Math.sin(15*C-t*3.1+I*3.14)*(C+.12)),H=A*(.82+1.1*Math.sin(4.81*k)**2),G=1-V1(C);i.globalAlpha=G*(.58+.28*Math.sin(5*t+k*2.4)),i.fillStyle=I?"#ffe9cc":"#ffbb64",i.beginPath(),i.arc(N.x,N.y+O,H,0,ls),i.fill(),k%5===0&&yr(i,N.x,N.y+O,11*A,"255,170,67",.28)}for(let I=0;I<94;I++){const k=(I*.61803399+t/1.52)%1,C=w(h-T*k),R=A*(.7+1.36*Math.sin(2.77*I)**2),N=C.y+y*(.26*k*k+Math.cos(I*4.9)*(.034+.24*k));i.globalAlpha=(1-V1(k))*(.64+.36*Math.sin(6*t+I)),i.fillStyle=I%3?"#ffdf93":"#fffaf2";const O=C.x;i.beginPath(),i.arc(O,N,.64*R,0,ls),i.fill(),I%13===0&&(yr(i,O,N,R*5,"255,195,113",.34),i.fillStyle="#ffe9af",i.beginPath(),i.moveTo(O,N-3.9*R),i.quadraticCurveTo(O,N,O+2.2*R,N),i.quadraticCurveTo(O,N,O,N+3.9*R),i.quadraticCurveTo(O,N,O-2.2*R,N),i.quadraticCurveTo(O,N,O,N-3.9*R),i.fill())}i.globalAlpha=1;const L=M(h),E=b(h);yr(i,L,E,p*.62,"230,208,176",.108),i.translate(L,E),i.rotate(v(h)),i.globalCompositeOperation="source-over",i.globalAlpha=.93,i.drawImage(e,-p*.5,-y*.5,p,y),i.globalCompositeOperation="lighter",yr(i,-p*.42,y*.38,.18*y,"255,192,80",.73),yr(i,p*.49,-y*.24,.095*y,"255,118,52",.59),i.restore()}function lP({overlaySettled:i=!1,playing:e=!0}){const t=ye.useRef(null),r=ye.useRef(null),s=ye.useRef(null),o=ye.useRef(i);return ye.useEffect(()=>{o.current=i},[i]),ye.useEffect(()=>{const c=t.current,u=r.current,d=c.getContext("2d"),h=u.getContext("2d"),m=new Image;let p=0,y=0,g=0,_=[],M=0,b=performance.now(),v=0;const w=wn(241224),T=Array.from({length:124},()=>({x:w(),y:w(),phase:w()*ls,depth:.24+w()*.76}));let A=!1,L=0,E=!1,I=0,k;function C(){if(k){do{const W=k.next();if(W.done){({shore:g,lights:_}=W.value),k=void 0;return}}while(E);I=requestAnimationFrame(C)}}function R(){A=o.current;const W=matchMedia("(pointer: coarse)").matches?Math.sqrt(18e5/(p*y)):1.75,K=Math.min(A?1.15:1.75,devicePixelRatio,Math.max(1,W));u.width=Math.round(p*K),u.height=Math.round(y*K),h.setTransform(u.width/p,0,0,u.height/y,0,0)}function N(){const W=Math.min(1.75,devicePixelRatio),K=c.parentElement.clientWidth,Q=c.parentElement.clientHeight;if(p===K&&y===Q&&L===W||(cancelAnimationFrame(I),k=void 0,p=K,y=Q,L=W,!p||!y))return;const te=Math.round(y*W),se=Math.floor(te/3);c.width=Math.round(p*W),c.height=te-se,c.style.top=se*y/te+"px",c.style.height=y-se*y/te+"px",d.setTransform(c.width/p,0,0,te/y,0,-se),E&&R(),k=aP(d,p,y),C(),E&&H()}function O(W){if(M=requestAnimationFrame(O),document.hidden||!p||!y){b=W;return}if(A!==o.current)R();else if(W-b<(o.current?49:1e3/50))return;v+=Math.min(.25,(W-b)/1e3),b=W,H()}function H(){h.clearRect(0,0,p,y),sP(h,v,g,_,y),oP(h,m,v-2.46,p,y),h.fillStyle="#ffeede";for(const W of T){const K=(W.y*(y+12)+v*(7+22*W.depth))%(y+12)-6,Q=W.x*p+12*W.depth*Math.sin(W.phase+v*.6)+7*Math.cos(v*.27+W.phase),te=W.depth**3*(p>y?2:1.28)+.36;h.globalAlpha=(.13+.39*W.depth)*(.76+.24*Math.cos(W.phase+v*1.6)),h.beginPath(),h.arc(Q,K,te,0,ls),h.fill()}h.globalAlpha=1}N();const G=new ResizeObserver(N);return G.observe(c.parentElement),s.current=()=>{E=!0,cancelAnimationFrame(I),C(),p&&y&&(R(),H()),m.src=rP,b=performance.now(),M=requestAnimationFrame(O)},()=>{s.current=null,cancelAnimationFrame(I),cancelAnimationFrame(M),G.disconnect()}},[]),ye.useEffect(()=>{e&&s.current?.()},[e]),V.createElement("div",{className:"alpine-night","data-playing":e,"aria-hidden":"true"},V.createElement("canvas",{ref:t,className:"winter-range"}),V.createElement("canvas",{ref:r,className:"christmas-flight"}))}const cP="/winter-card-entry/assets/galaxy-portrait-OBF1f71_.webp",uP="/winter-card-entry/assets/galaxy-landscape-k0wo4fXE.webp";function fP(i){const e=i.width;function t(){const T=document.createElement("canvas");T.width=T.height=e;const A=T.getContext("2d");return A.scale(e,e),A}function r(T,A,L,E,I,k,C){T.save(),T.translate(A,L),T.scale(E,I);const R=T.createRadialGradient(0,0,0,0,0,C);R.addColorStop(0,k),R.addColorStop(1,k.slice(0,7)+"00"),T.fillStyle=R,T.fillRect(-1,-1,2,2),T.restore()}const s=t(),o=t(),c=t(),u=t(),d=t(),h=s.createLinearGradient(0,1,0,0);h.addColorStop(0,"#0b122449"),h.addColorStop(.65,"#0b122400"),r(o,.49,.26,.26,.21,"#ffe6bfff",.82),r(c,.63,.42,.25,.12,"#7d9ac526",.9),r(c,.47,.39,.36,.25,"#ceb2ef35",.84),r(u,.65,.74,.2,.12,"#f0bc9030",.88),r(u,.76,.61,.38,.12,"#529f8160",.92),r(u,.19,.64,.38,.15,"#427f742e",.9);const m=d.createLinearGradient(0,0,0,1);m.addColorStop(.62,"#0c182000"),m.addColorStop(.78,"#0c18204a"),m.addColorStop(1,"#0b1522a8"),d.fillStyle=m,d.fillRect(0,0,1,1);const p=i.getContext("2d");let y=-1,g=-1,_=-1;function M(T,A){A<=0||(p.globalAlpha=A,p.drawImage(T.canvas,0,0))}function b(T,A,L){y===T&&g===A&&_===L||(y=T,g=A,_=L,p.clearRect(0,0,e,e),M(s,1),M(o,.14*L),M(c,T),M(u,A),M(d,1))}function v(T,A){if(!T||!A)return;const L=T*Math.sin(Math.PI/12),E=A*Math.cos(Math.PI/12),I=(L+E)/(L*L+E*E),k=s.createLinearGradient(0,0,L*I,E*I);k.addColorStop(0,"#10152b"),k.addColorStop(.48,"#0d1327"),k.addColorStop(.78,"#091522"),k.addColorStop(1,"#080e19"),s.clearRect(0,0,1,1),s.globalAlpha=.32,s.fillStyle=k,s.fillRect(0,0,1,1),s.globalAlpha=1,s.fillStyle=h,s.fillRect(0,0,1,1);const C=y;y=-1,C>=0&&b(C,g,_)}const w=new ResizeObserver(([{contentRect:T}])=>v(T.width,T.height));return w.observe(i),{illuminate:b,dispose:()=>w.disconnect()}}function dP({shore:i,overlaySettled:e}){return V.createElement("div",{className:"winter-sky","aria-hidden":"true"},V.createElement("picture",null,V.createElement("source",{media:"(orientation:portrait)",srcSet:cP}),V.createElement("img",{src:uP,alt:"",draggable:!1})),V.createElement("canvas",{className:"sky-light",width:"256",height:"256"}),i!=="waiting"&&V.createElement(lP,{playing:i==="lit",overlaySettled:e}))}const Xr=(i,e,t)=>{const r=Math.min(1,Math.max(0,(i-e)/(t-e)));return r*r*(3-2*r)};function hP({photos:i,mode:e,pinned:t,overlaySettled:r,letterCue:s,gesture:o,score:c,onOpen:u,onReady:d,onCrown:h,onSeat:m,crossing:p}){const y=V.useContext(n3),g=ye.useRef(null),_=ye.useRef({time:0,seat:gt,ready:!1,manual:!1}),M=ye.useRef(!1),b=ye.useRef(null),v=ye.useRef({onCrown:h,onReady:d,onSeat:m});v.current={onCrown:h,onReady:d,onSeat:m};const[w,T]=ye.useState("waiting"),[A,L]=ye.useState(!p),E=ye.useRef(null),I=ye.useCallback(()=>{E.current?.(),M.current=!0,g.current&&(g.current.dataset.rendered="true")},[]),k=ye.useCallback(()=>{!_.current.ready&&M.current&&(_.current.manual=!0)},[]);return ye.useLayoutEffect(()=>{const C=g.current,R=_.current;E.current=Gl(18e3,()=>{M.current||y()});const N=C.querySelector(".winter-sky picture"),{illuminate:O,dispose:H}=fP(C.querySelector(".sky-light"));O(.17,.09,0);const G=C.querySelector(".script-roll"),W=C.querySelector(".heart-whisper");let K=0,Q=null,te=!1,se=p,$=null,B=0,J=!p,ie=null;function ne(de){de.preventDefault(),cancelAnimationFrame(K),ie??=Gl(4500,y)}function fe(){ie&&(ie(),ie=null,j())}function X(de){if(!(document.hidden||R.ready)){if(se){const xe=$===null?0:(de-$)*.001;$=de,B+=J?xe:Math.min(.12,xe),M.current||(B=Math.min(.38,B)),!J&&B>=se.resume&&(J=!0,L(!0));let Ee;try{Ee=se.advance(B)}catch{y();return}if(Ee==="hold"){K=requestAnimationFrame(X);return}Ee==="done"&&(se=void 0)}if(M.current){Q===null&&(Q=de,v.current.onSeat(de+1e3*(gt-R.time)));const xe=(de-Q)*.001;let Ee=R.time+xe*(R.manual?13:1);const De=c();if(!R.manual&&De!==void 0&&De<=Ki+1){const ce=De-Ee,re=xe*.26;Ee+=Math.min(re,Math.max(-re,ce))}R.time=Math.min(Ki,Ee),Q=de;const Ne=R.time,Te=.109*yy(Ne);(Te>0||N.style.transform)&&(N.style.transform=Te>0?"translate3d("+(100*Te).toFixed(3)+"%,0,0) scale("+(1+2.08*Te).toFixed(5)+")":""),C.dataset.filmTime=Ne.toFixed(3);const ve=Ne*.46+1.9*Xr(Ne,mn,gt);Ne<Ki?G.style.transform="translate3d(0,calc("+(-6.5-ve).toFixed(3)+" * var(--line)),0)":(G.style.setProperty("--elapsed",ve.toFixed(3)),G.style.removeProperty("transform"));const U=Ne<1.45?"stardust":Ne<4.04?"heart":Ne<mn?"fall":Ne<gt?"weave":Ne<Ki?"crown":"ready";if(C.dataset.scenePhase!==U&&(C.dataset.scenePhase=U,U==="heart"&&T("painting")),O((.17+.68*Xr(Ne,.18,2))*(1-Xr(Ne,3.8,5.7))+.09,.09+.81*Xr(Ne,mn-.14,mn+.72)-.4*Xr(Ne,8.2,11.4),Xr(Ne,gt-.14,gt+.09)*(1-Xr(Ne,gt+.1,gt+.96))),Ne>=2.52&&Ne<4.45?W.style.opacity=String(Xr(Ne,2.52,2.97)*(1-Xr(Ne,3.88,4.45))):Ne>=4.45&&W.style.opacity&&W.style.removeProperty("opacity"),!te&&Ne>=gt&&(te=!0,T("lit"),v.current.onCrown()),Ne>=Ki){R.ready=!0,v.current.onReady();return}}K=requestAnimationFrame(X)}}function j(){cancelAnimationFrame(K),Q=$=null,!ie&&!document.hidden&&!R.ready&&(K=requestAnimationFrame(X))}return C.addEventListener("webglcontextlost",ne,!0),C.addEventListener("webglcontextrestored",fe,!0),document.addEventListener("visibilitychange",j),j(),()=>{E.current?.(),ie?.(),C.removeEventListener("webglcontextlost",ne,!0),C.removeEventListener("webglcontextrestored",fe,!0),H(),cancelAnimationFrame(K),document.removeEventListener("visibilitychange",j)}},[]),V.createElement("div",{className:"entry-scene",ref:g,"data-film-time":"0.000","data-scene-phase":"stardust","data-rendered":"false",onPointerDownCapture:C=>{if(!C.isPrimary){b.current=null;return}!t&&!_.current.ready&&C.button===0&&(b.current={id:C.pointerId,x:C.clientX,y:C.clientY})},onPointerMoveCapture:C=>{const R=b.current;if(!R||C.pointerId!==R.id)return;const N=Math.abs(C.clientX-R.x),O=Math.abs(C.clientY-R.y),H=C.pointerType==="mouse"?32:Math.min(88,Math.max(54,C.currentTarget.clientWidth*.12));if(O>H&&O>N){b.current=null;return}N>H&&N>O*1.45&&(b.current=null,k())},onPointerUpCapture:()=>{b.current=null},onPointerCancelCapture:()=>{b.current=null}},V.createElement(dP,{shore:w,overlaySettled:r}),V.createElement("i",{className:"first-star","aria-hidden":"true"}),V.createElement("div",{className:"entry-pine"},V.createElement(iP,{letterCue:s,photos:i,mode:e,pinned:t,overlaySettled:r,active:!0,opened:!0,entry:_,running:A,gesture:o,onDrawn:I,onOpen:u})),V.createElement("p",{className:"heart-whisper","aria-hidden":"true"},"今晚，有一点想你。"),V.createElement(hS,null))}const ii=1.46,pP=ii+.57,Nl=2*Math.PI,Qn=Math.sin,El=Math.cos,Gu=(i,e,t)=>i+(e-i)*t,gr=i=>Math.min(1,Math.max(0,i));function Mn(i,e=0,t=1){const r=gr((i-e)/(t-e));return r*r*(3-2*r)}const H1=i=>({x:i.left+i.width*.5,y:i.top+i.height*.5}),Ea=(i,e)=>{i.style.opacity=String(gr(e))};function mP(i,e){const t=new cc(-i/2,i/2,e/2,-e/2,.1,30);M0(t,0,i,e,by(i,e));const r=new Y(-.11,1.375*1.18+.085,.19).applyAxisAngle(new Y(0,1,0),.155).add(Na).project(t);return{x:i*(1+r.x)/2,y:e*(1-r.y)/2}}function gP(i){if(!i.complete||!i.naturalWidth||!i.naturalHeight)return[];const e=document.createElement("canvas"),t=680,r=Math.round(t*i.naturalHeight/i.naturalWidth);e.width=t,e.height=r;const s=e.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0,t,r);const o=s.getImageData(0,0,t,r).data,c=wn(55271),u=[];for(let d=3;d<o.length;d+=4){if(!o[d]||c()>.34*o[d]/255)continue;const h=(d-3)/4,m=(h%t+c())/t,p=(Math.floor(h/t)+c())/r;u.push({x:m,y:p,phase:c()*Nl,depth:c(),size:c(),turn:c()-.5,release:.24+.36*Math.abs(m-.5)+.16*(1-p)+.13*c(),gold:c()>.22})}return u}function mp(i){const e=document.createElement("canvas");e.width=e.height=112;const t=e.getContext("2d"),r=t.createRadialGradient(56,56,0,56,56,56);for(const[s,o]of[[0,1],[.05,.84],[.15,.4],[.36,.16],[.61,.05],[1,0]])r.addColorStop(s,"rgba("+i+","+o+")");return t.fillStyle=r,t.fillRect(0,0,112,112),e}function G1(i,e,t,r,s){const o=1-s;return o*o*o*i+3*o*o*s*e+3*o*s*s*t+s*s*s*r}function JP(i,e){const t=$=>i.querySelector($),r=t(".cover-night"),s=t(".gate-label"),o=t("[data-unlock]"),c=t(".gate-wish"),u=t("h1"),d=t(".polestar"),h=t(".pin-stars"),m=Array.from(i.querySelectorAll(".pin-star")),p=gP(u.querySelector("img")),y=document.createElement("canvas"),g=y.getContext("2d");t(".cover-crossing").appendChild(y);const _=mp("255,172,84"),M=mp("118,186,255"),b=mp("220,171,255"),v=wn(1846),w=Array.from({length:152},()=>({age:v(),d:v()-.5,r:v(),angle:v()*Nl,phase:v()*Nl})),T=Array.from({length:218},()=>({a:v()*Nl,s:v(),z:v(),w:v(),lag:v()*.17}));let A=0,L=0,E=1,I,k,C,R,N;function O(){N=document.querySelector(".entry-pine"),A=i.clientWidth,L=i.clientHeight,E=Math.min(A/410,L/580,1.65),I=mP(A,L),k=H1(d.getBoundingClientRect()),C=m.map(de=>H1(de.getBoundingClientRect())),R=u.getBoundingClientRect();const $=Math.ceil(Math.max(R.width*.84+72*E,Math.abs(I.x-A/2)+220*E,175+54*E)),B=Math.max(0,Math.floor(A*.5-$)),J=Math.max(0,Math.floor(Math.min(k.y,I.y)-202*E)),ie=A-B*2,ne=Math.ceil(Math.min(L,C[0].y+85*E)-J),fe=Math.min(devicePixelRatio,2,Math.sqrt(21e5/(ie*ne)));y.width=Math.round(ie*fe),y.height=Math.round(ne*fe),Object.assign(y.style,{left:B+"px",top:J+"px",width:ie+"px",height:ne+"px"});const X=y.width/ie,j=y.height/ne;g.setTransform(X,0,0,j,-X*B,-j*J),i.dataset.joinPoint=I.x.toFixed(1)+","+I.y.toFixed(1)}function H($,B,J,ie=_){J<.002||B<.1||(g.globalAlpha=gr(J),g.drawImage(ie,$.x-B,$.y-B,B*2,B*2))}function G($,B,J,ie,ne=0){if(J<.001)return;const fe=ie?M:_;H($,B*3.15,.39*J,fe),H($,B*1.03,.82*J,fe),g.save(),g.translate($.x,$.y),g.rotate(ne),g.globalAlpha=gr(J),g.fillStyle=ie?"#cfeaff":"#ffebb9";for(let X=0;X<2;X++){const j=B*(X?.87:1.16);g.beginPath(),g.moveTo(-j,0),g.bezierCurveTo(-.09*j,-.014*B,-.08*j,-.03*B,0,-.105*B),g.bezierCurveTo(.08*j,-.03*B,.09*j,-.014*B,j,0),g.bezierCurveTo(.09*j,.014*B,.08*j,.03*B,0,.105*B),g.bezierCurveTo(-.08*j,.03*B,-.09*j,.014*B,-j,0),g.fill(),g.rotate(Math.PI*.5)}g.beginPath(),g.arc(0,0,B*.096,0,Nl),g.fillStyle="#fff9e9",g.fill(),g.restore()}function W($){const B=C[$],J=$<3?-1:1,ie=$<3?$:5-$,ne=Math.min(R.width*.71,A*.403,L*.46),fe=B.y-I.y,X=B.x+J*(.104-.128*ie)*ne,j=I.x+J*ne*(1.52-ie*.29),de=I.y-fe*(.05+.21*ie);return xe=>{const Ee=gr(xe),De=Ee*Ee*(2.8-1.8*Ee);return{x:G1(B.x,X,j,I.x,De),y:G1(B.y,B.y-.48*fe,de,I.y,De)}}}function K($){for(let B=0;B<6;B++){const J=B<3?B:5-B,ie=B<3?-1:1,ne=.113+J*.087+(ie>0?.049:0),fe=ii-.038*(2-J)-(ie<0?.018:0),X=($-ne)/(fe-ne),j=Mn($,.015,.16)*(1-Mn($,fe-.04,fe+.15)),de=W(B),xe=de(X),Ee=B===1||B===4,De=Ee?"#9ad5ff":J===2?"#ffedcb":"#ffc382",Ne=.32+.036*J;if($>ne&&$<fe+.36){const U=(1-Mn($,fe,fe+.35))*Mn(X,0,.17),ce=J===1?.84:1;for(let re=0;re<31;re++){const ae=re/31,he=X-ae*Ne;if(he<=0||he>1+Ne/31)continue;const Le=de(he),pe=de(he-Ne/31);g.strokeStyle=De,g.globalAlpha=U*(1-ae)**2*.89*ce,g.lineWidth=(1.28-.88*ae)*E,g.lineCap="round",g.beginPath(),g.moveTo(Le.x,Le.y),g.lineTo(pe.x,pe.y),g.stroke(),re%2===0&&H(Le,17*E,.22*U*(1-ae),Ee?M:_);const Pe=E*(6+J*1.85),F=he*14-$*3.1+J,P=Pe*Qn(F)*Qn(he*Math.PI),Z=Pe*Qn(F-Ne*14/31)*Qn((he-Ne/31)*Math.PI);g.lineWidth=.58*E,g.globalAlpha=gr(U*(1-ae)*(.25+.21*El(F))),g.beginPath(),g.moveTo(Le.x+ie*P,Le.y+P*.51),g.lineTo(pe.x+ie*Z,pe.y+Z*.51),g.stroke()}for(const re of w){const ae=X-re.age*(Ne+.13);if(ae<=0||ae>=1)continue;const he=de(ae),Le=(.6+re.age**1.8*30)*(1-.47*J/3)*E;he.x+=Le*(re.d+.38*Qn(re.angle+$*6+re.age*3)),he.y+=Le*(.57*El(re.angle+$*4)+re.age*.37);const pe=U*(1-re.age*.82)*(.4+.57*Qn($*8+re.phase)**2),Pe=(.35+1.25*re.r*re.r)*E;re.r>.962?G(he,Pe*2.8,pe,Ee,.5*re.d):(g.fillStyle=re.r>.52?"#fff6ea":De,g.globalAlpha=pe,g.fillRect(he.x-Pe*.5,he.y-Pe*.5,Pe,Pe))}}const Te=Qn(Math.PI*gr(X)),ve=.94+.12*Qn(X*8+B*.8);G(xe,(11+(9-2*J)*Te)*E*ve,j*(1-.49*Mn(X,.87,1)),Ee,.16*Qn(X*5)*ie)}}function Q($){if($<.19||$>ii+.07)return;const B=1-Mn($,1.17,ii+.04);for(const J of p){const ie=gr(($-J.release+.12)/(.87-.16*J.depth));if(ie<=0||ie>=1)continue;const ne=ie**2.1,fe=Qn(ie*Math.PI),X=J.phase+$*4.1,j=R.x+R.width*J.x,de=R.y+R.height*J.y,xe=fe*E*((J.x-.5)*45+(2+20*ne)*Qn(X)+J.turn*72*ie),Ee=fe*E*(J.turn*48*ie-14*J.depth+(3+14*ie)*El(X)),De=Gu(j,I.x,ne)+xe,Ne=Gu(de,I.y,ne)+Ee,Te=(.46+.85*J.size*J.size)*E*(1+.27*fe),ve=Mn(ie,0,.16)*(1-Mn(ie,.51,1))*B*(.18+.63*El(X*1.77)**4);J.size>.986&&J.depth>.61?G({x:De,y:Ne},Te*3.7,ve,!J.gold,J.turn*.6):(g.globalAlpha=ve,g.fillStyle=J.gold?"#ffdaa0":"#bddeff",g.fillRect(De-Te/2,Ne-Te/2,Te,Te))}}function te($){const B=Mn($,.59,ii),J={x:Gu(k.x,I.x,B)+Qn(B*Math.PI)*E*14,y:Gu(k.y,I.y,B)-Qn(B*Math.PI)*E*12},ie=Mn($,.04,.45)*(1-Mn($,ii,ii+.18));H(J,85*E,.36*ie),G(J,E*(9+11*Qn(Math.PI*B)+7*B),ie,!1,B*.34);const ne=Math.exp(-((($-ii+.015)/.103)**2));if(H(I,195*E,.57*ne,b),H(I,59*E,.79*ne),ne>.01&&(g.save(),g.translate(I.x,I.y),g.scale(1,.038),H({x:0,y:0},Math.min(215*E,A*.44),ne*.76),g.restore()),G(I,(11+31*ne)*E,.69*ne,!1,-.15),!($<ii-.16))for(const fe of T){const X=gr(($-ii+.13-fe.lag)/.52);if(X===0||X===1)continue;const j=1-(1-X)**3,de=fe.a+.19*j,xe=(11+fe.s*fe.s*95)*E*j,Ee={x:I.x+xe*Qn(de),y:I.y+xe*El(de)*(.43+.61*fe.z)-9*E*X},De=(1-X)**1.8*(.21+.78*fe.z);if(fe.w>.87)G(Ee,(1+fe.s*4.4)*E,De,fe.s>.52,de);else{g.fillStyle=fe.s<.42?"#ffe0ae":"#ccdbff",g.globalAlpha=De;const Ne=(.67+fe.w)*E;g.fillRect(Ee.x,Ee.y,Ne,Ne)}}}function se($){return $>=pP?(e(),"done"):((i.clientWidth!==A||i.clientHeight!==L)&&O(),i.dataset.bridgeTime=$.toFixed(3),Ea(o,1-Mn($,0,.24)),Ea(s,1-Mn($,.06,.29)),Ea(h,1-Mn($,.045,.175)),Ea(c,1-Mn($,.14,.47)),Ea(u,1-Mn($,.28,.71)),Ea(d,1-Mn($,.37,.87)),Ea(r,1-Mn($,.4,ii+.05)),Ea(N,Mn($,ii-.095,ii+.02)),g.clearRect(0,0,A,L),g.globalCompositeOperation="lighter",H(k,178*E,.25*Qn(Math.PI*gr($/.94))),Q($),K($),te($),$<ii?"hold":"play")}return{advance:se,resume:ii-.085}}const fs=(i,e,t)=>Math.min(t,Math.max(e,i));function xP(i,e){if(i.length!==21)return null;const t=(m,p)=>Math.hypot((i[m].x-i[p].x)*e,i[m].y-i[p].y),r=(t(0,9)+t(5,17))/2;if(!Number.isFinite(r)||r<.025)return null;let s=0,o=0;for(const m of[5,9,13,17]){const p=m+3,y=m+1,g=t(m,y)+t(y,y+1)+t(y+1,p),_=t(m,p)/Math.max(g,.001),M=(t(0,p)-t(0,y))/r;_>.81&&M>.2&&s++,(_<.68||M<.08)&&o++}const c=t(4,8)/r,u=o<4||t(0,8)/r>1.12,d=s===4?"open":o===4?"fist":"neutral",h=1-(i[0].x+i[5].x+i[9].x+i[17].x)/4;return{shape:d,gap:c,canPinch:u,size:r,palmX:h,palmY:(i[0].y+i[5].y+i[9].y+i[17].y)/4,pointerX:fs(1-i[8].x,0,1),pointerY:fs(i[8].y,0,1),pinchX:fs(1-(i[4].x+i[8].x)/2,0,1),pinchY:fs((i[4].y+i[8].y)/2,0,1)}}const Tl=240,Al=300,W1=600;class vP{constructor(){this.candidate="neutral",this.candidateSince=0,this.frames=0,this.previousGapMs=0,this.stable="neutral",this.pinchSize=0,this.lastSeen=-1/0,this.currentZoom=1,this.lastGap=0,this.holdUntil=0,this.awaitingOpen=!1}videoExpired(e,t){return e>(!t&&this.frames?Al:Tl)}reset(e){e.tracking=!1,e.palm=void 0,this.palmX=void 0,this.frames=this.lastGap=this.holdUntil=this.pinchSize=0,this.stable=this.candidate="neutral",this.currentZoom=1}update(e,t,r,s=!1){let o;const c=t-this.lastSeen,u=this.stable==="pinch"?e?.canPinch&&e.gap<.4:this.stable!=="neutral"&&e?.shape===this.stable,d=e&&this.frames>0&&c>Al&&c<=W1&&(u||this.previousGapMs<=W1&&this.previousGapMs>Tl&&Math.abs(c-this.previousGapMs)<=140);if(s||c>400&&!d||c>Tl&&(!e||!this.frames)?this.reset(r):c>Al&&!d&&(this.frames=0,this.palmX=void 0,this.holdUntil=0),s&&(this.awaitingOpen=!0),this.awaitingOpen&&(s||e?.shape!=="open"||e.gap<.51)&&(e=null),!e)return this.palmX=void 0,this.frames=0,{pose:o,shape:this.stable,zoom:this.currentZoom};const h=this.lastSeen;this.lastSeen=t;const m=Math.max(c,this.previousGapMs),p=m>Tl&&m<=Al,y=p&&Math.abs(c-this.previousGapMs)>Al-Tl;this.previousGapMs=c;const g=this.stable==="pinch"?.4:.25,_=e.canPinch&&e.gap<g?"pinch":e.shape;_!==this.candidate||this.frames===0?(this.candidate=_,this.candidateSince=t,this.frames=0):this.frames>=2&&y&&(this.frames=1,this.candidateSince=h),y&&(this.palmX=void 0),this.frames++;const M=this.frames>=3&&t-this.candidateSince>=(_==="pinch"?115:165);if(this.awaitingOpen){if(!M)return{pose:o,shape:this.stable,zoom:1};this.awaitingOpen=!1,this.stable="open"}M&&this.stable!==_&&(this.stable=_,(_==="open"||_==="fist")&&(o=_),_==="pinch"&&(this.pinchSize=e.size,r.pinch++));const b=_==="pinch"||this.stable==="pinch";e.canPinch&&this.lastGap-e.gap>.2&&(this.holdUntil=t+200),e.gap-this.lastGap>.18&&(this.holdUntil=0);const v=b||_==="fist"||t<this.holdUntil||e.canPinch&&e.gap<.51;if(this.lastGap=e.gap,v)r.palm&&(r.palm.holding=!0);else{const A=r.tracking&&r.palm,L=A?Math.hypot(e.palmX-A.x,e.palmY-A.y):1,E=fs(.27+6.8*L,.27,.88);r.palm={x:A?A.x+(e.palmX-A.x)*E:e.palmX,y:A?A.y+(e.palmY-A.y)*E:e.palmY,holding:!1}}const w=b?e.pinchX:e.pointerX,T=b?e.pinchY:e.pointerY;if(r.x=r.tracking?r.x+(w-r.x)*.62:w,r.y=r.tracking?r.y+(T-r.y)*.62:T,r.tracking=!0,(_==="neutral"||_==="open")&&this.stable!=="pinch"){if(this.palmX!==void 0){const A=e.palmX-this.palmX;Math.abs(A)>.0018&&(r.turn+=fs(A,-.09,.09)*5.4)}this.palmX=e.palmX}else this.palmX=void 0;if(this.stable==="pinch"&&_==="pinch"&&this.pinchSize){const A=fs(1+(e.size/this.pinchSize-1)*2.6,1,2.5);this.currentZoom+=(A-this.currentZoom)*.55}else this.stable!=="pinch"&&(this.currentZoom=1);return{pose:o,shape:this.stable,zoom:this.currentZoom,slowPair:p,cadenceBreak:y}}}const yP="63ccda62678e13d5070d638e067406717c299a6e72936979d7c6efc4ae9c272d.js",bP={url:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0/wasm/vision_wasm_internal.wasm",size:14936533,parts:[{hash:"f971eb4c540414a0661008b34150ed2be3b398f679360dd0fbd9480c0225772d",size:1572864},{hash:"7956059a56207c4e27f8d0e53f65520ca10c8364d267919756fa37fec041f4d2",size:1572864},{hash:"0a580e67f899d89edca576ac7c7469e8b1a0908b9c2275888b883d22582dae52",size:1572864},{hash:"122cd32bd8cc237d5a533b81c5fc502ad05be9d76cd5526288054364f5db757b",size:1572864},{hash:"2157bec27a8b030b0392147f5a6adc240328bd052b200a15ba8aee89f9dd429c",size:1572864},{hash:"e708d60839420c0f7104636454925c5a043e459613eac587c30e5a933df412d3",size:1572864},{hash:"ca0b904f96386db9357b1c87cac3968682890259ff6579a04e33107001b66345",size:1572864},{hash:"21e91c52cfb3ccd08f6db89179d9d340601b347ec2dfb84f54e56e0e22788f2c",size:1572864},{hash:"4a2f6483bbfd13f22b01beaa3f77449dff6e9b6ceac0009512ce47d0d4aca78b",size:1572864},{hash:"875cb2877570eee2ac1f5e122032c05dc9fa3ec78bd2136585ea37bd05d8130b",size:780757}]},_P={url:"https://modelscope.cn/models/litert-community/MediaPipe-HandLandmarker-Full/resolve/9c844a3971141c0f47bc808d5577aabe5bc4bcb5/hand_landmarker.task",size:7819105,parts:[{hash:"a4efc9913b405e33928c17f52c0574bcd4ae101269a10923b53845618b321077",size:524288},{hash:"9974cb24255496572d7c96abea2dec8ed5e2d513b157458b6cac1a37d4c89dbe",size:524288},{hash:"1cc5cae03dec2f074020fe463a66c4a4df21e2361af49fea05504b88d11bb2d4",size:524288},{hash:"430ed3d00429d674c3dfb87aab591b7cc96591634be6549921a0de228c0e5208",size:524288},{hash:"d7838c54fb592b2e782c44006c02f37cc1ca5bac804d805d77179c95612b4852",size:524288},{hash:"cbb09a1cecaeb580edc494e586bc3bb52d9cd02a1800437c3de158cbd4b0536e",size:524288},{hash:"d474538a0322cbd0b52c0abb96ac9852160a83ce2f0b6843e061d938b424938a",size:524288},{hash:"dd0aeacd20046d0ded5ab6b18a798e0dfd918adafa6b247dd77e1684ed8ee69b",size:524288},{hash:"d3817c514abdd963e299c73077354cb49d56ccab2a36c72079c65f831a126547",size:524288},{hash:"39ff5c5b0d02f57a423c456314e67df71186bd6800bfe84d0d1405a27d10ea11",size:524288},{hash:"50aeda3b38cf1b131655b44451f99703837e6a5568b0552717f5afb0c627a324",size:524288},{hash:"3f196dc55aa5797ab95c835c16ad8eac8841864351b84a0e47313c617641fda6",size:524288},{hash:"92a7ecebeccc5c4379f79be40ad62e3a442bc3eb19e432fb4f06a6bb2b0cb7fc",size:524288},{hash:"9017de597428f1f4c4f137f1b6be78c999f1cee11abd496214378de8bfb14bc1",size:524288},{hash:"694766d1a4472672c2b2f9901bea00b1e30c30d2709a826cf3c59b20c81185a3",size:479073}]},Do={script:yP,runtime:bP,model:_P},um="/winter-card-entry/hands/packs/";function SP(){const i=navigator.connection;if(i?.saveData||/2g|3g/.test(i?.effectiveType||""))return;const e=document.createElement("link");e.rel="preload",e.as="script",e.crossOrigin="anonymous",e.fetchPriority="low",e.href=um+Do.script;const t=()=>{document.hidden||document.head.appendChild(e)};let r=0;const s=window.setTimeout(()=>{typeof window.requestIdleCallback=="function"?r=window.requestIdleCallback(t,{timeout:2500}):t()},2200);return()=>{window.clearTimeout(s),r&&window.cancelIdleCallback(r),e.remove()}}const ef=Do.runtime.size+Do.model.size,wy=()=>new DOMException("Cancelled","AbortError");function Ca(i){if(i.aborted)throw wy()}function X1(i){const e=new Uint8Array(i.size);let t=0;const r=i.parts.map(({hash:s,size:o})=>{const c={hash:s,size:o,offset:t,bytes:e,ready:!1};return t+=o,c});return{url:i.url,bytes:e,parts:r}}function MP(){const i=X1(Do.runtime),e=X1(Do.model);return{runtime:i,model:e,received:0}}let E0,q1=Promise.resolve();function wP(){E0?.received===ef&&(E0=void 0)}async function Ey(i,e,t,r,s){Ca(e);const o=new AbortController,c=()=>o.abort();e.addEventListener("abort",c,{once:!0});let u=window.setTimeout(c,t);try{const d=await fetch(i,{method:"GET",mode:"cors",credentials:"omit",referrerPolicy:"no-referrer",signal:o.signal,cache:r});if(!d.ok||!d.body)throw new Error("Recognition file unavailable");const h=d.body.getReader();for(;;){const{value:m,done:p}=await h.read();if(p)break;window.clearTimeout(u),u=window.setTimeout(c,t),await s(m)}}finally{window.clearTimeout(u),e.removeEventListener("abort",c),c()}}async function EP(i,e,t,r){if(i.parts.some(u=>u.ready))return;let s=0,o=0,c=new Uint8Array(i.parts[0].size);if(await Ey(i.url,e,5e3,"force-cache",async u=>{let d=0;for(;d<u.length;){if(s===i.parts.length)throw new Error("Oversized public file");const h=Math.min(u.length-d,c.length-o);c.set(u.subarray(d,d+h),o),o+=h,d+=h,r(i.parts[s],o),o===c.length&&(await t(i.parts[s],c),s++,o=0,s<i.parts.length&&(c=new Uint8Array(i.parts[s].size)))}}),s!==i.parts.length)throw new Error("Incomplete public file")}async function Y1(i,e,t,r,s){const o=new Uint8Array(i.size);let c=0;if(await Ey(um+i.hash+".bin",e,16e3,t,u=>{if(c+u.length>o.length)throw new Error("Oversized local part");o.set(u,c),c+=u.length,s(i,c)}),c!==i.size)throw new Error("Incomplete local part");await r(i,o)}async function TP(i,e){const t=E0??=MP(),r=new Map;let s=-1/0,o=-1;function c(M="download"){const b=performance.now(),v=t.received===ef;if(!v&&M==="download"&&b-s<250)return;let w=t.received;for(const A of r.values())w+=A;const T=v?100:Math.min(99.9,Math.floor(w*1e3/ef)/10);M==="download"&&T===o||(s=b,o=T,e(M,T))}const u=(M,b)=>{r.set(M,b),c()};if(c(),t.received===ef)return t;const d=new AbortController,h=()=>d.abort();i.addEventListener("abort",h,{once:!0});const m=async(M,b)=>{const v=new Uint8Array(await crypto.subtle.digest("SHA-256",b));if(Array.from(v,w=>w.toString(16).padStart(2,"0")).join("")!==M.hash)throw new Error("Incorrect recognition resource");Ca(d.signal),M.ready||(M.bytes.set(b,M.offset),M.ready=!0,r.delete(M),t.received+=M.size,c())};let p=0;const y=[];async function g(M){p<2?p++:await new Promise(b=>y.push(b));try{Ca(d.signal);try{await Y1(M,d.signal,"default",m,u)}catch{Ca(d.signal),r.delete(M),c("reconnect"),await Y1(M,d.signal,"reload",m,u)}}finally{const b=y.shift();b?b():p--}}async function _(M){try{await EP(M,d.signal,m,u)}catch{Ca(d.signal)}const b=M.parts.filter(v=>!v.ready);if(b.length){for(const v of b)r.delete(v);c("reconnect"),await Promise.all(b.map(g))}}try{return Ca(i),await Promise.all([_(t.runtime),_(t.model)]),t}finally{h(),i.removeEventListener("abort",h)}}async function AP(i,e){const[t,r]=await Promise.all([pS(()=>import("./vision_bundle-CnUcSwBm.js"),[]),TP(i,e)]);Ca(i),e("initialize",100);const s=async()=>{Ca(i);const c=URL.createObjectURL(new Blob([r.runtime.bytes],{type:"application/wasm"}));try{const u=await t.HandLandmarker.createFromOptions({wasmLoaderPath:um+Do.script,wasmBinaryPath:c},{baseOptions:{modelAssetBuffer:r.model.bytes,delegate:"CPU"},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.5,minTrackingConfidence:.5});if(i.aborted)throw u.close(),wy();return u}finally{URL.revokeObjectURL(c)}},o=q1.then(s);return q1=o.then(()=>{},()=>{}),{model:await o,connections:t.HandLandmarker.HAND_CONNECTIONS}}class CP{constructor(){this.samples=[],this.locked=!1,this.until=0}clearPath(){this.samples.length=0}update(e,t,r,s,o){if(!e||e.shape!=="open"||t.shape!=="open"||e.gap<.4||t.zoom>1.03)return this.clearPath(),0;const c=e.palmX,u=(r[0].y+r[5].y+r[9].y+r[17].y)/(4*s),d=this.samples,h=d[d.length-1];if(h&&o-h.time>300&&this.clearPath(),d.length>=2&&t.cadenceBreak&&d.splice(0,d.length-1),this.locked)if(d.length&&Math.abs(c-d[0].x)>.035&&this.clearPath(),d.push({x:c,y:u,time:o}),o>=this.until&&o-d[0].time>=200)this.locked=!1,this.clearPath();else return 0;for(;d.length&&o-d[0].time>(d.length===2?t.slowPair?600:480:420);)d.shift();if(d.push({x:c,y:u,time:o}),d.length<3)return 0;const m=c-d[0].x;if(Math.abs(m)<.15||Math.abs(m)<1.5*Math.abs(u-d[0].y))return 0;let p=0,y=0;for(let g=1;g<d.length;g++){const _=(d[g].x-d[g-1].x)*Math.sign(m);_>.025&&p++,y+=Math.min(_,.09)}return p<2||y<.15?0:(this.locked=!0,this.until=o+500,this.clearPath(),m<0?1:-1)}}function RP(){return V.createElement("svg",{width:"48",height:"39",viewBox:"0 0 48 39",fill:"none",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},V.createElement("path",{d:"M4 12 24 3l20 9",fill:"#9c73494d",stroke:"#e6c79a",strokeWidth:".9"}),V.createElement("path",{d:"M10 21V8l27-2v16",fill:"#e8cfab",stroke:"#ffedc5"}),V.createElement("path",{d:"m14 11 13-1m-13 4 18-1",stroke:"#ab8053",strokeWidth:".7"}),V.createElement("rect",{x:"3.5",y:"11.5",width:"41",height:"24",rx:"2.3",fill:"#b08a60",stroke:"#ffedc7"}),V.createElement("path",{d:"M4 34V12l20 12 20-12v22",fill:"#e3bf90",stroke:"#fff0ca"}),V.createElement("path",{d:"m4 34 16-13q4-3.2 8 0l16 13q-.6 1-2 1H6q-1.6 0-2-1Z",stroke:"#ffeac6",fill:"#fae1b8"}),V.createElement("path",{d:"M18 24q0-2.6 2.2-4.8t5.1-1.6q4.8.7 5.1 5.6.2 6.3-6.5 6.5-5.4-.5-5.9-5.7Z",stroke:"#912c35",fill:"#ae3640"}),V.createElement("circle",{cx:"24",cy:"23.5",r:"4.6",stroke:"#df7c66",fill:"#8e202c",strokeWidth:".8"}),V.createElement("path",{d:"m24 19.8.9 2.9 2.8.8-2.8.7-.9 3.1-.9-3.1-2.8-.7 2.8-.8Z",fill:"#ffdf9d"}),V.createElement("path",{d:"m40 1 .75 3.3 3.2.8-3.2.6L40 9l-.76-3.3-3.3-.6 3.3-.8Z",fill:"#ffe6b2"}))}function PP(){return V.createElement("svg",{width:"23",height:"23",viewBox:"0 0 28 28",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.45",fill:"none","aria-hidden":"true"},V.createElement("path",{d:"M4 11a10 10 0 1 1 .5 8M4 5v6h6"}),V.createElement("path",{d:"m14.5 8.5 1 4.5 4.1 1.4-4.1 1-1 4.4-1.2-4.4-4-1 4-1.4Z",stroke:"none",fill:"currentColor"}))}function LP(){return V.createElement("svg",{width:"26",height:"26",viewBox:"0 0 32 32",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5",fill:"none","aria-hidden":"true"},V.createElement("path",{d:"m7.5 23.5-4.3-6.1c-2.4-3.6.7-5.2 2.8-3.2l3.8 3.9L7 7c-.6-2.5 2.8-3.4 3.5-.9l2.7 8-1.1-10c-.3-2.8 3.6-3.1 3.8-.5l1.3 10.1.9-8.8c.4-2.7 3.9-1.9 3.6.5L21 15l2.3-6.4c.9-2.3 4.2-1 3.5 1.4l-2.3 10c-1 5-3.2 8.8-9 9S10 27 7.5 23.5Z"}),V.createElement("path",{d:"m16.8 16 1 3.7 3.3 1-3.3.8-1 3.7-.8-3.7-3.4-.8 3.4-1Z",fill:"currentColor",stroke:"none"}))}const IP={none:"稍退一点，让五指完整入镜",neutral:"左右转树，捏合看图",fist:"张开手掌看照片",open:"捏合选图，握拳收起",pinch:"保持捏合，手靠近镜头可放大"};function j1(i,e){if(e==="preview")return"相机预览未能播放，点重试重新开启。";if(e==="initialize")return"识别器未能启动。可重试，或在 Safari 重新打开后开启手势。";if(e!=="permission")return"识别资源下载中断。已保留进度，点重试继续。";const t=i instanceof Error||i instanceof DOMException?i.name:"";return Ay()?(t==="NotAllowedError"||t==="SecurityError"?"微信未获得相机权限。":"微信未能打开摄像头。")+Ty:t==="NotAllowedError"||t==="SecurityError"?"相机权限未开启，可在浏览器地址栏允许相机后重试。":t==="NotFoundError"?"未找到摄像头，请连接后重试。":t==="NotReadableError"?"摄像头正被占用或无法读取，请稍后重试。":"相机未能启动，请检查摄像头后重试。"}const Ty="也可以用双指展开看照片，或用 Safari 打开这份礼物，再点「开启手势」。",Ay=()=>/iPhone/i.test(navigator.userAgent)&&/MicroMessenger/i.test(navigator.userAgent);function NP(i){const[e,t]=ye.useState("off"),[r,s]=ye.useState("permission"),[o,c]=ye.useState(0),[u,d]=ye.useState("none"),[h,m]=ye.useState(""),[p,y]=ye.useState(0),[g,_]=ye.useState(null),M=ye.useRef(null),b=ye.useRef(null),v=ye.useRef(null),w=ye.useRef(i),[T]=ye.useState(()=>new CP);ye.useLayoutEffect(()=>{!!w.current.onPhotoSwipe!=!!i.onPhotoSwipe&&T.clearPath(),w.current=i},[i,T]);const A=ye.useCallback(()=>{const C=v.current;if(!C)return;v.current=null,T.clearPath(),C.abort.abort(),window.clearTimeout(C.timer),window.clearTimeout(C.startupTimer),C.stream?.getTracks().forEach(H=>H.stop()),M.current&&(C.frame!==void 0&&M.current.cancelVideoFrameCallback(C.frame),M.current.pause(),M.current.srcObject=null),C.model?.close();const{gesture:R,onTrackingChange:N,onZoom:O}=w.current;R.current.tracking&&(R.current.tracking=!1,R.current.palm=void 0,N?.(!1)),O(1),w.current.onEnd()},[T]),L=ye.useCallback(()=>{A(),t("off"),d("none"),y(0)},[A]);ye.useEffect(()=>{const C=()=>{L(),wP()},R=()=>{document.hidden&&C()};return document.addEventListener("visibilitychange",R),window.addEventListener("pagehide",C),()=>{document.removeEventListener("visibilitychange",R),window.removeEventListener("pagehide",C),A()}},[L,A]);async function E(){if(v.current)return;const C=performance.now();if(_(null),!navigator.mediaDevices?.getUserMedia){const H=window.isSecureContext?"当前浏览器不支持相机。":"摄像头需要 HTTPS 安全连接。";m(Ay()?H+Ty:H+"也可以用双指展开看照片。"),t("error");return}const R={abort:new AbortController};v.current=R,s("permission"),c(0),t("starting"),m(""),d("none"),y(0);const N=H=>{v.current===R&&(A(),m(H),t("error"),d("none"),y(0))};let O="permission";try{let H=function(pe){if(v.current!==R)return;if(document.hidden){L();return}const Pe=performance.now(),{gesture:F,onPose:P,onTrackingChange:Z,onZoom:oe,inputBlocked:Se,selecting:be}=w.current,Je=be?45:80,Ve=!!Se?.current;K.paused&&!ae&&(ae=!0,K.play().catch(()=>N("相机预览已暂停，点重试重新开启。")));const et=K.currentTime,_e=pe!==void 0&&pe!==Ne,le=et!==Te&&(!Le||Pe-ce>=115);if((_e||le)&&!K.paused&&!K.seeking&&K.readyState>=2&&K.videoWidth&&K.videoHeight&&(!re||Pe-ce>=Je-2)){pe!==void 0&&(Ne=pe),Te=et,re=!0,ce=Pe,he=!1,K.paused||(ae=!1);try{const Ie=Math.min(1,448/Math.max(K.videoWidth,K.videoHeight)),ze=Math.max(1,Math.round(K.videoWidth*Ie)),He=Math.max(1,Math.round(K.videoHeight*Ie));(xe.width!==ze||xe.height!==He)&&(xe.width=ze,xe.height=He,K.dataset.portrait=String(He>ze)),Ee.drawImage(K,0,0,ze,He);const Oe=ne.detectForVideo(xe,Pe).landmarks[0]||[],at=ze/He,ee=xP(Oe,at),je=F.current.tracking,Ge=De.update(ee,Pe,F.current,Ve),Ye=w.current.onPhotoSwipe;if(Ye){const ke=T.update(ee,Ge,Oe,at,Pe);ke&&Ye(ke)}if(!U&&Ge.pose==="fist"&&(U=!0,_({...X,fist:Math.round(performance.now()-C)})),je!==F.current.tracking&&Z?.(F.current.tracking),Ge.pose&&P(Ge.pose),(Math.abs(ve-Ge.zoom)>.012||ve!==1&&Ge.zoom===1)&&(ve=Ge.zoom,oe(ve)),d(F.current.tracking?Ge.shape:"none"),y(Oe.length),de){const Fe=Math.max(1,Math.round(240/at));if((j.width!==240||j.height!==Fe)&&(j.width=240,j.height=Fe),de.clearRect(0,0,240,Fe),Oe.length){de.lineWidth=1.65,de.strokeStyle="#f4d993",de.beginPath();for(const{start:tt,end:dt}of fe)de.moveTo(Oe[tt].x*240,Oe[tt].y*Fe),de.lineTo(Oe[dt].x*240,Oe[dt].y*Fe);de.stroke(),de.fillStyle="#fff6dd";for(const tt of Oe)de.beginPath(),de.arc(tt.x*240,tt.y*Fe,2,0,Math.PI*2),de.fill()}}}catch{N("手势识别已中断，可重新开启。");return}}else{if(Pe-ce>1e4){N("相机画面没有更新，点重试重新开启。");return}const Ie=De.videoExpired(Pe-ce,K.paused);if(Ve||Ie&&!he){const ze=F.current.tracking;De.update(null,Pe,F.current,Ve),T.clearPath(),ze&&(Z?.(!1),d("none")),ve!==1&&(ve=1,oe(1)),Ie&&!he&&(he=!0,y(0),de?.clearRect(0,0,j.width,j.height))}}if(Le){R.frame===void 0&&(R.frame=K.requestVideoFrameCallback((ze,He)=>{R.frame=void 0,window.clearTimeout(R.timer),H(He.presentedFrames??He.mediaTime)}));const Ie=performance.now()-Pe;R.timer=window.setTimeout(H,Math.max(16,125-Ie))}else{const Ie=Je-(performance.now()-ce);R.timer=window.setTimeout(H,Ie>0?Ie:16)}};const G=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:20,max:30}}});if(v.current!==R){G.getTracks().forEach(pe=>pe.stop());return}const W=performance.now();R.stream=G;for(const pe of G.getVideoTracks())pe.addEventListener("ended",()=>N("摄像头连接已中断，请重试。"),{once:!0});const K=M.current;K.srcObject=G;let Q=0,te=0,se=0,$=!1;const B=()=>{O="preview",s(O),window.clearTimeout(R.startupTimer),R.startupTimer=window.setTimeout(()=>N("相机画面启动超时，点重试重新开启。"),3e4)},J=K.play().then(()=>{Q=performance.now()}).catch(pe=>{throw N(j1(pe,"preview")),pe}),ie=AP(R.abort.signal,(pe,Pe)=>{v.current===R&&(O=pe,pe==="initialize"&&(te=performance.now()),pe==="reconnect"&&($=!0),s(pe),c(Pe),window.clearTimeout(R.startupTimer),(pe==="initialize"||Pe===100)&&(R.startupTimer=window.setTimeout(()=>N(pe==="initialize"?"本机启动超时。请重试。":"识别程序未能载入。已保留下载进度，点重试继续。"),3e4)))}).then(pe=>v.current!==R?(pe.model.close(),pe):(R.model=pe.model,se=performance.now(),window.clearTimeout(R.startupTimer),Q||B(),pe)),[{model:ne,connections:fe}]=await Promise.all([ie,J]);if(v.current!==R)return;if(K.paused){B();try{await K.play(),Q=performance.now()}catch{N("相机画面已暂停，点重试重新开启。");return}}if(v.current!==R)return;window.clearTimeout(R.startupTimer);const X={permission:W-C,preview:Q-W,resources:te-W,initialize:se-te,ready:performance.now()-C,usedOriginParts:$};_(X),t("on");const j=b.current,de=j.getContext("2d"),xe=document.createElement("canvas"),Ee=xe.getContext("2d",{alpha:!1});if(!Ee){N("无法读取相机画面，请重试。");return}const De=new vP;let Ne=-1,Te=K.currentTime,ve=1,U=!1,ce=performance.now(),re=!1,ae=!1,he=!1;const Le=typeof K.requestVideoFrameCallback=="function";H()}catch(H){N(j1(H,O))}}const I=e==="starting"||e==="on",k=r==="permission"?"等待相机授权…":r==="preview"?"等待相机画面…":r==="initialize"?"正在本机启动识别器…":(r==="reconnect"?"重新连接":"下载识别资源")+" · "+o+"%";return V.createElement("aside",{className:"hand-control","data-hand-camera":e,"data-hand-startup":e==="starting"?r:void 0,"data-hand-shape":u,"aria-label":"手势控制"},e==="off"&&V.createElement("button",{type:"button",className:"hand-launch",onClick:E,"aria-label":"开启手势控制",title:"开启相机，用手势看照片（仅本机识别）"},V.createElement(LP,null),V.createElement("span",null,"手势")),V.createElement("div",{className:"hand-preview",hidden:!I},V.createElement("div",{className:"hand-mirror"},V.createElement("video",{ref:M,muted:!0,autoPlay:!0,playsInline:!0,"aria-label":"镜像相机预览"}),V.createElement("canvas",{ref:b,"data-hand-landmarks":p,"aria-hidden":"true"})),V.createElement("div",{className:"hand-hud","aria-hidden":"true"},e==="starting"?"准备中":p===21?"已识别":"寻找手掌"),V.createElement("p",{className:"hand-status",role:"status"},e==="starting"?k:i.selecting?u==="none"?"请把手移回画面":"移动手掌选片，拇指和食指捏合打开":i.onPhotoSwipe&&u!=="pinch"?"张掌左右挥动翻页":IP[u]),e==="starting"&&(r==="download"||r==="reconnect")&&V.createElement("progress",{className:"hand-progress",max:100,value:o,"aria-label":"识别资源下载进度"}),e==="starting"&&(r==="download"||r==="reconnect")&&V.createElement("p",{className:"hand-size"},"画面仅在本机识别"),e==="on"&&V.createElement("span",{hidden:!0,"data-hand-first-fist-ms":g?.fist}),e==="on"&&V.createElement("p",{className:"hand-keys"},i.onPhotoSwipe?"捏合放大 · 握拳收起":"张掌展开 · 握拳收起")),e==="error"&&V.createElement("div",{className:"hand-error"},V.createElement("p",{role:"alert"},h),V.createElement("button",{className:"hand-retry",type:"button","aria-label":"重试手势控制",onClick:E},"重试")),e!=="off"&&V.createElement("button",{className:"hand-close",type:"button",onClick:L,"aria-label":"关闭手势控制",title:"关闭摄像头"},V.createElement("svg",{"aria-hidden":"true",viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.7"},V.createElement("path",{d:"m5 5 10 10M15 5 5 15"}))))}const DP=Math.PI*2,FP=i=>{const e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)};function UP(i,e,t,r,s){if(s<.001)return;const o=Math.min(e*.227,t*.3),c=e*.5,u=t*.65,d=Math.sin(r*2.48)*.034+Math.sin(r*6.13+.6)*.023+Math.sin(r*10.7)*.009,h=1+.06*Math.sin(r*4.16)+.028*Math.sin(r*9.4+.3),m=.91+Math.sin(r*4.16-.1)*.055+Math.sin(r*8.9)*.022;i.save(),i.translate(c,u),i.scale(o,o),i.globalAlpha=s;function p(v,w,T,A,L){i.save(),i.translate(v,w),i.scale(T,A);const E=i.createRadialGradient(0,0,0,0,0,1);for(const[I,k]of L)E.addColorStop(I,k);i.fillStyle=E,i.fillRect(-1,-1,2,2),i.restore()}const y=(v,w,T,A)=>{i.beginPath(),i.ellipse(v,w,T,A,0,0,DP)};p(.54,.06,2.2,.28,[[0,"rgba(248,161,72,.25)"],[.48,"rgba(171,99,76,.15)"],[1,"rgba(83,52,67,0)"]]),p(0,-.52,2.08,1.85,[[0,"rgba(255,201,116,.29)"],[.25,"rgba(226,150,82,.19)"],[.6,"rgba(137,71,54,.08)"],[1,"rgba(100,52,42,0)"]]);for(let v=0;v<19;v++){const w=v/19,T=.065+w*.98,A=(.28+.17*Math.sin(v*14.52+3))*(1-w*.64),L=d*.8+Math.sin(T*13-r*1.6)*(.04+w*.22)+w*.16,E=i.createLinearGradient(L-A,0,L+A,0);E.addColorStop(0,"rgba(255,173,78,0)"),E.addColorStop(.48,"rgba(255,198,112,"+(1-w)**1.65*.53*m+")"),E.addColorStop(1,"rgba(255,176,93,0)"),i.fillStyle=E,i.fillRect(L-A,T,A*2,.016+.004*Math.sin(v))}let g=i.createLinearGradient(-.4,0,.4,0);for(const[v,w]of[[0,"#896958"],[.07,"#45353c"],[.23,"#694740"],[.54,"#aa754c"],[.78,"#583c39"],[.95,"#54484b"],[1,"#bc9474"]])g.addColorStop(v,w);i.fillStyle=g,i.beginPath(),i.moveTo(-.405,-.47),i.bezierCurveTo(-.405,-.36,-.369,-.045,-.332,-.011),i.bezierCurveTo(-.25,.068,.258,.069,.336,-.01),i.bezierCurveTo(.36,-.06,.405,-.39,.405,-.47),i.closePath(),i.fill(),y(0,-.472,.402,.076),i.fillStyle="#685044",i.fill(),y(-.007,-.466,.342,.051),g=i.createLinearGradient(-.36,0,.34,0),g.addColorStop(0,"#a48770"),g.addColorStop(.36,"#e8c695"),g.addColorStop(.57,"#ffe4ab"),g.addColorStop(1,"#bc9771"),i.fillStyle=g,i.fill(),i.lineWidth=.018,i.strokeStyle="rgba(255,224,170,.78)",i.beginPath(),i.ellipse(0,-.47,.401,.077,0,0,Math.PI),i.stroke(),i.lineWidth=.012,i.strokeStyle="rgba(236,197,154,.3)",i.beginPath(),i.moveTo(-.3,-.385),i.lineTo(-.273,-.09),i.moveTo(.312,-.38),i.lineTo(.284,-.12),i.stroke(),p(.015,-.3,.32,.29,[[0,"rgba(255,198,112,.37)"],[1,"rgba(244,152,79,0)"]]),i.strokeStyle="#392e35",i.lineWidth=.035,i.lineCap="round",i.beginPath(),i.moveTo(.009,-.48),i.lineTo(-.019,-.57),i.stroke();const _=-.51,M=_-.67*h,b=d*2.7;p(b*.39,_-.25,.48,.7,[[0,"rgba(255,220,155,.62)"],[.25,"rgba(255,183,80,.32)"],[.65,"rgba(255,115,33,.06)"],[1,"rgba(255,115,33,0)"]]),g=i.createLinearGradient(0,M,0,_),g.addColorStop(0,"#ffb359"),g.addColorStop(.32,"#ffcc77"),g.addColorStop(.67,"#fff0b6"),g.addColorStop(.86,"#fff2cc"),g.addColorStop(1,"#8ca7c1"),i.fillStyle=g,i.beginPath(),i.moveTo(b,M),i.bezierCurveTo(b+.015,M+.25,.19,_-.22,.118,_-.065),i.bezierCurveTo(.083,_+.026,-.085,_+.023,-.118,_-.083),i.bezierCurveTo(-.17,_-.25,b-.02,M+.15,b,M),i.fill(),p(0,_-.142,.076,.15,[[0,"rgba(255,255,234,.94)"],[.6,"rgba(255,247,200,.68)"],[1,"rgba(255,231,157,0)"]]),i.restore()}const zP=ye.memo(function({visible:e}){const t=ye.useRef(null);return ye.useLayoutEffect(()=>{const r=t.current,s=r.getContext("2d");if(!s)return;let o=0,c=0,u=1,d=0,h=0,m=0;function p(){const b=r.getBoundingClientRect(),v=Math.min(window.devicePixelRatio||1,1.75);!b.width||!b.height||(r.width=Math.round(b.width*v),r.height=Math.round(b.height*v),o=b.width,c=b.height,u=v,m>0&&y())}function y(){e.current&&(s.setTransform(u,0,0,u,0,0),s.clearRect(0,0,o,c),UP(s,o,c,m,FP(m/.48)))}function g(b){m+=h?(b-h)/1e3:0,h=b,y(),d=requestAnimationFrame(g)}function _(){cancelAnimationFrame(d),h=0,document.hidden||(d=requestAnimationFrame(g))}p();const M=new ResizeObserver(p);return M.observe(r),_(),document.addEventListener("visibilitychange",_),()=>{M.disconnect(),cancelAnimationFrame(d),document.removeEventListener("visibilitychange",_)}},[e]),V.createElement("canvas",{ref:t,"aria-hidden":"true","data-ember-light":"",style:{width:"100%",height:"100%",display:"block"}})}),T0=i=>Math.min(1,Math.max(0,i));function Hn(i,e,t){const r=T0((i-e)/(t-e));return r*r*(3-2*r)}function kP(){return V.createElement("svg",{viewBox:"-40 -40 80 80",className:"wax","aria-hidden":"true"},V.createElement("defs",null,V.createElement("linearGradient",{id:"wax-rim",x1:".2",y1:"0",x2:".8",y2:"1"},V.createElement("stop",{stopColor:"#ffe6a6"}),V.createElement("stop",{offset:".13",stopColor:"#df6545"}),V.createElement("stop",{offset:".39",stopColor:"#a12521"}),V.createElement("stop",{offset:".64",stopColor:"#720f1c"}),V.createElement("stop",{offset:".88",stopColor:"#ad3128"}),V.createElement("stop",{offset:"1",stopColor:"#4e1118"})),V.createElement("radialGradient",{id:"wax-press",cx:".4",cy:".79",r:".84"},V.createElement("stop",{stopColor:"#c43c2a"}),V.createElement("stop",{offset:".69",stopColor:"#91201e"}),V.createElement("stop",{offset:".92",stopColor:"#66111a"}),V.createElement("stop",{offset:"1",stopColor:"#cc5841"})),V.createElement("linearGradient",{id:"star-foil",x1:".3",x2:".82",y1:"0",y2:"1"},V.createElement("stop",{stopColor:"#ffd992"}),V.createElement("stop",{offset:".44",stopColor:"#fff6c2"}),V.createElement("stop",{offset:".67",stopColor:"#ce8942"}),V.createElement("stop",{offset:"1",stopColor:"#ffe9ad"}))),V.createElement("path",{d:"M-34-6 Q-34-16-25-24T-7-34 Q6-38 16-32 Q30-27 33-12 Q39-2 34 9 Q33 20 23 27 Q16 36 4 35 Q-8 39-19 30 Q-29 27-33 15 Q-39 6-34-6Z",stroke:"#7b2b22",strokeWidth:"2",fill:"url(#wax-rim)"}),V.createElement("circle",{r:"29.7",fill:"none",stroke:"#ffae70",opacity:".62"}),V.createElement("circle",{r:"27.2",fill:"url(#wax-press)",stroke:"#691b19",strokeWidth:"2"}),V.createElement("circle",{r:"23.2",stroke:"#ffcf85",fill:"none",strokeWidth:".95",strokeDasharray:"1.2 3.34"}),V.createElement("g",{fill:"url(#star-foil)"},V.createElement("path",{d:"M0-21C3-5 3-4 18 0C3 3 3 4 0 21C-3 4-3 3-18 0C-3-4-3-5 0-21Z"}),[45,135,225,315].map(i=>V.createElement("path",{key:i,d:"M0-17 1.6-9 0-6-1.6-9Z",transform:"rotate("+i+")"}))))}function OP(){return V.createElement("svg",{viewBox:"0 0 600 350",preserveAspectRatio:"none","aria-hidden":"true"},V.createElement("defs",null,V.createElement("linearGradient",{id:"spruce-fold",x1:".08",x2:".83",y1:"0",y2:".94"},V.createElement("stop",{stopColor:"#316151"}),V.createElement("stop",{offset:".68",stopColor:"#183e36"}),V.createElement("stop",{offset:"1",stopColor:"#0b2a24"})),V.createElement("linearGradient",{id:"spruce-hem",x1:".92",x2:".15",y1:"0",y2:"1"},V.createElement("stop",{stopColor:"#366350"}),V.createElement("stop",{offset:".5",stopColor:"#214a3f"}),V.createElement("stop",{offset:"1",stopColor:"#10382f"}))),V.createElement("path",{fill:"url(#spruce-fold)",d:"M0 0 300 195 600 0V350H0Z"}),V.createElement("path",{stroke:"#ecce8d",opacity:".86",fill:"none",strokeWidth:"1.3",d:"M0 9 300 204 600 9"}),V.createElement("path",{stroke:"#112f28",strokeWidth:"5",fill:"none",d:"M2 349 297 151 598 349"}),V.createElement("path",{fill:"url(#spruce-hem)",d:"M0 350 290 153Q300 146 310 153L600 350Z"}),V.createElement("g",{fill:"none",stroke:"#ecc589"},V.createElement("path",{d:"M0 350 290 153Q300 146 310 153L600 350",strokeWidth:"1.45"}),V.createElement("path",{d:"M12 21V338H588V21 M18 26V332H582V26",opacity:".63",strokeWidth:".9"}),[0,1].map(i=>V.createElement("g",{key:i,transform:i?"translate(600 0) scale(-1 1)":"",opacity:".72"},V.createElement("path",{d:"M26 286V324H64 M26 302Q30 320 49 324 M84 324H70 M26 280V266"}),V.createElement("path",{fill:"#f6cd8a",d:"M36 313 44 295 42 308 62 298 49 312 62 313 43 316Z M26 278 29 283 26 288 23 283Z M62 324 67 321 72 324 67 327Z"}))),V.createElement("path",{d:"M272 317H328M300 307 302 315 309 317 302 319 300 327 298 319 291 317 298 315Z",fill:"#ecc589"})))}function BP(i,e){const t=i<=e,r=e<540,s=window.matchMedia("(pointer: coarse)").matches,o=t?Math.min(e*.643,e-70-e*.216,s?860:795):Math.min(e*.795,e-(r?84:111),820),c=t?Math.min(i*(s?.91:.89),o*(s?.98:.91),s?648:605):Math.min(i*.425,e*(r&&s?1.03:r?.88:.71),620),u=t?(i-c)/2:Math.max(.042*i,.268*i-c/2),d=t?Math.min(.24*e+(e*.643-o)*.5,e-o-96):Math.min(.405*(e-o),e-o-(r?70:88)),h=Math.min(c*.605,o*.55),m=Math.min(r?43:t?54:71,c*.164),p=t||i/e<1.55,y=p?Math.min(152,i*.36,(e-d-o)*1.42):Math.min(210,e*.25),g=p?u+c*.18:u+c+y*.29,_=p?d+o+(e-d-o)*.58:d+o-.043*e;return{width:c,height:o,left:u,top:d,depth:h,seal:m,flameSize:y,flameX:g,flameY:_,portrait:t}}const Wu=1.64;function VP({opening:i,size:e,closing:t,cue:r,bookmark:s,album:o,error:c,retry:u,onClose:d,onClosed:h,onSettled:m}){const p=ye.useRef(null),y=ye.useRef(null),g=ye.useRef(0),_=ye.useRef(!1),{width:M,height:b}=e,{width:v,height:w,left:T,top:A,depth:L,seal:E,flameSize:I,flameX:k,flameY:C,portrait:R}=BP(M,b);return ye.useLayoutEffect(()=>{const N=y.current,O=p.current;let H=0,G,W=0;const K=()=>{H===N.scrollHeight-N.clientHeight&&(O.dataset.long=H>1?"yes":"no",H>1&&(s.current=T0(N.scrollTop/H),(!G||G.offsetTop>N.scrollTop||G.offsetTop+G.offsetHeight<=N.scrollTop)&&(G=Array.from(N.querySelectorAll("p")).find(se=>se.offsetTop+se.offsetHeight>N.scrollTop)),G&&(W=T0((N.scrollTop-G.offsetTop)/Math.max(1,G.offsetHeight)))),O.style.setProperty("--read-to",s.current*100+"%"),O.dataset.edge=H<=1?"both":N.scrollTop<2?"top":N.scrollTop>=H-2?"end":"middle")},Q=()=>{H=N.scrollHeight-N.clientHeight,N.scrollTop=G&&s.current>0&&s.current<1?G.offsetTop+W*G.offsetHeight:s.current*H,K()};Q(),O.contains(document.activeElement)||N.focus({preventScroll:!0});const te=new ResizeObserver(Q);return te.observe(N),N.addEventListener("scroll",K),()=>{te.disconnect(),N.removeEventListener("scroll",K)}},[o,s,c]),ye.useLayoutEffect(()=>()=>{r.current=0},[r]),ye.useLayoutEffect(()=>{const N=p.current;let O=0,H=performance.now();const G=N.querySelector(".kiss-of-light"),W=G.querySelectorAll("circle"),K=M*i.x-T-v*.5,Q=b*i.y-A-w*.5,te=(w-L)*.5,se=(B,J,ie="")=>N.style.setProperty("--"+B,J.toFixed(4)+ie);function $(){const B=performance.now(),J=g.current=Math.max(0,Math.min(Wu,g.current+(B-H)*(t?-1.63:1)/1e3));H=B;const ie=Hn(J,0,.53),ne=Hn(J,.54,.98),fe=Hn(J,.79,1.49),X=Math.sin(Math.PI*ie),j=te+fe*(w*1.08-te),de=te+L*.13-(te+L*.13)*Hn(J,.78,1.35);r.current=Hn(J,.04,1.35),se("veil",Hn(J,0,1.24));const xe=Hn(J,1.02,1.49);_.current=xe>0,se("ember",xe),se("flight-x",K*(1-ie),"px"),se("flight-y",Q*(1-ie)-w*.097*X,"px"),se("approach",.09+.91*ie),se("bank",-11*(1-ie)+6*X,"deg"),se("cover",Hn(J,0,.105)*(1-Hn(J,1.09,1.47))),se("mouth",j,"px"),se("hinge",-178*ne,"deg"),se("back",ne>.5?0:1),N.style.setProperty("--flap-z",ne>.5?"1":"5"),se("sheet-y",de,"px"),se("sheet-crop",Math.max(0,w-Math.max(0,j+L*.59-de)),"px"),se("sheet",Hn(J,.78,.9)),se("bloom",Math.sin(Math.PI*Hn(J,.36,.91)));const Ee=Hn(J,.59,1.48),De=Te=>Math.sin(Te*Math.PI)*v*.395,Ne=Te=>L*.076*(1-Te)+Te*(w*.5-4);G.style.opacity=String(Hn(J,.56,.72)*(1-Hn(J,1.36,1.6))),J>.56&&J<1.6&&W.forEach((Te,ve)=>{const U=ve%13/12,ce=Hn(J-.23*U,.59,1.48),re=(ve%3===0?1:.45)*E*(.18+.56*U),ae=3.81*ve+3*U+ce*4.18;Te.setAttribute("cx",String(v*.5+De(ce)+Math.cos(ae)*re)),Te.setAttribute("cy",String(w*.5+Ne(ce)+Math.sin(ae)*re)),Te.setAttribute("opacity",String(.37+.54*Math.sin(ae*1.55)**2))}),se("seal-x",De(Ee),"px"),se("seal-y",Ne(Ee),"px"),se("twist",Ee*38-38,"deg"),se("mark",Hn(J,.045,.17)),se("tag",Hn(J,1.34,Wu)),N.dataset.ready=String(J===Wu&&!t),(t?J>0:J<Wu)?O=requestAnimationFrame($):t?h():(m(),N.contains(document.activeElement)||y.current?.focus({preventScroll:!0}))}return $(),()=>cancelAnimationFrame(O)},[t,r,L,b,w,T,h,m,i,A,M,v]),V.createElement("div",{ref:p,role:"dialog","aria-modal":"true","aria-label":"圣诞来信","data-memory-card":"",className:"letter-room",style:{"--leaf-w":v+"px","--leaf-h":w+"px","--depth":L+"px","--wax-size":E+"px","--paper-left":T+"px","--paper-foot":b-A-w+"px","--type-size":Math.min(R?19:21,Math.max(b<540?15:16.5,v/25.8))+"px"},onKeyDown:N=>{if(N.key==="Tab"){N.preventDefault();const O=p.current,H=[y.current];O.dataset.ready==="true"&&H.push(...Array.from(O.querySelectorAll("button:enabled")));const G=H.indexOf(document.activeElement);H[(G+(N.shiftKey?-1:1)+H.length)%H.length].focus({preventScroll:!0})}}},V.createElement("div",{className:"winter-hush","aria-hidden":"true"}),V.createElement("div",{className:"hearth-light",style:{left:k,top:C,width:I}},V.createElement(zP,{visible:_})),V.createElement("div",{className:"postal",style:{left:T,top:A}},V.createElement("div",{className:"env-back","aria-hidden":"true"}),V.createElement("div",{className:"env-flap","aria-hidden":"true"},V.createElement("div",{className:"env-lining"}),V.createElement("div",{className:"env-face"}),V.createElement("svg",{viewBox:"0 0 600 210",preserveAspectRatio:"none",fill:"none",stroke:"#f3d390"},V.createElement("path",{strokeWidth:"1.5",d:"M10 0 290 194Q300 201 310 194L590 0"}),V.createElement("path",{d:"M18 0 290 188Q300 195 310 188L582 0",strokeDasharray:"2.8 4"}))),V.createElement("article",{className:"letter-leaf","aria-label":"信纸"},V.createElement("div",{className:"leaf-script","aria-hidden":"true"}),V.createElement("div",{className:"ink-window"},V.createElement("div",{ref:y,className:"leaf-body","data-letter":"",role:"region",tabIndex:0,"aria-label":"信的正文"},c?V.createElement("button",{type:"button",className:"request-letter",onClick:()=>{y.current?.focus({preventScroll:!0}),u()}},"再取一次信"):o?o.letter?o.letter.split(`
`).map((N,O)=>V.createElement("p",{key:O},N)):V.createElement("p",null,"这封信还在准备中。"):V.createElement("p",null,"正在取信…"))),V.createElement("div",{className:"reading-thread","aria-hidden":"true"},V.createElement("i",null)),V.createElement("div",{className:"village-light","aria-hidden":"true"})),V.createElement("div",{className:"env-pocket"},V.createElement(OP,null)),V.createElement("svg",{className:"kiss-of-light","aria-hidden":"true"},Array.from({length:45},(N,O)=>V.createElement("circle",{key:O,r:E*(O%5===0?.037:.016),fill:O%2?"#ffe8a7":"#ffbd52"}))),V.createElement("div",{className:"seal-flight"},V.createElement("button",{type:"button","aria-label":"收起",title:"收起",className:"return-letter",onClick:d},V.createElement(kP,null),V.createElement("span",null,"收起")),V.createElement("div",{className:"seal-flash","aria-hidden":"true"}))))}const vr=i=>Math.min(1,Math.max(0,i));function ki(i,e=0,t=1){const r=vr((i-e)/(t-e));return r*r*(3-2*r)}function HP(i,e){const t=i>=e*1.16,r=t&&e<550,s=Math.round(Math.min(13,Math.max(6,Math.min(i,e)*.013))),o=r?18:Math.round(Math.max(24,Math.min(43,e*.042))),c=t?i*(r?.36:.34):i*.5,u=i>=700&&e>=700,d=r?e*.79:e-(u?Math.max(89,e*.096):t?Math.max(68,e*.091):Math.max(74,e*.119)),h=r?e*.086:t?e*.051:Math.max(e*.15,67),m=r?e*.92:d-Math.max(61,e*.086),p=(h+m)/2,y=r?Math.min(i*.549,2*(c-56)):t?Math.min(i*.576,2*(c-75)):i*.902,g=Math.max(85,m-h);return{width:i,height:e,pad:s,foot:o,cx:c,cy:p,boundsW:y,boundsH:g,treeX:t?.245:0,split:t,short:r,trayY:d}}function GP(i,e,t,r,s,o){const{width:c,height:u,cx:d,cy:h,treeX:m,split:p}=s,y=ki(o,.05,.88),g=ki(o,.13,.87),_=r.x*c,M=r.y*u,b=Math.min(u*.24,c*.22),v=$=>{const B=Math.sin(Math.PI*$);return[_+(d-_)*$+b*B*(p?-.3:.46),M+(h-M)*$-b*B*.61]},[w,T]=v(g),A=1-ki(o,.19,1),L=i.querySelector(".print-flight"),E=.012+.988*(1-Math.pow(1-vr((o-.14)/.86),1.86)),I=Math.max(T,(s.boundsH*.5+u*.043)*E),k=Math.min(c-(c-d<d?c-d:d)*E,Math.max(w,d*E));L.style.transform="translate3d("+(k-d)+"px,"+(I-h)+"px,0) perspective(1750px) rotateY("+68*A+"deg) rotateX("+-12*A+"deg) rotate("+-16*A+"deg) scale("+E+")",L.style.opacity=String(ki(o,.12,.39)),L.style.setProperty("--scan",String(.63*Math.sin(Math.PI*ki(o,.22,.97)))),L.style.setProperty("--cross",-60+120*ki(o,.22,1)+"%"),i.style.setProperty("--focused",String(y)),i.style.setProperty("--tools",String(ki(o,.57,.96)));const C=t.querySelector(".entry-pine"),R=C.querySelector("[data-revealed=true]");C.style.transform="translate3d("+100*m*y+"%,"+(p||R?0:-10*y)+"%,0) scale("+(1-y*(p?R?.32:.106:0))+")",C.style.filter="blur("+y*(p?2.9:4.3)+"px) brightness("+(1+y*.14)+")";const N=t.querySelector(".entry-scene .star-script");N.style.visibility=y>.24?"hidden":"";const O=e.getContext("2d"),H=Math.min(1.5,devicePixelRatio);if(o===1||o===0){O.clearRect(0,0,e.width,e.height),e.hidden=!0;return}e.hidden=!1,(e.width!==Math.round(c*H)||e.height!==Math.round(u*H))&&(e.width=Math.round(c*H),e.height=Math.round(u*H)),O.setTransform(H,0,0,H,0,0),O.clearRect(0,0,c,u),O.globalCompositeOperation="lighter";const G=(1-ki(o,.63,1))*ki(o,0,.09),W=vr(o/.76);function K($,B,J,ie){const ne=O.createRadialGradient($,B,0,$,B,J);ne.addColorStop(0,"#fff8df"),ne.addColorStop(.13,"#ffd794dc"),ne.addColorStop(.42,"#ef933b4f"),ne.addColorStop(1,"#c4742a00"),O.fillStyle=ne,O.globalAlpha=ie,O.fillRect($-J,B-J,J*2,J*2)}function Q($,B){const J=ki($),[ie,ne]=v(J),fe=$*7.5+B*2.39-o*2,X=Math.sin(Math.PI*$)*b*(.45+.06*B);return[ie+X*Math.cos(fe),ne+X*.83*Math.sin(fe)]}for(let $=0;$<4;$++){O.beginPath();for(let ie=0;ie<=46;ie++){const[ne,fe]=Q(W*ie/46,$);O.lineTo(ne,fe)}O.globalAlpha=G*($===0?.89:.43),O.lineWidth=$===0?1.35:.64,O.strokeStyle=$===2?"#e4eaff":"#ffd38d",O.stroke();const[B,J]=Q(W,$);K(B,J,$===0?34:18,G)}for(let $=0;$<172;$++){const B=$*.618034%1,[J,ie]=Q(W*B,$%4),ne=$*2.4+o*1.6,fe=(5+$*67%71)*Math.pow(Math.sin(B*Math.PI),.6)*(.28+o*1.42),X=J+fe*Math.cos(ne),j=ie+fe*Math.sin(ne),de=G*(.4+.6*Math.pow(Math.cos($+9*o),2));$%6===1&&K(X,j,4+$%15,de*.6),O.beginPath(),O.arc(X,j,.48+$%8*.16,0,Math.PI*2),O.globalAlpha=de,O.fillStyle=$%4===0?"#edeeff":"#ffe2a0",O.fill()}const te=G*(1-ki(o,.14,.5));K(_,M,78,te);const se=O.createLinearGradient(_-b,M,_+b,M);se.addColorStop(0,"#ffd59100"),se.addColorStop(.5,"#fff4ce"),se.addColorStop(1,"#ffd59100"),O.globalAlpha=te,O.fillStyle=se,O.fillRect(_-b,M-1,2*b,2),O.globalAlpha=1}function $1(i,e,t){const r=Math.abs(e),s=vr(r);i.style.transform="perspective(1300px) translate3d("+-t*e+"px,"+(-18*Math.sin(s*Math.PI)+23*s)+"px,"+-230*s+"px) rotateY("+e*36+"deg) rotate("+-e*7+"deg)",i.style.opacity=String(1-ki(r,.38,1)),i.style.zIndex=r<.5?"2":"1",i.style.filter=s<.03?"none":"brightness("+(1-.36*s)+") blur("+s*s*4+"px)"}const WP={more:V.createElement(V.Fragment,null,[5,12,19].map(i=>V.createElement("circle",{key:i,cx:i,cy:"12",r:"1.4",fill:"currentColor"}))),music:V.createElement(V.Fragment,null,V.createElement("path",{d:"M9 17V6l11-3v12M9 9l11-3"}),V.createElement("ellipse",{cx:"6",cy:"18",rx:"3",ry:"2.3"}),V.createElement("ellipse",{cx:"17",cy:"16",rx:"3",ry:"2.3"})),full:V.createElement("path",{d:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"}),zoom:V.createElement(V.Fragment,null,V.createElement("circle",{cx:"10",cy:"10",r:"6.5"}),V.createElement("path",{d:"m15 15 6 6M7 10h6m-3-3v6"})),album:V.createElement(V.Fragment,null,V.createElement("rect",{x:"5",y:"4",width:"15",height:"16",rx:"1.4"}),V.createElement("path",{d:"m5 15 4.5-4.5 4.2 4 2.5-2.3 3.8 3.5M2.1 7.5v13a2 2 0 0 0 2 2h12"}),V.createElement("circle",{cx:"15",cy:"8.2",r:"1"})),shuffle:V.createElement("path",{d:"M3 6h2c5.6 0 6.8 12 13 12h3m-3-3 3 3-3 3M3 18h2c1.7 0 3.1-1 4.3-2.7m4.5-6.5C15 7 16 6 18 6h3m-3-3 3 3-3 3"}),chart:V.createElement(V.Fragment,null,V.createElement("path",{d:"m5 16 3-10 7 4 4 7-14-1"}),[[5,16],[8,6],[15,10],[19,17]].map(([i,e])=>V.createElement("circle",{key:i,cx:i,cy:e,r:"1.65",fill:"currentColor"}))),letter:V.createElement(V.Fragment,null,V.createElement("path",{d:"M2.5 5.5h19v13h-19z"}),V.createElement("path",{d:"m3 6 9 7 9-7"})),tree:V.createElement("path",{d:"m12 2-5 7h2l-4.8 6h3l-3.6 4H20l-3.5-4h3L15 9h2Zm0 17v3"}),next:V.createElement("path",{d:"m9.5 5 7 7-7 7"}),prev:V.createElement("path",{d:"m14.5 5-7 7 7 7"}),close:V.createElement("path",{d:"m6 6 12 12M18 6 6 18"}),arrow:V.createElement("path",{d:"M3 12h17m-6-6 6 6-6 6"}),star:V.createElement(V.Fragment,null,V.createElement("path",{d:"m12 1 1.8 8.7L22 12l-8.2 2.3L12 23l-1.8-8.7L2 12l8.2-2.3Z"}),V.createElement("path",{d:"m6.2 5.6 11.6 12.8m.1-12.8L6 18.4",opacity:".55"}))};function Cl({name:i}){return V.createElement("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.45",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},WP[i])}function Z1(i,e,t){return Math.max(e,Math.min(t,i))}function J1({photo:i,variant:e,attempt:t=0,onFailure:r,onSessionExpired:s,previews:o,onLoad:c,...u}){const[d,h]=ye.useState(""),m=ye.useRef(null);ye.useLayoutEffect(()=>{const y=new AbortController,g=Gl(e==="preview"?18e3:25e3,()=>{m.current=null,y.abort(),r()});m.current=g;let _="";async function M(){let b=o?.get(i.id);if(!b||t){const v=await mS(i.id,e,y.signal);if(y.signal.aborted)return;if(v.status===401){s();return}if(!v.ok||v.headers.get("content-type")?.split(";")[0]!=="image/webp")throw Error("Photo unavailable");if(b=await v.blob(),y.signal.aborted)return}o&&(o.delete(i.id),o.set(i.id,b),o.size>3&&o.delete(o.keys().next().value)),_=URL.createObjectURL(b),h(_)}return i.cloudMedia&&M().catch(()=>{y.signal.aborted||r()}),()=>{g(),m.current=null,y.abort(),_&&URL.revokeObjectURL(_)}},[i.id,i.cloudMedia,e,t,r,s,o]);let p=e==="preview"&&i.preview||i.src;return i.cloudMedia?p=d:t&&!/^(blob|data):/.test(p)&&(p+="?try="+t),p?V.createElement("img",{...u,src:p,onError:()=>{m.current&&r()},onLoad:y=>{m.current&&(m.current(),m.current=null,c?.(y))}}):null}function XP(i){if(!i.src.startsWith("data:image/"))return;const e=document.createElement("canvas");e.width=e.height=1;const t=e.getContext("2d");if(!t)return;t.drawImage(i,0,0,1,1);const[r,s,o]=t.getImageData(0,0,1,1).data;i.closest("figure")?.style.setProperty("--reflected",`rgba(${r},${s},${o},.28)`)}function qP({photo:i,zoom:e,onSessionExpired:t,active:r,previews:s}){const[o,c]=ye.useState(!1),[u,d]=ye.useState(0),[h,m]=ye.useState(!1),[p,y]=ye.useState("off"),[g,_]=ye.useState(0),M=e>1.03&&p!=="off",b=!r||p==="ready"?null:M?p:o?"error":h?null:"loading",[v,w]=ye.useState(!1);ye.useEffect(()=>{if(w(!1),b==="loading")return Gl(3e3,()=>w(!0))},[b,M]);const T=ye.useCallback(()=>c(!0),[]),A=ye.useCallback(()=>y("error"),[]);ye.useEffect(()=>{e>1.03&&(i.preview||i.cloudMedia)&&p==="off"&&y("loading")},[e,i.preview,i.cloudMedia,p]);const[L,E]=ye.useState({x:50,y:50}),I=ye.useRef(null),k={transform:"scale("+e+")",transformOrigin:L.x+"% "+L.y+"%"};return V.createElement("div",{className:"print-image","data-zoom":r?e.toFixed(2):void 0,style:{touchAction:"none"},onPointerDown:C=>{!C.isPrimary||e<=1.03||C.target.closest("button")||(I.current={x:C.clientX,y:C.clientY,ox:L.x,oy:L.y},C.currentTarget.setPointerCapture(C.pointerId))},onPointerMove:C=>{const R=I.current;if(!R||!C.isPrimary||e<=1.03)return;const N=C.currentTarget.getBoundingClientRect();E({x:Z1(R.ox-(C.clientX-R.x)*100/N.width/(e-1),0,100),y:Z1(R.oy-(C.clientY-R.y)*100/N.height/(e-1),0,100)})},onPointerUp:()=>{I.current=null},onPointerCancel:()=>{I.current=null}},V.createElement("img",{className:"print-proof",src:i.thumb,onLoad:C=>XP(C.currentTarget),alt:"","aria-hidden":"true",style:k,draggable:!1}),!o&&V.createElement(J1,{photo:i,variant:"preview",previews:s,attempt:u,onSessionExpired:t,className:(r?"memory-image":"old-image")+(h?" is-ready":""),alt:r?"我们的照片 "+i.id:"",decoding:"async",fetchPriority:"high",style:k,draggable:!1,onLoad:()=>m(!0),onFailure:T}),(p==="loading"||p==="ready")&&V.createElement(J1,{photo:i,variant:"full",attempt:g,onSessionExpired:t,className:(r?"detail-image":"old-image")+(p==="ready"?" is-ready":""),"aria-hidden":"true",alt:"",decoding:"async",fetchPriority:"high",style:k,draggable:!1,onLoad:()=>y("ready"),onFailure:A}),b==="loading"&&v&&V.createElement("span",{className:"image-wait",role:"status"},M?"正在载入高清照片…":"正在载入大图…"),b==="error"&&V.createElement("button",{type:"button",className:"image-retry",onClick:()=>{M?(_(C=>C+1),y("loading")):(c(!1),d(C=>C+1))}},M?"重试高清照片":"重新载入大图"))}const K1=i=>String(i).padStart(2,"0");function YP(i){const{opening:e,size:t,album:r,photos:s,index:o,random:c,closing:u,onClose:d,onClosed:h,onSwipeReady:m}=i,p=ye.useRef(new Map).current,y=s[o],g=y?.id,_=ye.useRef(null),M=ye.useRef(null),b=ye.useRef(null),v=ye.useRef(null),w=ye.useRef(0),T=ye.useRef(0),A=ye.useRef(0),L=ye.useRef(new Map),E=ye.useRef(null),I=ye.useRef(0),[k,C]=ye.useState(!1),[R,N]=ye.useState(!1),[O,H]=ye.useState(),[G,W]=ye.useState({id:g,index:o,photo:y,dir:1}),[K,Q]=ye.useState(0),te=Math.max(g&&O===g?2:1,i.gestureZoom),se=te>1.03,$=HP(t.width,t.height),{width:B,height:J,cx:ie,cy:ne,boundsW:fe,boundsH:X,foot:j,pad:de,short:xe,split:Ee,trayY:De}=$,Ne=ye.useRef($);Ne.current=$;const Te=Math.min(B*.84,Math.max(fe*.7,Math.min(fe,X*1.24))),ve=ye.useRef(Te);ve.current=Te;const U=ye.useRef(0);g!==G.id?(W({id:g,index:o,photo:y,former:G.photo,dir:U.current||Math.sign(o-G.index)||1}),H(void 0),Q(0)):o!==G.index&&W({...G,index:o});const ce=ye.useRef(e);function re(){const _e=_.current?.parentElement?.querySelector("[data-nebula-wall][data-revealed=true]");if(!_e||!g)return;const le=_e.querySelector('[data-nebula-photo="'+CSS.escape(g)+'"]');if(!le)return;const Ie=_e.getBoundingClientRect(),ze=le.getBoundingClientRect();Ie.width&&Ie.height&&(ce.current={...e,x:(ze.left+ze.width/2-Ie.left)/Ie.width,y:(ze.top+ze.height/2-Ie.top)/Ie.height})}function ae(_e){w.current=_e,_.current&&M.current&&GP(_.current,M.current,_.current.parentElement,ce.current,Ne.current,_e)}function he(_e){w.current===1&&_e<1&&re(),cancelAnimationFrame(T.current),w.current=_e,T.current=requestAnimationFrame(()=>ae(w.current))}function Le(_e){cancelAnimationFrame(T.current),!_e&&w.current===1&&re();const le=performance.now(),Ie=w.current,ze=(_e?1150:790)*Math.abs(_e-Ie);function He(Oe){const at=ze?vr((Oe-le)/ze):1;ae(Ie+(_e-Ie)*at),at<1?T.current=requestAnimationFrame(He):_e?(C(!0),i.onSettled()):h()}T.current=requestAnimationFrame(He)}ye.useLayoutEffect(()=>{const _e=_.current.parentElement,le=_e.querySelector(".entry-pine"),Ie=_e.querySelector(".entry-scene .star-script");return b.current?.focus({preventScroll:!0}),()=>{cancelAnimationFrame(T.current),cancelAnimationFrame(A.current),le.style.removeProperty("transform"),le.style.removeProperty("filter"),Ie.style.removeProperty("visibility")}},[]),ye.useLayoutEffect(()=>{ae(w.current)},[t.width,t.height]),ye.useLayoutEffect(()=>(u&&(C(!1),L.current.clear(),E.current=null),Le(u?0:1),()=>cancelAnimationFrame(T.current)),[u]),ye.useEffect(()=>{m(!!g&&k&&!se&&!R&&!u&&!G.former)},[g,k,se,R,u,G.former,m]);function pe(_e,le){I.current=_e;const Ie=_.current?.querySelector("[data-current-print]"),ze=_.current?.querySelector("[data-adjacent]");Ie&&$1(Ie,_e,ve.current),ze&&$1(ze,_e-le,ve.current);const He=_.current?.querySelector(".travel-glint");if(He){He.style.opacity=String(Math.sin(Math.PI*vr(Math.abs(_e))));const Oe=le*.5-_e;He.style.transform="translate3d("+Oe*ve.current*.72+"px,0,0) rotate("+Oe*10+"deg)"}}function Pe(_e,le,Ie){cancelAnimationFrame(A.current);const ze=performance.now();pe(_e,le);const He=Oe=>{const at=vr((Oe-ze)/Ie),ee=Math.pow(1-at,3)*(1+2*at);pe(_e*ee,le),at<1?A.current=requestAnimationFrame(He):(W(je=>je.former?{...je,former:void 0}:je),Q(0))};A.current=requestAnimationFrame(He)}ye.useLayoutEffect(()=>{if(G.former){const _e=U.current?I.current:0;Pe(_e-G.dir,-G.dir,Math.max(230,650*(1-Math.abs(_e)*.77)))}else pe(0,0);U.current=0},[g]),ye.useLayoutEffect(()=>{K&&pe(I.current,K)},[K]),ye.useLayoutEffect(()=>{const _e=v.current,le=_e?.querySelector('[aria-current="true"]');_e&&le&&_e.scrollTo({left:le.offsetLeft-(_e.clientWidth-le.offsetWidth)/2,behavior:w.current<.5?"instant":"smooth"})},[g,c,B,J]);function F(_e){return s.length>1&&(_e<0?o>0:c||o<s.length-1)}function P(_e,le=!1){u||!F(_e)||(le||(I.current=0),H(void 0),U.current=_e,i.onStep(_e))}function Z(_e){if((_e.key==="ArrowLeft"||_e.key==="ArrowRight")&&(_e.preventDefault(),P(_e.key==="ArrowLeft"?-1:1)),_e.key==="Tab"){const le=Array.from(b.current.querySelectorAll("button:enabled")),Ie=le.indexOf(document.activeElement);(Ie<0||!_e.shiftKey&&Ie===le.length-1||_e.shiftKey&&Ie===0)&&(_e.preventDefault(),le[_e.shiftKey?le.length-1:0]?.focus({preventScroll:!0}))}}function oe(){const[_e,le]=Array.from(L.current.values());return _e&&le?Math.hypot(_e.x-le.x,_e.y-le.y):0}function Se(_e){if(!k||u||_e.button!==0||_e.target.closest("button,.proofs")||L.current.size>=2||G.former)return;se||_e.currentTarget.setPointerCapture(_e.pointerId);const le=_e.clientX,Ie=_e.clientY;L.current.set(_e.pointerId,{x:le,y:Ie}),L.current.size===1&&(cancelAnimationFrame(A.current),Q(0),pe(0,0));const ze=L.current.size===2;ze&&(pe(0,0),Q(0)),E.current={x:le,y:Ie,span:oe(),mode:ze?"pinch":"wait",time:performance.now(),zoom:te},N(!0)}function be(_e){const le=E.current;if(!le||!L.current.has(_e.pointerId))return;L.current.set(_e.pointerId,{x:_e.clientX,y:_e.clientY});const Ie=_e.clientX-le.x,ze=_e.clientY-le.y;if(le.mode==="pinch"){const He=oe()-le.span;if(le.zoom>1.03){He<-26&&H(void 0);return}He>49&&H(g),se||he(1-.72*vr((-He-5)/Math.max(90,le.span*.83)));return}if(!se){if(le.mode==="wait"&&Math.hypot(Ie,ze)>8&&(Math.abs(Ie)>Math.abs(ze)*1.12?le.mode="turn":ze>0&&(le.mode="fold")),le.mode==="fold")he(1-.55*vr(ze/(J*.32)));else if(le.mode==="turn"){const He=Ie<0?1:-1;Q(F(He)?He:0);const Oe=vr(Math.abs(Ie)/Te);pe(He*(F(He)?.93*Oe:.11*Math.sqrt(Oe)),He)}}}function Je(_e){const le=E.current;if(!L.current.delete(_e.pointerId)||!le)return;const Ie=_e.type==="pointercancel";if(E.current=null,L.current.clear(),N(!1),le.mode==="pinch"||le.mode==="fold")!Ie&&w.current<.768?d():w.current<1&&Le(1);else if(le.mode==="turn"){const ze=le.x-_e.clientX,He=ze>0?1:-1,Oe=Math.abs(ze)/Math.max(1,performance.now()-le.time);!Ie&&F(He)&&(Math.abs(ze)>Math.min(100,Te*.19)||Math.abs(ze)>24&&Oe>.53)?P(He,!0):Pe(I.current,He,295)}}const Ve=G.former??(K?s[o+K]??i.nextPrint:void 0);function et(_e,le){const Ie=_e.width/_e.height,ze=Math.min(fe-2*de,(X-de-j)*Ie),He=ze/Ie,Oe=Math.round(ze)+de*2,at=Math.round(He)+de+j;return V.createElement("figure",{key:_e.id,className:"silver-print","data-current-print":le?"":void 0,"data-adjacent":le?void 0:"","aria-hidden":!le,style:{width:Oe,height:at,left:-Oe/2,top:-at/2,padding:de,paddingBottom:j}},le||G.former?V.createElement(qP,{active:le,photo:_e,zoom:le?te:1,previews:p,onSessionExpired:i.onSessionExpired}):V.createElement("img",{className:"next-proof",alt:"",src:_e.thumb,draggable:!1}),V.createElement("div",{className:"paper-mark",style:{height:j},"aria-hidden":"true"},V.createElement("i",null),V.createElement("img",{src:i3,alt:"",draggable:!1}),V.createElement("i",null)),le&&i.quote&&V.createElement("figcaption",null,i.quote),V.createElement("i",{className:"paper-shine","aria-hidden":"true"}))}return V.createElement("div",{ref:_,className:"photo-room","data-layout":xe?"short":Ee?"wide":"tall","data-settled":k&&!u,"data-changing":!!G.former,"data-dragging":R,onPointerDown:Se,onPointerMove:be,onPointerUp:Je,onPointerCancel:Je},V.createElement("div",{className:"focus-falloff","aria-hidden":"true"}),V.createElement("div",{className:"balsam",style:{left:50+$.treeX*100+"%"},"aria-hidden":"true"},Array.from({length:54},(_e,le)=>{const Ie=le*.618034%1,ze=le*71%53/53;return V.createElement("i",{key:le,style:{left:50+Math.cos(le*81.5)*(15+Ie*33)+"%",top:Ie*90+6+"%",width:.5+Math.pow(ze,3)*6+"%",opacity:.065+.23*(le%4)/4,animationDelay:-(le%17)*.43+"s"}})})),V.createElement("canvas",{className:"emulsion-light",ref:M,"aria-hidden":"true"}),V.createElement("section",{ref:b,className:"memory-card photograph","data-memory-card":"",tabIndex:-1,role:"dialog","aria-modal":"true",style:{left:ie-fe/2,top:ne-X/2,width:fe,height:X},"aria-label":"照片",onKeyDown:Z},V.createElement("button",{type:"button",className:"leave-print","aria-label":"收起",title:"收起",onClick:d,style:{left:-(ie-fe/2),top:-(ne-X/2)}},V.createElement(Cl,{name:"close"})),V.createElement("div",{className:"print-flight"},i.error?V.createElement("div",{className:"photo-status",role:"alert"},V.createElement("p",null,i.error),V.createElement("button",{onClick:i.retry},"重新加载")):r?y?V.createElement(V.Fragment,null,[et(y,!0),Ve&&et(Ve,!1)]):V.createElement("p",{className:"photo-status"},"相册里还没有照片。"):V.createElement("p",{className:"photo-status",role:"status"},"正在展开…"),V.createElement("i",{className:"travel-glint","aria-hidden":"true"})),y&&V.createElement("div",{className:"photo-tools",style:{left:fe/2+(xe?B*.435:0),top:X/2+De-ne,width:xe?B*.362:Math.min(fe,Math.max(335,B*(Ee?.43:.72)),640)}},V.createElement("div",{className:"winder"},V.createElement("button",{"aria-label":"随机浏览",title:"随机浏览","aria-pressed":c,onClick:i.onShuffle},V.createElement(Cl,{name:"shuffle"})),V.createElement("button",{"aria-label":"上一张",title:"上一张",disabled:!F(-1),onClick:()=>P(-1)},V.createElement(Cl,{name:"prev"})),V.createElement("span",{"aria-live":"polite",className:"frame-number"},V.createElement("b",null,K1(o+1)),V.createElement("i",null),K1(s.length)),V.createElement("button",{"aria-label":"下一张",title:"下一张",disabled:!F(1),onClick:()=>P(1)},V.createElement(Cl,{name:"next"})),V.createElement("button",{className:"lens","aria-label":O===g?"还原照片":"放大照片",title:O===g?"还原照片":"放大照片","aria-pressed":O===g,onClick:()=>H(_e=>_e===g?void 0:g)},V.createElement(Cl,{name:"zoom"}))),V.createElement("div",{ref:v,className:"proofs","aria-label":"全部照片"},s.map((_e,le)=>V.createElement("button",{type:"button",key:_e.id,"data-photo":_e.id,"aria-label":"查看照片 "+_e.id,"aria-current":le===o?"true":void 0,onClick:()=>{le!==o&&(U.current=0,i.onPick(le))}},V.createElement("img",{alt:"",src:_e.thumb,draggable:!1,decoding:"async"})))))))}function Q1(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}const jP=[];function KP({onSessionExpired:i,crossing:e,carol:t}){const r=ye.useRef(null),s=ye.useRef(null),o=ye.useRef(0),c=ye.useRef(0),u=ye.useRef(0),d=ye.useRef(null),[h,m]=ye.useState(!1),[p,y]=ye.useState(0),[g,_]=ye.useState(!1),[M,b]=ye.useState(!1),v=ye.useCallback(()=>b(!0),[]),w=ye.useRef(!1),[T,A]=ye.useState(!1),[L,E]=ye.useState(1),[I,k]=ye.useState(!1),C=ye.useRef(!1),R=ye.useRef({x:.5,y:.5,turn:0,pinch:0,tracking:!1}),[N,O]=ye.useState(null),[H,G]=ye.useState(!1),[W,K]=ye.useState(null),[Q,te]=ye.useState(""),[se,$]=ye.useState(0),[B,J]=ye.useState([]),[ie,ne]=ye.useState(0),[fe,X]=ye.useState(!1),j=g&&B.length>0,de=h||!(navigator.maxTouchPoints>0||window.matchMedia("(pointer: coarse)").matches),xe=ye.useMemo(()=>{if(!fe||B.length<2)return null;const F=Q1(B);return F[0].id===B[B.length-1].id&&([F[0],F[1]]=[F[1],F[0]]),F},[fe,B]),[Ee,De]=ye.useState({width:window.innerWidth,height:window.innerHeight}),Ne=N?.kind==="letter"&&!H;gS(t,Ne);const Te=ye.useCallback(()=>m(!0),[]),ve=ye.useCallback(()=>A(!0),[]);ye.useEffect(()=>{const F=r.current;let P=0;function Z(be){be.target.closest(".hand-control")||(window.clearTimeout(P),w.current=!0,E(1))}function oe(be){be.touches.length||!w.current||(window.clearTimeout(P),P=window.setTimeout(()=>{w.current=!1},260))}function Se(){window.clearTimeout(P),w.current=!1}return F.addEventListener("touchstart",Z,{capture:!0,passive:!0}),window.addEventListener("touchend",oe,!0),window.addEventListener("touchcancel",oe,!0),document.addEventListener("visibilitychange",Se),()=>{Se(),F.removeEventListener("touchstart",Z,!0),window.removeEventListener("touchend",oe,!0),window.removeEventListener("touchcancel",oe,!0),document.removeEventListener("visibilitychange",Se)}},[]),ye.useLayoutEffect(()=>{s.current?.focus({preventScroll:!0});const F=r.current,P=()=>{const{width:oe,height:Se}=F.getBoundingClientRect();De(be=>be.width===oe&&be.height===Se?be:{width:oe,height:Se})};P();const Z=new ResizeObserver(P);return Z.observe(F),()=>Z.disconnect()},[]),ye.useEffect(()=>{const F=new AbortController;te("");const P=Gl(18e3,()=>{F.abort(),_(!1),te("相册加载较慢")});return xS(F.signal).then(async oe=>{if(F.signal.aborted)return;if(oe.status===401){i();return}if(!oe.ok)throw Error();const Se=await oe.json();F.signal.aborted||(K(Se),J(Se.photos),ne(0),X(!1))}).catch(()=>{F.signal.aborted||(_(!1),te("相册未能展开"))}).finally(P),()=>{P(),F.abort()}},[se,i]),ye.useEffect(()=>{if(de&&B.length&&navigator.mediaDevices?.getUserMedia)return SP()},[B.length,de]),ye.useEffect(()=>{if(!N)return;function F(P){P.key==="Escape"&&(P.preventDefault(),G(!0))}return document.addEventListener("keydown",F),()=>document.removeEventListener("keydown",F)},[N]),ye.useLayoutEffect(()=>{!N&&d.current&&((d.current.hasAttribute("data-open-letter")?r.current?.querySelector("[data-open-letter]"):d.current)?.focus({preventScroll:!0}),d.current=null)},[N]);const U=ye.useCallback(()=>{G(!1),b(!1),O(null),E(1),k(!1)},[]);function ce(F,P,Z,oe){if(!h||N||!r.current||F==="photo"&&!B.length)return;F==="letter"&&_(!1);const Se=r.current.getBoundingClientRect(),be=document.activeElement,Je=F==="letter"?r.current.querySelector("[data-open-letter]"):s.current;if(d.current=oe||(be instanceof HTMLElement&&be!==document.body&&be!==s.current?be:Je),F==="photo"){const Ve=Z?B.findIndex(et=>et.id===Z):-1;Ve>=0?ne(Ve):C.current&&!oe&&B.length>1&&(ie===B.length-1&&!fe?ne(0):he(1)),C.current=!0}G(!1),O({kind:F,id:++u.current,x:(P.x-Se.left)/Se.width,y:(P.y-Se.top)/Se.height})}function re(F){const P=F.getBoundingClientRect();ce("letter",{x:P.left+P.width/2,y:P.top+P.height/2},void 0,F)}function ae(){!h||N||(_(!1),m(!1),t.stop(),t.prime(),A(!1),y(F=>F+1),s.current?.focus({preventScroll:!0}))}function he(F){if(B.length){if(ie===B.length-1&&F>0&&xe){J(xe),ne(0);return}ne(P=>Math.max(0,Math.min(B.length-1,P+F)))}}function Le(){if(!W?.photos.length)return;const F=B[ie],P=fe?W.photos:[F,...Q1(W.photos.filter(Z=>Z.id!==F.id))];ne(P.findIndex(Z=>Z.id===F.id)),J(P),X(!fe)}const pe=ye.useCallback(()=>$(F=>F+1),[]),Pe=W?.quotes.length?W.photos.findIndex(F=>F.id===B[ie]?.id)%W.quotes.length:0;return V.createElement("main",{ref:r,className:"stage unlocked gift-room"+(N?" is-reading":"")+(j?" is-atlas":""),"data-page":"gift","data-intro":h?"complete":"opening","data-candle":Ne?"lit":"off"},V.createElement(hP,{key:p,overlaySettled:M&&!H,letterCue:o,crossing:e,photos:W?.photos||jP,mode:j,pinned:!!N,gesture:R,score:t.position,onOpen:ce,onReady:Te,onCrown:ve,onSeat:F=>t.cue(F-gt*1e3)}),V.createElement("h1",{className:"screen-reader",tabIndex:-1,ref:s},"星夜来信"),T&&V.createElement("div",{className:"room-signature","aria-hidden":"true"},V.createElement("img",{src:i3,alt:"",draggable:!1}),V.createElement("p",{className:"dedication-after"},"把想念，挂在树上。")),h&&V.createElement(NP,{inputBlocked:w,selecting:j&&!N,gesture:R,onZoom:E,onEnd:()=>_(!1),onPhotoSwipe:I&&!H&&N?.kind==="photo"?he:void 0,onPose:F=>{F==="fist"?(N&&G(!0),_(!1)):!N&&!Q&&_(!0)}}),h&&!N&&!j&&V.createElement(V.Fragment,null,V.createElement("button",{type:"button","data-replay":"",className:"revisit","aria-label":"重看开场",title:"重看开场",onClick:ae},V.createElement(PP,null)),V.createElement("button",{type:"button","data-open-letter":"",className:"little-letter","aria-label":"展信",title:"展信",onClick:F=>re(F.currentTarget)},V.createElement(RP,null),V.createElement("span",null,"展信")),B.length?!C.current&&V.createElement("span",{className:"spread-hint","aria-hidden":"true"},"双指展开，看照片"):V.createElement("div",{className:"album-wait",role:"status"},Q?V.createElement(V.Fragment,null,Q,V.createElement("button",{type:"button",onClick:pe},"重新加载")):W?"相册里还没有照片。":"正在准备照片…")),V.createElement("span",{className:"screen-reader",role:"status"},h?"可以展信。双指向外展开或用隔空手势看照片。":"来信已启封。"),N?.kind==="letter"?V.createElement(VP,{opening:N,size:Ee,closing:H,onClose:()=>G(!0),onClosed:U,onSettled:v,cue:o,bookmark:c,album:W,error:Q,retry:pe}):N&&V.createElement(YP,{key:N.id,opening:N,size:Ee,closing:H,onClose:()=>G(!0),onClosed:U,onSettled:v,album:W,error:Q,retry:pe,photos:B,index:ie,random:fe,quote:W?.quotes[Pe]||"",gestureZoom:L,nextPrint:xe?.[0],onSwipeReady:k,onSessionExpired:i,onShuffle:Le,onStep:he,onPick:ne}))}export{KP as default,JP as prepareCrossing,ZP as prepareTree};
