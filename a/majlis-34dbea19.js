var Cd=0,Dh=1,Pd=2;var Zs=1,Id=2,Wr=3,Es=0,En=1,sn=2,Js=0,Xr=1,ki=2,Nh=3,Uh=4,Ld=5;var $s=100,Dd=101,Nd=102,Ud=103,Fd=104,Od=200,Bd=201,zd=202,kd=203,Fh=204,Oh=205,Gd=206,Vd=207,Hd=208,Wd=209,Xd=210,qd=211,Yd=212,jd=213,Zd=214,ll=0,cl=1,hl=2,Er=3,ul=4,dl=5,fl=6,pl=7,Hl=0,Jd=1,$d=2,Gi=0,Bh=1,zh=2,kh=3,$a=4,Gh=5,Vh=6,Hh=7;var Wh=300,rs=301,Rs=302,Ka=303,Qa=304,Rr=1e3,Di=1001,ml=1002,dn=1003,Wl=1004;var Xh=1005;var zn=1006,Kd=1007;var Ks=1008;var Xn=1009,qh=1010,Yh=1011,qr=1012,Xl=1013,wi=1014,si=1015,Ti=1016,ql=1017,Yl=1018,Qs=1020,jh=35902,Zh=35899,Jh=1021,$h=1022,Ai=1023,Ui=1026,Vi=1027,jl=1028,Zl=1029,Cs=1030,Jl=1031;var $l=1033,eo=33776,to=33777,no=33778,io=33779,Kl=35840,Ql=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37488,ac=37489,so=37490,oc=37491,lc=37808,cc=37809,hc=37810,uc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,xc=37817,_c=37818,vc=37819,yc=37820,Mc=37821,Sc=36492,bc=36494,wc=36495,Tc=36283,Ac=36284,ro=36285,Ec=36286;var _a=2300,gl=2301,al=2302,yh=2303,Mh=2400,Sh=2401,bh=2402;var Qd=3200;var ao=0,ef=1,as="",Bn="srgb",va="srgb-linear",ya="linear",Yt="srgb";var ol=7680;var tf=519,nf=512,sf=513,rf=514,Kh=515,af=516,of=517,Qh=518,eu=519,tu=35044;var nu="300 es",ci=2e3,Cr=2001;function vp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var yp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(yp.Float16Array=Float16Array);function Mp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lf(){let i=Ma("canvas");return i.style.display="block",i}var Vu={},Pr=null;function Sa(...i){let e="THREE."+i.shift();Pr?Pr("log",e,...i):console.log(e,...i)}function cf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function yt(...i){i=cf(i);let e="THREE."+i.shift();if(Pr)Pr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function _t(...i){i=cf(i);let e="THREE."+i.shift();if(Pr)Pr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function hi(...i){let e=i.join(" ");e in Vu||(Vu[e]=!0,yt(...i))}function hf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var uf={[ll]:ll,[hl]:fl,[ul]:ul,[Er]:dl,[cl]:cl,[fl]:hl,[pl]:pl,[dl]:Er},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qc=Math.PI/180,xl=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function Sp(i,e){return(i%e+e)%e}function Yc(i,e,t){return(1-t)*i+t*e}function Rc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function df(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ff(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var lu=class lu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lu.prototype.isVector2=!0;var ge=lu,Oi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],_=r[a+2],M=r[a+3];if(u!==M||l!==d||c!==p||h!==_){let f=l*d+c*p+h*_+u*M;f<0&&(d=-d,p=-p,_=-_,M=-M,f=-f);let m=1-o;if(f<.9995){let v=Math.acos(f),R=Math.sin(v);m=Math.sin(m*v)/R,o=Math.sin(o*v)/R,l=l*m+d*o,c=c*m+p*o,h=h*m+_*o,u=u*m+M*o}else{l=l*m+d*o,c=c*m+p*o,h=h*m+_*o,u=u*m+M*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+h*u+l*p-c*d,e[t+1]=l*_+h*d+c*u-o*p,e[t+2]=c*_+h*p+o*d-l*u,e[t+3]=h*_-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u-d*p*_;break;case"YXZ":this._x=d*h*u+c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u+d*p*_;break;case"ZXY":this._x=d*h*u-c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u-d*p*_;break;case"ZYX":this._x=d*h*u-c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u+d*p*_;break;case"YZX":this._x=d*h*u+c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u-d*p*_;break;case"XZY":this._x=d*h*u-c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u+d*p*_;break;default:yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cu=class cu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cu.prototype.isVector3=!0;var z=cu,jc=new z,Hu=new Oi,hu=class hu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],_=n[8],M=s[0],f=s[3],m=s[6],v=s[1],R=s[4],w=s[7],L=s[2],E=s[5],g=s[8];return r[0]=a*M+o*v+l*L,r[3]=a*f+o*R+l*E,r[6]=a*m+o*w+l*g,r[1]=c*M+h*v+u*L,r[4]=c*f+h*R+u*E,r[7]=c*m+h*w+u*g,r[2]=d*M+p*v+_*L,r[5]=d*f+p*R+_*E,r[8]=d*m+p*w+_*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,_=t*u+n*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=u*M,e[1]=(s*c-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=d*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=p*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zc.makeScale(e,t)),this}rotate(e){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zc.makeRotation(-e)),this}translate(e,t){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hu.prototype.isMatrix3=!0;var wt=hu,Zc=new wt,Wu=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){let i={enabled:!0,workingColorSpace:va,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[va]:{primaries:e,whitePoint:n,transfer:ya,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:n,transfer:Yt,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),i}var Gt=bp();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,_l=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=Ma("canvas")),lr.width=e.width,lr.height=e.height;let s=lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wp=0,Ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jc(s[a].image)):r.push(Jc(s[a]))}else r=Jc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Jc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(yt("Texture: Unable to serialize Texture."),{})}var Tp=0,$c=new z,kn=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Di,s=Di,r=zn,a=Ks,o=Ai,l=Xn,c=i.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Ps(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){yt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){yt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rr:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rr:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Wh;kn.DEFAULT_ANISOTROPY=1;var uu=class uu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],_=l[9],M=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(_-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(_+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,w=(p+1)/2,L=(m+1)/2,E=(h+d)/4,g=(u+M)/4,A=(_+f)/4;return R>w&&R>L?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=E/n,r=g/n):w>L?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=E/s,r=A/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=g/r,s=A/r),this.set(n,s,r,t),this}let v=Math.sqrt((f-_)*(f-_)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(f-_)/v,this.y=(u-M)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this.w=Ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this.w=Ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uu.prototype.isVector4=!0;var en=uu,vl=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends vl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ba=class extends kn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends kn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Vl=class Vl{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,_,M,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,_,M,f)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,_,M,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=_,m[11]=M,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/cr.setFromMatrixColumn(e,0).length(),r=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,_=o*h,M=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+_*c,t[5]=d-M*c,t[9]=-o*l,t[2]=M-d*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,_=c*h,M=c*u;t[0]=d+M*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-_,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,_=c*h,M=c*u;t[0]=d-M*o,t[4]=-a*u,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*h,t[9]=M-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,_=o*h,M=o*u;t[0]=l*h,t[4]=_*c-p,t[8]=d*c+M,t[1]=l*u,t[5]=M*c+d,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,_=o*l,M=o*c;t[0]=l*h,t[4]=M-d*u,t[8]=_*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+_,t[10]=d-M*u}else if(e.order==="XZY"){let d=a*l,p=a*c,_=o*l,M=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+M,t[5]=a*h,t[9]=p*u-_,t[2]=_*u-p,t[6]=o*h,t[10]=M*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ap,e,Ep)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),ps.crossVectors(n,$n),ps.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),ps.crossVectors(n,$n)),ps.normalize(),Eo.crossVectors($n,ps),s[0]=ps.x,s[4]=Eo.x,s[8]=$n.x,s[1]=ps.y,s[5]=Eo.y,s[9]=$n.y,s[2]=ps.z,s[6]=Eo.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],_=n[2],M=n[6],f=n[10],m=n[14],v=n[3],R=n[7],w=n[11],L=n[15],E=s[0],g=s[4],A=s[8],O=s[12],P=s[1],X=s[5],Y=s[9],G=s[13],j=s[2],q=s[6],re=s[10],Z=s[14],ce=s[3],ie=s[7],ue=s[11],Se=s[15];return r[0]=a*E+o*P+l*j+c*ce,r[4]=a*g+o*X+l*q+c*ie,r[8]=a*A+o*Y+l*re+c*ue,r[12]=a*O+o*G+l*Z+c*Se,r[1]=h*E+u*P+d*j+p*ce,r[5]=h*g+u*X+d*q+p*ie,r[9]=h*A+u*Y+d*re+p*ue,r[13]=h*O+u*G+d*Z+p*Se,r[2]=_*E+M*P+f*j+m*ce,r[6]=_*g+M*X+f*q+m*ie,r[10]=_*A+M*Y+f*re+m*ue,r[14]=_*O+M*G+f*Z+m*Se,r[3]=v*E+R*P+w*j+L*ce,r[7]=v*g+R*X+w*q+L*ie,r[11]=v*A+R*Y+w*re+L*ue,r[15]=v*O+R*G+w*Z+L*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],_=e[3],M=e[7],f=e[11],m=e[15],v=l*p-c*d,R=o*p-c*u,w=o*d-l*u,L=a*p-c*h,E=a*d-l*h,g=a*u-o*h;return t*(M*v-f*R+m*w)-n*(_*v-f*L+m*E)+s*(_*R-M*L+m*g)-r*(_*w-M*E+f*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],_=e[12],M=e[13],f=e[14],m=e[15],v=t*o-n*a,R=t*l-s*a,w=t*c-r*a,L=n*l-s*o,E=n*c-r*o,g=s*c-r*l,A=h*M-u*_,O=h*f-d*_,P=h*m-p*_,X=u*f-d*M,Y=u*m-p*M,G=d*m-p*f,j=v*G-R*Y+w*X+L*P-E*O+g*A;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/j;return e[0]=(o*G-l*Y+c*X)*q,e[1]=(s*Y-n*G-r*X)*q,e[2]=(M*g-f*E+m*L)*q,e[3]=(d*E-u*g-p*L)*q,e[4]=(l*P-a*G-c*O)*q,e[5]=(t*G-s*P+r*O)*q,e[6]=(f*w-_*g-m*R)*q,e[7]=(h*g-d*w+p*R)*q,e[8]=(a*Y-o*P+c*A)*q,e[9]=(n*P-t*Y-r*A)*q,e[10]=(_*E-M*w+m*v)*q,e[11]=(u*w-h*E-p*v)*q,e[12]=(o*O-a*X-l*A)*q,e[13]=(t*X-n*O+s*A)*q,e[14]=(M*R-_*L-f*v)*q,e[15]=(h*L-u*R+d*v)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,_=r*u,M=a*h,f=a*u,m=o*u,v=l*c,R=l*h,w=l*u,L=n.x,E=n.y,g=n.z;return s[0]=(1-(M+m))*L,s[1]=(p+w)*L,s[2]=(_-R)*L,s[3]=0,s[4]=(p-w)*E,s[5]=(1-(d+m))*E,s[6]=(f+v)*E,s[7]=0,s[8]=(_+R)*g,s[9]=(f-v)*g,s[10]=(1-(d+M))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vi.copy(this);let c=1/a,h=1/o,u=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,t.setFromRotationMatrix(vi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ci,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),_,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===ci)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Cr)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ci,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),_,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===ci)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===Cr)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Vl.prototype.isMatrix4=!0;var Xt=Vl,cr=new z,vi=new Xt,Ap=new z(0,0,0),Ep=new z(1,1,1),ps=new z,Eo=new z,$n=new z,qu=new Xt,Yu=new Oi,Bi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rp=0,ju=new z,hr=new Oi,Ji=new Xt,Ro=new z,aa=new z,Cp=new z,Pp=new Oi,Zu=new z(1,0,0),Ju=new z(0,1,0),$u=new z(0,0,1),Ku={type:"added"},Ip={type:"removed"},ur={type:"childadded",child:null},Kc={type:"childremoved",child:null},Qc=!0,eh=!0,hn=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Bi,n=new Oi,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new wt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=Qc,this.matrixWorldAutoUpdate=eh,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(Zu,e)}rotateY(e){return this.rotateOnAxis(Ju,e)}rotateZ(e){return this.rotateOnAxis($u,e)}translateOnAxis(e,t){return ju.copy(e).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zu,e)}translateY(e){return this.translateOnAxis(Ju,e)}translateZ(e){return this.translateOnAxis($u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ro.copy(e):Ro.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(aa,Ro,this.up):Ji.lookAt(Ro,aa,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Ji),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ku),ur.child=e,this.dispatchEvent(ur),ur.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ip),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ku),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,Cp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,Pp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh=e}};hn.DEFAULT_UP=new z(0,1,0);var bt=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lp={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let f=t.getJointPose(M,n),m=this._getHandJoint(c,M);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Os={h:0,s:0,l:0};function th(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ht=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Gt.workingColorSpace){if(e=Sp(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=th(a,r,e+1/3),this.g=th(a,r,e),this.b=th(a,r,e-1/3)}return Gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Bn){function n(r){r!==void 0&&parseFloat(r)<1&&yt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:yt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);yt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){let n=pf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):yt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return Gt.workingToColorSpace(Cn.copy(this),e),Math.round(Ut(Cn.r*255,0,255))*65536+Math.round(Ut(Cn.g*255,0,255))*256+Math.round(Ut(Cn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Gt.workingColorSpace){return Gt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Bn){Gt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,s=Cn.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(Os),yi.s===0&&(yi.h=Os.h),Os.s===0&&(Os.h=yi.h);let n=Yc(yi.h,Os.h,t),s=Yc(yi.s,Os.s,t),r=Yc(yi.l,Os.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new ht;ht.NAMES=pf;var _s=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new z,$i=new z,nh=new z,Ki=new z,dr=new z,fr=new z,Qu=new z,ih=new z,sh=new z,rh=new z,ah=new en,oh=new en,lh=new en,Nr=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mi.subVectors(s,t),$i.subVectors(n,t),nh.subVectors(e,t);let a=Mi.dot(Mi),o=Mi.dot($i),l=Mi.dot(nh),c=$i.dot($i),h=$i.dot(nh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ah.setScalar(0),oh.setScalar(0),lh.setScalar(0),ah.fromBufferAttribute(e,t),oh.fromBufferAttribute(e,n),lh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ah,r.x),a.addScaledVector(oh,r.y),a.addScaledVector(lh,r.z),a}static isFrontFacing(e,t,n,s){return Mi.subVectors(n,t),$i.subVectors(e,t),Mi.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),Mi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;dr.subVectors(s,n),fr.subVectors(r,n),ih.subVectors(e,n);let l=dr.dot(ih),c=fr.dot(ih);if(l<=0&&c<=0)return t.copy(n);sh.subVectors(e,s);let h=dr.dot(sh),u=fr.dot(sh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(dr,a);rh.subVectors(e,r);let p=dr.dot(rh),_=fr.dot(rh);if(_>=0&&p<=_)return t.copy(r);let M=p*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(fr,o);let f=h*_-p*u;if(f<=0&&u-h>=0&&p-_>=0)return Qu.subVectors(r,s),o=(u-h)/(u-h+(p-_)),t.copy(s).addScaledVector(Qu,o);let m=1/(f+M+d);return a=M*m,o=d*m,t.copy(n).addScaledVector(dr,a).addScaledVector(fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ui=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(r,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)),Co.applyMatrix4(e.matrixWorld),this.union(Co)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(oa),Po.subVectors(this.max,oa),pr.subVectors(e.a,oa),mr.subVectors(e.b,oa),gr.subVectors(e.c,oa),!ch(Dp,pr,mr,gr,Po)))return!1;ms.subVectors(mr,pr),gs.subVectors(gr,mr),Bs.subVectors(pr,gr);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Bs.z,Bs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Bs.z,0,-Bs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Bs.y,Bs.x,0];return ch(t,pr,mr,gr,Po)?(Io.crossVectors(ms,gs),t=[Io.x,Io.y,Io.z],ch(t,pr,mr,gr,Po)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new z,new z,new z,new z,new z,new z,new z,new z],Si=new z,Co=new ui,pr=new z,mr=new z,gr=new z,ms=new z,gs=new z,Bs=new z,oa=new z,Po=new z,Io=new z,zs=new z,Dp=[1,0,0,0,1,0,0,0,1];function ch(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zs.fromArray(i,r);let o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=e.dot(zs),c=t.dot(zs),h=n.dot(zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xn=new z,Lo=new ge,Np=0,Pn=class extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Np++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=e!==void 0?Cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lo.fromBufferAttribute(this,t),Lo.applyMatrix3(e),this.setXY(t,Lo.x,Lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):df(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ff(e,this.array)}};var wa=class extends Pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ta=class extends Pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends Pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Up=new ui,la=new z,hh=new z,ns=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Up.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);let t=la.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(la,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(hh)),this.expandByPoint(la.copy(e.center).sub(hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fp=0,li=new Xt,uh=new hn,xr=new z,Kn=new ui,ca=new ui,Ii=new z,Do=new z,No=new z,tn=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vp(e)?Ta:wa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new wt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,n){return li.makeTranslation(e,t,n),this.applyMatrix4(li),this}scale(e,t,n){return li.makeScale(e,t,n),this.applyMatrix4(li),this}lookAt(e){return uh.lookAt(e),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Do.addVectors(this.boundingBox.min,Kn.min),No.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(Do),this.boundingBox.expandByPoint(No)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ca.setFromBufferAttribute(o),this.morphTargetsRelative?(Do.addVectors(Kn.min,ca.min),No.addVectors(Kn.max,ca.max),Kn.expandByPoint(Do),Kn.expandByPoint(No)):(Kn.expandByPoint(ca.min),Kn.expandByPoint(ca.max))}Kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ii.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ii));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ii.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(e,c),Ii.add(xr)),s=Math.max(s,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new z,l[O]=new z;let h=new z,u=new z,d=new z,p=new ge,_=new ge,M=new ge,f=new z,m=new z;function v(O,P,X){c[O]=c[P]=c[X]=1,h.fromBufferAttribute(n,O),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,X),p.fromBufferAttribute(r,O),_.fromBufferAttribute(r,P),M.fromBufferAttribute(r,X),u.sub(h),d.sub(h),_.sub(p),M.sub(p);let Y=1/(_.x*M.y-M.x*_.y);isFinite(Y)&&(f.copy(u).multiplyScalar(M.y).addScaledVector(d,-_.y).multiplyScalar(Y),m.copy(d).multiplyScalar(_.x).addScaledVector(u,-M.x).multiplyScalar(Y),o[O].add(f),o[P].add(f),o[X].add(f),l[O].add(m),l[P].add(m),l[X].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let O=0,P=R.length;O<P;++O){let X=R[O],Y=X.start,G=X.count;for(let j=Y,q=Math.min(e.count,Y+G);j<q;j+=3)v(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let w=new z,L=new z,E=new z,g=new z;function A(O){E.fromBufferAttribute(s,O),g.copy(E);let P=o[O];w.copy(P),w.sub(E.multiplyScalar(E.dot(P))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),L.crossVectors(g,P);let Y=L.dot(l[O])<0?-1:1;a.setXYZW(O,w.x,w.y,w.z,Y)}for(let O=0,P=n.count;O<P;++O)c[O]&&A(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,u=new z;if(e)for(let d=0,p=e.count;d<p;d+=3){let _=e.getX(d+0),M=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ii.fromBufferAttribute(e,t),Ii.normalize(),e.setXYZ(t,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,_=0;for(let M=0,f=l.length;M<f;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*h;for(let m=0;m<h;m++)d[_++]=c[p++]}return new Pn(d,h,u)}if(this.index===null)return yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ml=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tu,this.updateRanges=[],this.version=0,this.uuid=Ps()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ed(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ed(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ed(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ps()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var On=new z,Aa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Cc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):df(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ff(e,this.data.array)}},dh=new z,Op=new z,Bp=new wt,Qn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=dh.subVectors(n,t).cross(Op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bp.getNormalMatrix(e),s=this.coplanarPoint(dh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zp=0,bi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=Xr,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Oh,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ol,this.stencilZFail=ol,this.stencilZPass=ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){yt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){yt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vs=class extends bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_r,ha=new z,vr=new z,yr=new z,Mr=new ge,ua=new ge,mf=new Xt,Uo=new z,da=new z,Fo=new z,td=new ge,fh=new ge,nd=new ge,Ur=class extends hn{constructor(e=new Vs){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new tn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ml(t,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new Aa(n,3,0,!1)),_r.setAttribute("uv",new Aa(n,2,3,!1))}this.geometry=_r,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&_t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vr.setFromMatrixScale(this.matrixWorld),mf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vr.multiplyScalar(-yr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Oo(Uo.set(-.5,-.5,0),yr,a,vr,s,r),Oo(da.set(.5,-.5,0),yr,a,vr,s,r),Oo(Fo.set(.5,.5,0),yr,a,vr,s,r),td.set(0,0),fh.set(1,0),nd.set(1,1);let o=e.ray.intersectTriangle(Uo,da,Fo,!1,ha);if(o===null&&(Oo(da.set(-.5,.5,0),yr,a,vr,s,r),fh.set(0,1),o=e.ray.intersectTriangle(Uo,Fo,da,!1,ha),o===null))return;let l=e.ray.origin.distanceTo(ha);l<e.near||l>e.far||t.push({distance:l,point:ha.clone(),uv:Nr.getInterpolation(ha,Uo,da,Fo,td,fh,nd,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Oo(i,e,t,n,s,r){Mr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ua.x=r*Mr.x-s*Mr.y,ua.y=s*Mr.x+r*Mr.y):ua.copy(Mr),i.copy(e),i.x+=ua.x,i.y+=ua.y,i.applyMatrix4(mf)}var es=new z,ph=new z,Bo=new z,zo=new z,Fr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ph.copy(e).add(t).multiplyScalar(.5),Bo.copy(t).sub(e).normalize(),zo.copy(this.origin).sub(ph);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Bo),o=zo.dot(this.direction),l=-zo.dot(Bo),c=zo.lengthSq(),h=Math.abs(1-a*a),u,d,p,_;if(h>0)if(u=a*l-o,d=a*o-l,_=r*h,u>=0)if(d>=-_)if(d<=_){let M=1/h;u*=M,d*=M,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ph).addScaledVector(Bo,d),p}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,p=e.z-a.z,_=t.x-a.x,M=t.y-a.y,f=t.z-a.z,m=n.x-a.x,v=n.y-a.y,R=n.z-a.z,w=Math.abs(l),L=Math.abs(c),E=Math.abs(h),g,A,O,P,X,Y,G,j,q,re,Z,ce;if(w>=L&&w>=E?(O=l,Y=u,q=_,ce=m,l>=0?(g=c,A=h,P=d,X=p,G=M,j=f,re=v,Z=R):(g=h,A=c,P=p,X=d,G=f,j=M,re=R,Z=v)):L>=E?(O=c,Y=d,q=M,ce=v,c>=0?(g=h,A=l,P=p,X=u,G=f,j=_,re=R,Z=m):(g=l,A=h,P=u,X=p,G=_,j=f,re=m,Z=R)):(O=h,Y=p,q=f,ce=R,h>=0?(g=l,A=c,P=u,X=d,G=_,j=M,re=m,Z=v):(g=c,A=l,P=d,X=u,G=M,j=_,re=v,Z=m)),O===0)return null;let ie=g/O,ue=A/O,Se=1/O,Be=P-ie*Y,pt=X-ue*Y,ae=G-ie*q,Ne=j-ue*q,ze=re-ie*ce,rt=Z-ue*ce,Ie=ze*Ne-rt*ae,$e=Be*rt-pt*ze,Vt=ae*pt-Ne*Be;if(s){if(Ie<0||$e<0||Vt<0)return null}else if((Ie<0||$e<0||Vt<0)&&(Ie>0||$e>0||Vt>0))return null;let it=Ie+$e+Vt;if(it===0)return null;let lt=Se*(Ie*Y+$e*q+Vt*ce);return(it>0?lt<0:lt>0)?null:this.at(lt/it,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_n=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},id=new Xt,ks=new Fr,ko=new ns,sd=new z,Go=new z,Vo=new z,Ho=new z,rd=new z,ad=new z,od=new z,Wo=new ge,Xo=new ge,qo=new ge,mh=new en,Yo=new en,ld=new z,jo=new z,nn=class extends hn{constructor(e=new tn,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Yo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(mh.fromBufferAttribute(a[c],t),o?Yo.addScaledVector(mh,u):Yo.addScaledVector(mh.sub(n),u))}n.add(Yo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(ko.containsPoint(ks.origin)===!1&&(ks.intersectSphere(ko,sd)===null||ks.origin.distanceToSquared(sd)>(e.far-e.near)**2))&&(id.copy(r).invert(),ks.copy(e.ray).applyMatrix4(id),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let f=d[_],m=a[f.materialIndex],v=Math.max(f.start,p.start),R=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let w=v,L=R;w<L;w+=3){let E=o.getX(w),g=o.getX(w+1),A=o.getX(w+2);s=Zo(this,m,e,n,c,h,u,E,g,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let f=_,m=M;f<m;f+=3){let v=o.getX(f),R=o.getX(f+1),w=o.getX(f+2);s=Zo(this,a,e,n,c,h,u,v,R,w),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let f=d[_],m=a[f.materialIndex],v=Math.max(f.start,p.start),R=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let w=v,L=R;w<L;w+=3){let E=w,g=w+1,A=w+2;s=Zo(this,m,e,n,c,h,u,E,g,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let f=_,m=M;f<m;f+=3){let v=f,R=f+1,w=f+2;s=Zo(this,a,e,n,c,h,u,v,R,w),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function kp(i,e,t,n,s,r,a,o){let l;if(e.side===En?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Es,o),l===null)return null;jo.copy(o),jo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(jo);return c<t.near||c>t.far?null:{distance:c,point:jo.clone(),object:i}}function Zo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Go),i.getVertexAttribute("position",l,Vo),i.getVertexAttribute("position",c,Ho);let h=kp(i,e,t,n,Go,Vo,Ho,ld);if(h){let u=new z;Nr.getBarycoord(ld,Go,Vo,Ho,u),s&&(i.getVertexAttribute("uv",o,Wo),i.getVertexAttribute("uv",l,Xo),i.getVertexAttribute("uv",c,qo),h.uv=new ge().addScaledVector(Wo,u.x).addScaledVector(Xo,u.y).addScaledVector(qo,u.z)),r&&(i.getVertexAttribute("uv1",o,Wo),i.getVertexAttribute("uv1",l,Xo),i.getVertexAttribute("uv1",c,qo),h.uv1=new ge().addScaledVector(Wo,u.x).addScaledVector(Xo,u.y).addScaledVector(qo,u.z)),a&&(i.getVertexAttribute("normal",o,rd),i.getVertexAttribute("normal",l,ad),i.getVertexAttribute("normal",c,od),h.normal=new z().addScaledVector(rd,u.x).addScaledVector(ad,u.y).addScaledVector(od,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};Nr.getNormal(Go,Vo,Ho,d.normal),h.face=d,h.barycoord=u}return h}var Ea=class extends kn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=dn,h=dn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ra=class extends Pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sr=new Xt,cd=new Xt,Jo=[],hd=new ui,Gp=new Xt,fa=new nn,pa=new ns,di=class extends nn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ra(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),hd.copy(e.boundingBox).applyMatrix4(Sr),this.boundingBox.union(hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),pa.copy(e.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),e.ray.intersectsSphere(pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),cd.multiplyMatrices(n,Sr),fa.matrixWorld=cd,fa.raycast(e,Jo);for(let a=0,o=Jo.length;a<o;a++){let l=Jo[a];l.instanceId=r,l.object=this,t.push(l)}Jo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ea(new Float32Array(s*this.count),s,this.count,jl,si));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new ns,Vp=new ge(.5,.5),$o=new z,vs=class{constructor(e=new Qn,t=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],_=r[8],M=r[9],f=r[10],m=r[11],v=r[12],R=r[13],w=r[14],L=r[15];if(s[0].setComponents(c-a,p-h,m-_,L-v).normalize(),s[1].setComponents(c+a,p+h,m+_,L+v).normalize(),s[2].setComponents(c+o,p+u,m+M,L+R).normalize(),s[3].setComponents(c-o,p-u,m-M,L-R).normalize(),n)s[4].setComponents(l,d,f,w).normalize(),s[5].setComponents(c-l,p-d,m-f,L-w).normalize();else if(s[4].setComponents(c-l,p-d,m-f,L-w).normalize(),t===ci)s[5].setComponents(c+l,p+d,m+f,L+w).normalize();else if(t===Cr)s[5].setComponents(l,d,f,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=Vp.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($o.x=s.normal.x>0?e.max.x:e.min.x,$o.y=s.normal.y>0?e.max.y:e.min.y,$o.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ud=new Xt,Sl=class i{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vs),n[s].setFromProjectionMatrix(ud,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ys=class extends bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dd=new Xt,wh=new Fr,Ko=new ns,Qo=new z,Hs=class extends hn{constructor(e=new tn,t=new ys){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,e.ray.intersectsSphere(Ko)===!1)return;dd.copy(s).invert(),wh.copy(e.ray).applyMatrix4(dd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=d,M=p;_<M;_++){let f=c.getX(_);Qo.fromBufferAttribute(u,f),fd(Qo,f,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=d,M=p;_<M;_++)Qo.fromBufferAttribute(u,_),fd(Qo,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fd(i,e,t,n,s,r,a){let o=wh.distanceSqToPoint(i);if(o<t){let l=new z;wh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ca=class extends kn{constructor(e=[],t=rs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Or=class extends kn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class extends kn{constructor(e,t,n=wi,s,r,a,o=dn,l=dn,c,h=Ui,u=1){if(h!==Ui&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pa=class extends is{constructor(e,t=wi,n=rs,s,r,a=dn,o=dn,l,c=Ui){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ia=class extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gn=class i extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function _(M,f,m,v,R,w,L,E,g,A,O){let P=w/g,X=L/A,Y=w/2,G=L/2,j=E/2,q=g+1,re=A+1,Z=0,ce=0,ie=new z;for(let ue=0;ue<re;ue++){let Se=ue*X-G;for(let Be=0;Be<q;Be++){let pt=Be*P-Y;ie[M]=pt*v,ie[f]=Se*R,ie[m]=j,c.push(ie.x,ie.y,ie.z),ie[M]=0,ie[f]=0,ie[m]=E>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(Be/g),u.push(1-ue/A),Z+=1}}for(let ue=0;ue<A;ue++)for(let Se=0;Se<g;Se++){let Be=d+Se+q*ue,pt=d+Se+q*(ue+1),ae=d+(Se+1)+q*(ue+1),Ne=d+(Se+1)+q*ue;l.push(Be,pt,Ne),l.push(pt,ae,Ne),ce+=6}o.addGroup(p,ce,O),p+=ce,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ws=class i extends tn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,_=n*2+r,M=s+1,f=new z,m=new z;for(let v=0;v<=_;v++){let R=0,w=0,L=0,E=0;if(v<=n){let O=v/n,P=O*Math.PI/2;w=-h-e*Math.cos(P),L=e*Math.sin(P),E=-e*Math.cos(P),R=O*u}else if(v<=n+r){let O=(v-n)/r;w=-h+O*t,L=e,E=0,R=u+O*d}else{let O=(v-n-r)/n,P=O*Math.PI/2;w=h+e*Math.sin(P),L=e*Math.cos(P),E=e*Math.sin(P),R=u+d+O*u}let g=Math.max(0,Math.min(1,R/p)),A=0;v===0?A=-.5/s:v===_&&(A=.5/s);for(let O=0;O<=s;O++){let P=O/s,X=P*Math.PI*2,Y=Math.sin(X),G=Math.cos(X);m.x=-L*G,m.y=w,m.z=L*Y,o.push(m.x,m.y,m.z),f.set(-L*G,E,L*Y),f.normalize(),l.push(f.x,f.y,f.z),c.push(P+A,g)}if(v>0){let O=(v-1)*M;for(let P=0;P<s;P++){let X=O+P,Y=O+P+1,G=v*M+P,j=v*M+P+1;a.push(X,Y,G),a.push(Y,j,G)}}}this.setIndex(a),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},La=class i extends tn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new z,h=new ge;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},fi=class i extends tn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],_=0,M=[],f=n/2,m=0;v(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(p,2));function v(){let w=new z,L=new z,E=0,g=(t-e)/n;for(let A=0;A<=r;A++){let O=[],P=A/r,X=P*(t-e)+e;for(let Y=0;Y<=s;Y++){let G=Y/s,j=G*l+o,q=Math.sin(j),re=Math.cos(j);L.x=X*q,L.y=-P*n+f,L.z=X*re,u.push(L.x,L.y,L.z),w.set(q,g,re).normalize(),d.push(w.x,w.y,w.z),p.push(G,1-P),O.push(_++)}M.push(O)}for(let A=0;A<s;A++)for(let O=0;O<r;O++){let P=M[O][A],X=M[O+1][A],Y=M[O+1][A+1],G=M[O][A+1];(e>0||O!==0)&&(h.push(P,X,G),E+=3),(t>0||O!==r-1)&&(h.push(X,Y,G),E+=3)}c.addGroup(m,E,0),m+=E}function R(w){let L=_,E=new ge,g=new z,A=0,O=w===!0?e:t,P=w===!0?1:-1;for(let Y=1;Y<=s;Y++)u.push(0,f*P,0),d.push(0,P,0),p.push(.5,.5),_++;let X=_;for(let Y=0;Y<=s;Y++){let j=Y/s*l+o,q=Math.cos(j),re=Math.sin(j);g.x=O*re,g.y=f*P,g.z=O*q,u.push(g.x,g.y,g.z),d.push(0,P,0),E.x=q*.5+.5,E.y=re*.5*P+.5,p.push(E.x,E.y),_++}for(let Y=0;Y<s;Y++){let G=L+Y,j=X+Y;w===!0?h.push(j,j+1,G):h.push(j+1,j,G),A+=3}c.addGroup(m,A,w===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ms=class i extends fi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Da=class i extends tn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let R=new z,w=new z,L=new z;for(let E=0;E<t.length;E+=3)p(t[E+0],R),p(t[E+1],w),p(t[E+2],L),l(R,w,L,v)}function l(v,R,w,L){let E=L+1,g=[];for(let A=0;A<=E;A++){g[A]=[];let O=v.clone().lerp(w,A/E),P=R.clone().lerp(w,A/E),X=E-A;for(let Y=0;Y<=X;Y++)Y===0&&A===E?g[A][Y]=O:g[A][Y]=O.clone().lerp(P,Y/X)}for(let A=0;A<E;A++)for(let O=0;O<2*(E-A)-1;O++){let P=Math.floor(O/2);O%2===0?(d(g[A][P+1]),d(g[A+1][P]),d(g[A][P])):(d(g[A][P+1]),d(g[A+1][P+1]),d(g[A+1][P]))}}function c(v){let R=new z;for(let w=0;w<r.length;w+=3)R.x=r[w+0],R.y=r[w+1],R.z=r[w+2],R.normalize().multiplyScalar(v),r[w+0]=R.x,r[w+1]=R.y,r[w+2]=R.z}function h(){let v=new z;for(let R=0;R<r.length;R+=3){v.x=r[R+0],v.y=r[R+1],v.z=r[R+2];let w=f(v)/2/Math.PI+.5,L=m(v)/Math.PI+.5;a.push(w,1-L)}_(),u()}function u(){for(let v=0;v<a.length;v+=6){let R=a[v+0],w=a[v+2],L=a[v+4],E=Math.max(R,w,L),g=Math.min(R,w,L);E>.9&&g<.1&&(R<.2&&(a[v+0]+=1),w<.2&&(a[v+2]+=1),L<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,R){let w=v*3;R.x=e[w+0],R.y=e[w+1],R.z=e[w+2]}function _(){let v=new z,R=new z,w=new z,L=new z,E=new ge,g=new ge,A=new ge;for(let O=0,P=0;O<r.length;O+=9,P+=6){v.set(r[O+0],r[O+1],r[O+2]),R.set(r[O+3],r[O+4],r[O+5]),w.set(r[O+6],r[O+7],r[O+8]),E.set(a[P+0],a[P+1]),g.set(a[P+2],a[P+3]),A.set(a[P+4],a[P+5]),L.copy(v).add(R).add(w).divideScalar(3);let X=f(L);M(E,P+0,v,X),M(g,P+2,R,X),M(A,P+4,w,X)}}function M(v,R,w,L){L<0&&v.x===1&&(a[R]=v.x-1),w.x===0&&w.z===0&&(a[R]=L/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){yt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ge:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],a=[],o=new z,l=new Xt;for(let p=0;p<=e;p++){let _=p/e;s[p]=this.getTangentAt(_,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Ut(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,_))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ut(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Br=class extends ti{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bl=class extends Br{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function iu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var pd=new z,md=new z,gh=new iu,xh=new iu,_h=new iu,Ss=class extends ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(md.subVectors(s[0],s[1]).add(s[0]),c=md);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(pd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),p),M=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);M<1e-4&&(M=1),_<1e-4&&(_=M),f<1e-4&&(f=M),gh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,M,f),xh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,M,f),_h.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,M,f)}else this.curveType==="catmullrom"&&(gh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),xh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),_h.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(gh.calc(l),xh.calc(l),_h.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Hp(i,e){let t=1-i;return t*t*e}function Wp(i,e){return 2*(1-i)*i*e}function Xp(i,e){return i*i*e}function ga(i,e,t,n){return Hp(i,e)+Wp(i,t)+Xp(i,n)}function qp(i,e){let t=1-i;return t*t*t*e}function Yp(i,e){let t=1-i;return 3*t*t*i*e}function jp(i,e){return 3*(1-i)*i*i*e}function Zp(i,e){return i*i*i*e}function xa(i,e,t,n,s){return qp(i,e)+Yp(i,t)+jp(i,n)+Zp(i,s)}var Na=class extends ti{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,s.x,r.x,a.x,o.x),xa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wl=class extends ti{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,s.x,r.x,a.x,o.x),xa(e,s.y,r.y,a.y,o.y),xa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ua=class extends ti{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends ti{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends ti{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ga(e,s.x,r.x,a.x),ga(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends ti{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ga(e,s.x,r.x,a.x),ga(e,s.y,r.y,a.y),ga(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(gd(o,l.x,c.x,h.x,u.x),gd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},Al=Object.freeze({__proto__:null,ArcCurve:bl,CatmullRomCurve3:Ss,CubicBezierCurve:Na,CubicBezierCurve3:wl,EllipseCurve:Br,LineCurve:Ua,LineCurve3:Tl,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Oa,SplineCurve:Ba}),El=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Al[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Al[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xs=class extends El{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ua(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fa(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Na(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ba(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Br(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vn=class extends Xs{constructor(e){super(e),this.uuid=Ps(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xs().fromJSON(s))}return this}};function Jp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=gf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=tm(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let p=i[d],_=i[d+1];p<o&&(o=p),_<l&&(l=_),p>h&&(h=p),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return za(r,a,t,o,l,c,0),a}function gf(i,e,t,n,s){let r;if(s===dm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=xd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=xd(a/n|0,i[a],i[a+1],r);return r&&zr(r,r.next)&&(Ga(r),r=r.next),r}function qs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(zr(t,t.next)||un(t.prev,t,t.next)===0)){if(Ga(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function za(i,e,t,n,s,r,a){if(!i)return;!a&&r&&am(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Kp(i,n,s,r):$p(i)){e.push(l.i,i.i,c.i),Ga(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Qp(qs(i),e),za(i,e,t,n,s,r,2)):a===2&&em(i,e,t,n,s,r):za(qs(i),e,t,n,s,r,1);break}}}function $p(i){let e=i.prev,t=i,n=i.next;if(un(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=p&&ma(s,o,r,l,a,c,_.x,_.y)&&un(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Kp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(un(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),_=Math.min(h,u,d),M=Math.max(o,l,c),f=Math.max(h,u,d),m=Th(p,_,e,t,n),v=Th(M,f,e,t,n),R=i.prevZ,w=i.nextZ;for(;R&&R.z>=m&&w&&w.z<=v;){if(R.x>=p&&R.x<=M&&R.y>=_&&R.y<=f&&R!==s&&R!==a&&ma(o,h,l,u,c,d,R.x,R.y)&&un(R.prev,R,R.next)>=0||(R=R.prevZ,w.x>=p&&w.x<=M&&w.y>=_&&w.y<=f&&w!==s&&w!==a&&ma(o,h,l,u,c,d,w.x,w.y)&&un(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;R&&R.z>=m;){if(R.x>=p&&R.x<=M&&R.y>=_&&R.y<=f&&R!==s&&R!==a&&ma(o,h,l,u,c,d,R.x,R.y)&&un(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;w&&w.z<=v;){if(w.x>=p&&w.x<=M&&w.y>=_&&w.y<=f&&w!==s&&w!==a&&ma(o,h,l,u,c,d,w.x,w.y)&&un(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Qp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!zr(n,s)&&_f(n,t,t.next,s)&&ka(n,s)&&ka(s,n)&&(e.push(n.i,t.i,s.i),Ga(t),Ga(t.next),t=i=s),t=t.next}while(t!==i);return qs(t)}function em(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cm(a,o)){let l=vf(a,o);a=qs(a,a.next),l=qs(l,l.next),za(a,e,t,n,s,r,0),za(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function tm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=gf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(lm(c))}s.sort(nm);for(let r=0;r<s.length;r++)t=im(s[r],t);return t}function nm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function im(i,e){let t=sm(i,e);if(!t)return e;let n=vf(t,i);return qs(n,n.next),qs(t,t.next)}function sm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(zr(i,t))return t;do{if(zr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&xf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ka(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&rm(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function rm(i,e){return un(i.prev,i,e.prev)<0&&un(e.next,i,i.next)<0}function am(i,e,t,n){let s=i;do s.z===0&&(s.z=Th(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,om(s)}function om(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Th(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function lm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function xf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ma(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&xf(i,e,t,n,s,r,a,o)}function cm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!hm(i,e)&&(ka(i,e)&&ka(e,i)&&um(i,e)&&(un(i.prev,i,e.prev)||un(i,e.prev,e))||zr(i,e)&&un(i.prev,i,i.next)>0&&un(e.prev,e,e.next)>0)}function un(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function zr(i,e){return i.x===e.x&&i.y===e.y}function _f(i,e,t,n){let s=tl(un(i,e,t)),r=tl(un(i,e,n)),a=tl(un(t,n,i)),o=tl(un(t,n,e));return!!(s!==r&&a!==o||s===0&&el(i,t,e)||r===0&&el(i,n,e)||a===0&&el(t,i,n)||o===0&&el(t,e,n))}function el(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function tl(i){return i>0?1:i<0?-1:0}function hm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&_f(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ka(i,e){return un(i.prev,i,i.next)<0?un(i,e,i.next)>=0&&un(i,i.prev,e)>=0:un(i,e,i.prev)<0||un(i,i.next,e)<0}function um(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vf(i,e){let t=Ah(i.i,i.x,i.y),n=Ah(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xd(i,e,t,n){let s=Ah(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ah(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Eh=class{static triangulate(e,t,n=2){return Jp(e,t,n)}},Ni=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];_d(e),vd(n,e);let a=e.length;t.forEach(_d);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,vd(n,t[l]);let o=Eh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _d(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var pi=class i extends tn{constructor(e=new Vn([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new St(s,3)),this.setAttribute("uv",new St(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:fm,R,w=!1,L,E,g,A;if(m){R=m.getSpacedPoints(h),w=!0,d=!1;let de=m.isCatmullRomCurve3?m.closed:!1;L=m.computeFrenetFrames(h,de),E=new z,g=new z,A=new z}d||(f=0,p=0,_=0,M=0);let O=o.extractPoints(c),P=O.shape,X=O.holes;!Ni.isClockWise(P)&&(P=P.reverse());for(let de=0,Me=X.length;de<Me;de++){let xe=X[de];Ni.isClockWise(xe)&&(X[de]=xe.reverse())}function G(de){let xe=10000000000000001e-36,We=de[0];for(let we=1;we<=de.length;we++){let dt=we%de.length,Qe=de[dt],Ct=Qe.x-We.x,Et=Qe.y-We.y,Pt=Ct*Ct+Et*Et,H=Math.max(Math.abs(Qe.x),Math.abs(Qe.y),Math.abs(We.x),Math.abs(We.y)),Ue=xe*H*H;if(Pt<=Ue){de.splice(dt,1),we--;continue}We=Qe}}G(P),X.forEach(G);let j=X.length,q=P;for(let de=0;de<j;de++){let Me=X[de];P=P.concat(Me)}function re(de,Me,xe){return Me||_t("ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(Me,xe)}let Z=P.length;function ce(de,Me,xe){let We,we,dt,Qe=de.x-Me.x,Ct=de.y-Me.y,Et=xe.x-de.x,Pt=xe.y-de.y,H=Qe*Qe+Ct*Ct,Ue=Qe*Pt-Ct*Et;if(Math.abs(Ue)>Number.EPSILON){let Rt=Math.sqrt(H),zt=Math.sqrt(Et*Et+Pt*Pt),Ee=Me.x-Ct/Rt,Wt=Me.y+Qe/Rt,tt=xe.x-Pt/zt,st=xe.y+Et/zt,D=((tt-Ee)*Pt-(st-Wt)*Et)/(Qe*Pt-Ct*Et);We=Ee+Qe*D-de.x,we=Wt+Ct*D-de.y;let S=We*We+we*we;if(S<=2)return new ge(We,we);dt=Math.sqrt(S/2)}else{let Rt=!1;Qe>Number.EPSILON?Et>Number.EPSILON&&(Rt=!0):Qe<-Number.EPSILON?Et<-Number.EPSILON&&(Rt=!0):Math.sign(Ct)===Math.sign(Pt)&&(Rt=!0),Rt?(We=-Ct,we=Qe,dt=Math.sqrt(H)):(We=Qe,we=Ct,dt=Math.sqrt(H/2))}return new ge(We/dt,we/dt)}let ie=[];for(let de=0,Me=q.length,xe=Me-1,We=de+1;de<Me;de++,xe++,We++)xe===Me&&(xe=0),We===Me&&(We=0),ie[de]=ce(q[de],q[xe],q[We]);let ue=[],Se,Be=ie.concat();for(let de=0,Me=j;de<Me;de++){let xe=X[de];Se=[];for(let We=0,we=xe.length,dt=we-1,Qe=We+1;We<we;We++,dt++,Qe++)dt===we&&(dt=0),Qe===we&&(Qe=0),Se[We]=ce(xe[We],xe[dt],xe[Qe]);ue.push(Se),Be=Be.concat(Se)}let pt;if(f===0)pt=Ni.triangulateShape(q,X);else{let de=[],Me=[];for(let xe=0;xe<f;xe++){let We=xe/f,we=p*Math.cos(We*Math.PI/2),dt=_*Math.sin(We*Math.PI/2)+M;for(let Qe=0,Ct=q.length;Qe<Ct;Qe++){let Et=re(q[Qe],ie[Qe],dt);$e(Et.x,Et.y,-we),We===0&&de.push(Et)}for(let Qe=0,Ct=j;Qe<Ct;Qe++){let Et=X[Qe];Se=ue[Qe];let Pt=[];for(let H=0,Ue=Et.length;H<Ue;H++){let Rt=re(Et[H],Se[H],dt);$e(Rt.x,Rt.y,-we),We===0&&Pt.push(Rt)}We===0&&Me.push(Pt)}}pt=Ni.triangulateShape(de,Me)}let ae=pt.length,Ne=_+M;for(let de=0;de<Z;de++){let Me=d?re(P[de],Be[de],Ne):P[de];w?(g.copy(L.normals[0]).multiplyScalar(Me.x),E.copy(L.binormals[0]).multiplyScalar(Me.y),A.copy(R[0]).add(g).add(E),$e(A.x,A.y,A.z)):$e(Me.x,Me.y,0)}for(let de=1;de<=h;de++)for(let Me=0;Me<Z;Me++){let xe=d?re(P[Me],Be[Me],Ne):P[Me];w?(g.copy(L.normals[de]).multiplyScalar(xe.x),E.copy(L.binormals[de]).multiplyScalar(xe.y),A.copy(R[de]).add(g).add(E),$e(A.x,A.y,A.z)):$e(xe.x,xe.y,u/h*de)}for(let de=f-1;de>=0;de--){let Me=de/f,xe=p*Math.cos(Me*Math.PI/2),We=_*Math.sin(Me*Math.PI/2)+M;for(let we=0,dt=q.length;we<dt;we++){let Qe=re(q[we],ie[we],We);$e(Qe.x,Qe.y,u+xe)}for(let we=0,dt=X.length;we<dt;we++){let Qe=X[we];Se=ue[we];for(let Ct=0,Et=Qe.length;Ct<Et;Ct++){let Pt=re(Qe[Ct],Se[Ct],We);w?$e(Pt.x,Pt.y+R[h-1].y,R[h-1].x+xe):$e(Pt.x,Pt.y,u+xe)}}}ze(),rt();function ze(){let de=s.length/3;if(d){let Me=0,xe=Z*Me;for(let We=0;We<ae;We++){let we=pt[We];Vt(we[2]+xe,we[1]+xe,we[0]+xe)}Me=h+f*2,xe=Z*Me;for(let We=0;We<ae;We++){let we=pt[We];Vt(we[0]+xe,we[1]+xe,we[2]+xe)}}else{for(let Me=0;Me<ae;Me++){let xe=pt[Me];Vt(xe[2],xe[1],xe[0])}for(let Me=0;Me<ae;Me++){let xe=pt[Me];Vt(xe[0]+Z*h,xe[1]+Z*h,xe[2]+Z*h)}}n.addGroup(de,s.length/3-de,0)}function rt(){let de=s.length/3,Me=0;Ie(q,Me),Me+=q.length;for(let xe=0,We=X.length;xe<We;xe++){let we=X[xe];Ie(we,Me),Me+=we.length}n.addGroup(de,s.length/3-de,1)}function Ie(de,Me){let xe=de.length;for(;--xe>=0;){let We=xe,we=xe-1;we<0&&(we=de.length-1);for(let dt=0,Qe=h+f*2;dt<Qe;dt++){let Ct=Z*dt,Et=Z*(dt+1),Pt=Me+We+Ct,H=Me+we+Ct,Ue=Me+we+Et,Rt=Me+We+Et;it(Pt,H,Ue,Rt)}}}function $e(de,Me,xe){l.push(de),l.push(Me),l.push(xe)}function Vt(de,Me,xe){lt(de),lt(Me),lt(xe);let We=s.length/3,we=v.generateTopUV(n,s,We-3,We-2,We-1);ot(we[0]),ot(we[1]),ot(we[2])}function it(de,Me,xe,We){lt(de),lt(Me),lt(We),lt(Me),lt(xe),lt(We);let we=s.length/3,dt=v.generateSideWallUV(n,s,we-6,we-3,we-2,we-1);ot(dt[0]),ot(dt[1]),ot(dt[3]),ot(dt[1]),ot(dt[2]),ot(dt[3])}function lt(de){s.push(l[de*3+0]),s.push(l[de*3+1]),s.push(l[de*3+2])}function ot(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return pm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Al[s.type]().fromJSON(s)),new i(n,e.options)}},fm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ge(r,a),new ge(o,l),new ge(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],_=e[s*3+2],M=e[r*3],f=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ge(a,1-l),new ge(c,1-u),new ge(d,1-_),new ge(M,1-m)]:[new ge(o,1-l),new ge(h,1-u),new ge(p,1-_),new ge(f,1-m)]}};function pm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Va=class i extends Da{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},kr=class i extends tn{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ut(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new z,d=new ge,p=new z,_=new z,M=new z,f=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=m*1,p.y=-f,p.z=m*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:f=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=m*1,p.y=-f,p.z=m*0,_.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(_)}for(let v=0;v<=t;v++){let R=n+v*h*s,w=Math.sin(R),L=Math.cos(R);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*w,u.y=e[E].y,u.z=e[E].x*L,a.push(u.x,u.y,u.z),d.x=v/t,d.y=E/(e.length-1),o.push(d.x,d.y);let g=l[3*E+0]*w,A=l[3*E+1],O=l[3*E+0]*L;c.push(g,A,O)}}for(let v=0;v<t;v++)for(let R=0;R<e.length-1;R++){let w=R+v*e.length,L=w,E=w+e.length,g=w+e.length+1,A=w+1;r.push(L,E,A),r.push(g,A,E)}this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("uv",new St(o,2)),this.setAttribute("normal",new St(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ha=class i extends Da{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},wn=class i extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],_=[],M=[],f=[];for(let m=0;m<h;m++){let v=m*d-a;for(let R=0;R<c;R++){let w=R*u-r;_.push(w,-v,0),M.push(0,0,1),f.push(R/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let R=v+c*m,w=v+c*(m+1),L=v+1+c*(m+1),E=v+1+c*m;p.push(R,w,E),p.push(w,L,E)}this.setIndex(p),this.setAttribute("position",new St(_,3)),this.setAttribute("normal",new St(M,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Wa=class i extends tn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new z,_=new ge;for(let M=0;M<=s;M++){for(let f=0;f<=n;f++){let m=r+f/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,h.push(_.x,_.y)}u+=d}for(let M=0;M<s;M++){let f=M*(n+1);for(let m=0;m<n;m++){let v=m+f,R=v,w=v+n+1,L=v+n+2,E=v+1;o.push(R,w,E),o.push(w,L,E)}}this.setIndex(o),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ss=class i extends tn{constructor(e=new Vn([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new St(s,3)),this.setAttribute("normal",new St(r,3)),this.setAttribute("uv",new St(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),p=d.shape,_=d.holes;Ni.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=_.length;f<m;f++){let v=_[f];Ni.isClockWise(v)===!0&&(_[f]=v.reverse())}let M=Ni.triangulateShape(p,_);for(let f=0,m=_.length;f<m;f++){let v=_[f];p=p.concat(v)}for(let f=0,m=p.length;f<m;f++){let v=p[f];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let f=0,m=M.length;f<m;f++){let v=M[f],R=v[0]+u,w=v[1]+u,L=v[2]+u;n.push(R,w,L),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return mm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function mm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var fn=class i extends tn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new z,d=new z,p=[],_=[],M=[],f=[];for(let m=0;m<=n;m++){let v=[],R=m/n,w=a+R*o,L=e*Math.cos(w),E=Math.sqrt(e*e-L*L),g=0;m===0&&a===0?g=.5/t:m===n&&l===Math.PI&&(g=-.5/t);for(let A=0;A<=t;A++){let O=A/t,P=s+O*r;u.x=-E*Math.cos(P),u.y=L,u.z=E*Math.sin(P),_.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),f.push(O+g,1-R),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let R=h[m][v+1],w=h[m][v],L=h[m+1][v],E=h[m+1][v+1];(m!==0||a>0)&&p.push(R,w,E),(m!==n-1||l<Math.PI)&&p.push(w,L,E)}this.setIndex(p),this.setAttribute("position",new St(_,3)),this.setAttribute("normal",new St(M,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zi=class i extends tn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new z,p=new z,_=new z;for(let M=0;M<=n;M++){let f=a+M/n*o;for(let m=0;m<=s;m++){let v=m/s*r;p.x=(e+t*Math.cos(f))*Math.cos(v),p.y=(e+t*Math.cos(f))*Math.sin(v),p.z=t*Math.sin(f),c.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),_.subVectors(p,d).normalize(),h.push(_.x,_.y,_.z),u.push(m/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let f=1;f<=s;f++){let m=(s+1)*M+f-1,v=(s+1)*(M-1)+f-1,R=(s+1)*(M-1)+f,w=(s+1)*M+f;l.push(m,v,w),l.push(v,R,w)}this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ys=class i extends tn{constructor(e=new Oa(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new ge,h=new z,u=[],d=[],p=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(p,2));function M(){for(let R=0;R<t;R++)f(R);f(r===!1?t:0),v(),m()}function f(R){h=e.getPointAt(R/t,h);let w=a.normals[R],L=a.binormals[R];for(let E=0;E<=s;E++){let g=E/s*Math.PI*2,A=Math.sin(g),O=-Math.cos(g);l.x=O*w.x+A*L.x,l.y=O*w.y+A*L.y,l.z=O*w.z+A*L.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let R=1;R<=t;R++)for(let w=1;w<=s;w++){let L=(s+1)*(R-1)+(w-1),E=(s+1)*R+(w-1),g=(s+1)*R+w,A=(s+1)*(R-1)+w;_.push(L,E,A),_.push(E,g,A)}}function v(){for(let R=0;R<=t;R++)for(let w=0;w<=s;w++)c.x=R/t,c.y=w/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Al[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(yd(s))s.isRenderTargetTexture?(yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=er(i[t]);for(let s in n)e[s]=n[s]}return e}function yd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function su(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gt.workingColorSpace}var yf={clone:er,merge:Ln},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rl=class extends ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wn=class extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},In=class extends Wn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Xa=class extends bi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cl=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pl=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function br(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function nl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Il=class extends bs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sh:r=e,o=2*t-n;break;case bh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sh:a=e,l=2*n-t;break;case bh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),M=_*_,f=M*_,m=-d*f+2*d*M-d*_,v=(1+d)*f+(-1.5-2*d)*M+(-.5+d)*_+1,R=(-1-p)*f+(1.5+p)*M+.5*_,w=p*f-p*M;for(let L=0;L!==o;++L)r[L]=m*a[h+L]+v*a[c+L]+R*a[l+L]+w*a[u+L];return r}},Ll=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Dl=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nl=class extends bs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(n-t)/(s-t),M=1-_;for(let f=0;f!==o;++f)r[f]=a[c+f]*M+a[l+f]*_;return r}let d=o*2,p=e-1;for(let _=0;_!==o;++_){let M=a[c+_],f=a[l+_],m=p*d+_*2,v=u[m],R=u[m+1],w=e*d+_*2,L=h[w],E=h[w+1],g=ym(n,t,v,L,s);r[_]=Mf(g,M,R,E,f)}return r}};function Mf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function vm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ym(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Mf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=vm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ii=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),nl(e.settings)&&(n.settings={inTangents:br(e.settings.inTangents,Array),outTangents:br(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _a:t=this.InterpolantFactoryMethodDiscrete;break;case gl:t=this.InterpolantFactoryMethodLinear;break;case al:t=this.InterpolantFactoryMethodSmooth;break;case yh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return yt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return al;case this.InterpolantFactoryMethodBezier:return yh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;nl(this.settings)&&(Md(this.settings.inTangents,e),Md(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;nl(this.settings)&&(Sd(this.settings.inTangents,e),Sd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){_t("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Mp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){_t("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===al,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let _=0;_!==n;++_){let M=t[u+_];if(M!==t[d+_]||M!==t[p+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,nl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Md(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Sd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=gl;var ws=class extends ii{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=_a;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};Ul.prototype.ValueTypeName="color";var Fl=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};Fl.prototype.ValueTypeName="number";var Ol=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Oi.slerpFlat(r,0,a,c-o,a,c,l);return r}},qa=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}};qa.prototype.ValueTypeName="quaternion";qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends ii{constructor(e,t,n){super(e,t,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=_a;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};Bl.prototype.ValueTypeName="vector";var zl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],_=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sf=new zl,kl=class{constructor(e){this.manager=e!==void 0?e:Sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=class extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vr=class extends Gr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vh=new Xt,bd=new z,wd=new z,Ya=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(bd),wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Cr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},il=new z,sl=new Oi,Li=new z,ja=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(il,sl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(il,sl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xs=new z,Td=new ge,Ad=new ge,An=class extends ja{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xl*2*Math.atan(Math.tan(qc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,Td,Ad),t.subVectors(Ad,Td)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Rh=class extends Ya{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}},As=class extends Gr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Za=class extends ja{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ch=class extends Ya{constructor(){super(new Za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Ch}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var wr=-90,Tr=1,Hr=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(wr,Tr,e,t);s.layers=this.layers,this.add(s);let r=new An(wr,Tr,e,t);r.layers=this.layers,this.add(r);let a=new An(wr,Tr,e,t);a.layers=this.layers,this.add(a);let o=new An(wr,Tr,e,t);o.layers=this.layers,this.add(o);let l=new An(wr,Tr,e,t);l.layers=this.layers,this.add(l);let c=new An(wr,Tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Gl=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ru="\\[\\]\\.:\\/",Mm=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",Sm="[^"+ru.replace("\\.","")+"]",bm=/((?:WC+[\/:])*)/.source.replace("WC",au),wm=/(WCOD+)?/.source.replace("WCOD",Sm),Tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),Am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),Em=new RegExp("^"+bm+wm+Tm+Am+"$"),Rm=["material","materials","bones","map"],rl=["__proto__","constructor","prototype"],Ph=class{constructor(e,t,n){let s=n||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mm,"")}static parseTrackName(e){let t=Em.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(rl.includes(n)||rl.includes(t.objectIndex)||rl.includes(s)||rl.includes(r)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=Ph;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nv=new Float32Array(1);var Ed=new Xt,Ja=class{constructor(e,t,n=0,s=1/0){this.ray=new Fr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):_t("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ed.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ed),this}intersectObject(e,t=!0,n=[]){return Ih(e,this,n,t),n.sort(Rd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ih(e[s],this,n,t);return n.sort(Rd),n}};function Rd(i,e){return i.distance-e.distance}function Ih(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ih(r[a],e,t,!0)}}var du=class du{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};du.prototype.isMatrix2=!0;var Lh=du;function ou(i,e,t,n){let s=Cm(n);switch(t){case Jh:return i*e;case jl:return i*e/s.components*s.byteLength;case Zl:return i*e/s.components*s.byteLength;case Cs:return i*e*2/s.components*s.byteLength;case Jl:return i*e*2/s.components*s.byteLength;case $h:return i*e*3/s.components*s.byteLength;case Ai:return i*e*4/s.components*s.byteLength;case $l:return i*e*4/s.components*s.byteLength;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tc:return Math.max(i,16)*Math.max(e,8)/4;case Kl:case ec:return Math.max(i,8)*Math.max(e,8)/2;case nc:case ic:case rc:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sc:case so:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sc:case bc:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ro:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cm(i){switch(i){case Xn:case qh:return{byteLength:1,components:1};case qr:case Yh:case Ti:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case wi:case Xl:case si:return{byteLength:4,components:1};case jh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Im(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let _=1;_<d.length;_++){let M=d[p],f=d[_];f.start<=M.start+M.count+1?M.count=Math.max(M.count,f.start+f.count-M.start):(++p,d[p]=f)}d.length=p+1;for(let _=0,M=d.length;_<M;_++){let f=d[_];i.bufferSubData(h,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dm=`#ifdef USE_ALPHAHASH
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
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bm=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,km=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xm=`#ifdef USE_IRIDESCENCE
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
#endif`,qm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,t0=`#define PI 3.141592653589793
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
} // validated`,n0=`vec3 transformedNormal = objectNormal;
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
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o0="gl_FragColor = linearToOutputTexel( gl_FragColor );",l0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,v0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,b0=`#ifdef USE_ANISOTROPY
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
#endif`,w0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R0=`PhysicalMaterial material;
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
#endif`,C0=`uniform sampler2D dfgLUT;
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G0=`#if defined( USE_POINTS_UV )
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
#endif`,V0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X0=`#if defined( USE_MORPHCOLORS )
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
#endif`,q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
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
#endif`,j0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$0=`#ifndef FLAT_SHADED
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
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform float backgroundBlurriness;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform samplerCube tCube;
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
}`,Bg=`#if DEPTH_PACKING == 3200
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
}`,zg=`#define DISTANCE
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
}`,kg=`#define DISTANCE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,jg=`#define LAMBERT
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
}`,Zg=`#define MATCAP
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
}`,Jg=`#define MATCAP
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
}`,$g=`#define NORMAL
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
}`,Qg=`#define PHONG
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
}`,ex=`#define PHONG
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
}`,tx=`#define STANDARD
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
}`,nx=`#define STANDARD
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
}`,ix=`#define TOON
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
}`,sx=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,lx=`uniform vec3 color;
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
}`,cx=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:Lm,alphahash_pars_fragment:Dm,alphamap_fragment:Nm,alphamap_pars_fragment:Um,alphatest_fragment:Fm,alphatest_pars_fragment:Om,aomap_fragment:Bm,aomap_pars_fragment:zm,batching_pars_vertex:km,batching_vertex:Gm,begin_vertex:Vm,beginnormal_vertex:Hm,bsdfs:Wm,iridescence_fragment:Xm,bumpmap_pars_fragment:qm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:jm,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:Jm,color_fragment:$m,color_pars_fragment:Km,color_pars_vertex:Qm,color_vertex:e0,common:t0,defaultnormal_vertex:n0,displacementmap_pars_vertex:i0,displacementmap_vertex:s0,emissivemap_fragment:r0,emissivemap_pars_fragment:a0,colorspace_fragment:o0,colorspace_pars_fragment:l0,envmap_fragment:c0,envmap_common_pars_fragment:h0,envmap_pars_fragment:u0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:b0,envmap_vertex:f0,fog_vertex:p0,fog_pars_vertex:m0,fog_fragment:g0,fog_pars_fragment:x0,gradientmap_pars_fragment:_0,lightmap_pars_fragment:v0,lights_lambert_fragment:y0,lights_lambert_pars_fragment:M0,lights_pars_begin:S0,lights_toon_fragment:w0,lights_toon_pars_fragment:T0,lights_phong_fragment:A0,lights_phong_pars_fragment:E0,lights_physical_fragment:R0,lights_physical_pars_fragment:C0,lights_fragment_begin:P0,lights_fragment_maps:I0,lights_fragment_end:L0,lightprobes_pars_fragment:D0,logdepthbuf_fragment:N0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:F0,logdepthbuf_vertex:O0,map_fragment:B0,map_pars_fragment:z0,map_particle_fragment:k0,map_particle_pars_fragment:G0,metalnessmap_fragment:V0,metalnessmap_pars_fragment:H0,morphinstance_vertex:W0,morphcolor_vertex:X0,morphnormal_vertex:q0,morphtarget_pars_vertex:Y0,morphtarget_vertex:j0,normal_fragment_begin:Z0,normal_fragment_maps:J0,normal_pars_fragment:$0,normal_pars_vertex:K0,normal_vertex:Q0,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:ag,premultiplied_alpha_fragment:og,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:xg,skinning_pars_vertex:_g,skinning_vertex:vg,skinnormal_vertex:yg,specularmap_fragment:Mg,specularmap_pars_fragment:Sg,tonemapping_fragment:bg,tonemapping_pars_fragment:wg,transmission_fragment:Tg,transmission_pars_fragment:Ag,uv_pars_fragment:Eg,uv_pars_vertex:Rg,uv_vertex:Cg,worldpos_vertex:Pg,background_vert:Ig,background_frag:Lg,backgroundCube_vert:Dg,backgroundCube_frag:Ng,cube_vert:Ug,cube_frag:Fg,depth_vert:Og,depth_frag:Bg,distance_vert:zg,distance_frag:kg,equirect_vert:Gg,equirect_frag:Vg,linedashed_vert:Hg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:qg,meshlambert_vert:Yg,meshlambert_frag:jg,meshmatcap_vert:Zg,meshmatcap_frag:Jg,meshnormal_vert:$g,meshnormal_frag:Kg,meshphong_vert:Qg,meshphong_frag:ex,meshphysical_vert:tx,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ax,shadow_vert:ox,shadow_frag:lx,sprite_vert:cx,sprite_frag:hx},co=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ca(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Js});r.uniforms.tEquirect.value=t;let a=new nn(s,r),o=t.minFilter;return t.minFilter===Ks&&(t.minFilter=zn),new Hr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Lc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new nn(new Gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===rs||e.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dc(i,e,t){return new co(i,{minFilter:Ks,generateMipmaps:e,type:Ti,colorSpace:va,depthBuffer:t})}function Zr(i,e,t){return new ni({name:i,uniforms:e,vertexShader:Ft.cube_vert,fragmentShader:t,side:En,blending:Js,depthTest:!1,depthWrite:!1})}function bf(i){return Zr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wf(i){return Zr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ux=256,Tf=256,dx=512,mu=class{constructor(e){this._cubeMapGenerator=new Lc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Rc(6/r),16),ux),o=Math.min(2*a,Tf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Dc(a,!1,!1),n.texture.minFilter=zn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===rs||e.mapping===Rs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Rc(s),Tf),dx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function fx(){return Zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ge={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},Wi={basic:{uniforms:Ln([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Ln([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Ln([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Ln([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Ln([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new ht(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Ln([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Ln([Ge.points,Ge.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Ln([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Ln([Ge.common,Ge.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Ln([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Ln([Ge.sprite,Ge.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distance:{uniforms:Ln([Ge.common,Ge.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distance_vert,fragmentShader:Ft.distance_frag},shadow:{uniforms:Ln([Ge.lights,Ge.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};Wi.physical={uniforms:Ln([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var Pc={r:0,b:0,g:0},px=new Xt,Xf=new wt;Xf.set(-1,0,0,0,1,0,0,0,1);function mx(i,e,t,n,s,r){let a=new ht(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,_=null;function M(L){let E=L.isScene===!0?L.background:null;if(E&&E.isTexture){let g=E.mapping;(g===rs||g===Rs||g===Ka||g===Qa)&&L.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=f(L):E=e.get(E)}return E}function f(L){let E=L.background,g=p.get(L);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(L,g));let A=L.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==A){let O=E.image;if(!(O&&(E.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;_===null&&(_=new mu(i)),g.renderTarget=_.fromTexture(E,A,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=A}return g.renderTarget.texture}function m(L){let E=!1,g=M(L);g===null?R(a,o):g&&g.isColor&&(R(g,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(L,E){let g=M(E);g&&g.isCubeTexture?(c===void 0&&(c=new nn(new Gn(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:er(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,O,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xf),c.material.toneMapped=Gt.getTransfer(g.colorSpace)!==Yt,(h!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new nn(new wn(2,2),new ni({name:"BackgroundMaterial",uniforms:er(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Gt.getTransfer(g.colorSpace)!==Yt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function R(L,E){L.getRGB(Pc,su(i)),t.buffers.color.setClear(Pc.r,Pc.g,Pc.b,E,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(L,E=1){a.set(L),o=E,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(L){o=L,R(a,o)},render:m,addToRenderList:v,dispose:w}}function gx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(X,Y,G,j,q){let re=!1,Z=u(X,j,G,Y);r!==Z&&(r=Z,c(r.object)),re=p(X,j,G,q),re&&_(X,j,G,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(re||a)&&(a=!1,w(X,Y,G,j),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(X){return i.bindVertexArray(X)}function h(X){return i.deleteVertexArray(X)}function u(X,Y,G,j){let q=j.wireframe===!0,re=n[Y.id];re===void 0&&(re={},n[Y.id]=re);let Z=X.isInstancedMesh===!0?X.id:0,ce=re[Z];ce===void 0&&(ce={},re[Z]=ce);let ie=ce[G.id];ie===void 0&&(ie={},ce[G.id]=ie);let ue=ie[q];return ue===void 0&&(ue=d(l()),ie[q]=ue),ue}function d(X){let Y=[],G=[],j=[];for(let q=0;q<t;q++)Y[q]=0,G[q]=0,j[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:G,attributeDivisors:j,object:X,attributes:{},index:null}}function p(X,Y,G,j){let q=r.attributes,re=Y.attributes,Z=0,ce=G.getAttributes();for(let ie in ce)if(ce[ie].location>=0){let Se=q[ie],Be=re[ie];if(Be===void 0&&(ie==="instanceMatrix"&&X.instanceMatrix&&(Be=X.instanceMatrix),ie==="instanceColor"&&X.instanceColor&&(Be=X.instanceColor)),Se===void 0||Se.attribute!==Be||Be&&Se.data!==Be.data)return!0;Z++}return r.attributesNum!==Z||r.index!==j}function _(X,Y,G,j){let q={},re=Y.attributes,Z=0,ce=G.getAttributes();for(let ie in ce)if(ce[ie].location>=0){let Se=re[ie];Se===void 0&&(ie==="instanceMatrix"&&X.instanceMatrix&&(Se=X.instanceMatrix),ie==="instanceColor"&&X.instanceColor&&(Se=X.instanceColor));let Be={};Be.attribute=Se,Se&&Se.data&&(Be.data=Se.data),q[ie]=Be,Z++}r.attributes=q,r.attributesNum=Z,r.index=j}function M(){let X=r.newAttributes;for(let Y=0,G=X.length;Y<G;Y++)X[Y]=0}function f(X){m(X,0)}function m(X,Y){let G=r.newAttributes,j=r.enabledAttributes,q=r.attributeDivisors;G[X]=1,j[X]===0&&(i.enableVertexAttribArray(X),j[X]=1),q[X]!==Y&&(i.vertexAttribDivisor(X,Y),q[X]=Y)}function v(){let X=r.newAttributes,Y=r.enabledAttributes;for(let G=0,j=Y.length;G<j;G++)Y[G]!==X[G]&&(i.disableVertexAttribArray(G),Y[G]=0)}function R(X,Y,G,j,q,re,Z){Z===!0?i.vertexAttribIPointer(X,Y,G,q,re):i.vertexAttribPointer(X,Y,G,j,q,re)}function w(X,Y,G,j){M();let q=j.attributes,re=G.getAttributes(),Z=Y.defaultAttributeValues;for(let ce in re){let ie=re[ce];if(ie.location>=0){let ue=q[ce];if(ue===void 0&&(ce==="instanceMatrix"&&X.instanceMatrix&&(ue=X.instanceMatrix),ce==="instanceColor"&&X.instanceColor&&(ue=X.instanceColor)),ue!==void 0){let Se=ue.normalized,Be=ue.itemSize,pt=e.get(ue);if(pt===void 0)continue;let ae=pt.buffer,Ne=pt.type,ze=pt.bytesPerElement,rt=Ne===i.INT||Ne===i.UNSIGNED_INT||ue.gpuType===Xl;if(ue.isInterleavedBufferAttribute){let Ie=ue.data,$e=Ie.isInterleavedBuffer===!0?Ie.stride:Ie.itemSize,Vt=ue.offset;if(Ie.isInstancedInterleavedBuffer||Ie.isInstancedBufferAttribute){for(let it=0;it<ie.locationSize;it++)m(ie.location+it,Ie.meshPerAttribute);X.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let it=0;it<ie.locationSize;it++)f(ie.location+it);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let it=0;it<ie.locationSize;it++)R(ie.location+it,Be/ie.locationSize,Ne,Se,$e*ze,(Vt+Be/ie.locationSize*it)*ze,rt)}else{if(ue.isInstancedBufferAttribute){for(let Ie=0;Ie<ie.locationSize;Ie++)m(ie.location+Ie,ue.meshPerAttribute);X.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ie=0;Ie<ie.locationSize;Ie++)f(ie.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Ie=0;Ie<ie.locationSize;Ie++)R(ie.location+Ie,Be/ie.locationSize,Ne,Se,Be*ze,Be/ie.locationSize*Ie*ze,rt)}}else if(Z!==void 0){let Se=Z[ce];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(ie.location,Se);break;case 3:i.vertexAttrib3fv(ie.location,Se);break;case 4:i.vertexAttrib4fv(ie.location,Se);break;default:i.vertexAttrib1fv(ie.location,Se)}}}}v()}function L(){O();for(let X in n){let Y=n[X];for(let G in Y){let j=Y[G];for(let q in j){let re=j[q];for(let Z in re)h(re[Z].object),delete re[Z];delete j[q]}}delete n[X]}}function E(X){if(n[X.id]===void 0)return;let Y=n[X.id];for(let G in Y){let j=Y[G];for(let q in j){let re=j[q];for(let Z in re)h(re[Z].object),delete re[Z];delete j[q]}}delete n[X.id]}function g(X){for(let Y in n){let G=n[Y];for(let j in G){let q=G[j];if(q[X.id]===void 0)continue;let re=q[X.id];for(let Z in re)h(re[Z].object),delete re[Z];delete q[X.id]}}}function A(X){for(let Y in n){let G=n[Y],j=X.isInstancedMesh===!0?X.id:0,q=G[j];if(q!==void 0){for(let re in q){let Z=q[re];for(let ce in Z)h(Z[ce].object),delete Z[ce];delete q[re]}delete G[j],Object.keys(G).length===0&&delete n[Y]}}}function O(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:P,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:f,disableUnusedAttributes:v}}function xx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _x(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Ai&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let A=g===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Xn&&g!==si&&!A&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:R,maxFragmentUniforms:w,maxSamples:L,samples:E}}function vx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Qn,o=new wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let _=u.clippingPlanes,M=u.clipIntersection,f=u.clipShadows,m=i.get(u);if(!s||_===null||_.length===0||r&&!f)r?h(null):c();else{let v=r?0:n,R=v*4,w=m.clippingState||null;l.value=w,w=h(_,d,R,p);for(let L=0;L!==R;++L)w[L]=t[L];m.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,_){let M=u!==null?u.length:0,f=null;if(M!==0){if(f=l.value,_!==!0||f===null){let m=p+M*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let R=0,w=p;R!==M;++R,w+=4)a.copy(u[R]).applyMatrix4(v,o),a.normal.toArray(f,w),f[w+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,f}}var Af=256,yx=3,Mx=20,qf=256,Yf=16,Sx=3,bx=new z,wx=new ht,jr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=bx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(wx));let f=new Hr(n,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=_,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Af,Rc(e))}_fromTexture(e,t){e.mapping===rs||e.mapping===Rs?this._setSize(e.image.length===0?Af:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Dc(e,!1,!1),n=Math.log2(e)-yx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tx(),this._integrationMaterial=Ax());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Yf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Sx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(qf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ex());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Tx(){return Zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qf}u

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
	`)}function Ax(){return Zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yf}},`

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
	`)}function Ex(){return Zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mx}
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
	`)}function Rx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ka||p===Qa)if(e.has(d)){let _=e.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let M=new co(_.height);return M.fromEquirectangularTexture(i,d),e.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,_=p===Ka||p===Qa,M=p===rs||p===Rs;if(_||M){let f=t.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new jr(i)),f=_?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let v=d.image;return _&&v&&v.height>0||M&&v&&l(v)?(n===null&&(n=new jr(i)),f=_?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,p){return p===Ka?d.mapping=rs:p===Qa&&(d.mapping=Rs),d}function l(d){let p=0,_=6;for(let M=0;M<_;M++)d[M]!==void 0&&p++;return p===_}function c(d){let p=d.target;p.removeEventListener("dispose",c);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Cx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&hi("WebGLRenderer: "+n+" extension not supported."),s}}}function Px(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let f in _.attributes)e.remove(_.attributes[f]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let M=r.get(_);M&&(e.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(_){let M=_.attributes;for(let f in M)e.update(M[f],i.ARRAY_BUFFER)}function u(_){let M=_.index,f=_.attributes.position,m=0;if(f===void 0)return;let v=M!==null?M.count:f.count-1,R=f.count>=65535?Ta:wa,w=new R(Math.ceil(v/3)*6,1),L=w.array;if(M!==null){let g=M.array;m=M.version;for(let A=0,O=0;A<v;A+=3){let P=g[A+0],X=g[A+1],Y=g[A+2];L[O++]=P,L[O++]=X,L[O++]=X,L[O++]=Y,L[O++]=Y,L[O++]=P}}else{m=f.version;for(let g=0,A=0;g<v;g+=3){let O=g+0,P=g+1,X=g+2;L[A++]=O,L[A++]=P,L[A++]=P,L[A++]=X,L[A++]=X,L[A++]=O}}w.version=m;let E=r.get(_);E&&e.remove(E),r.set(_,w)}function d(_){let M=r.get(_);if(M){let f=_.index;f!==null&&M.version<f.version&&u(_)}else u(_);return r.get(_)}function p(){for(let _ in s){let M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Ix(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),t.update(d,n,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let M=0;for(let f=0;f<p;f++)M+=d[f];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Lx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dx(i,e,t){let n=new WeakMap,s=new en;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let O=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],R=0;p===!0&&(R=1),_===!0&&(R=2),M===!0&&(R=3);let w=o.attributes.position.count*R,L=1;w>e.maxTextureSize&&(L=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let E=new Float32Array(w*L*4*u),g=new ba(E,w,L,u);g.type=si,g.needsUpdate=!0;let A=R*4;for(let P=0;P<u;P++){let X=f[P],Y=m[P],G=v[P],j=w*L*4*P;for(let q=0;q<X.count;q++){let re=q*A;p===!0&&(s.fromBufferAttribute(X,q),E[j+re+0]=s.x,E[j+re+1]=s.y,E[j+re+2]=s.z,E[j+re+3]=0),_===!0&&(s.fromBufferAttribute(Y,q),E[j+re+4]=s.x,E[j+re+5]=s.y,E[j+re+6]=s.z,E[j+re+7]=0),M===!0&&(s.fromBufferAttribute(G,q),E[j+re+8]=s.x,E[j+re+9]=s.y,E[j+re+10]=s.z,E[j+re+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new ge(w,L)},n.set(o,d),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Nx(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Ux={[Bh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[kh]:"CINEON_TONE_MAPPING",[$a]:"ACES_FILMIC_TONE_MAPPING",[Vh]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[Gh]:"CUSTOM_TONE_MAPPING"};function Fx(i,e,t,n,s,r){let a=new ei(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new tn;h.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new St([0,2,0,0,2,0],2));let u=new Rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nn(h,u),p=new Za(-1,1,1,-1,0,1),_=null,M=null,f=!1,m,v=null,R=[],w=!1,L=performance.now();this.setSize=function(E,g){a.setSize(E,g),o!==null&&o.setSize(E,g),l!==null&&l.setSize(E,g);for(let A=0;A<R.length;A++){let O=R[A];O.setSize&&O.setSize(E,g)}},this.setEffects=function(E){R=E,w=R.length>0&&R[0].isRenderPass===!0;let g=a.width,A=a.height;R.length>0&&o===null&&(o=new ei(g,A,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new ei(g,A,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&R.some(P=>P.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new is(g,A),r===!0&&(c.format=Vi,c.type=Qs)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let P=0;P<R.length;P++){let X=R[P];X.setSize&&X.setSize(g,A),O&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(c)}},this.begin=function(E,g){if(f||E.toneMapping===Gi&&R.length===0)return!1;if(v=g,g!==null){let A=g.width,O=g.height;(a.width!==A||a.height!==O)&&this.setSize(A,O)}return w===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Gi,!0},this.hasRenderPass=function(){return w},this.end=function(E){E.toneMapping=m,f=!0;let g=performance.now(),A=(g-L)/1e3;L=g;let O=a,P=o;for(let X=0;X<R.length;X++){let Y=R[X];Y.enabled!==!1&&(Y.render(E,P,O,A),Y.needsSwap!==!1&&(O=P,P=P===o?l:o))}if(_!==E.outputColorSpace||M!==E.toneMapping){_=E.outputColorSpace,M=E.toneMapping,u.defines={},Gt.getTransfer(_)===Yt&&(u.defines.SRGB_TRANSFER="");let X=Ux[M];X&&(u.defines[X]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=O.texture,E.setRenderTarget(v),E.render(d,p),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var jf=new kn,Zf=new is(1,1),Jf=new Pa(1),$f=new ba,Kf=new yl,Qf=new Ca,Ef=[],Rf=[],Cf=new Float32Array(16),Pf=new Float32Array(9),If=new Float32Array(4);function Jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uc(i,e){let t=Rf[e];t===void 0&&(t=new Int32Array(e),Rf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),yn(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),yn(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),yn(t,e)}}function Gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(vn(t,n))return;If.set(n),i.uniformMatrix2fv(this.addr,!1,If),yn(t,n)}}function Vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(vn(t,n))return;Pf.set(n),i.uniformMatrix3fv(this.addr,!1,Pf),yn(t,n)}}function Hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(vn(t,n))return;Cf.set(n),i.uniformMatrix4fv(this.addr,!1,Cf),yn(t,n)}}function Wx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),yn(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),yn(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),yn(t,e)}}function jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),yn(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),yn(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),yn(t,e)}}function Fc(i){return i.version===0&&(i.compareFunction=eu,i.needsUpdate=!0),i}function Kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fc(Zf):r=jf,t.setTexture2D(e||r,s)}function Qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Kf,s)}function e_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fc(Jf):r=Qf,t.setTextureCube(e||r,s)}function t_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$f,s)}function n_(i){switch(i){case 5126:return Ox;case 35664:return Bx;case 35665:return zx;case 35666:return kx;case 35674:return Gx;case 35675:return Vx;case 35676:return Hx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return qx;case 35669:case 35673:return Yx;case 5125:return jx;case 36294:return Zx;case 36295:return Jx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}function i_(i,e){i.uniform1fv(this.addr,e)}function s_(i,e){let t=Jr(e,this.size,2);i.uniform2fv(this.addr,t)}function r_(i,e){let t=Jr(e,this.size,3);i.uniform3fv(this.addr,t)}function a_(i,e){let t=Jr(e,this.size,4);i.uniform4fv(this.addr,t)}function o_(i,e){let t=Jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function l_(i,e){let t=Jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function c_(i,e){let t=Jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function h_(i,e){i.uniform1iv(this.addr,e)}function u_(i,e){i.uniform2iv(this.addr,e)}function d_(i,e){i.uniform3iv(this.addr,e)}function f_(i,e){i.uniform4iv(this.addr,e)}function p_(i,e){i.uniform1uiv(this.addr,e)}function m_(i,e){i.uniform2uiv(this.addr,e)}function g_(i,e){i.uniform3uiv(this.addr,e)}function x_(i,e){i.uniform4uiv(this.addr,e)}function __(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fc(Zf):a=jf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function v_(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Kf,r[a])}function y_(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fc(Jf):a=Qf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function M_(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$f,r[a])}function S_(i){switch(i){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return a_;case 35674:return o_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return M_}}var gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n_(t.type)}},xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S_(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},fu=/(\w+)(\])?(\[|\.)?/g;function Lf(i,e){i.seq.push(e),i.map[e.id]=e}function b_(i,e,t){let n=i.name,s=n.length;for(fu.lastIndex=0;;){let r=fu.exec(n),a=fu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Lf(t,c===void 0?new gu(o,i,e):new xu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new _u(o),Lf(t,u)),t=u}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);b_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Df(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var w_=37297,T_=0;function A_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Nf=new wt;function E_(i){Gt._getMatrix(Nf,Gt.workingColorSpace,i);let e=`mat3( ${Nf.elements.map(t=>t.toFixed(4))} )`;switch(Gt.getTransfer(i)){case ya:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return yt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Uf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+A_(i.getShaderSource(e),o)}else return r}function R_(i,e){let t=E_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C_={[Bh]:"Linear",[zh]:"Reinhard",[kh]:"Cineon",[$a]:"ACESFilmic",[Vh]:"AgX",[Hh]:"Neutral",[Gh]:"Custom"};function P_(i,e){let t=C_[e];return t===void 0?(yt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new z;function I_(){Gt.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function D_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function N_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function lo(i){return i!==""}function Ff(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Of(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U_=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(i){return i.replace(U_,F_)}function F_(i,e){let t=Ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vu(t)}var O_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(i){return i.replace(O_,B_)}function B_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var z_={[Zs]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function k_(i){return z_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var G_={[Rs]:"ENVMAP_MODE_REFRACTION"};function V_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":G_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H_={[Hl]:"ENVMAP_BLENDING_MULTIPLY",[Jd]:"ENVMAP_BLENDING_MIX",[$d]:"ENVMAP_BLENDING_ADD"};function W_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":H_[i.combine]||"ENVMAP_BLENDING_NONE"}function X_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=k_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=V_(t),u=W_(t),d=L_(t),p=D_(r),_=s.createProgram(),M,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lo).join(`
`),M.length>0&&(M+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lo).join(`
`),f.length>0&&(f+=`
`)):(M=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),f=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?Ft.tonemapping_pars_fragment:"",t.toneMapping!==Gi?P_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,R_("linearToOutputTexel",t.outputColorSpace),I_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lo).join(`
`)),a=vu(a),a=Ff(a,t),a=Of(a,t),o=vu(o),o=Ff(o,t),o=Of(o,t),a=Bf(a),o=Bf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,f=["#define varying in",t.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=m+M+a,R=m+f+o,w=Df(s,s.VERTEX_SHADER,v),L=Df(s,s.FRAGMENT_SHADER,R);s.attachShader(_,w),s.attachShader(_,L),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(P){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(_)||"",Y=s.getShaderInfoLog(w)||"",G=s.getShaderInfoLog(L)||"",j=X.trim(),q=Y.trim(),re=G.trim(),Z=!0,ce=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,L);else{let ie=Uf(s,w,"vertex"),ue=Uf(s,L,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+j+`
`+ie+`
`+ue)}else j!==""?yt("WebGLProgram: Program Info Log:",j):(q===""||re==="")&&(ce=!1);ce&&(P.diagnostics={runnable:Z,programLog:j,vertexShader:{log:q,prefix:M},fragmentShader:{log:re,prefix:f}})}s.deleteShader(w),s.deleteShader(L),g=new Yr(s,_),A=N_(s,_)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(_,w_)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=L,this}var q_=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mu(e),t.set(e,n)),n}},Mu=class{constructor(e){this.id=q_++,this.code=e,this.usedTimes=0}};function Y_(i){return i===Cs||i===so||i===ro}function j_(i,e,t,n,s,r){let a=new Lr,o=new yu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,A,O,P,X,Y){let G=P.fog,j=X.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,re=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Z=e.get(g.envMap||q,re),ce=d[g.type],ie=n.precision;g.precision!==null&&(ie=n.getMaxPrecision(g.precision),ie!==g.precision&&yt("WebGLProgram.getParameters:",g.precision,"not supported, using",ie,"instead."));let ue=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Se=ue!==void 0?ue.length:0,Be=0;j.morphAttributes.position!==void 0&&(Be=1),j.morphAttributes.normal!==void 0&&(Be=2),j.morphAttributes.color!==void 0&&(Be=3);let pt,ae,Ne,ze;if(ce){let Ce=Wi[ce];pt=Ce.vertexShader,ae=Ce.fragmentShader}else{pt=g.vertexShader,ae=g.fragmentShader;let Ce=o.getVertexShaderStage(g),Mt=o.getFragmentShaderStage(g);o.update(g,Ce,Mt),Ne=Ce.id,ze=Mt.id}let rt=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),$e=X.isInstancedMesh===!0,Vt=X.isBatchedMesh===!0,it=!!g.map,lt=!!g.matcap,ot=!!Z,de=ot&&Z.isPMREMTexture===!0,Me=!!g.aoMap,xe=!!g.lightMap,We=!!g.bumpMap&&g.wireframe===!1,we=!!g.normalMap,dt=!!g.displacementMap,Qe=!!g.emissiveMap,Ct=!!g.metalnessMap,Et=!!g.roughnessMap,Pt=g.anisotropy>0,H=g.clearcoat>0,Ue=g.diffuseRoughness>0,Rt=g.dispersion>0,zt=g.retroreflectivity>0,Ee=g.iridescence>0,Wt=g.sheen>0,tt=g.transmission>0,st=Pt&&!!g.anisotropyMap,D=H&&!!g.clearcoatMap,S=H&&!!g.clearcoatNormalMap,J=H&&!!g.clearcoatRoughnessMap,fe=Ue&&!!g.diffuseRoughnessMap,le=Ee&&!!g.iridescenceMap,ve=Ee&&!!g.iridescenceThicknessMap,Te=Wt&&!!g.sheenColorMap,te=Wt&&!!g.sheenRoughnessMap,ee=!!g.specularMap,Ae=!!g.specularColorMap,He=!!g.specularIntensityMap,F=tt&&!!g.transmissionMap,se=tt&&!!g.thicknessMap,he=!!g.gradientMap,ye=!!g.alphaMap,be=g.alphaTest>0,Le=!!g.alphaHash,at=!!g.extensions,me=Gi;g.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(me=i.toneMapping);let De=de?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Xe={shaderID:ce,shaderType:g.type,shaderName:g.name,vertexShader:pt,fragmentShader:ae,defines:g.defines,customVertexShaderID:Ne,customFragmentShaderID:ze,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:ie,batching:Vt,batchingColor:Vt&&X._colorsTexture!==null,instancing:$e,instancingColor:$e&&X.instanceColor!==null,instancingMorph:$e&&X.morphTexture!==null,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:it,matcap:lt,envMap:ot,envMapMode:ot&&Z.mapping,envMapPMREM:de,envMapMaxLod:de?De.length-1:null,envMapSize:de?De[0].width:null,aoMap:Me,lightMap:xe,bumpMap:We,normalMap:we,displacementMap:dt,emissiveMap:Qe,normalMapObjectSpace:we&&g.normalMapType===ef,normalMapTangentSpace:we&&g.normalMapType===ao,packedNormalMap:we&&g.normalMapType===ao&&Y_(g.normalMap.format),metalnessMap:Ct,roughnessMap:Et,anisotropy:Pt,anisotropyMap:st,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:S,clearcoatRoughnessMap:J,diffuseRoughness:Ue,diffuseRoughnessMap:fe,dispersion:Rt,retroreflection:zt,iridescence:Ee,iridescenceMap:le,iridescenceThicknessMap:ve,sheen:Wt,sheenColorMap:Te,sheenRoughnessMap:te,specularMap:ee,specularColorMap:Ae,specularIntensityMap:He,transmission:tt,transmissionMap:F,thicknessMap:se,gradientMap:he,opaque:g.transparent===!1&&g.blending===Xr&&g.alphaToCoverage===!1,alphaMap:ye,alphaTest:be,alphaHash:Le,combine:g.combine,mapUv:it&&p(g.map.channel),aoMapUv:Me&&p(g.aoMap.channel),lightMapUv:xe&&p(g.lightMap.channel),bumpMapUv:We&&p(g.bumpMap.channel),normalMapUv:we&&p(g.normalMap.channel),displacementMapUv:dt&&p(g.displacementMap.channel),emissiveMapUv:Qe&&p(g.emissiveMap.channel),metalnessMapUv:Ct&&p(g.metalnessMap.channel),roughnessMapUv:Et&&p(g.roughnessMap.channel),anisotropyMapUv:st&&p(g.anisotropyMap.channel),clearcoatMapUv:D&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:le&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:te&&p(g.sheenRoughnessMap.channel),specularMapUv:ee&&p(g.specularMap.channel),specularColorMapUv:Ae&&p(g.specularColorMap.channel),specularIntensityMapUv:He&&p(g.specularIntensityMap.channel),transmissionMapUv:F&&p(g.transmissionMap.channel),thicknessMapUv:se&&p(g.thicknessMap.channel),alphaMapUv:ye&&p(g.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(we||Pt),vertexNormals:!!j.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!j.attributes.uv&&(it||ye),fog:!!G,useFog:g.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||j.attributes.normal===void 0&&we===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ie,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Be,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:it&&g.map.isVideoTexture===!0&&Gt.getTransfer(g.map.colorSpace)===Yt,decodeVideoTextureEmissive:Qe&&g.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(g.emissiveMap.colorSpace)===Yt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===sn,flipSided:g.side===En,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:at&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&g.extensions.multiDraw===!0||Vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function M(g){let A=[];if(g.shaderID?A.push(g.shaderID):(A.push(g.customVertexShaderID),A.push(g.customFragmentShaderID)),g.defines!==void 0)for(let O in g.defines)A.push(O),A.push(g.defines[O]);return g.isRawShaderMaterial===!1&&(f(A,g),m(A,g)),A.push(g.customProgramCacheKey),A.join()}function f(g,A){g.push(A.precision),g.push(A.outputColorSpace),g.push(A.envMapMode),g.push(A.envMapPMREM),g.push(A.envMapMaxLod),g.push(A.envMapSize),g.push(A.mapUv),g.push(A.alphaMapUv),g.push(A.lightMapUv),g.push(A.aoMapUv),g.push(A.bumpMapUv),g.push(A.normalMapUv),g.push(A.displacementMapUv),g.push(A.emissiveMapUv),g.push(A.metalnessMapUv),g.push(A.roughnessMapUv),g.push(A.anisotropyMapUv),g.push(A.clearcoatMapUv),g.push(A.clearcoatNormalMapUv),g.push(A.clearcoatRoughnessMapUv),g.push(A.diffuseRoughnessMapUv),g.push(A.iridescenceMapUv),g.push(A.iridescenceThicknessMapUv),g.push(A.sheenColorMapUv),g.push(A.sheenRoughnessMapUv),g.push(A.specularMapUv),g.push(A.specularColorMapUv),g.push(A.specularIntensityMapUv),g.push(A.transmissionMapUv),g.push(A.thicknessMapUv),g.push(A.combine),g.push(A.fogExp2),g.push(A.sizeAttenuation),g.push(A.morphTargetsCount),g.push(A.numSunLights),g.push(A.numDirLights),g.push(A.numPointLights),g.push(A.numSpotLights),g.push(A.numSpotLightMaps),g.push(A.numHemiLights),g.push(A.numRectAreaLights),g.push(A.numSunLightShadows),g.push(A.numDirLightShadows),g.push(A.numPointLightShadows),g.push(A.numSpotLightShadows),g.push(A.numSpotLightShadowsWithMaps),g.push(A.numLightProbeGrids),g.push(A.shadowMapType),g.push(A.toneMapping),g.push(A.numClippingPlanes),g.push(A.numClipIntersection),g.push(A.depthPacking)}function m(g,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let A=d[g.type],O;if(A){let P=Wi[A];O=yf.clone(P.uniforms)}else O=g.uniforms;return O}function R(g,A){let O=h.get(A);return O!==void 0?++O.usedTimes:(O=new X_(i,A,g,s),c.push(O),h.set(A,O)),O}function w(g){if(--g.usedTimes===0){let A=c.indexOf(g);c[A]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function L(g){o.remove(g)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:v,acquireProgram:R,releaseProgram:w,releaseShaderCache:L,programs:c,dispose:E}}function Z_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function J_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function kf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,_,M,f,m){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:_,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:f,group:m},i[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=_,v.materialVariant=a(d),v.groupOrder=M,v.renderOrder=d.renderOrder,v.z=f,v.group=m),e++,v}function l(d,p,_,M,f,m,v){v.reversedDepth===!0&&(f=-f);let R=o(d,p,_,M,f,m);_.transmission>0?n.push(R):_.transparent===!0?s.push(R):t.push(R)}function c(d,p,_,M,f,m){let v=o(d,p,_,M,f,m);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,p){t.length>1&&t.sort(d||J_),n.length>1&&n.sort(p||kf),s.length>1&&s.sort(p||kf)}function u(){for(let d=e,p=i.length;d<p;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function $_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Gf,i.set(n,[a])):s>=r.length?(a=new Gf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function K_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new ht};break;case"SpotLight":t={position:new z,direction:new z,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Q_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ev=0;function tv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nv(i){let e=new K_,t=Q_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Xt,a=new Xt;function o(c){let h=0,u=0,d=0,p=0,_=0,M=0,f=0,m=0,v=0,R=0,w=0,L=0,E=0,g=0,A=0,O=0;c.sort(tv);for(let X=0,Y=c.length;X<Y;X++){let G=c[X],j=G.color,q=G.intensity,re=G.distance,Z=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Cs?Z=G.shadow.map.texture:Z=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)h+=j.r*q,u+=j.g*q,d+=j.b*q;else if(G.isSunLight){let ce=e.get(G);if(ce.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let ie=G.shadow,ue=t.get(G);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),n.sunShadow[_]=ue,n.sunShadowMap[_]=Z;let Se=ie.getViewportCount();for(let Be=0;Be<Se;Be++)n.sunShadowMatrix[M+Be]=ie.getMatrix(Be),n.sunShadowCascade[M+Be]=ie._cascadeData[Be];M+=Se,_++}n.sun[p]=ce,p++}else if(G.isDirectionalLight){let ce=e.get(G);if(ce.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let ie=G.shadow,ue=t.get(G);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize=ie.mapSize,n.directionalShadow[f]=ue,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=G.shadow.matrix,L++}n.directional[f]=ce,f++}else if(G.isSpotLight){let ce=e.get(G);ce.position.setFromMatrixPosition(G.matrixWorld),ce.color.copy(j).multiplyScalar(q),ce.distance=re,ce.coneCos=Math.cos(G.angle),ce.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ce.decay=G.decay,n.spot[v]=ce;let ie=G.shadow;if(G.map&&(n.spotLightMap[A]=G.map,A++,ie.updateMatrices(G),G.castShadow&&O++),n.spotLightMatrix[v]=ie.matrix,G.castShadow){let ue=t.get(G);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize=ie.mapSize,n.spotShadow[v]=ue,n.spotShadowMap[v]=Z,g++}v++}else if(G.isRectAreaLight){let ce=e.get(G);ce.color.copy(j).multiplyScalar(q),ce.halfWidth.set(G.width*.5,0,0),ce.halfHeight.set(0,G.height*.5,0),n.rectArea[R]=ce,R++}else if(G.isPointLight){let ce=e.get(G);if(ce.color.copy(G.color).multiplyScalar(G.intensity),ce.distance=G.distance,ce.decay=G.decay,G.castShadow){let ie=G.shadow,ue=t.get(G);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize=ie.mapSize,ue.shadowCameraNear=ie.camera.near,ue.shadowCameraFar=ie.camera.far,n.pointShadow[m]=ue,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=G.shadow.matrix,E++}n.point[m]=ce,m++}else if(G.isHemisphereLight){let ce=e.get(G);ce.skyColor.copy(G.color).multiplyScalar(q),ce.groundColor.copy(G.groundColor).multiplyScalar(q),n.hemi[w]=ce,w++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==p||P.directionalLength!==f||P.pointLength!==m||P.spotLength!==v||P.rectAreaLength!==R||P.hemiLength!==w||P.numSunShadows!==_||P.numDirectionalShadows!==L||P.numPointShadows!==E||P.numSpotShadows!==g||P.numSpotMaps!==A)&&(n.sun.length=p,n.directional.length=f,n.spot.length=v,n.rectArea.length=R,n.point.length=m,n.hemi.length=w,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+A-O,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=O,P.sunLength=p,P.directionalLength=f,P.pointLength=m,P.spotLength=v,P.rectAreaLength=R,P.hemiLength=w,P.numSunShadows=_,P.numDirectionalShadows=L,P.numPointShadows=E,P.numSpotShadows=g,P.numSpotMaps=A,n.version=ev++)}function l(c,h){let u=0,d=0,p=0,_=0,M=0,f=0,m=h.matrixWorldInverse;for(let v=0,R=c.length;v<R;v++){let w=c[v];if(w.isSunLight){let L=n.sun[u];L.direction.setFromMatrixPosition(w.matrixWorld),L.direction.transformDirection(m),u++}else if(w.isDirectionalLight){let L=n.directional[d];L.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(m),d++}else if(w.isSpotLight){let L=n.spot[_];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(m),L.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(m),_++}else if(w.isRectAreaLight){let L=n.rectArea[M];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),L.halfWidth.set(w.width*.5,0,0),L.halfHeight.set(0,w.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),M++}else if(w.isPointLight){let L=n.point[p];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){let L=n.hemi[f];L.direction.setFromMatrixPosition(w.matrixWorld),L.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:n}}function Vf(i){let e=new nv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function iv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Vf(i),e.set(s,[o])):r>=a.length?(o=new Vf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`,av=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],ov=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Hf=new Xt,oo=new z,pu=new z;function lv(i,e,t){let n=new vs,s=new ge,r=new ge,a=new en,o=new Cl,l=new Pl,c={},h=t.maxTextureSize,u={[Es]:En,[En]:Es,[sn]:sn},d=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let _=new tn;_.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new nn(_,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let m=this.type;this.render=function(E,g,A){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===Id&&(yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let O=i.getRenderTarget(),P=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Js),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let G=m!==this.type;G&&g.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(q=>q.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,q=E.length;j<q;j++){let re=E[j],Z=re.shadow;if(Z===void 0){yt("WebGLShadowMap:",re,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ce=Z.getFrameExtents();s.multiply(ce),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,Z.mapSize.y=r.y));let ie=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=ie,Z.map===null||G===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Wr){if(re.isPointLight){yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new ei(s.x,s.y,{format:Cs,type:Ti,minFilter:zn,magFilter:zn,generateMipmaps:!1}),Z.map.texture.name=re.name+".shadowMap",Z.map.depthTexture=new is(s.x,s.y,si),Z.map.depthTexture.name=re.name+".shadowMapDepth",Z.map.depthTexture.format=Ui,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=dn,Z.map.depthTexture.magFilter=dn}else re.isPointLight?(Z.map=new co(s.x),Z.map.depthTexture=new Pa(s.x,wi)):(Z.map=new ei(s.x,s.y),Z.map.depthTexture=new is(s.x,s.y,wi)),Z.map.depthTexture.name=re.name+".shadowMap",Z.map.depthTexture.format=Ui,this.type===Zs?(Z.map.depthTexture.compareFunction=ie?Qh:Kh,Z.map.depthTexture.minFilter=zn,Z.map.depthTexture.magFilter=zn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=dn,Z.map.depthTexture.magFilter=dn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let ue=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();re.isPointLight!==!0&&Z.updateMatrices(re,A);let Se=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:A.layers;for(let Be=0;Be<ue;Be++){let pt=Z.getCamera(Be);if(re.isPointLight){let ae=Z.camera,Ne=Z.matrix,ze=re.distance||ae.far;ze!==ae.far&&(ae.far=ze,ae.updateProjectionMatrix()),oo.setFromMatrixPosition(re.matrixWorld),ae.position.copy(oo),pu.copy(ae.position),pu.add(av[Be]),ae.up.copy(ov[Be]),ae.lookAt(pu),ae.updateMatrixWorld(),Ne.makeTranslation(-oo.x,-oo.y,-oo.z),Hf.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Hf,ae.coordinateSystem,ae.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,Be),i.clear();else{Be===0&&(i.setRenderTarget(Z.map),i.clear());let ae=Z.getViewport(Be);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),Y.viewport(a)}n=Z.getFrustum(Be),w(g,A,pt,re,Se,this.type)}Z.isPointLightShadow!==!0&&this.type===Wr&&v(Z,A),Z.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(O,P,X)};function v(E,g){let A=e.update(M);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new ei(s.x,s.y,{format:Cs,type:Ti}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,A,d,M,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,A,p,M,null)}function R(E,g,A,O){let P=null,X=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(X!==void 0)P=X;else if(P=A.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let Y=P.uuid,G=g.uuid,j=c[Y];j===void 0&&(j={},c[Y]=j);let q=j[G];q===void 0&&(q=P.clone(),j[G]=q,g.addEventListener("dispose",L)),P=q}if(P.visible=g.visible,P.wireframe=g.wireframe,O===Wr?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:u[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,A.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let Y=i.properties.get(P);Y.light=A}return P}function w(E,g,A,O,P,X){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&X===Wr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let j=e.update(E),q=E.material;if(Array.isArray(q)){let re=j.groups;for(let Z=0,ce=re.length;Z<ce;Z++){let ie=re[Z],ue=q[ie.materialIndex];if(ue&&ue.visible){let Se=R(E,ue,O,X);E.onBeforeShadow(i,E,g,A,j,Se,ie),i.renderBufferDirect(A,null,j,Se,E,ie),E.onAfterShadow(i,E,g,A,j,Se,ie)}}}else if(q.visible){let re=R(E,q,O,X);E.onBeforeShadow(i,E,g,A,j,re,null),i.renderBufferDirect(A,null,j,re,E,null),E.onAfterShadow(i,E,g,A,j,re,null)}}let G=E.children;for(let j=0,q=G.length;j<q;j++)w(G[j],g,A,O,P,X)}function L(E){E.target.removeEventListener("dispose",L);for(let A in c){let O=c[A],P=E.target.uuid;P in O&&(O[P].dispose(),delete O[P])}}}function cv(i,e){function t(){let F=!1,se=new en,he=null,ye=new en(0,0,0,0);return{setMask:function(be){he!==be&&!F&&(i.colorMask(be,be,be,be),he=be)},setLocked:function(be){F=be},setClear:function(be,Le,at,me,De){De===!0&&(be*=me,Le*=me,at*=me),se.set(be,Le,at,me),ye.equals(se)===!1&&(i.clearColor(be,Le,at,me),ye.copy(se))},reset:function(){F=!1,he=null,ye.set(-1,0,0,0)}}}function n(){let F=!1,se=!1,he=null,ye=null,be=null;return{setReversed:function(Le){if(se!==Le){let at=e.get("EXT_clip_control");Le?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),se=Le;let me=be;be=null,this.setClear(me)}},getReversed:function(){return se},setTest:function(Le){Le?Ie(i.DEPTH_TEST):$e(i.DEPTH_TEST)},setMask:function(Le){he!==Le&&!F&&(i.depthMask(Le),he=Le)},setFunc:function(Le){if(se&&(Le=uf[Le]),ye!==Le){switch(Le){case ll:i.depthFunc(i.NEVER);break;case cl:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case dl:i.depthFunc(i.GEQUAL);break;case fl:i.depthFunc(i.GREATER);break;case pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=Le}},setLocked:function(Le){F=Le},setClear:function(Le){be!==Le&&(be=Le,se&&(Le=1-Le),i.clearDepth(Le))},reset:function(){F=!1,he=null,ye=null,be=null,se=!1}}}function s(){let F=!1,se=null,he=null,ye=null,be=null,Le=null,at=null,me=null,De=null;return{setTest:function(Xe){F||(Xe?Ie(i.STENCIL_TEST):$e(i.STENCIL_TEST))},setMask:function(Xe){se!==Xe&&!F&&(i.stencilMask(Xe),se=Xe)},setFunc:function(Xe,Ce,Mt){(he!==Xe||ye!==Ce||be!==Mt)&&(i.stencilFunc(Xe,Ce,Mt),he=Xe,ye=Ce,be=Mt)},setOp:function(Xe,Ce,Mt){(Le!==Xe||at!==Ce||me!==Mt)&&(i.stencilOp(Xe,Ce,Mt),Le=Xe,at=Ce,me=Mt)},setLocked:function(Xe){F=Xe},setClear:function(Xe){De!==Xe&&(i.clearStencil(Xe),De=Xe)},reset:function(){F=!1,se=null,he=null,ye=null,be=null,Le=null,at=null,me=null,De=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,_=[],M=null,f=!1,m=null,v=null,R=null,w=null,L=null,E=null,g=null,A=new ht(0,0,0),O=0,P=!1,X=null,Y=null,G=null,j=null,q=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ce=0,ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(ie)[1]),Z=ce>=1):ie.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),Z=ce>=2);let ue=null,Se={},Be=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),ae=new en().fromArray(Be),Ne=new en().fromArray(pt);function ze(F,se,he,ye){let be=new Uint8Array(4),Le=i.createTexture();i.bindTexture(F,Le),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<he;at++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(se+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Le}let rt={};rt[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ie(i.DEPTH_TEST),a.setFunc(Er),we(!1),dt(Dh),Ie(i.CULL_FACE),xe(Js);function Ie(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function $e(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Vt(F,se){return F===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===se&&d[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),d[i.DRAW_FRAMEBUFFER]=se,d[i.READ_FRAMEBUFFER]=se,!0):d[F]===se?!1:(i.bindFramebuffer(F,se),d[F]=se,!0)}function it(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),d[F]||null}function lt(F,se){let he=_,ye=!1;if(F){he=p.get(se),he===void 0&&(he=[],p.set(se,he));let be=F.textures;if(he.length!==be.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,at=be.length;Le<at;Le++)he[Le]=i.COLOR_ATTACHMENT0+Le;he.length=be.length,ye=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,ye=!0);ye&&i.drawBuffers(he)}function ot(F){return M!==F?(i.useProgram(F),M=F,!0):!1}let de={[$s]:i.FUNC_ADD,[Dd]:i.FUNC_SUBTRACT,[Nd]:i.FUNC_REVERSE_SUBTRACT};de[Ud]=i.MIN,de[Fd]=i.MAX;let Me={[Od]:i.ZERO,[Bd]:i.ONE,[zd]:i.SRC_COLOR,[Fh]:i.SRC_ALPHA,[Xd]:i.SRC_ALPHA_SATURATE,[Hd]:i.DST_COLOR,[Gd]:i.DST_ALPHA,[kd]:i.ONE_MINUS_SRC_COLOR,[Oh]:i.ONE_MINUS_SRC_ALPHA,[Wd]:i.ONE_MINUS_DST_COLOR,[Vd]:i.ONE_MINUS_DST_ALPHA,[qd]:i.CONSTANT_COLOR,[Yd]:i.ONE_MINUS_CONSTANT_COLOR,[jd]:i.CONSTANT_ALPHA,[Zd]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(F,se,he,ye,be,Le,at,me,De,Xe){if(F===Js){f===!0&&($e(i.BLEND),f=!1);return}if(f===!1&&(Ie(i.BLEND),f=!0),F!==Ld){if(F!==m||Xe!==P){if((v!==$s||L!==$s)&&(i.blendEquation(i.FUNC_ADD),v=$s,L=$s),Xe)switch(F){case Xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.ONE,i.ONE);break;case Nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_t("WebGLState: Invalid blending: ",F);break}else switch(F){case Xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nh:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",F);break}R=null,w=null,E=null,g=null,A.set(0,0,0),O=0,m=F,P=Xe}return}be=be||se,Le=Le||he,at=at||ye,(se!==v||be!==L)&&(i.blendEquationSeparate(de[se],de[be]),v=se,L=be),(he!==R||ye!==w||Le!==E||at!==g)&&(i.blendFuncSeparate(Me[he],Me[ye],Me[Le],Me[at]),R=he,w=ye,E=Le,g=at),(me.equals(A)===!1||De!==O)&&(i.blendColor(me.r,me.g,me.b,De),A.copy(me),O=De),m=F,P=!1}function We(F,se){F.side===sn?$e(i.CULL_FACE):Ie(i.CULL_FACE);let he=F.side===En;se&&(he=!he),we(he),F.blending===Xr&&F.transparent===!1?xe(Js):xe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ye=F.stencilWrite;o.setTest(ye),ye&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ct(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Ie(i.SAMPLE_ALPHA_TO_COVERAGE):$e(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(F){X!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),X=F)}function dt(F){F!==Cd?(Ie(i.CULL_FACE),F!==Y&&(F===Dh?i.cullFace(i.BACK):F===Pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$e(i.CULL_FACE),Y=F}function Qe(F){F!==G&&(Z&&i.lineWidth(F),G=F)}function Ct(F,se,he){F?(Ie(i.POLYGON_OFFSET_FILL),(j!==se||q!==he)&&(j=se,q=he,a.getReversed()&&(se=-se,he=-he),i.polygonOffset(se,he))):$e(i.POLYGON_OFFSET_FILL)}function Et(F){F?Ie(i.SCISSOR_TEST):$e(i.SCISSOR_TEST)}function Pt(F){F===void 0&&(F=i.TEXTURE0+re-1),ue!==F&&(i.activeTexture(F),ue=F)}function H(F,se,he){he===void 0&&(ue===null?he=i.TEXTURE0+re-1:he=ue);let ye=Se[he];ye===void 0&&(ye={type:void 0,texture:void 0},Se[he]=ye),(ye.type!==F||ye.texture!==se)&&(ue!==he&&(i.activeTexture(he),ue=he),i.bindTexture(F,se||rt[F]),ye.type=F,ye.texture=se)}function Ue(){let F=Se[ue];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Rt(){try{i.compressedTexImage2D(...arguments)}catch(F){_t("WebGLState:",F)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(F){_t("WebGLState:",F)}}function Ee(){try{i.texSubImage2D(...arguments)}catch(F){_t("WebGLState:",F)}}function Wt(){try{i.texSubImage3D(...arguments)}catch(F){_t("WebGLState:",F)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){_t("WebGLState:",F)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(F){_t("WebGLState:",F)}}function D(){try{i.texStorage2D(...arguments)}catch(F){_t("WebGLState:",F)}}function S(){try{i.texStorage3D(...arguments)}catch(F){_t("WebGLState:",F)}}function J(){try{i.texImage2D(...arguments)}catch(F){_t("WebGLState:",F)}}function fe(){try{i.texImage3D(...arguments)}catch(F){_t("WebGLState:",F)}}function le(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function ve(F,se){u[F]!==se&&(i.pixelStorei(F,se),u[F]=se)}function Te(F){ae.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ae.copy(F))}function te(F){Ne.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Ne.copy(F))}function ee(F,se){let he=c.get(se);he===void 0&&(he=new WeakMap,c.set(se,he));let ye=he.get(F);ye===void 0&&(ye=i.getUniformBlockIndex(se,F.name),i.uniformBlockBinding(se,ye,ye),he.set(F,ye))}function Ae(F,se,he){let be=c.get(se).get(F);l[be]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,he),l[be]=he)}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ue=null,Se={},d={},l={},p=new WeakMap,_=[],M=null,f=!1,m=null,v=null,R=null,w=null,L=null,E=null,g=null,A=new ht(0,0,0),O=0,P=!1,X=null,Y=null,G=null,j=null,q=null,ae.set(0,0,i.canvas.width,i.canvas.height),Ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ie,disable:$e,bindFramebuffer:Vt,getBoundFramebuffer:it,drawBuffers:lt,useProgram:ot,setBlending:xe,setMaterial:We,setFlipSided:we,setCullFace:dt,setLineWidth:Qe,setPolygonOffset:Ct,setScissorTest:Et,activeTexture:Pt,bindTexture:H,unbindTexture:Ue,compressedTexImage2D:Rt,compressedTexImage3D:zt,texImage2D:J,texImage3D:fe,pixelStorei:ve,getParameter:le,updateUBOMapping:ee,uniformBlockBinding:Ae,texStorage2D:D,texStorage3D:S,texSubImage2D:Ee,texSubImage3D:Wt,compressedTexSubImage2D:tt,compressedTexSubImage3D:st,scissor:Te,viewport:te,reset:He}}function hv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,u=new Set,d,p=new WeakMap,_=new Set,M=new FinalizationRegistry(D=>_.delete(D)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,S){return f?new OffscreenCanvas(D,S):Ma("canvas")}function v(D,S,J){let fe=1,le=st(D);if((le.width>J||le.height>J)&&(fe=J/Math.max(le.width,le.height)),fe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ve=Math.floor(fe*le.width),Te=Math.floor(fe*le.height);d===void 0&&(d=m(ve,Te));let te=S?m(ve,Te):d;return te.width=ve,te.height=Te,te.getContext("2d").drawImage(D,0,0,ve,Te),yt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ve+"x"+Te+")."),te}else return"data"in D&&yt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),D;return D}function R(D){return D.type===si&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function w(D){i.generateMipmap(D)}function L(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(D,S,J,fe,le,ve=!1){if(D!==null){if(i[D]!==void 0)return i[D];yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Te;fe&&(Te=e.get("EXT_texture_norm16"),Te||yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=S;if(S===i.RED&&(J===i.FLOAT&&(te=i.R32F),J===i.HALF_FLOAT&&(te=i.R16F),J===i.UNSIGNED_BYTE&&(te=i.R8),J===i.UNSIGNED_SHORT&&Te&&(te=Te.R16_EXT),J===i.SHORT&&Te&&(te=Te.R16_SNORM_EXT)),S===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(te=i.R8UI),J===i.UNSIGNED_SHORT&&(te=i.R16UI),J===i.UNSIGNED_INT&&(te=i.R32UI),J===i.BYTE&&(te=i.R8I),J===i.SHORT&&(te=i.R16I),J===i.INT&&(te=i.R32I)),S===i.RG&&(J===i.FLOAT&&(te=i.RG32F),J===i.HALF_FLOAT&&(te=i.RG16F),J===i.UNSIGNED_BYTE&&(te=i.RG8),J===i.UNSIGNED_SHORT&&Te&&(te=Te.RG16_EXT),J===i.SHORT&&Te&&(te=Te.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(te=i.RG8UI),J===i.UNSIGNED_SHORT&&(te=i.RG16UI),J===i.UNSIGNED_INT&&(te=i.RG32UI),J===i.BYTE&&(te=i.RG8I),J===i.SHORT&&(te=i.RG16I),J===i.INT&&(te=i.RG32I)),S===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(te=i.RGB8UI),J===i.UNSIGNED_SHORT&&(te=i.RGB16UI),J===i.UNSIGNED_INT&&(te=i.RGB32UI),J===i.BYTE&&(te=i.RGB8I),J===i.SHORT&&(te=i.RGB16I),J===i.INT&&(te=i.RGB32I)),S===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),J===i.UNSIGNED_INT&&(te=i.RGBA32UI),J===i.BYTE&&(te=i.RGBA8I),J===i.SHORT&&(te=i.RGBA16I),J===i.INT&&(te=i.RGBA32I)),S===i.RGB&&(J===i.UNSIGNED_SHORT&&Te&&(te=Te.RGB16_EXT),J===i.SHORT&&Te&&(te=Te.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),S===i.RGBA){let ee=ve?ya:Gt.getTransfer(le);J===i.FLOAT&&(te=i.RGBA32F),J===i.HALF_FLOAT&&(te=i.RGBA16F),J===i.UNSIGNED_BYTE&&(te=ee===Yt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Te&&(te=Te.RGBA16_EXT),J===i.SHORT&&Te&&(te=Te.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function g(D,S){let J;return D?S===null||S===wi||S===Qs?J=i.DEPTH24_STENCIL8:S===si?J=i.DEPTH32F_STENCIL8:S===qr&&(J=i.DEPTH24_STENCIL8,yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===wi||S===Qs?J=i.DEPTH_COMPONENT24:S===si?J=i.DEPTH_COMPONENT32F:S===qr&&(J=i.DEPTH_COMPONENT16),J}function A(D,S){return R(D)===!0||D.isFramebufferTexture&&D.minFilter!==dn&&D.minFilter!==zn?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function O(D){let S=new WeakRef(D);n.get(D).__ref=S,_.add(S),M.register(D,S,S)}function P(D){let S=n.get(D).__ref;S!==void 0&&(_.delete(S),M.unregister(S))}function X(D){G(D.target)}function Y(D){j(D.target)}function G(D){D.removeEventListener("dispose",X),P(D),re(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function j(D){D.removeEventListener("dispose",Y),P(D),ce(D)}function q(){for(let D of _){let S=D.deref();S!==void 0&&(S.isRenderTarget===!0?j(S):G(S))}_.clear(),u.clear()}function re(D){let S=n.get(D);if(S.__webglInit===void 0)return;let J=D.source,fe=p.get(J);if(fe){let le=fe[S.__cacheKey];le.usedTimes--,le.usedTimes===0&&Z(D),Object.keys(fe).length===0&&p.delete(J)}n.remove(D)}function Z(D){let S=n.get(D);i.deleteTexture(S.__webglTexture);let J=D.source,fe=p.get(J);delete fe[S.__cacheKey],a.memory.textures--}function ce(D){let S=n.get(D);S.__depthDisposeCallback&&S.__depthDisposeCallback();let J=D.depthTexture;if(J&&J.renderTarget===D&&G(J),D.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(S.__webglFramebuffer[le]))for(let ve=0;ve<S.__webglFramebuffer[le].length;ve++)i.deleteFramebuffer(S.__webglFramebuffer[le][ve]);else i.deleteFramebuffer(S.__webglFramebuffer[le]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[le])}else{if(Array.isArray(S.__webglFramebuffer))for(let le=0;le<S.__webglFramebuffer.length;le++)i.deleteFramebuffer(S.__webglFramebuffer[le]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let le=0;le<S.__webglColorRenderbuffer.length;le++)S.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[le]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let fe=D.textures;for(let le=0,ve=fe.length;le<ve;le++){let Te=n.get(fe[le]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(fe[le])}n.remove(D)}let ie=0;function ue(){ie=0}function Se(){return ie}function Be(D){ie=D}function pt(){let D=ie;return D>=s.maxTextures&&yt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),ie+=1,D}function ae(D){let S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.mipmapsAutoUpdate),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function Ne(D,S){let J=n.get(D);if(D.isVideoTexture&&Wt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&J.__version!==D.version){let fe=D.image;if(fe===null)yt("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)yt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(J,D,S);return}}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+S)}function ze(D,S){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){xe(J,D,S);return}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+S)}function rt(D,S){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){xe(J,D,S);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+S)}function Ie(D,S){let J=n.get(D);if(D.version>0&&J.__version!==D.version){We(J,D,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+S)}let $e={[Rr]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[ml]:i.MIRRORED_REPEAT},Vt={[dn]:i.NEAREST,[Wl]:i.NEAREST_MIPMAP_NEAREST,[Xh]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[Kd]:i.LINEAR_MIPMAP_NEAREST,[Ks]:i.LINEAR_MIPMAP_LINEAR},it={[nf]:i.NEVER,[eu]:i.ALWAYS,[sf]:i.LESS,[Kh]:i.LEQUAL,[rf]:i.EQUAL,[Qh]:i.GEQUAL,[af]:i.GREATER,[of]:i.NOTEQUAL};function lt(D,S){let J=S.magFilter,fe=S.minFilter;if(S.type===si&&S.format!==Ui&&S.format!==Vi&&e.has("OES_texture_float_linear")===!1&&((J!==dn||fe!==dn&&fe!==Wl)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=dn,fe=fe!==dn&&fe!==zn&&S.mipmaps.length>0?Wl:dn),i.texParameteri(D,i.TEXTURE_WRAP_S,$e[S.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,$e[S.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,$e[S.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Vt[J]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Vt[fe]),S.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,it[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===dn||S.minFilter!==Xh&&S.minFilter!==Ks||S.type===si&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ot(D,S){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",X),O(S));let fe=S.source,le=p.get(fe);le===void 0&&(le={},p.set(fe,le));let ve=ae(S);if(ve!==D.__cacheKey){le[ve]===void 0&&(le[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),le[ve].usedTimes++;let Te=le[D.__cacheKey];Te!==void 0&&(le[D.__cacheKey].usedTimes--,Te.usedTimes===0&&Z(S)),D.__cacheKey=ve,D.__webglTexture=le[ve].texture}return J}function de(D,S,J){return Math.floor(Math.floor(D/J)/S)}function Me(D,S,J,fe){let ve=D.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,J,fe,S.data);else{ve.sort((He,F)=>He.start-F.start);let Te=0;for(let He=1;He<ve.length;He++){let F=ve[Te],se=ve[He],he=F.start+F.count,ye=de(se.start,S.width,4),be=de(F.start,S.width,4);se.start<=he+1&&ye===be&&de(se.start+se.count-1,S.width,4)===ye?F.count=Math.max(F.count,se.start+se.count-F.start):(++Te,ve[Te]=se)}ve.length=Te+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let He=0,F=ve.length;He<F;He++){let se=ve[He],he=Math.floor(se.start/4),ye=Math.ceil(se.count/4),be=he%S.width,Le=Math.floor(he/S.width),at=ye,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,be,Le,at,me,J,fe,S.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function xe(D,S,J){let fe=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(fe=i.TEXTURE_3D);let le=ot(D,S),ve=S.source;t.bindTexture(fe,D.__webglTexture,i.TEXTURE0+J);let Te=n.get(ve);if(ve.version!==Te.__version||le===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let me=Gt.getPrimaries(Gt.workingColorSpace),De=S.colorSpace===as?null:Gt.getPrimaries(S.colorSpace),Xe=S.colorSpace===as||me===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ee=v(S.image,!1,s.maxTextureSize);ee=tt(S,ee);let Ae=r.convert(S.format,S.colorSpace),He=r.convert(S.type),F=E(S.internalFormat,Ae,He,S.normalized,S.colorSpace,S.isVideoTexture);lt(fe,S);let se,he=S.mipmaps,ye=S.isVideoTexture!==!0,be=Te.__version===void 0||le===!0,Le=ve.dataReady,at=A(S,ee);if(S.isDepthTexture)F=g(S.format===Vi,S.type),be&&(ye?t.texStorage2D(i.TEXTURE_2D,1,F,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,F,ee.width,ee.height,0,Ae,He,null));else if(S.isDataTexture)if(he.length>0){ye&&be&&t.texStorage2D(i.TEXTURE_2D,at,F,he[0].width,he[0].height);for(let me=0,De=he.length;me<De;me++)se=he[me],ye?Le&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,Ae,He,se.data):t.texImage2D(i.TEXTURE_2D,me,F,se.width,se.height,0,Ae,He,se.data);S.generateMipmaps=!1}else ye?(be&&t.texStorage2D(i.TEXTURE_2D,at,F,ee.width,ee.height),Le&&Me(S,ee,Ae,He)):t.texImage2D(i.TEXTURE_2D,0,F,ee.width,ee.height,0,Ae,He,ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ye&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,F,he[0].width,he[0].height,ee.depth);for(let me=0,De=he.length;me<De;me++)if(se=he[me],S.format!==Ai)if(Ae!==null)if(ye){if(Le)if(S.layerUpdates.size>0){let Xe=ou(se.width,se.height,S.format,S.type);for(let Ce of S.layerUpdates){let Mt=se.data.subarray(Ce*Xe/se.data.BYTES_PER_ELEMENT,(Ce+1)*Xe/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ce,se.width,se.height,1,Ae,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,ee.depth,Ae,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,F,se.width,se.height,ee.depth,0,se.data,0,0);else yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,ee.depth,Ae,He,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,F,se.width,se.height,ee.depth,0,Ae,He,se.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ye&&be&&t.texStorage2D(i.TEXTURE_2D,at,F,he[0].width,he[0].height);for(let me=0,De=he.length;me<De;me++)se=he[me],S.format!==Ai?Ae!==null?ye?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,Ae,se.data):t.compressedTexImage2D(i.TEXTURE_2D,me,F,se.width,se.height,0,se.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Le&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,Ae,He,se.data):t.texImage2D(i.TEXTURE_2D,me,F,se.width,se.height,0,Ae,He,se.data)}else if(S.isDataArrayTexture)if(ye){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,F,ee.width,ee.height,ee.depth),Le)if(S.layerUpdates.size>0){let me=ou(ee.width,ee.height,S.format,S.type);for(let De of S.layerUpdates){let Xe=ee.data.subarray(De*me/ee.data.BYTES_PER_ELEMENT,(De+1)*me/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,De,ee.width,ee.height,1,Ae,He,Xe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,Ae,He,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ee.width,ee.height,ee.depth,0,Ae,He,ee.data);else if(S.isData3DTexture)ye?(be&&t.texStorage3D(i.TEXTURE_3D,at,F,ee.width,ee.height,ee.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,Ae,He,ee.data)):t.texImage3D(i.TEXTURE_3D,0,F,ee.width,ee.height,ee.depth,0,Ae,He,ee.data);else if(S.isFramebufferTexture){if(be)if(ye)t.texStorage2D(i.TEXTURE_2D,at,F,ee.width,ee.height);else{let me=ee.width,De=ee.height;for(let Xe=0;Xe<at;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,F,me,De,0,Ae,He,null),me>>=1,De>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let me=i.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==me){me.appendChild(ee),u.add(S),me.onpaint=Mt=>{let Qt=Mt.changedElements;for(let jt of u)Qt.includes(jt.image)&&(jt.needsUpdate=!0)},me.requestPaint();return}let De;try{De=me.getElementImageDefaultSize(ee)}catch(Mt){if(Mt.name!=="InvalidStateError")throw Mt;me.requestPaint();return}let Xe=Math.ceil(De.width),Ce=Math.ceil(De.height);if(Xe===0||Ce===0)return;(be||D.__width!==Xe||D.__height!==Ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xe,Ce,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Xe,D.__height=Ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:Xe,height:Ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(ye&&be){let me=st(he[0]);t.texStorage2D(i.TEXTURE_2D,at,F,me.width,me.height)}for(let me=0,De=he.length;me<De;me++)se=he[me],ye?Le&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ae,He,se):t.texImage2D(i.TEXTURE_2D,me,F,Ae,He,se);S.generateMipmaps=!1}else if(ye){if(be){let me=st(ee);t.texStorage2D(i.TEXTURE_2D,at,F,me.width,me.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,He,ee)}else t.texImage2D(i.TEXTURE_2D,0,F,Ae,He,ee);R(S)&&S.mipmapsAutoUpdate===!0&&w(fe),Te.__version=ve.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function We(D,S,J){if(S.image.length!==6)return;let fe=ot(D,S),le=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+J);let ve=n.get(le);if(le.version!==ve.__version||fe===!0){t.activeTexture(i.TEXTURE0+J);let Te=Gt.getPrimaries(Gt.workingColorSpace),te=S.colorSpace===as?null:Gt.getPrimaries(S.colorSpace),ee=S.colorSpace===as||Te===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Ae=S.isCompressedTexture||S.image[0].isCompressedTexture,He=S.image[0]&&S.image[0].isDataTexture,F=[];for(let Ce=0;Ce<6;Ce++)!Ae&&!He?F[Ce]=v(S.image[Ce],!0,s.maxCubemapSize):F[Ce]=He?S.image[Ce].image:S.image[Ce],F[Ce]=tt(S,F[Ce]);let se=F[0],he=r.convert(S.format,S.colorSpace),ye=r.convert(S.type),be=E(S.internalFormat,he,ye,S.normalized,S.colorSpace),Le=S.isVideoTexture!==!0,at=ve.__version===void 0||fe===!0,me=le.dataReady,De=A(S,se);lt(i.TEXTURE_CUBE_MAP,S);let Xe;if(S.isDepthTexture){if(be=g(S.format===Vi,S.type),at)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,se.width,se.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,be,se.width,se.height,0,he,ye,null)}else if(Ae){Le&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,be,se.width,se.height);for(let Ce=0;Ce<6;Ce++){Xe=F[Ce].mipmaps;for(let Mt=0;Mt<Xe.length;Mt++){let Qt=Xe[Mt];S.format!==Ai?he!==null?Le?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Mt,0,0,Qt.width,Qt.height,he,Qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Mt,be,Qt.width,Qt.height,0,Qt.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Mt,0,0,Qt.width,Qt.height,he,ye,Qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Mt,be,Qt.width,Qt.height,0,he,ye,Qt.data)}}}else{if(Xe=S.mipmaps,Le&&at){Xe.length>0&&De++;let Ce=st(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,be,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(He){Le?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,F[Ce].width,F[Ce].height,he,ye,F[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,be,F[Ce].width,F[Ce].height,0,he,ye,F[Ce].data);for(let Mt=0;Mt<Xe.length;Mt++){let jt=Xe[Mt].image[Ce].image;Le?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Mt+1,0,0,jt.width,jt.height,he,ye,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Mt+1,be,jt.width,jt.height,0,he,ye,jt.data)}}else{Le?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,he,ye,F[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,be,he,ye,F[Ce]);for(let Mt=0;Mt<Xe.length;Mt++){let Qt=Xe[Mt];Le?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Mt+1,0,0,he,ye,Qt.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Mt+1,be,he,ye,Qt.image[Ce])}}}R(S)&&S.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ve.__version=le.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function we(D,S,J,fe,le,ve){let Te=r.convert(J.format,J.colorSpace),te=r.convert(J.type),ee=E(J.internalFormat,Te,te,J.normalized,J.colorSpace),Ae=n.get(S),He=n.get(J);if(He.__renderTarget=S,!Ae.__hasExternalTextures){let F=Math.max(1,S.width>>ve),se=Math.max(1,S.height>>ve);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ve,ee,F,se,S.depth,0,Te,te,null):t.texImage2D(le,ve,ee,F,se,0,Te,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Ee(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,le,He.__webglTexture,0,zt(S)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,le,He.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(D,S,J){if(i.bindRenderbuffer(i.RENDERBUFFER,D),S.depthBuffer){let fe=S.depthTexture,le=fe&&fe.isDepthTexture?fe.type:null,ve=g(S.stencilBuffer,le),Te=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),ve,S.width,S.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),ve,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ve,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,D)}else{let fe=S.textures;for(let le=0;le<fe.length;le++){let ve=fe[le],Te=r.convert(ve.format,ve.colorSpace),te=r.convert(ve.type),ee=E(ve.internalFormat,Te,te,ve.normalized,ve.colorSpace);Ee(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),ee,S.width,S.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),ee,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ee,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qe(D,S,J){let fe=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(S.depthTexture);le.__renderTarget=S;let ve=fe?S.depthTexture.image[0]:S.depthTexture.image;(!le.__webglTexture||ve.width!==S.width||ve.height!==S.height)&&(ve.width=S.width,ve.height=S.height,S.depthTexture.needsUpdate=!0),fe?Ie(S.depthTexture,0):Ne(S.depthTexture,0);let Te=le.__webglTexture,te=zt(S),ee=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Ae=S.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ui)Ee(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ee,Te,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ee,Te,0);else if(S.depthTexture.format===Vi)Ee(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ee,Te,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ee,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(D){let S=n.get(D),J=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){let fe=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),fe){let le=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,fe.removeEventListener("dispose",le)};fe.addEventListener("dispose",le),S.__depthDisposeCallback=le}S.__boundDepthTexture=fe}if(D.depthTexture&&!S.__autoAllocateDepthBuffer)if(J)for(let fe=0;fe<6;fe++)Qe(S.__webglFramebuffer[fe],D,fe);else D.texture.mipmaps.length>0?Qe(S.__webglFramebuffer[0],D,0):Qe(S.__webglFramebuffer,D,0);else if(J){S.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[fe]),S.__webglDepthbuffer[fe]===void 0)S.__webglDepthbuffer[fe]=i.createRenderbuffer(),dt(S.__webglDepthbuffer[fe],D,!1);else{let le=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=S.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ve)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),dt(S.__webglDepthbuffer,D,!1);else{let le=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(D,S,J){let fe=n.get(D);S!==void 0&&we(fe.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Ct(D)}function Pt(D){let S=D.texture,J=n.get(D),fe=n.get(S);D.addEventListener("dispose",Y),O(D);let le=D.textures,ve=D.isWebGLCubeRenderTarget===!0,Te=le.length>1;if(Te||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=S.version,a.memory.textures++),ve){J.__webglFramebuffer=[];for(let te=0;te<6;te++)if(S.mipmaps.length>0){J.__webglFramebuffer[te]=[];for(let ee=0;ee<S.mipmaps.length;ee++)J.__webglFramebuffer[te][ee]=i.createFramebuffer()}else J.__webglFramebuffer[te]=i.createFramebuffer()}else{if(S.mipmaps.length>0){J.__webglFramebuffer=[];for(let te=0;te<S.mipmaps.length;te++)J.__webglFramebuffer[te]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Te)for(let te=0,ee=le.length;te<ee;te++){let Ae=n.get(le[te]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Ee(D)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let te=0;te<le.length;te++){let ee=le[te];J.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[te]);let Ae=r.convert(ee.format,ee.colorSpace),He=r.convert(ee.type),F=E(ee.internalFormat,Ae,He,ee.normalized,ee.colorSpace,D.isXRRenderTarget===!0),se=zt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,F,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,J.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(J.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),lt(i.TEXTURE_CUBE_MAP,S);for(let te=0;te<6;te++)if(S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)we(J.__webglFramebuffer[te][ee],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ee);else we(J.__webglFramebuffer[te],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);R(S)?w(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let te=0,ee=le.length;te<ee;te++){let Ae=le[te],He=n.get(Ae),F=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(F=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,He.__webglTexture),lt(F,Ae),we(J.__webglFramebuffer,D,Ae,i.COLOR_ATTACHMENT0+te,F,0),R(Ae)&&w(F)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(te=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,fe.__webglTexture),lt(te,S),S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)we(J.__webglFramebuffer[ee],D,S,i.COLOR_ATTACHMENT0,te,ee);else we(J.__webglFramebuffer,D,S,i.COLOR_ATTACHMENT0,te,0);R(S)?w(te):S.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Ct(D)}function H(D){let S=D.textures;for(let J=0,fe=S.length;J<fe;J++){let le=S[J];if(R(le)&&le.mipmapsAutoUpdate===!0){let ve=L(D),Te=n.get(le).__webglTexture;t.bindTexture(ve,Te),w(ve),t.unbindTexture()}}}let Ue=[];function Rt(D){if(D.samples>0){if(Ee(D)===!1){let S=D.textures,J=D.width,fe=D.height,le=i.COLOR_BUFFER_BIT,ve=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(D),te=S.length>1;if(te)for(let Ae=0;Ae<S.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ae]);let He=n.get(S[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,J,fe,0,0,J,fe,le,i.NEAREST),l===!0&&(Ue.length=0,Ue.push(i.COLOR_ATTACHMENT0+Ae),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ue.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let Ae=0;Ae<S.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ae]);let He=n.get(S[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let S=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function zt(D){return Math.min(s.maxSamples,D.samples)}function Ee(D){let S=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Wt(D){let S=a.render.frame;h.get(D)!==S&&(h.set(D,S),D.update())}function tt(D,S){let J=D.colorSpace,fe=D.format,le=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==va&&J!==as&&(Gt.getTransfer(J)===Yt?(fe!==Ai||le!==Xn)&&yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",J)),S}function st(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=pt,this.resetTextureUnits=ue,this.getTextureUnits=Se,this.setTextureUnits=Be,this.setTexture2D=Ne,this.setTexture2DArray=ze,this.setTexture3D=rt,this.setTextureCube=Ie,this.rebindTextures=Et,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ee,this.dispose=q}function uv(i,e){function t(n,s=as){let r,a=Gt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qh)return i.BYTE;if(n===Yh)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Xl)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===Ti)return i.HALF_FLOAT;if(n===Jh)return i.ALPHA;if(n===$h)return i.RGB;if(n===Ai)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===jl)return i.RED;if(n===Zl)return i.RED_INTEGER;if(n===Cs)return i.RG;if(n===Jl)return i.RG_INTEGER;if(n===$l)return i.RGBA_INTEGER;if(n===eo||n===to||n===no||n===io)if(a===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Ql||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc||n===rc||n===ac||n===so||n===oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nc||n===ic)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rc)return r.COMPRESSED_R11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===so)return r.COMPRESSED_RG11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sc||n===bc||n===wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sc)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Ac||n===ro||n===Ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ni({vertexShader:dv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nn(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends Fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,_=null,M=typeof XRWebGLBinding<"u",f=new Su,m={},v=t.getContextAttributes(),R=null,w=null,L=[],E=[],g=new ge,A=null,O=null,P=new An;P.viewport=new en;let X=new An;X.viewport=new en;let Y=[P,X],G=new Gl,j=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let Ne=L[ae];return Ne===void 0&&(Ne=new Dr,L[ae]=Ne),Ne.getTargetRaySpace()},this.getControllerGrip=function(ae){let Ne=L[ae];return Ne===void 0&&(Ne=new Dr,L[ae]=Ne),Ne.getGripSpace()},this.getHand=function(ae){let Ne=L[ae];return Ne===void 0&&(Ne=new Dr,L[ae]=Ne),Ne.getHandSpace()};function re(ae){let Ne=E.indexOf(ae.inputSource);if(Ne===-1)return;let ze=L[Ne];ze!==void 0&&(ze.update(ae.inputSource,ae.frame,c||a),ze.dispatchEvent({type:ae.type,data:ae.inputSource}))}function Z(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ce);for(let ae=0;ae<L.length;ae++){let Ne=E[ae];Ne!==null&&(E[ae]=null,L[ae].disconnect(Ne))}j=null,q=null,f.reset();for(let ae in m)delete m[ae];if(e.setRenderTarget(R),p=null,d=null,u=null,s=null,w=null,pt.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(g.width,g.height,!1),O!==null){let ae=O.camera;ae.fov=O.fov,ae.zoom=O.zoom,ae.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,n.isPresenting===!0&&yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ce),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,rt=null,Ie=null;v.depth&&(Ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=v.stencil?Vi:Ui,rt=v.stencil?Qs:wi);let $e={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer($e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new ei(d.textureWidth,d.textureHeight,{format:Ai,type:Xn,depthTexture:new is(d.textureWidth,d.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ze={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ze),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new ei(p.framebufferWidth,p.framebufferHeight,{format:Ai,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ce(ae){for(let Ne=0;Ne<ae.removed.length;Ne++){let ze=ae.removed[Ne],rt=E.indexOf(ze);rt>=0&&(E[rt]=null,L[rt].disconnect(ze))}for(let Ne=0;Ne<ae.added.length;Ne++){let ze=ae.added[Ne],rt=E.indexOf(ze);if(rt===-1){for(let $e=0;$e<L.length;$e++)if($e>=E.length){E.push(ze),rt=$e;break}else if(E[$e]===null){E[$e]=ze,rt=$e;break}if(rt===-1)break}let Ie=L[rt];Ie&&Ie.connect(ze)}}function ie(ae,Ne){Ne===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(Ne.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let Ne=ae.near,ze=ae.far;f.texture!==null&&(f.depthNear>0&&(Ne=f.depthNear),f.depthFar>0&&(ze=f.depthFar)),G.near=X.near=P.near=Ne,G.far=X.far=P.far=ze,(j!==G.near||q!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),j=G.near,q=G.far),G.layers.mask=ae.layers.mask|6,P.layers.mask=G.layers.mask&-5,X.layers.mask=G.layers.mask&-3;let rt=ae.parent,Ie=G.cameras;ie(G,rt);for(let $e=0;$e<Ie.length;$e++)ie(Ie[$e],rt);G.projectionMatrix.copy(P.projectionMatrix),G.projectionMatrixInverse.copy(P.projectionMatrixInverse),O===null&&ae.isPerspectiveCamera&&(O={camera:ae,fov:ae.fov,zoom:ae.zoom}),ue(ae,G,rt)};function ue(ae,Ne,ze){ze===null?ae.matrix.copy(Ne.matrixWorld):(ae.matrix.copy(ze.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Ne.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Ne.projectionMatrix),ae.projectionMatrixInverse.copy(Ne.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=xl*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ae){l=ae,d!==null&&(d.fixedFoveation=ae),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ae)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(G)},this.getCameraTexture=function(ae){return m[ae]};let Se=null;function Be(ae,Ne){if(h=Ne.getViewerPose(c||a),_=Ne,h!==null){let ze=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let rt=!1;ze.length!==G.cameras.length&&(G.cameras.length=0,rt=!0);for(let it=0;it<ze.length;it++){let lt=ze[it],ot=null;if(p!==null)ot=p.getViewport(lt);else{let Me=u.getViewSubImage(d,lt);ot=Me.viewport,it===0&&(e.setRenderTargetTextures(w,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(w))}let de=Y[it];de===void 0&&(de=new An,de.layers.enable(it),de.viewport=new en,Y[it]=de),de.matrix.fromArray(lt.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(lt.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(ot.x,ot.y,ot.width,ot.height),it===0&&(G.matrix.copy(de.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),rt===!0&&G.cameras.push(de)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let it=u.getDepthInformation(ze[0]);it&&it.isValid&&it.texture&&f.init(it,s.renderState)}if(Ie&&Ie.includes("camera-access")&&M){e.state.unbindTexture(),u=n.getBinding();for(let it=0;it<ze.length;it++){let lt=ze[it].camera;if(lt){let ot=m[lt];ot||(ot=new Ia,m[lt]=ot);let de=u.getCameraImage(lt);ot.sourceTexture=de}}}}for(let ze=0;ze<L.length;ze++){let rt=E[ze],Ie=L[ze];rt!==null&&Ie!==void 0&&Ie.update(rt,Ne,c||a)}Se&&Se(ae,Ne),Ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ne}),_=null}let pt=new Wf;pt.setAnimationLoop(Be),this.setAnimationLoop=function(ae){Se=ae},this.dispose=function(){}}},pv=new Xt,ep=new wt;ep.set(-1,0,0,0,1,0,0,0,1);function mv(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,su(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,v,R,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,w)):m.isMeshMatcapMaterial?(r(f,m),_(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),M(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,v,R):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===En&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===En&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let v=e.get(m),R=v.envMap,w=v.envMapRotation;R&&(f.envMap.value=R,f.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(w)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(ep),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,v,R){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=R*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,v){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,m){m.matcap&&(f.matcap.value=m.matcap)}function M(f,m){let v=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gv(i,e,t,n){let s={},r={};function a(v,R){let w=R.program;n.uniformBlockBinding(v,w,s[v.id])}function o(v,R){let w=s[v.id];w===void 0&&(_(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",f));let L=R.program;n.updateUBOMapping(v,L);let E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let R=i.createBuffer(),w=v.__size,L=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,w,L),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(v){let R=s[v.id],w=v.uniforms,L=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let E=0,g=w.length;E<g;E++){let A=w[E];if(Array.isArray(A))for(let O=0,P=A.length;O<P;O++)h(A[O],E,O,L);else h(A,E,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,R,w,L){if(d(v,R,w,L)===!0){let E=v.__offset,g=v.value;if(Array.isArray(g)){let A=0;for(let O=0;O<g.length;O++){let P=g[O],X=M(P,!0);u(P,v.__data,A),A+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function u(v,R,w){typeof v=="number"||typeof v=="boolean"?R[w]=v:v.isMatrix3?(R[w]=v.elements[0],R[w+1]=v.elements[1],R[w+2]=v.elements[2],R[w+3]=0,R[w+4]=v.elements[3],R[w+5]=v.elements[4],R[w+6]=v.elements[5],R[w+7]=0,R[w+8]=v.elements[6],R[w+9]=v.elements[7],R[w+10]=v.elements[8],R[w+11]=0):ArrayBuffer.isView(v)?R.set(v.subarray(0,R.length-w),w):v.toArray(R,w)}function d(v,R,w,L){let E=v.value,g=R+"_"+w;if(Array.isArray(E)){L[g]===void 0&&(L[g]=[]);let A=L[g],O=!1;for(let P=0;P<E.length;P++)p(E[P],A,P)===!0&&(O=!0);return O}return p(E,L,g)}function p(v,R,w){if(R[w]===void 0)return typeof v=="number"||typeof v=="boolean"?R[w]=v:ArrayBuffer.isView(v)?R[w]=v.slice():R[w]=v.clone(),!0;{let L=R[w];if(typeof v=="number"||typeof v=="boolean"){if(L!==v)return R[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(L.equals(v)===!1)return L.copy(v),!0}}return!1}function _(v){let R=v.uniforms,w=0,L=16;for(let g=0,A=R.length;g<A;g++){let O=Array.isArray(R[g])?R[g]:[R[g]];for(let P=0,X=O.length;P<X;P++){let Y=O[P],G=Array.isArray(Y.value)?Y.value:[Y.value],j=Array.isArray(R[g])||Array.isArray(Y.value),q=w;for(let Z=0,ce=G.length;Z<ce;Z++){let ie=G[Z],ue=M(ie,j),Se=w%L,Be=Se%ue.boundary,pt=Se+Be;w+=Be,pt!==0&&L-pt<ue.storage&&(w+=L-pt),Z===0&&(q=w),w+=ue.storage}let re=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new re((w-q)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=q}}let E=w%L;return E>0&&(w+=L-E),v.__size=w,v.__cache={},this}function M(v,R){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):yt("WebGLRenderer: Unsupported uniform value type.",v),R===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function f(v){let R=v.target;R.removeEventListener("dispose",f),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function _v(){return Hi===null&&(Hi=new Ea(xv,16,16,Cs,Ti),Hi.name="DFG_LUT",Hi.minFilter=zn,Hi.magFilter=zn,Hi.wrapS=Di,Hi.wrapT=Di,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Nc=class{constructor(e={}){let{canvas:t=lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Xn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=p,f=new Set([$l,Jl,Zl]),m=new Set([Xn,wi,qr,Qs,ql,Yl]),v=new Uint32Array(4),R=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,E=null,g=[],A=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,X=!1,Y=null,G=null,j=null,q=null;this._outputColorSpace=Bn;let re=0,Z=0,ce=null,ie=-1,ue=null,Se=new en,Be=new en,pt=null,ae=new ht(0),Ne=0,ze=t.width,rt=t.height,Ie=1,$e=null,Vt=null,it=new en(0,0,ze,rt),lt=new en(0,0,ze,rt),ot=!1,de=new vs,Me=new Sl,xe=!1,We=!1,we=new Xt,dt=new z,Qe=new en,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function Pt(){return ce===null?Ie:1}let H=n;function Ue(b,k){return t.getContext(b,k)}let Rt,zt,Ee,Wt,tt,st,D,S,J,fe,le,ve,Te,te,ee,Ae,He,F,se,he,ye,be,Le;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),H===null){let k="webgl2";if(H=Ue(k,b),H===null)throw Ue(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(b){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),_t("WebGLRenderer: "+b.message),b}function at(){Rt=new Cx(H),Rt.init(),ye=new uv(H,Rt),zt=new _x(H,Rt,e,ye),Ee=new cv(H,Rt),zt.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),G=H.createFramebuffer(),j=H.createFramebuffer(),q=H.createFramebuffer(),Wt=new Lx(H),tt=new Z_,st=new hv(H,Rt,Ee,tt,zt,ye,Wt),D=new Rx(P),S=new Im(H),be=new gx(H,S),J=new Px(H,S,Wt,be),fe=new Nx(H,J,S,be,Wt),F=new Dx(H,zt,st),ee=new vx(tt),le=new j_(P,D,Rt,zt,be,ee),ve=new mv(P,tt),Te=new $_,te=new iv(Rt),He=new mx(P,D,Ee,fe,_,l),Ae=new lv(P,fe,zt),Le=new gv(H,Wt,zt,Ee),se=new xx(H,Rt,Wt),he=new Ix(H,Rt,Wt),Wt.programs=le.programs,P.capabilities=zt,P.extensions=Rt,P.properties=tt,P.renderLists=Te,P.shadowMap=Ae,P.state=Ee,P.info=Wt}M!==Xn&&(O=new Fx(M,t.width,t.height,o,s,r));let me=new bu(P,H);this.xr=me,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let b=Rt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Rt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Ie},this.setPixelRatio=function(b){b===void 0||b===Ie||(Ie=b,this.setSize(ze,rt,!1))},this.getSize=function(b){return b.set(ze,rt)},this.setSize=function(b,k,ne=!0){if(me.isPresenting){yt("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=b,rt=k,t.width=Math.floor(b*Ie),t.height=Math.floor(k*Ie),ne===!0&&(t.style.width=b+"px",t.style.height=k+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(ze*Ie,rt*Ie).floor()},this.setDrawingBufferSize=function(b,k,ne){ze=b,rt=k,Ie=ne,t.width=Math.floor(b*ne),t.height=Math.floor(k*ne),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(M===Xn){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Se)},this.getViewport=function(b){return b.copy(it)},this.setViewport=function(b,k,ne,$){b.isVector4?it.set(b.x,b.y,b.z,b.w):it.set(b,k,ne,$),Ee.viewport(Se.copy(it).multiplyScalar(Pt()).round())},this.getScissor=function(b){return b.copy(lt)},this.setScissor=function(b,k,ne,$){b.isVector4?lt.set(b.x,b.y,b.z,b.w):lt.set(b,k,ne,$),Ee.scissor(Be.copy(lt).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(b){Ee.setScissorTest(ot=b)},this.setOpaqueSort=function(b){$e=b},this.setTransparentSort=function(b){Vt=b},this.getClearColor=function(b){return b.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,ne=!0){let $=0;if(b){let Q=!1;if(ce!==null){let Pe=ce.texture.format;Q=f.has(Pe)}if(Q){let Pe=ce.texture.type,Je=m.has(Pe),Re=He.getClearColor(),Oe=He.getClearAlpha(),ct=Re.r,gt=Re.g,Lt=Re.b;Je?(v[0]=ct,v[1]=gt,v[2]=Lt,v[3]=Oe,H.clearBufferuiv(H.COLOR,0,v)):(R[0]=ct,R[1]=gt,R[2]=Lt,R[3]=Oe,H.clearBufferiv(H.COLOR,0,R))}else $|=H.COLOR_BUFFER_BIT}k&&($|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),Y=b},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),O!==null&&O.dispose(),He.dispose(),Te.dispose(),te.dispose(),st.dispose(),tt.dispose(),D.dispose(),fe.dispose(),J.dispose(),be.dispose(),Le.dispose(),le.dispose(),me.dispose(),me.removeEventListener("sessionstart",Fe),me.removeEventListener("sessionend",et),Ze.stop()};function De(b){b.preventDefault(),Sa("WebGLRenderer: Context Lost."),X=!0}function Xe(){Sa("WebGLRenderer: Context Restored."),X=!1;let b=Wt.autoReset,k=Ae.enabled,ne=Ae.autoUpdate,$=Ae.needsUpdate,Q=Ae.type;at(),Wt.autoReset=b,Ae.enabled=k,Ae.autoUpdate=ne,Ae.needsUpdate=$,Ae.type=Q}function Ce(b){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Mt(b){let k=b.target;k.removeEventListener("dispose",Mt),Qt(k)}function Qt(b){jt(b),tt.remove(b)}function jt(b){let k=tt.get(b).programs;k!==void 0&&(k.forEach(function(ne){le.releaseProgram(ne)}),(b.isShaderMaterial||b.isNodeMaterial)&&le.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,ne,$,Q,Pe){k===null&&(k=Ct);let Je=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Re=Ds(b,k,ne,$,Q);Ee.setMaterial($,Je);let Oe=ne.index,ct=1;if($.wireframe===!0){if(Oe=J.getWireframeAttribute(ne),Oe===void 0)return;ct=2}let gt=ne.drawRange,Lt=ne.attributes.position,Ke=gt.start*ct,It=(gt.start+gt.count)*ct;Pe!==null&&(Ke=Math.max(Ke,Pe.start*ct),It=Math.min(It,(Pe.start+Pe.count)*ct)),Oe!==null?(Ke=Math.max(Ke,0),It=Math.min(It,Oe.count)):Lt!=null&&(Ke=Math.max(Ke,0),It=Math.min(It,Lt.count));let ln=It-Ke;if(ln<0||ln===1/0)return;be.setup(Q,$,Re,ne,Oe);let $t,qt=se;if(Oe!==null&&($t=S.get(Oe),qt=he,qt.setIndex($t)),Q.isMesh)$.wireframe===!0?(Ee.setLineWidth($.wireframeLinewidth*Pt()),qt.setMode(H.LINES)):qt.setMode(H.TRIANGLES);else if(Q.isLine){let Sn=$.linewidth;Sn===void 0&&(Sn=1),Ee.setLineWidth(Sn*Pt()),Q.isLineSegments?qt.setMode(H.LINES):Q.isLineLoop?qt.setMode(H.LINE_LOOP):qt.setMode(H.LINE_STRIP)}else Q.isPoints?qt.setMode(H.POINTS):Q.isSprite&&qt.setMode(H.TRIANGLES);if(Q.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))qt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Sn=Q._multiDrawStarts,Ye=Q._multiDrawCounts,mn=Q._multiDrawCount,Dt=Oe?S.get(Oe).bytesPerElement:1,Ci=tt.get($).currentProgram.getUniforms();for(let bn=0;bn<mn;bn++)Ci.setValue(H,"_gl_DrawID",bn),qt.render(Sn[bn]/Dt,Ye[bn])}else if(Q.isInstancedMesh)qt.renderInstances(Ke,ln,Q.count);else if(ne.isInstancedBufferGeometry){let Sn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ye=Math.min(ne.instanceCount,Sn);qt.renderInstances(Ke,ln,Ye)}else qt.render(Ke,ln)};function U(b,k,ne,$){Y!==null&&b.isNodeMaterial&&Y.setObject($,b),xe===!0&&ee.setState(b,ne,!1),b.transparent===!0&&b.side===sn&&b.forceSinglePass===!1?(b.side=En,b.needsUpdate=!0,Ri(b,k,$),b.side=Es,b.needsUpdate=!0,Ri(b,k,$),b.side=sn):Ri(b,k,$)}this.compile=function(b,k,ne=null){ne===null&&(ne=b),Y!==null&&Y.renderStart(b,k,ne),E=te.get(ne),E.init(k),A.push(E),ne.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),b!==ne&&b.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),E.setupLights(),Y!==null&&Y.updateLights(E.state.lightsArray),We=this.localClippingEnabled,xe=ee.init(this.clippingPlanes,We),xe===!0&&ee.setGlobalState(this.clippingPlanes,k),Y!==null&&Ae.render(E.state.shadowsArray,ne,k);let $=new Set;return b.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Pe=Q.material;if(Pe)if(Array.isArray(Pe))for(let Je=0;Je<Pe.length;Je++){let Re=Pe[Je];U(Re,ne,k,Q),$.add(Re)}else U(Pe,ne,k,Q),$.add(Pe)}),E=A.pop(),Y!==null&&Y.renderEnd(),$},this.compileAsync=function(b,k,ne=null){let $=this.compile(b,k,ne);return new Promise(Q=>{function Pe(){if($.forEach(function(Je){let Oe=tt.get(Je).currentProgram;(Oe===void 0||Oe.isReady())&&$.delete(Je)}),$.size===0){Q(b);return}setTimeout(Pe,10)}Rt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let W=null;function oe(b){W&&W(b)}function Fe(){Ze.stop()}function et(){Ze.start()}let Ze=new Wf;Ze.setAnimationLoop(oe),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(b){W=b,me.setAnimationLoop(b),b===null?Ze.stop():Ze.start()},me.addEventListener("sessionstart",Fe),me.addEventListener("sessionend",et),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;Y!==null&&Y.renderStart(b,k);let ne=me.enabled===!0&&me.isPresenting===!0,$=O!==null&&(ce===null||ne)&&O.begin(P,ce);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(k),k=me.getCamera()),b.isScene===!0&&b.onBeforeRender(P,b,k,ce),E=te.get(b,A.length),E.init(k),E.state.textureUnits=st.getTextureUnits(),A.push(E),we.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Me.setFromArrayCamera(k):de.setFromProjectionMatrix(we,ci,k.reversedDepth),We=this.localClippingEnabled,xe=ee.init(this.clippingPlanes,We),L=Te.get(b,g.length),L.init(),g.push(L),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Je=P.xr.getDepthSensingMesh();Je!==null&&mt(Je,k,-1/0,P.sortObjects)}mt(b,k,0,P.sortObjects),L.finish(),Y!==null&&Y.updateLights(E.state.lightsArray),P.sortObjects===!0&&L.sort($e,Vt),Et=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Et&&He.addToRenderList(L,b),this.info.autoReset===!0&&this.info.reset(),xe===!0&&ee.beginShadows();let Q=E.state.shadowsArray;if(Ae.render(Q,b,k),xe===!0&&ee.endShadows(),($&&O.hasRenderPass())===!1){let Je=L.opaque,Re=L.transmissive;if(E.setupLights(),k.isArrayCamera){let Oe=k.cameras;if(Re.length>0)for(let ct=0,gt=Oe.length;ct<gt;ct++){let Lt=Oe[ct];Dn(Je,Re,b,Lt)}Et&&He.render(b);for(let ct=0,gt=Oe.length;ct<gt;ct++){let Lt=Oe[ct];Zt(L,b,Lt,Lt.viewport)}}else Re.length>0&&Dn(Je,Re,b,k),Et&&He.render(b),Zt(L,b,k)}ce!==null&&Z===0&&(st.updateMultisampleRenderTarget(ce),st.updateRenderTargetMipmap(ce)),$&&O.end(P),b.isScene===!0&&b.onAfterRender(P,b,k),be.resetDefaultState(),ie=-1,ue=null,A.pop(),A.length>0?(E=A[A.length-1],st.setTextureUnits(E.state.textureUnits),xe===!0&&ee.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?L=g[g.length-1]:L=null,Y!==null&&Y.renderEnd()};function mt(b,k,ne,$){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)ne=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){let Je=k.isArrayCamera?Me:de;if(!b.frustumCulled||b.intersectsFrustum(Je)){$&&Qe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(we);let Re=fe.update(b),Oe=b.material;Oe.visible&&L.push(b,Re,Oe,ne,Qe.z,null,k)}}else if(b.isMesh||b.isLine||b.isPoints){let Je=k.isArrayCamera?Me:de;if(!b.frustumCulled||b.intersectsFrustum(Je)){let Re=fe.update(b),Oe=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Qe.copy(b.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Qe.copy(Re.boundingSphere.center)),Qe.applyMatrix4(b.matrixWorld).applyMatrix4(we)),Array.isArray(Oe)){let ct=Re.groups;for(let gt=0,Lt=ct.length;gt<Lt;gt++){let Ke=ct[gt],It=Oe[Ke.materialIndex];It&&It.visible&&L.push(b,Re,It,ne,Qe.z,Ke,k)}}else Oe.visible&&L.push(b,Re,Oe,ne,Qe.z,null,k)}}}let Pe=b.children;for(let Je=0,Re=Pe.length;Je<Re;Je++)mt(Pe[Je],k,ne,$)}function Zt(b,k,ne,$){let{opaque:Q,transmissive:Pe,transparent:Je}=b;E.setupLightsView(ne),xe===!0&&ee.setGlobalState(P.clippingPlanes,ne),$&&Ee.viewport(Se.copy($)),Q.length>0&&Nn(Q,k,ne),Pe.length>0&&Nn(Pe,k,ne),Je.length>0&&Nn(Je,k,ne),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Dn(b,k,ne,$){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[$.id]===void 0){let Ke=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[$.id]=new ei(1,1,{generateMipmaps:!0,type:Ke?Ti:Xn,minFilter:Ks,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}let Pe=E.state.transmissionRenderTarget[$.id],Je=$.viewport||Se;Pe.setSize(Je.z*P.transmissionResolutionScale,Je.w*P.transmissionResolutionScale);let Re=P.getRenderTarget(),Oe=P.getActiveCubeFace(),ct=P.getActiveMipmapLevel();P.setRenderTarget(Pe),P.getClearColor(ae),Ne=P.getClearAlpha(),Ne<1&&P.setClearColor(16777215,.5),P.clear(),Et&&He.render(ne);let gt=P.toneMapping;P.toneMapping=Gi;let Lt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),E.setupLightsView($),xe===!0&&ee.setGlobalState(P.clippingPlanes,$),Nn(b,ne,$),st.updateMultisampleRenderTarget(Pe),st.updateRenderTargetMipmap(Pe),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let It=0,ln=k.length;It<ln;It++){let $t=k[It],{object:qt,geometry:Sn,material:Ye,group:mn}=$t;if(Ye.side===sn&&qt.layers.test($.layers)){let Dt=Ye.side;Ye.side=En,Ye.needsUpdate=!0,At(qt,ne,$,Sn,Ye,mn),Ye.side=Dt,Ye.needsUpdate=!0,Ke=!0}}Ke===!0&&(st.updateMultisampleRenderTarget(Pe),st.updateRenderTargetMipmap(Pe))}P.setRenderTarget(Re,Oe,ct),P.setClearColor(ae,Ne),Lt!==void 0&&($.viewport=Lt),P.toneMapping=gt}function Nn(b,k,ne){let $=k.isScene===!0?k.overrideMaterial:null;for(let Q=0,Pe=b.length;Q<Pe;Q++){let Je=b[Q],{object:Re,geometry:Oe,group:ct}=Je,gt=Je.material;gt.allowOverride===!0&&$!==null&&(gt=$),Re.layers.test(ne.layers)&&At(Re,k,ne,Oe,gt,ct)}}function At(b,k,ne,$,Q,Pe){Y!==null&&Q.isNodeMaterial&&Y.setObject(b,Q),b.onBeforeRender(P,k,ne,$,Q,Pe),b.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Q.onBeforeRender(P,k,ne,$,b,Pe),Q.transparent===!0&&Q.side===sn&&Q.forceSinglePass===!1?(Q.side=En,Q.needsUpdate=!0,P.renderBufferDirect(ne,k,$,Q,b,Pe),Q.side=Es,Q.needsUpdate=!0,P.renderBufferDirect(ne,k,$,Q,b,Pe),Q.side=sn):P.renderBufferDirect(ne,k,$,Q,b,Pe),b.onAfterRender(P,k,ne,$,Q,Pe)}function on(b){let k=0;for(let ne of b)ne.texture!==null&&k++;return k}function Ri(b,k,ne){k.isScene!==!0&&(k=Ct);let $=tt.get(b),Q=E.state.lights,Pe=E.state.shadowsArray,Je=Q.state.version,Re=le.getParameters(b,Q.state,Pe,k,ne,E.state.lightProbeGridArray),Oe=le.getProgramCacheKey(Re),ct=$.programs;$.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,$.fog=k.fog;let gt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;$.envMap=D.get(b.envMap||$.environment,gt),$.envMapRotation=$.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,ct===void 0&&(b.addEventListener("dispose",Mt),ct=new Map,$.programs=ct,$.programVariants=new Map);let Lt=ct.get(Oe);if(Lt!==void 0){if($.currentProgram===Lt&&$.lightsStateVersion===Je)return Ls(b,Re),Lt}else Re.uniforms=le.getUniforms(b),Y!==null&&b.isNodeMaterial&&Y.build(b,ne,Re),b.onBeforeCompile(Re,P),Lt=le.acquireProgram(Re,Oe),ct.set(Oe,Lt),$.uniforms=Re.uniforms;let Ke=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ke.clippingPlanes=ee.uniform),Ls(b,Re),$.needsLights=ai(b),$.lightsStateVersion=Je,$.needsLights&&(Ke.ambientLightColor.value=Q.state.ambient,Ke.sunLights.value=Q.state.sun,Ke.sunLightShadows.value=Q.state.sunShadow,Ke.directionalLights.value=Q.state.directional,Ke.directionalLightShadows.value=Q.state.directionalShadow,Ke.spotLights.value=Q.state.spot,Ke.spotLightShadows.value=Q.state.spotShadow,Ke.rectAreaLights.value=Q.state.rectArea,Ke.ltc_1.value=Q.state.rectAreaLTC1,Ke.ltc_2.value=Q.state.rectAreaLTC2,Ke.pointLights.value=Q.state.point,Ke.pointLightShadows.value=Q.state.pointShadow,Ke.hemisphereLights.value=Q.state.hemi,Ke.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ke.sunShadowCascade.value=Q.state.sunShadowCascade,Ke.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ke.spotLightMatrix.value=Q.state.spotLightMatrix,Ke.spotLightMap.value=Q.state.spotLightMap,Ke.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=on(E.state.lightProbeGridArray),$.currentProgram=Lt,$.uniformsList=null,Lt}function qi(b,k,ne,$,Q){let Pe=tt.get(b),Je=Pe.currentProgram.id+","+$+","+Q,Re=Pe.programVariants.get(Je);return Re===void 0?(Re=Ri(b,k,ne),Pe.programVariants.set(Je,Re)):(Pe.currentProgram=Re,Pe.uniformsList=null,Pe.outputColorSpace=$,Pe.toneMapping=Q),Re}function Is(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=Yr.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Ls(b,k){let ne=tt.get(b);ne.outputColorSpace=k.outputColorSpace,ne.batching=k.batching,ne.batchingColor=k.batchingColor,ne.instancing=k.instancing,ne.instancingColor=k.instancingColor,ne.instancingMorph=k.instancingMorph,ne.skinning=k.skinning,ne.morphTargets=k.morphTargets,ne.morphNormals=k.morphNormals,ne.morphColors=k.morphColors,ne.morphTargetsCount=k.morphTargetsCount,ne.numClippingPlanes=k.numClippingPlanes,ne.numIntersection=k.numClipIntersection,ne.vertexAlphas=k.vertexAlphas,ne.vertexTangents=k.vertexTangents,ne.toneMapping=k.toneMapping}function Ds(b,k,ne,$,Q){k.isScene!==!0&&(k=Ct),st.resetTextureUnits();let Pe=k.fog,Je=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?k.environment:null,Re=ce===null?P.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Gt.workingColorSpace,Oe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,ct=D.get($.envMap||Je,Oe),gt=$.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Lt=!!ne.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ke=!!ne.morphAttributes.position,It=!!ne.morphAttributes.normal,ln=!!ne.morphAttributes.color,$t=Gi;$.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&($t=P.toneMapping);let qt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Sn=qt!==void 0?qt.length:0,Ye=tt.get($),mn=E.state.lights;if(xe===!0&&(We===!0||b!==ue)){let Jt=b===ue&&$.id===ie;ee.setState($,b,Jt)}let Dt=!1,Ci=!1;$.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==mn.state.version||Q.isBatchedMesh&&Ye.batching===!1||!Q.isBatchedMesh&&Ye.batching===!0||Q.isBatchedMesh&&Ye.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ye.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ye.instancing===!1||!Q.isInstancedMesh&&Ye.instancing===!0||Q.isSkinnedMesh&&Ye.skinning===!1||!Q.isSkinnedMesh&&Ye.skinning===!0||Q.isInstancedMesh&&Ye.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ye.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ye.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ye.instancingMorph===!1&&Q.morphTexture!==null||Ye.envMap!==ct||$.fog===!0&&Ye.fog!==Pe||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ee.numPlanes||Ye.numIntersection!==ee.numIntersection)||Ye.vertexAlphas!==gt||Ye.vertexTangents!==Lt||Ye.morphTargets!==Ke||Ye.morphNormals!==It||Ye.morphColors!==ln||Ye.morphTargetsCount!==Sn||Ye.numLightProbeGrids!==on(E.state.lightProbeGridArray)?Dt=!0:(Ye.outputColorSpace!==Re||Ye.toneMapping!==$t)&&(Ci=!0):(Dt=!0,Ye.__version=$.version);let bn=Ye.currentProgram;(Dt===!0||Ci===!0)&&(bn=Ci===!0?qi($,k,Q,Re,$t):Ri($,k,Q),Y&&$.isNodeMaterial&&Y.onUpdateProgram($,bn,Ye));let ds=!1,xi=!1,Pi=!1,kt=bn.getUniforms(),Kt=Ye.uniforms;if(Ee.useProgram(bn.program)&&(ds=!0,xi=!0,Pi=!0),$.id!==ie&&(ie=$.id,xi=!0),ds||ue!==b){Ee.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),kt.setValue(H,"projectionMatrix",b.projectionMatrix),kt.setValue(H,"viewMatrix",b.matrixWorldInverse);let cn=kt.map.cameraPosition;cn!==void 0&&cn.setValue(H,dt.setFromMatrixPosition(b.matrixWorld)),zt.logarithmicDepthBuffer&&kt.setValue(H,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&kt.setValue(H,"isOrthographic",b.isOrthographicCamera===!0),ue!==b&&(ue=b,xi=!0,Pi=!0)}if(Ye.needsLights&&(mn.state.sunShadowMap.length>0&&kt.setValue(H,"sunShadowMap",mn.state.sunShadowMap,st),mn.state.directionalShadowMap.length>0&&kt.setValue(H,"directionalShadowMap",mn.state.directionalShadowMap,st),mn.state.spotShadowMap.length>0&&kt.setValue(H,"spotShadowMap",mn.state.spotShadowMap,st),mn.state.pointShadowMap.length>0&&kt.setValue(H,"pointShadowMap",mn.state.pointShadowMap,st)),Q.isSkinnedMesh){kt.setOptional(H,Q,"bindMatrix"),kt.setOptional(H,Q,"bindMatrixInverse");let Jt=Q.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),kt.setValue(H,"boneTexture",Jt.boneTexture,st))}Q.isBatchedMesh&&(kt.setOptional(H,Q,"batchingTexture"),kt.setValue(H,"batchingTexture",Q._matricesTexture,st),kt.setOptional(H,Q,"batchingIdTexture"),kt.setValue(H,"batchingIdTexture",Q._indirectTexture,st),kt.setOptional(H,Q,"batchingColorTexture"),Q._colorsTexture!==null&&kt.setValue(H,"batchingColorTexture",Q._colorsTexture,st));let Yn=ne.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&F.update(Q,ne,bn),(xi||Ye.receiveShadow!==Q.receiveShadow)&&(Ye.receiveShadow=Q.receiveShadow,kt.setValue(H,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&k.environment!==null&&(Kt.envMapIntensity.value=k.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=_v()),xi){if(kt.setValue(H,"toneMappingExposure",P.toneMappingExposure),Ye.needsLights&&_o(Kt,Pi),Pe&&$.fog===!0&&ve.refreshFogUniforms(Kt,Pe),ve.refreshMaterialUniforms(Kt,$,Ie,rt,E.state.transmissionRenderTarget[b.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Jt=w,cn=0;for(let Hn of E.state.lightProbeGridArray)Hn.texture!==null&&(Jt.textures[cn]=Hn.texture,Jt.min[cn]=Hn.boundingBox.min,Jt.max[cn]=Hn.boundingBox.max,Jt.resolution[cn]=Hn.resolution,Jt.intensity[cn]=Hn.intensity,cn++);for(let Hn in Jt)Jt[Hn].length=cn;Kt.probesSH.value=Jt.textures,Kt.probesMin.value=Jt.min,Kt.probesMax.value=Jt.max,Kt.probesResolution.value=Jt.resolution,Kt.probesIntensity.value=Jt.intensity}Yr.upload(H,Is(Ye),Kt,st)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Yr.upload(H,Is(Ye),Kt,st),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&kt.setValue(H,"center",Q.center),kt.setValue(H,"modelViewMatrix",Q.modelViewMatrix),kt.setValue(H,"normalMatrix",Q.normalMatrix),kt.setValue(H,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){let Jt=$.uniformsGroups;for(let cn=0,Hn=Jt.length;cn<Hn;cn++){let Yi=Jt[cn];Le.update(Yi,bn),Le.bind(Yi,bn)}}return bn}function _o(b,k){b.ambientLightColor.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function ai(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(b,k,ne){let $=tt.get(b);$.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),tt.get(b.texture).__webglTexture=k,tt.get(b.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ne,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let ne=tt.get(b);ne.__webglFramebuffer=k,ne.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,ne=0){ce=b,re=k,Z=ne;let $=null,Q=!1,Pe=!1;if(b){let Re=tt.get(b);if(Re.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(H.FRAMEBUFFER,Re.__webglFramebuffer),Se.copy(b.viewport),Be.copy(b.scissor),pt=b.scissorTest,Ee.viewport(Se),Ee.scissor(Be),Ee.setScissorTest(pt),ie=-1;return}else if(Re.__webglFramebuffer===void 0)st.setupRenderTarget(b);else if(Re.__hasExternalTextures)st.rebindTextures(b,tt.get(b.texture).__webglTexture,tt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let gt=b.depthTexture;if(Re.__boundDepthTexture!==gt){if(gt!==null&&tt.has(gt)&&(b.width!==gt.image.width||b.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(b)}}let Oe=b.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Pe=!0);let ct=tt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ct[k])?$=ct[k][ne]:$=ct[k],Q=!0):b.samples>0&&st.useMultisampledRTT(b)===!1?$=tt.get(b).__webglMultisampledFramebuffer:Array.isArray(ct)?$=ct[ne]:$=ct,Se.copy(b.viewport),Be.copy(b.scissor),pt=b.scissorTest}else Se.copy(it).multiplyScalar(Ie).round(),Be.copy(lt).multiplyScalar(Ie).round(),pt=ot;if(ne!==0&&($=G),Ee.bindFramebuffer(H.FRAMEBUFFER,$)&&Ee.drawBuffers(b,$),Ee.viewport(Se),Ee.scissor(Be),Ee.setScissorTest(pt),Q){let Re=tt.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,Re.__webglTexture,ne)}else if(Pe){let Re=k;for(let Oe=0;Oe<b.textures.length;Oe++){let ct=tt.get(b.textures[Oe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Oe,ct.__webglTexture,ne,Re)}}else if(b!==null&&ne!==0){let Re=tt.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Re.__webglTexture,ne)}ie=-1};function ea(b){let k=tt.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=zt.textureFormatReadable(b.format),k.__typeReadable=zt.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,ne,$,Q,Pe,Je,Re=0){if(!(b&&b.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Je!==void 0&&(Oe=Oe[Je]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe){let ct=Ee.getBoundFramebuffer(H.READ_FRAMEBUFFER);Ee.bindFramebuffer(H.READ_FRAMEBUFFER,Oe);try{let gt=b.textures[Re],Lt=gt.format,Ke=gt.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Re);let It=ea(gt);if(It.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-$&&ne>=0&&ne<=b.height-Q&&H.readPixels(k,ne,$,Q,ye.convert(Lt),ye.convert(Ke),Pe)}finally{Ee.bindFramebuffer(H.READ_FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(b,k,ne,$,Q,Pe,Je,Re=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Je!==void 0&&(Oe=Oe[Je]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe)if(k>=0&&k<=b.width-$&&ne>=0&&ne<=b.height-Q){let ct=Ee.getBoundFramebuffer(H.READ_FRAMEBUFFER);Ee.bindFramebuffer(H.READ_FRAMEBUFFER,Oe);let gt=b.textures[Re],Lt=gt.format,Ke=gt.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Re);let It=ea(gt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ln),H.bufferData(H.PIXEL_PACK_BUFFER,Pe.byteLength,H.STREAM_READ),H.readPixels(k,ne,$,Q,ye.convert(Lt),ye.convert(Ke),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Ee.bindFramebuffer(H.READ_FRAMEBUFFER,ct);let $t=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await hf(H,$t,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ln),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Pe),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ln),H.deleteSync($t),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,ne=0){let $=Math.pow(2,-ne),Q=Math.floor(b.image.width*$),Pe=Math.floor(b.image.height*$),Je=k!==null?k.x:0,Re=k!==null?k.y:0;st.setTexture2D(b,0),Ee.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,ne,0,0,Je,Re,Q,Pe),Ee.unbindTexture()},this.copyTextureToTexture=function(b,k,ne=null,$=null,Q=0,Pe=0){let Je,Re,Oe,ct,gt,Lt,Ke,It,ln,$t=b.isCompressedTexture?b.mipmaps[Pe]:b.image;if(ne!==null)Je=ne.max.x-ne.min.x,Re=ne.max.y-ne.min.y,Oe=ne.isBox3?ne.max.z-ne.min.z:1,ct=ne.min.x,gt=ne.min.y,Lt=ne.isBox3?ne.min.z:0;else{let kt=Math.pow(2,-Q);Je=Math.floor(b.width*kt),Re=Math.floor(b.height*kt),b.isDataArrayTexture?Oe=$t.depth:b.isData3DTexture?Oe=Math.floor($t.depth*kt):Oe=1,ct=0,gt=0,Lt=0}$!==null?(Ke=$.x,It=$.y,ln=$.z):(Ke=0,It=0,ln=0);let qt=ye.convert(k.format),Sn=ye.convert(k.type),Ye;k.isData3DTexture?(st.setTexture3D(k,0),Ye=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(st.setTexture2DArray(k,0),Ye=H.TEXTURE_2D_ARRAY):(st.setTexture2D(k,0),Ye=H.TEXTURE_2D),Ee.activeTexture(H.TEXTURE0),Ee.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),Ee.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Ee.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);let mn=Ee.getParameter(H.UNPACK_ROW_LENGTH),Dt=Ee.getParameter(H.UNPACK_IMAGE_HEIGHT),Ci=Ee.getParameter(H.UNPACK_SKIP_PIXELS),bn=Ee.getParameter(H.UNPACK_SKIP_ROWS),ds=Ee.getParameter(H.UNPACK_SKIP_IMAGES);Ee.pixelStorei(H.UNPACK_ROW_LENGTH,$t.width),Ee.pixelStorei(H.UNPACK_IMAGE_HEIGHT,$t.height),Ee.pixelStorei(H.UNPACK_SKIP_PIXELS,ct),Ee.pixelStorei(H.UNPACK_SKIP_ROWS,gt),Ee.pixelStorei(H.UNPACK_SKIP_IMAGES,Lt);let xi=b.isDataArrayTexture||b.isData3DTexture,Pi=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let kt=tt.get(b),Kt=tt.get(k),Yn=tt.get(kt.__renderTarget),Jt=tt.get(Kt.__renderTarget);Ee.bindFramebuffer(H.READ_FRAMEBUFFER,Yn.__webglFramebuffer),Ee.bindFramebuffer(H.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let cn=0;cn<Oe;cn++)xi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,tt.get(b).__webglTexture,Q,Lt+cn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,tt.get(k).__webglTexture,Pe,ln+cn)),H.blitFramebuffer(ct,gt,ct+Je,gt+Re,Ke,It,Ke+Je,It+Re,H.DEPTH_BUFFER_BIT,H.NEAREST);Ee.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Q!==0||b.isRenderTargetTexture||tt.has(b)){let kt=tt.get(b),Kt=tt.get(k);Ee.bindFramebuffer(H.READ_FRAMEBUFFER,j),Ee.bindFramebuffer(H.DRAW_FRAMEBUFFER,q);for(let Yn=0;Yn<Oe;Yn++)xi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,kt.__webglTexture,Q,Lt+Yn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,kt.__webglTexture,Q),Pi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Kt.__webglTexture,Pe,ln+Yn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Kt.__webglTexture,Pe),Q!==0?H.blitFramebuffer(ct,gt,ct+Je,gt+Re,Ke,It,Ke+Je,It+Re,H.COLOR_BUFFER_BIT,H.NEAREST):Pi?H.copyTexSubImage3D(Ye,Pe,Ke,It,ln+Yn,ct,gt,Je,Re):H.copyTexSubImage2D(Ye,Pe,Ke,It,ct,gt,Je,Re);Ee.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Pi?b.isDataTexture||b.isData3DTexture?H.texSubImage3D(Ye,Pe,Ke,It,ln,Je,Re,Oe,qt,Sn,$t.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(Ye,Pe,Ke,It,ln,$t.width,$t.height,Oe,qt,$t.data):H.texSubImage3D(Ye,Pe,Ke,It,ln,Je,Re,Oe,qt,Sn,$t):b.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Pe,Ke,It,Je,Re,qt,Sn,$t.data):b.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Pe,Ke,It,$t.width,$t.height,qt,$t.data):H.texSubImage2D(H.TEXTURE_2D,Pe,Ke,It,Je,Re,qt,Sn,$t);Ee.pixelStorei(H.UNPACK_ROW_LENGTH,mn),Ee.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Dt),Ee.pixelStorei(H.UNPACK_SKIP_PIXELS,Ci),Ee.pixelStorei(H.UNPACK_SKIP_ROWS,bn),Ee.pixelStorei(H.UNPACK_SKIP_IMAGES,ds),Pe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(Ye),Ee.unbindTexture()},this.initRenderTarget=function(b){tt.get(b).__webglFramebuffer===void 0&&st.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?st.setTextureCube(b,0):b.isData3DTexture?st.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?st.setTexture2DArray(b,0):st.setTexture2D(b,0),Ee.unbindTexture()},this.resetState=function(){re=0,Z=0,ce=null,Ee.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gt._getUnpackColorSpace()}};var ho=new z;function mi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ho.copy(e),ho[n]=0,ho.normalize();let c=.5*a/(a+o),h=1-ho.angleTo(i)/l;return Math.sign(ho[t])===1?h*c:o/(a+o)+c+c*(1-h)}var uo=class i extends Gn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,c=new z,h=new z(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,_=u.length/6,M=new z,f=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*f,c.y-=Math.sign(c.y)*f,c.z-=Math.sign(c.z)*f,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/_)){case 0:M.set(1,0,0),p[v+0]=mi(M,c,"z","y",r,n),p[v+1]=1-mi(M,c,"y","z",r,t);break;case 1:M.set(-1,0,0),p[v+0]=1-mi(M,c,"z","y",r,n),p[v+1]=1-mi(M,c,"y","z",r,t);break;case 2:M.set(0,1,0),p[v+0]=1-mi(M,c,"x","z",r,e),p[v+1]=mi(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),p[v+0]=1-mi(M,c,"x","z",r,e),p[v+1]=1-mi(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),p[v+0]=1-mi(M,c,"x","y",r,e),p[v+1]=1-mi(M,c,"y","x",r,t);break;case 5:M.set(0,0,-1),p[v+0]=mi(M,c,"x","y",r,e),p[v+1]=1-mi(M,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var fo=class extends _s{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Gn;e.deleteAttribute("uv");let t=new Wn({side:En}),n=new Wn,s=new As(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new nn(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new di(e,n,6),o=new hn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new nn(e,$r(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new nn(e,$r(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new nn(e,$r(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new nn(e,$r(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new nn(e,$r(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new nn(e,$r(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function $r(i){return new Xa({color:0,emissive:16777215,emissiveIntensity:i})}var vt=(i,e,t)=>new z(i,e,t),nt=Math.PI,xt=(i,e)=>i+Math.random()*(e-i),Xi=(i,e,t)=>Math.max(e,Math.min(t,i)),po=i=>1-(1-i)**3,tp=i=>1+2.2*(i-1)**3+1.2*(i-1)**2,ri=matchMedia("(prefers-reduced-motion:reduce)").matches||!!window.AYN_CALM,an=(i,e,t)=>{let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n},pn=(i,e=1,t=1)=>{let n=new Or(i);return n.colorSpace=Bn,n.wrapS=n.wrapT=Rr,n.repeat.set(e,t),n.anisotropy=8,n},Tt=(i,e={})=>new Wn({color:i,roughness:.7,...e}),Oc=(i,e={})=>new In({color:i,roughness:.8,sheen:.35,sheenRoughness:.4,sheenColor:new ht(i).lerp(new ht("#fff"),.45),...e}),Ve=Tt("#e0ac4e",{metalness:1,roughness:.24}),wu=Tt("#b57a2a",{metalness:1,roughness:.36}),qe=(i,e,t=0,n=0,s=0,r=!0)=>{let a=new nn(i,e);return a.position.set(t,n,s),a.castShadow=a.receiveShadow=r,a},ut=(i,e,t,n,s,r,a,o)=>qe(new uo(i,e,t,4,Math.min(n,i/2.01,e/2.01,t/2.01)),s,r,a,o),Bt=(i,e,t,n,s,r,a,o=40)=>qe(new fi(i,e,t,o),n,s,r,a),Mn=(i,e,t,n,s,r=48)=>qe(new kr(i.map(a=>new ge(...a)),r),e,t,n,s),gi=(i,e,t,n,s,r)=>{let a=qe(new zi(i,e,14,72),t,n,s,r);return a.rotation.x=nt/2,a},qn=(...i)=>{let e=new bt;return i.length&&e.add(...i),e},xo=pn(an(128,128,(i,e)=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)})),tr=(i,e,t,n,s,r=.5)=>{let a=new Ur(new Vs({map:xo,color:i,transparent:!0,opacity:r,blending:ki,depthWrite:!1}));return a.scale.setScalar(e),a.position.set(t,n,s),a.userData.op=r,a},os={night:{time:"night",edge:"off",wall:"#4a2350",floor:["#2a1730","#3a2142","#c9a2c4"],sofa:"#8c1f3c",pil:["#f2b632","#1d8a86","#f3e3cf"],sadu:["#2a0f1c","#c22f45","#f2b632","#f7ead6","#1d8a86"],wood:"#4b2618",bg:["#5a2a86","#1b0c33"]},sand:{time:"sunset",edge:"off",wall:"#d9b791",floor:["#d8c3a5","#c7ab86","#fff6e4"],sofa:"#a8472b",pil:["#f6ead6","#2f6e68","#e9a83a"],sadu:["#5b1f17","#b8432c","#e9a83a","#fbf1df","#23514d"],wood:"#6d3f22"},game:{time:"night",edge:"candy",wall:"#1c1c5a",floor:["#0d0d2c","#15154a","#4a59ff"],sofa:"#2b2f9e",pil:["#ff2e74","#00d5ff","#ffd23c"],sadu:["#0a0a2a","#ff2e74","#00d5ff","#ffd23c","#7a3cff"],wood:"#26266b",bg:["#2433b8","#0a0a2c"],neon:!0},palace:{time:"dawn",edge:"gold",wall:"#1d5a50",floor:["#f1e9dc","#164a43","#c9a86a"],sofa:"#efe3cd",pil:["#d9a441","#1d5a50","#8c2f3a"],sadu:["#123c36","#d9a441","#f4ead6","#fffaf0","#8c2f3a"],wood:"#3a2216"},sea:{time:"day",edge:"off",wall:"#e6e2d6",floor:["#eef3f2","#8fc3cc","#5a9aa8"],sofa:"#1f5f86",pil:["#f6efe0","#ff8f6b","#5fc0c4"],sadu:["#17405e","#ff8f6b","#f6efe0","#ffffff","#5fc0c4"],wood:"#a8754a"}},Bc={dawn:{key:"#ffdcc4",keyI:2.2,moon:"#ffb3c7",moonI:1.5,hemi:["#cfd0ff","#7a4a5a",.95],sky:["#4a64b8","#e79ab2","#ffd49a"],bg:["#a8668f","#3a2f6e"],sun:[.2,.3,"#fff0cf"],city:"#4a3a6a",lit:.35,star:.12,ray:["#ffc9b0",.06],lampI:4},day:{key:"#fff2da",keyI:2.8,moon:"#d6eaff",moonI:1.4,hemi:["#e8f0ff","#a8805c",1.1],sky:["#2f86dc","#86c8f4","#eaf5f4"],bg:["#3f93b8","#1c4f80"],sun:[.52,.84,"#ffffff"],city:"#8fa9bd",lit:0,star:0,ray:["#fff3d0",.055],lampI:2.5},sunset:{key:"#ffdca8",keyI:2.6,moon:"#ff9f6a",moonI:2,hemi:["#ffe2c0","#a8683c",.95],sky:["#5a3f8e","#ff8f5e","#ffd08a"],bg:["#d97b52","#6a2a4a"],sun:[.74,.36,"#fff0b0"],city:"#5a2a44",lit:.5,star:.1,ray:["#ffb070",.085],lampI:4.5},night:{key:"#ffd2a0",keyI:2.1,moon:"#8ea6ff",moonI:1.5,hemi:["#8d6cc0","#38152e",1],sky:["#120a35","#4b2a86","#c8628a"],bg:["#4a2a86","#170c30"],sun:[.62,.76,"#fff4d6"],city:"#160a2c",lit:1,star:1,ray:["#8ea6ff",.05],lampI:7}},yv={key:"#cfd0ff",keyI:1.7,moon:"#ff4fa0",moonI:2.6,hemi:["#6a7cff","#3a0f55",1.15],sky:["#070720","#23238a","#ff2e74"]},mo={off:null,candy:["#ff2e74","#00d5ff"],gold:["#ffb648","#ffd98a"],mint:["#2ee6a0","#19b7ff"]},nr={wall:["#4a2350","#1d5a50","#24365f","#7b2d3b","#c9775a","#d9b791","#e6e2d6","#8a9a7b","#33333c","#1c1c5a"],sofa:["#8c1f3c","#0f5c55","#1f5f86","#a8472b","#5a2a7a","#efe3cd","#c98a2b","#4d6b3f","#2a2a33","#2b2f9e"],wood:["#4b2618","#6d3f22","#a8754a","#d9c3a0","#1d1416","#26266b"],pil:[["#f2b632","#1d8a86","#f3e3cf"],["#f6ead6","#2f6e68","#e9a83a"],["#ff2e74","#00d5ff","#ffd23c"],["#d9a441","#1d5a50","#8c2f3a"],["#f6efe0","#ff8f6b","#5fc0c4"],["#ffffff","#d9a441","#1b1b22"]],sadu:[...Object.values(os).map(i=>i.sadu),["#141418","#8a1f2c","#ffffff","#f3ead8","#b98a3c"]],me:["#ffb40a","#ff3f7d","#3aa0ff","#33c26b","#ff8a2b","#8a5bff","#f4ead8","#e23a3a","#17b9b0","#2a2140"]},np=(i,e,t,n,s,r)=>{i.beginPath(),r?(i.moveTo(e,t+s),i.lineTo(e+n/2,t),i.lineTo(e+n,t+s)):(i.moveTo(e,t),i.lineTo(e+n/2,t+s),i.lineTo(e+n,t)),i.fill()},ls=(i,e,t,n,s)=>{i.beginPath(),i.moveTo(e,t-s),i.lineTo(e+n,t),i.lineTo(e,t+s),i.lineTo(e-n,t),i.fill()},Qr=(i,e,t,n=.1)=>{for(let s=0;s<t;s+=3)i.fillStyle=`rgba(0,0,0,${n*(s%2?1:.55)})`,i.fillRect(0,s,e,1);for(let s=0;s<e;s+=4)i.fillStyle=`rgba(255,255,255,${n*.35})`,i.fillRect(s,0,1,t)};function Kr(i,e,t,n,s,r,a){let o=n/a;i.fillStyle=r[0],i.fillRect(e,t,n,s),i.fillStyle=r[3],i.fillRect(e,t+s*.06,n,s*.035),i.fillRect(e,t+s*.905,n,s*.035);for(let l=0;l<a;l++){let c=e+l*o;i.fillStyle=r[1],np(i,c,t+s*.14,o,s*.34,!1),np(i,c,t+s*.52,o,s*.34,!0),i.fillStyle=r[2],ls(i,c,t+s/2,o*.3,s*.24),i.fillStyle=r[3],ls(i,c,t+s/2,o*.15,s*.12),i.fillStyle=r[4],ls(i,c+o/2,t+s/2,o*.1,s*.06)}i.fillStyle=r[2],ls(i,e+n,t+s/2,o*.3,s*.24)}var Mv=(i,e=16,t=1)=>pn(an(1024,160,(n,s,r)=>{Kr(n,0,0,s,r,i,e),Qr(n,s,r)}),t,1),Sv=i=>an(1400,960,(e,t,n)=>{e.fillStyle=i[1],e.fillRect(0,0,t,n);let s=118;[0,1,2,3,4].forEach(r=>Kr(e,0,56+r*172,t,r===2?160:s,r%2?[i[4],i[0],i[2],i[3],i[1]]:i,r===2?9:16)),e.strokeStyle=i[3],e.lineWidth=8,e.strokeRect(18,18,t-36,n-36),Qr(e,t,n,.12)}),bv=i=>an(1400,960,(e,t,n)=>{e.fillStyle=i[0],e.fillRect(0,0,t,n),e.strokeStyle=i[2],e.lineWidth=6,e.strokeRect(24,24,t-48,n-48),e.strokeRect(112,112,t-224,n-224);for(let r=0;r<30;r++){let a=24+(t-48)*(r+.5)/30;for(let o of[68,n-68])e.fillStyle=r%2?i[1]:i[3],ls(e,a,o,17,28)}for(let r=1;r<18;r++){let a=68+(n-136)*r/18;for(let o of[68,t-68])e.fillStyle=r%2?i[1]:i[3],ls(e,o,a,28,17)}e.save(),e.translate(t/2,n/2),e.scale(1.45,1);let s=(r,a,o=8,l=.72)=>{e.fillStyle=a,e.beginPath();for(let c=0;c<o*2;c++){let h=c*nt/o,u=c%2?r*l:r;e[c?"lineTo":"moveTo"](Math.cos(h)*u,Math.sin(h)*u)}e.closePath(),e.fill()};s(330,i[1],16,.9),s(300,i[2],16,.88),s(286,i[0],16,.88),s(232,i[4],8),s(204,i[3],8),s(188,i[1],8),s(112,i[2],12,.7),s(84,i[0],12,.7),s(40,i[3],8);for(let r=0;r<16;r++){let a=r*nt/8;e.fillStyle=i[3],e.beginPath(),e.arc(Math.cos(a)*258,Math.sin(a)*258,9,0,7),e.fill()}e.restore();for(let[r,a,o]of[[150,150,0],[t-150,150,1],[t-150,n-150,2],[150,n-150,3]]){e.save(),e.translate(r,a),e.rotate(o*nt/2);for(let l=5;l>0;l--)e.fillStyle=i[[1,2,0,3,4][l%5]],e.beginPath(),e.moveTo(0,0),e.arc(0,0,l*38,0,nt/2),e.fill();e.restore()}Qr(e,t,n,.1)}),wv=i=>an(1400,960,(e,t,n)=>{e.fillStyle=i[0],e.fillRect(0,0,t,n),e.lineWidth=12,e.lineCap=e.lineJoin="round";let s=(r,a,o,l,c)=>{e.strokeStyle=c,e.beginPath(),e.roundRect(r,a,o,l,34),e.stroke()};s(30,30,t-60,n-60,i[2]),s(56,56,t-112,n-112,i[4]),[[130,140,300,130],[130,690,300,130],[970,140,300,130],[970,690,300,130],[130,370,180,220],[1090,370,180,220],[520,140,360,90],[520,730,360,90]].forEach((r,a)=>s(...r,[i[2],i[1]][a%2])),s(430,330,540,300,i[1]),e.fillStyle=i[3];for(let r=90;r<t-60;r+=48)for(let a of[100,300,660,860])e.beginPath(),e.arc(r,a,7,0,7),e.fill();e.fillStyle=i[3],e.font="230px Lalezar",e.textAlign="center",e.textBaseline="middle",e.fillText("ع ع",t/2,n/2+24),Qr(e,t,n,.06)}),ip=i=>an(1024,1024,(e,t)=>{let n=t/4;for(let s=0;s<4;s++)for(let r=0;r<4;r++){e.save(),e.beginPath(),e.rect(s*n,r*n,n,n),e.clip(),e.fillStyle=i[(s+r)%2],e.fillRect(s*n,r*n,n,n);for(let a=0;a<5;a++){e.strokeStyle=i[2],e.globalAlpha=xt(.05,.2),e.lineWidth=xt(.6,2.6),e.beginPath();let o=s*n+xt(-40,n),l=r*n;for(e.moveTo(o,l);l<(r+1)*n;)o+=xt(-30,44),l+=xt(14,44),e.lineTo(o,l);e.stroke()}e.restore()}e.globalAlpha=.5,e.strokeStyle="#d5a24a",e.lineWidth=3;for(let s=0;s<=4;s++)e.beginPath(),e.moveTo(s*n,0),e.lineTo(s*n,t),e.moveTo(0,s*n),e.lineTo(t,s*n),e.stroke()}),Tv=()=>an(1536,768,(i,e,t)=>{i.fillStyle="#000",i.fillRect(0,0,e,t),i.globalCompositeOperation="lighter";for(let n=0;n<260;n++)i.fillStyle=`rgba(0,0,255,${xt(.25,1)})`,i.beginPath(),i.arc(xt(0,e),xt(0,t*.62),xt(.7,2.3),0,7),i.fill();for(let[n,s,r]of[[0,.55,34],[1,.95,23]])for(let a=0;a<r;a++){let o=e/r,l=xt(80,250)-n*40,c=a*o;i.globalCompositeOperation="source-over",i.fillStyle=`rgb(${s*255|0},0,0)`,i.fillRect(c,t-70-l,o-3,l+70),a%7===3&&i.fillRect(c+o/2-2,t-118-l,4,50),i.fillStyle=`rgb(${s*255|0},255,0)`;for(let h=t-60-l;h<t-40;h+=15)for(let u=c+6;u<c+o-9;u+=11)Math.random()<.4&&i.fillRect(u,h,4,7)}}),Av=i=>an(1024,1024,(e,t)=>{let s=t/6;e.fillStyle=i[3],e.fillRect(0,0,t,t);let r=(a,o,l,c)=>{e.fillStyle=c;for(let h of[0,nt/4])e.save(),e.translate(a,o),e.rotate(h),e.fillRect(-l,-l,l*2,l*2),e.restore()};for(let a=0;a<=6;a++)for(let o=0;o<=6;o++)r(a*s,o*s,s*.33,i[(a+o)%2?1:4]),r(a*s,o*s,s*.22,i[3]),r(a*s,o*s,s*.17,i[2]),r(a*s,o*s,s*.08,i[0]),e.fillStyle=i[(a+o)%2?4:1],ls(e,(a+.5)*s,(o+.5)*s,s*.24,s*.24),e.fillStyle=i[2],ls(e,(a+.5)*s,(o+.5)*s,s*.1,s*.1);e.globalAlpha=.06;for(let a=0;a<900;a++)e.fillStyle=a%2?"#fff":"#000",e.fillRect(xt(0,t),xt(0,t),xt(10,60),xt(1,4));e.globalAlpha=.14,e.fillStyle="#1a0d2e",e.fillRect(0,0,t,t)}),Ev=i=>an(1024,1024,(e,t)=>{let n=new ht(i).lerp(new ht("#c98d55"),.55),s=256,r=64;e.fillStyle="#1c0d06",e.fillRect(0,0,t,t);for(let a=0;a<4;a++)for(let o=0;o<4;o++)for(let l=0;l<4;l++){let c=n.clone().multiplyScalar(xt(.78,1.2));e.save(),e.translate(a*s+s/2,o*s+s/2),(a+o)%2&&e.rotate(nt/2),e.translate(-s/2,-s/2+l*r),e.fillStyle="#"+c.getHexString(),e.fillRect(1,1,s-2,r-2);for(let h=0;h<9;h++){e.strokeStyle=`rgba(40,15,5,${xt(.05,.2)})`,e.lineWidth=xt(.7,2);let u=xt(6,r-6);e.beginPath(),e.moveTo(2,u),e.bezierCurveTo(s*.3,u+xt(-6,6),s*.6,u+xt(-6,6),s-2,u+xt(-4,4)),e.stroke()}e.restore()}}),Rv=()=>an(1024,1024,(i,e)=>{i.fillStyle="#d99a5c",i.fillRect(0,0,e,e);for(let t=-40;t<e+40;t+=13){i.beginPath();for(let n=0;n<=e;n+=16)i.lineTo(n,t+Math.sin(n/e*nt*4+t*.012)*16+Math.sin(n/e*nt*10+t*.05)*4);i.strokeStyle="rgba(120,60,25,.2)",i.lineWidth=5,i.stroke(),i.translate(0,4),i.strokeStyle="rgba(255,226,170,.28)",i.lineWidth=3,i.stroke(),i.translate(0,-4)}for(let t=0;t<9e3;t++)i.fillStyle=t%2?"rgba(255,240,205,.35)":"rgba(110,55,25,.25)",i.fillRect(xt(0,e),xt(0,e),1.6,1.6)}),Cv=i=>an(1024,1024,(e,t)=>{e.translate(t/2,t/2);let n=(r,a,o,l,c)=>{e.fillStyle=l;for(let h=0;h<r;h++)e.save(),e.rotate(h/r*nt*2),e.beginPath(),e.moveTo(0,-a),e.quadraticCurveTo(c,-(a+o)/2,0,-o),e.quadraticCurveTo(-c,-(a+o)/2,0,-a),e.fill(),e.restore()},s=(r,a)=>{e.fillStyle=a,e.beginPath(),e.arc(0,0,r,0,7),e.fill()};s(520,i[0]),s(496,i[2]),s(484,i[1]),n(32,392,476,i[3],42),n(32,404,462,i[0],26),s(384,i[2]),s(374,i[0]),n(16,150,366,i[4],96),n(16,170,340,i[1],62),n(16,190,300,i[2],28),s(152,i[3]),s(142,i[1]),n(12,40,136,i[2],40),s(46,i[0]),s(24,i[3]),e.setTransform(1,0,0,1,0,0),Qr(e,t,t,.1)}),go=an(512,768,(i,e,t)=>{i.clearRect(0,0,e,t),i.strokeStyle="#fff";let n=64;i.lineWidth=7;for(let s=0;s<=t;s+=n)for(let r=0;r<=e;r+=n)i.save(),i.translate(r,s),i.strokeRect(-17,-17,34,34),i.rotate(nt/4),i.strokeRect(-17,-17,34,34),i.restore();i.lineWidth=5,i.beginPath();for(let s=0;s<=t;s+=n)for(let r=0;r<=e;r+=n)i.moveTo(r+24,s),i.lineTo(r+n-24,s),i.moveTo(r,s+24),i.lineTo(r,s+n-24);i.stroke()});async function Tu(i){let e=new Nc({canvas:i,antialias:!0,powerPreference:"high-performance"}),t=Math.min(devicePixelRatio||1,2);e.setPixelRatio(t),e.shadowMap.enabled=!0,e.shadowMap.type=Zs,e.toneMapping=$a,e.toneMappingExposure=1.05;let n=new _s,s=new An(30,1,.5,120),r=new jr(e);n.environment=r.fromScene(new fo,.04).texture,n.environmentIntensity=.42;let a=new bt;n.add(a);let o=3.2,l=3.3,c=new Vr("#fff","#000",1),h=new js("#fff",2),u=new js("#fff",1),d=new As("#ffc070",20,9,1.7),p=new As("#7fb4ff",5,4.5,1.8);h.position.set(3.4,7.5,5.2),h.target.position.set(-.3,0,-.4),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.radius=5,h.shadow.bias=-4e-4,h.shadow.normalBias=.03,Object.assign(h.shadow.camera,{left:-5.4,right:5.4,top:5.4,bottom:-5.4,near:1,far:20}),u.position.set(-1.5,5,-7),d.position.set(.2,2.7,.1),p.position.set(-2.1,1.5,.75),n.add(c,h,h.target,u,d,p);let _=Tt("#444",{roughness:.92}),M=Tt("#333",{roughness:.9}),f=new In({roughness:.36,clearcoat:.3,clearcoatRoughness:.3}),m=Oc("#8c1f3c"),v=Tt("#4b2618",{roughness:.42}),R=[0,1,2].map(()=>Oc("#fff")),w=Tt("#fff",{roughness:.9}),L=new _n({color:"#ff2e74",toneMapped:!1}),E=new _n({color:"#00d5ff",toneMapped:!1}),g={r:{value:99},o:{value:vt(0,0,0)},g:{value:0}},A=[],O=(x,y)=>{let T={uP:{value:x.color.clone()},uB:{value:null},uW:g.r,uO:g.o,uG:g.g};x.userData.u=T,A.push(x),x.onBeforeCompile=I=>{Object.assign(I.uniforms,T),I.vertexShader=`varying vec3 vWp;
`+I.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 wq = vec4(transformed, 1.); 
#ifdef USE_INSTANCING
wq = instanceMatrix * wq;
#endif
vWp = (modelMatrix * wq).xyz;`),I.fragmentShader="varying vec3 vWp; uniform vec3 uP, uO; uniform float uW, uG;"+(y?"uniform sampler2D uB;":"")+`
`+I.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float wd = distance(vWp, uO), wk = smoothstep(uW - .06, uW + .06, wd);
${y?"if(uG > 0.) diffuseColor.rgb = mix(diffuseColor.rgb, texture2D(uB, vMapUv).rgb, wk);":"diffuseColor.rgb *= mix(vec3(1.), uP / max(diffuse, vec3(.001)), wk);"}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1., .66, .26) * exp(-pow((wd - uW) * 7., 2.)) * uG;`)},x.customProgramCacheKey=()=>y?"wf":"w"};[_,M,m,v,...R].forEach(x=>O(x)),O(f,!0);let P={a:{value:new ht},b:{value:new ht},c:{value:new ht},sun:{value:new ge(.6,.7)},sc:{value:new ht("#fff")},city:{value:new ht},lit:{value:1},star:{value:1},m:{value:null},t:{value:0}};{let x=new Or(Tv());x.anisotropy=4,P.m.value=x}let X=new ni({uniforms:P,vertexShader:"varying vec2 q; void main(){ vec4 w = modelMatrix * vec4(position, 1.); q = vec2((w.x + 1.95) / 4.6, uv.y); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec2 q; uniform vec3 a, b, c, sc, city; uniform vec2 sun; uniform float lit, star, t; uniform sampler2D m; void main(){ vec3 k = texture2D(m, q).rgb; vec3 s = q.y > .55 ? mix(b, a, smoothstep(.55, 1., q.y)) : mix(c, b, smoothstep(.2, .55, q.y)); s += vec3(1.) * k.b * star * (.7 + .3 * sin(t * 2. + q.x * 90. + q.y * 50.)); float d = length((q - sun) * vec2(3.1, 1.)); s = mix(s, sc, smoothstep(.075, .066, d)); s += sc * exp(-d * 6.) * .42; s = mix(s, mix(s, city, .9), k.r); s += vec3(1., .74, .36) * k.g * lit; gl_FragColor = vec4(s, 1.); 
#include <colorspace_fragment>
}`,side:sn}),Y={a:{value:new ht("#5a2a86")},b:{value:new ht("#1b0c33")},t:P.t},G=new nn(new wn(2,2),new ni({uniforms:Y,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 q; void main(){ q = uv; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`varying vec2 q; uniform vec3 a, b; uniform float t; void main(){ float d = length((q - vec2(.5 + .05 * sin(t * .21), .56 + .03 * cos(t * .17))) * vec2(1.1, 1.35)); float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.98, 78.23))) * 43758.5); vec3 s = mix(a * 1.12, b, smoothstep(.05, .74, d)); gl_FragColor = vec4(s + (n - .5) / 700., 1.); 
#include <colorspace_fragment>
}`}));G.frustumCulled=!1,G.renderOrder=-9,n.add(G),a.add(ut(6.9,.42,6.9,.1,M,0,-.24,0),ut(6.98,.07,6.98,.03,Ve,0,-.09,0));let j=qe(new Gn(6.4,.06,6.4),f,.1,-.02,.1);a.add(j),a.add(ut(6.7,l,.26,.05,_,0,l/2,-o-.06),ut(.26,l,6.7,.05,_,-o-.06,l/2,0));{let x=new Vn;x.moveTo(-.2,0),[[-.2,.1],[-.13,.1],[-.13,.21],[-.06,.21],[-.06,.33],[.06,.33],[.06,.21],[.13,.21],[.13,.1],[.2,.1],[.2,0]].forEach(pe=>x.lineTo(...pe));let y=new pi(x,{depth:.16,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2});y.translate(0,0,-.08);let T=13,I=new di(y,_,T*2),B=new hn;for(let pe=0;pe<T;pe++){let je=-3.05+pe*.508;B.position.set(je,l-.02,-o-.06),B.rotation.y=0,B.updateMatrix(),I.setMatrixAt(pe,B.matrix),B.position.set(-o-.06,l-.02,je),B.rotation.y=nt/2,B.updateMatrix(),I.setMatrixAt(pe+T,B.matrix)}I.castShadow=I.receiveShadow=!0,a.add(I);let C=new Vn;C.moveTo(-.1,0),C.lineTo(.1,0),C.lineTo(0,.17),C.closePath();let N=new ss(C),V=25,K=new di(N,wu,V*4),_e=0;for(let pe=0;pe<2;pe++)for(let je=0;je<V;je++){let ke=-2.98+je*.25;B.scale.set(1,pe?-1:1,1),B.position.set(ke+(pe?.125:0),l-.42+(pe?.19:0),-o+.076),B.rotation.set(0,0,0),B.updateMatrix(),K.setMatrixAt(_e++,B.matrix),B.position.set(-o+.076,l-.42+(pe?.19:0),ke+(pe?.125:0)),B.rotation.set(0,nt/2,0),B.updateMatrix(),K.setMatrixAt(_e++,B.matrix)}wu.side=sn,K.receiveShadow=!0,a.add(K)}a.add(ut(6.4,.035,.05,.01,Ve,0,l-.5,-o+.08),ut(6.4,.035,.05,.01,Ve,0,l-.17,-o+.08),ut(.05,.035,6.4,.01,Ve,-o+.08,l-.5,0),ut(.05,.035,6.4,.01,Ve,-o+.08,l-.17,0),ut(6.4,.17,.06,.02,v,0,.09,-o+.1),ut(.06,.17,6.4,.02,v,-o+.1,.09,0));let q=qn(ut(6.3,.03,.03,.012,L,0,l-.56,-o+.11),ut(.03,.03,6.3,.012,E,-o+.11,l-.56,0),ut(6.7,.03,.03,.012,L,0,0,3.42),ut(.03,.03,6.7,.012,E,3.42,0,0));a.add(q);let re=(x,y,T)=>{let I=new Vn;return I.moveTo(-x/2,0),I.lineTo(x/2,0),I.lineTo(x/2,y-T),I.quadraticCurveTo(x/2,y-T*.25,0,y),I.quadraticCurveTo(-x/2,y-T*.25,-x/2,y-T),I.closePath(),I},Z=(x,y,T)=>{let I=x.attributes.position,B=x.attributes.uv;for(let C=0;C<I.count;C++)B.setXY(C,I.getX(C)/y+.5,I.getY(C)/T);return x},ce=(x,y,T,I,B,C=.1)=>{let N=re(x+I*2,y+I*1.6,T+I),V=new Xs(re(x,y,T).getPoints(24).map(K=>new ge(K.x,K.y+I*.5)));return N.holes.push(V),qe(new pi(N,{depth:C,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:3,curveSegments:24}),B)},ie=qn(),ue=new Wn({map:pn(go),alphaTest:.5,side:sn,roughness:.4,metalness:.2}),Se=(x,y)=>{let T=qe(Z(new ss(re(1.05,1.42,.55),24),1.05,1.42),X,y,1.22,-o+.085,!1),I=qe(Z(new ss(re(1.05,1.42,.55),24),1.05,1.42),ue,y,1.22,-o+.13,!1),B=ce(1.05,1.42,.55,.06,Ve);B.position.set(y,1.19,-o+.07),x.add(T,I,B)};Se(ie,-1.3),Se(ie,2),a.add(ie);let Be=pn(an(256,384,(x,y,T)=>{x.drawImage(go,0,0,y,T),x.globalCompositeOperation="source-out",x.fillStyle="#fff",x.fillRect(0,0,y,T),x.globalCompositeOperation="destination-in";let I=x.createRadialGradient(y/2,T/2,20,y/2,T/2,T/2);I.addColorStop(0,"rgba(0,0,0,1)"),I.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=I,x.fillRect(0,0,y,T)})),pt=new _n({map:Be,transparent:!0,opacity:.2,blending:ki,depthWrite:!1});for(let x of[1.2,2.55]){let y=new nn(new wn(1.25,2),pt);y.rotation.set(-nt/2,0,-.35),y.position.set(x,.018,1.7),a.add(y)}let ae=new _n({transparent:!0,opacity:.1,blending:ki,depthWrite:!1,side:sn,map:pn(an(64,128,(x,y,T)=>{let I=x.createLinearGradient(0,0,0,T);I.addColorStop(0,"rgba(255,255,255,.95)"),I.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=I,x.fillRect(0,0,y,T),x.globalCompositeOperation="destination-in";let B=x.createLinearGradient(0,0,y,0);B.addColorStop(0,"rgba(0,0,0,0)"),B.addColorStop(.3,"#000"),B.addColorStop(.7,"#000"),B.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=B,x.fillRect(0,0,y,T)}))});{let x=[],y=[],T=[];for(let C of[-1.3,2])for(let N of[-.36,-.18,0,.18,.36]){let V=x.length/3;x.push(C+N,1.25,-3.05,C+N,2.55-Math.abs(N)*.7,-3.05,C+N+.85,.03,.1,C+N+.85,.03+1.15,.95),y.push(0,1,1,1,0,0,1,0),T.push(V,V+1,V+2,V+1,V+3,V+2)}let I=new tn;I.setAttribute("position",new St(x,3)),I.setAttribute("uv",new St(y,2)),I.setIndex(T);let B=new nn(I,ae);B.raycast=()=>{},a.add(B)}let Ne=(()=>{let y=new Float32Array(180);for(let B=0;B<60;B++)y.set([xt(-2.8,3),xt(.4,3),xt(-2.6,2.8)],B*3);let T=new tn;T.setAttribute("position",new Pn(y,3));let I=new Hs(T,new ys({map:xo,size:.06,color:"#ffe0a8",transparent:!0,opacity:.65,blending:ki,depthWrite:!1}));return I.raycast=()=>{},a.add(I),I})(),ze=(x,y,T,I)=>{let B=document.createElement("canvas");B.width=T,B.height=T*y/x;let C=pn(B),N=new _n({map:C,transparent:!0,toneMapped:!1,depthWrite:!1}),V=new nn(new wn(x,y),N);return V.userData.draw=K=>{let _e=B.getContext("2d");_e.clearRect(0,0,B.width,B.height),_e.textAlign="center",_e.textBaseline="middle",I(_e,B.width,B.height,K),C.needsUpdate=!0},V},rt=(x,y,T,I)=>{x.font=I+"px Lalezar";let B=Math.min(1,T/x.measureText(y).width);x.font=I*B+"px Lalezar"},Ie=ze(2.4,.3,1024,(x,y,T,I)=>{x.direction=/[؀-ۿ]/.test(I)?"rtl":"ltr",rt(x,I,y*.92,108),x.fillStyle="#2a1140",x.fillText(I,y/2,T*.55)});Ie.position.set(0,-.27,3.486),a.add(ut(2.5,.3,.04,.06,Ve,0,-.27,3.46),ut(.04,.24,3.1,.06,Ve,3.46,-.27,0));let $e=ze(3,.24,1024,(x,y,T)=>{x.font="700 56px Tajawal",x.fillStyle="#2a1140",x.fillText("OMAR • GAME DEVELOPER",y/2,T*.55)});$e.position.set(3.486,-.27,0),$e.rotation.y=nt/2,$e.userData.draw(""),a.add(Ie,$e);let Vt=new bt,it={},lt=.42,ot=5.2,de=qe(new wn(ot-.06,.2),w,lt,.17,-2.069,!1);de.receiveShadow=!0,Vt.add(ut(ot,.3,1.02,.07,v,lt,.17,-2.6),de,ut(ot,.02,1.04,.01,Ve,lt,.3,-2.6));for(let x=0;x<4;x++){let y=lt-ot/2+.65+x*1.3;Vt.add(ut(1.27,.24,1,.1,m,y,.43,-2.58)),Vt.add(ut(1.22,.62,.26,.12,m,y,.82,-2.96))}for(let x of[lt-ot/2+.12,lt+ot/2-.12])Vt.add(ut(.26,.5,.98,.11,m,x,.66,-2.6));[[-1.86,0,.22],[-.24,1,-.15],[1.06,2,.2],[2.62,0,-.24]].forEach(([x,y,T])=>{let I=ut(.44,.44,.17,.085,R[y],x,.77,-2.7);I.rotation.set(-.24,0,T);let B=qe(new La(.05,24),Ve,0,0,.088,!1);I.add(B),Vt.add(I)}),it.arab=Vt;{let x=new bt;x.add(ut(ot,.16,1.02,.05,v,lt,.22,-2.6),ut(ot+.02,.05,1.05,.02,Ve,lt,.315,-2.6));for(let C=0;C<6;C++)for(let N of[-2.18,-3])x.add(Mn([[0,0],[.05,.01],[.06,.05],[.03,.09],[.05,.15]],Ve,lt-ot/2+.15+C*(ot-.3)/5,0,N,16));let y=4,T=ot/y,I=re(T-.1,.74,.3),B=new pi(I,{depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:5,curveSegments:16});for(let C=0;C<y;C++){let N=lt-ot/2+T*(C+.5);x.add(ut(T-.02,.24,.98,.1,m,N,.44,-2.58),qe(B,m,N,.5,-3.04));let V=ce(T-.1,.74,.3,.05,Ve,.16);V.position.set(N,.46,-3.06),x.add(V,qe(new fn(.05,16,12),Ve,N,1.32,-2.97));for(let[K,_e]of[[-.3,.78],[0,.78],[.3,.78],[-.15,.98],[.15,.98]])x.add(qe(new fn(.022,10,8),Ve,N+K,_e,-2.845,!1))}for(let C of[-1,1]){let N=lt+C*(ot/2-.13),V=Bt(.15,.15,.96,m,N,.72,-2.58,32);V.rotation.x=nt/2;let K=Bt(.11,.11,.02,Ve,N,.72,-2.09,32);K.rotation.x=nt/2;let _e=qe(new wn(.1,.001),Ve);x.add(V,ut(.24,.3,.94,.04,m,N,.56,-2.58),K)}[[-1.86,1,.2],[1.06,0,-.2],[2.6,2,.15]].forEach(([C,N,V])=>{let K=ut(.42,.42,.17,.085,R[N],C,.77,-2.66);K.rotation.set(-.24,0,V),x.add(K)}),it.royal=x}{let x=new bt,y=18,T=new di(new Ws(.155,.42,8,18),m,y),I=new hn;for(let B=0;B<y;B++)I.position.set(lt-ot/2+.17+B*(ot-.34)/(y-1),.66,-2.98),I.updateMatrix(),T.setMatrixAt(B,I.matrix);T.castShadow=T.receiveShadow=!0,x.add(T,ut(ot-.1,.12,.84,.05,v,lt,.09,-2.62));for(let B=0;B<3;B++)x.add(ut(ot/3-.01,.42,1.06,.2,m,lt-ot/3+B*ot/3,.34,-2.6));for(let B of[-1,1])x.add(ut(.4,.62,1.08,.19,m,lt+B*(ot/2-.1),.42,-2.6));[[-1.9,0],[-.3,1],[1.08,2],[2.42,0]].forEach(([B,C])=>{let N=qe(new fn(.21,28,20),R[C],B,.75,-2.66);N.scale.set(1,1,.8),x.add(N)}),it.cloud=x}let Me=(x,y)=>{let T=qn(Bt(.43,.45,.3,m,0,.2,0),gi(.445,.022,Ve,0,.09,0),gi(.435,.022,Ve,0,.33,0),Bt(.42,.43,.06,R[2],0,.37,0));return T.position.set(x,0,y),T};a.add(Me(-1.62,1.75),Me(-2,0));let xe=new bt;xe.position.set(.15,.02,.1);let We=new In({color:"#f4ece2",roughness:.16,clearcoat:.8,map:pn(ip(["#f6efe6","#efe4d6","#8a6a55"]))}),we={marble:new bt};we.marble.add(Bt(.86,.86,.07,We,0,.5,0,72),gi(.862,.03,Ve,0,.5,0),Bt(.2,.5,.06,Ve,0,.03,0),Mn([[.2,.04],[.1,.1],[.08,.25],[.12,.38],[.36,.47]],Ve)),xe.add(Bt(.45,.45,.02,Ve,-.1,.55,.02),gi(.45,.018,Ve,-.1,.565,.02));let dt=qn(Mn([[0,0],[.13,0],[.15,.02],[.12,.06],[.15,.13],[.145,.2],[.09,.28],[.072,.34],[.1,.4],[.09,.42],[.05,.46],[.02,.5],[.022,.53],[0,.56]],Ve));{let x=qe(new Ys(new Ss([vt(.09,.27,0),vt(.17,.3,0),vt(.23,.38,0),vt(.31,.4,0)]),20,.024,10),Ve),y=qe(new Ys(new Ss([vt(-.08,.37,0),vt(-.2,.37,0),vt(-.22,.24,0),vt(-.13,.13,0)]),24,.016,10),wu);dt.add(x,y)}dt.position.set(-.28,.56,-.02),dt.rotation.y=-.5,xe.add(dt);let Qe=new In({color:"#fff8ec",roughness:.2,clearcoat:1,side:sn}),Ct=Tt("#a8662a",{roughness:.25}),Et=[[.06,.22],[.2,.04],[.06,-.2]].map(([x,y])=>{let T=qn(Mn([[0,0],[.035,0],[.045,.02],[.068,.1]],Qe),gi(.067,.005,Ve,0,.1,0),Bt(.055,.05,.005,Ct,0,.07,0));return T.position.set(x,.56,y),xe.add(T),T});{let x=qn(Mn([[0,0],[.1,0],[.06,.03],[.15,.07],[.19,.12]],Ve)),y=Tt("#5a2412",{roughness:.35}),T=new di(new Ws(.028,.045,4,10),y,22),I=new hn;for(let B=0;B<22;B++){let C=B*2.4,N=Math.sqrt(B/22)*.14;I.position.set(Math.cos(C)*N,.12+(.14-N)*.5,Math.sin(C)*N),I.rotation.set(xt(1,2),xt(0,6),xt(1,2)),I.updateMatrix(),T.setMatrixAt(B,I.matrix)}T.castShadow=!0,x.add(T),x.position.set(.55,.54,-.12),xe.add(x)}a.add(xe);{let x=new bt;x.add(Bt(.86,.86,.06,v,0,.505,0,8),Bt(.88,.88,.02,Ve,0,.528,0,8),Bt(.8,.8,.012,v,0,.535,0,8));let y=new Wn({map:pn(go,5,.5),alphaTest:.5,side:sn,color:"#e0ac4e",metalness:.8,roughness:.35}),T=qe(new fi(.76,.76,.4,8,1,!0),y,0,.27,0);x.add(T,Bt(.7,.7,.38,v,0,.26,0,8),Bt(.82,.84,.07,v,0,.035,0,8)),x.children.forEach(I=>{I.rotation.y=nt/8}),we.carved=x}let Pt=new _n({color:"#00d5ff",toneMapped:!1});{let x=new bt,y=Tt("#14122c",{roughness:.25,metalness:.4}),T=new In({roughness:.15,clearcoat:1,map:pn(an(512,512,(C,N)=>{let V=N/8;for(let K=0;K<8;K++)for(let _e=0;_e<8;_e++)C.fillStyle=(K+_e)%2?"#2a2358":"#f0e8ff",C.fillRect(K*V,_e*V,V,V)}))});x.add(ut(1.5,.1,1.5,.05,y,0,.48,0),ut(1.53,.02,1.53,.01,Pt,0,.45,0));let I=qe(new wn(1.36,1.36),T,0,.533,0,!1);I.receiveShadow=!0,I.rotation.x=-nt/2,x.add(I,Bt(.16,.3,.42,y,0,.22,0,6),Bt(.5,.54,.05,y,0,.03,0,6),gi(.5,.012,Pt,0,.06,0));let B=(C,N,V,K)=>x.add(Mn([[0,0],[.055,0],[.055,.015],[.03,.03],[.02,.09],[.035,.1],[.018,.11],[.034,.13],[.034,.15],[0,.17]],K,N,.534,V,20));[[-.6,-.6],[-.42,-.6],[-.6,-.42],[.6,-.6]].forEach(C=>B(1,...C,Ve)),[[.6,.6],[.42,.6],[.6,.42],[-.6,.6]].forEach(C=>B(1,...C,y)),x.rotation.y=.3,we.board=x}for(let x in we)we[x].position.copy(xe.position);let H=document.createElement("canvas");H.width=640,H.height=360;let Ue=H.getContext("2d"),Rt=pn(H),zt=new bt;zt.position.set(-o+.1,0,.85);let Ee=new _n({map:Rt,toneMapped:!1}),Wt=qe(new wn(2.32,1.305),Ee,.115,1.75,0,!1);Wt.rotation.y=nt/2,zt.add(ut(.1,1.44,2.46,.04,Tt("#0b0a12",{roughness:.25,metalness:.4}),.05,1.75,0),Wt,ut(.06,1.54,2.56,.04,Ve,.02,1.75,0),ut(.5,.46,2.7,.05,v,.27,.33,0),ut(.52,.03,2.74,.012,Ve,.27,.57,0));for(let x of[-.9,0,.9])zt.add(ut(.02,.34,.8,.02,v,.53,.33,x),ut(.03,.025,.3,.01,Ve,.55,.42,x));for(let x of[-1.2,1.2])zt.add(Bt(.025,.018,.12,Ve,.3,.06,x));a.add(zt);let tt=[],st=new bt;st.position.set(-o+.1,0,-1.62);{let x=qe(new ss(re(1.02,2.3,.5),24),M,.02,.42,0,!1);x.rotation.y=nt/2,x.receiveShadow=!0;let y=ce(1.02,2.3,.5,.055,Ve,.26);y.rotation.y=nt/2,y.position.set(0,.39,0),st.add(x,y),[.62,1.2,1.78].forEach((T,I)=>{st.add(ut(.3,.03,1,.01,v,.16,T,0),ut(.02,.035,1,.008,Ve,.31,T,0)),st.add(tr("#ffcf85",1.1,.14,T+.28,0,.3));let B=[3,2,1][I];for(let C=0;C<B;C++){let N=I===2?Ve:C%2?Tt("#d9dde6",{metalness:1,roughness:.2}):Ve,V=I===2?1.35:1,K=qn(Mn([[0,0],[.09,0],[.09,.04],[.03,.06],[.022,.13],[.05,.16],[.1,.22],[.115,.33],[.1,.33],[.08,.23],[0,.19]],N));for(let _e of[-1,1]){let pe=qe(new zi(.052,.011,8,24),N,0,.265,_e*.125);pe.rotation.y=nt/2,K.add(pe)}K.scale.setScalar(V),K.position.set(.17,T+.015,(C-(B-1)/2)*.33),st.add(K),tt.push(K)}})}a.add(st);let D="M492 -311Q420 -332 352 -332Q286 -332 228.5 -316.5Q171 -301 128 -272Q81 -240 55.5 -193.0Q30 -146 30 -86Q30 -13 63.5 47.0Q97 107 157 152Q175 165 177 166Q123 244 123 316Q123 392 177 449Q206 480 247.5 500.5Q289 521 339 527Q361 529 372 529Q405 529 438 522Q443 497 443 425Q443 393 441 377Q366 377 325 369Q255 356 255 324Q255 300 288 269Q302 255 333 235Q406 254 477 260L481 256Q481 217 476.5 159.0Q472 101 466 81Q423 78 371.5 69.0Q320 60 281 44Q233 25 204.0 -2.0Q175 -29 175 -64Q175 -109 225.0 -132.0Q275 -155 367 -155Q410 -155 472 -147Q478 -168 485.5 -225.5Q493 -283 492 -311Z",S=(()=>{let x=new Vn;for(let[,T,I]of D.matchAll(/([MLQ])([^MLQZ]+)/g)){let B=I.match(/-?[\d.]+/g).map(Number);if(T==="M")x.moveTo(...B);else if(T==="L")x.lineTo(...B);else for(let C=0;C<B.length;C+=4)x.quadraticCurveTo(...B.slice(C,C+4))}let y=new pi(x,{depth:190,bevelEnabled:!0,bevelSize:26,bevelThickness:40,bevelSegments:6,curveSegments:10});return y.translate(-262,358,-95),y.scale(.00108,.00108,.00108),y.computeVertexNormals(),y})(),J=new In({color:"#fff",roughness:.12,clearcoat:1}),fe=new In({color:"#120a24",roughness:.08,clearcoat:1}),le=[],ve=(x,y,T,I=.05)=>{let B=new _n({color:"#ffe2ae",toneMapped:!1}),C=qe(new fn(I,16,12),B,x,y,T,!1),N=tr("#ffbe6a",I*11,x,y,T,.42);return le.push([B,N]),[C,N]},Te=(x,y,T,I=Ve)=>Bt(.008,.008,5-T,I,x,T+(5-T)/2,y,8),te={},ee={rug:{},light:{},sofa:it,table:we,wall:{}},Ae=(x,y)=>{let T=Tt("#fff",{roughness:.96}),I=new bt,B;if(y){B=qe(new fi(1.95,1.95,.035,80),[Tt("#d9a441"),T,T],0,.03,0);let C=B.geometry.attributes.uv;B.geometry.rotateY(.6)}else{B=qe(new Gn(4.3,.035,2.95),T,0,.03,0);let C=new di(new Ws(.009,.1,2,5),Tt("#f3e3c4",{roughness:1}),118),N=new hn;for(let V=0;V<118;V++){let K=V%2?1:-1;N.position.set(K*2.2,.02,-1.44+(V>>1)*.0496),N.rotation.set(0,xt(-.25,.25),nt/2),N.updateMatrix(),C.setMatrixAt(V,N.matrix)}I.add(C)}return B.castShadow=!1,I.add(B),I.position.set(.2,0,.1),I.userData.dress=C=>{T.map&&T.map.dispose(),T.map=pn(x(C)),T.needsUpdate=!0},I};ee.rug.sadu=Ae(Sv),ee.rug.royal=Ae(bv),ee.rug.maze=Ae(wv);{let x=Ae(Cv,!0);x.children[0].geometry=new fi(1.95,1.95,.035,80),ee.rug.sun=x}{let x=ee.wall,y=.35,T=-o+.08;x.win=new bt,Se(x.win,y);{let I=new bt,B=ze(1.56,1.1,936,(C,N,V,K)=>{let _e=K.split(" "),pe=_e.length>1&&K.length>8,je=pe?[_e.slice(0,Math.ceil(_e.length/2)).join(" "),_e.slice(Math.ceil(_e.length/2)).join(" ")]:[K];C.direction=/[؀-ۿ]/.test(K)?"rtl":"ltr",je.forEach((ke,ft)=>{let Nt=V*(pe?ft?.7:.34:.52);rt(C,ke,N*.82,pe?240:270);let Ot=ft?"#00d5ff":"#ff3f86";C.lineJoin="round",C.shadowColor=Ot,C.strokeStyle=Ot,C.lineWidth=12;for(let Fn of[70,34,14])C.shadowBlur=Fn,C.strokeText(ke,N/2,Nt);C.shadowBlur=6,C.fillStyle="#fff",C.strokeStyle="#fff",C.lineWidth=1,C.fillText(ke,N/2,Nt)})});B.position.set(y,1.95,T+.1),I.add(ut(1.62,1.16,.05,.04,Tt("#17102c",{roughness:.3}),y,1.95,T+.03),ut(1.68,1.22,.03,.04,Ve,y,1.95,T+.01),B,tr("#ff3f86",2.6,y,2.05,T+.3,.3)),x.neon=I,I.userData.name=B}{let I=new bt,B=qe(S,Tt("#f4c25e",{metalness:.7,roughness:.3,emissive:"#8a5510",emissiveIntensity:.5}));B.scale.setScalar(.82),B.position.set(y,1.55,T+.16);let C=new Vn;for(let _e=0;_e<32;_e++){let pe=_e*nt/16,je=_e%2?.62:.72;C[_e?"lineTo":"moveTo"](Math.cos(pe)*je,Math.sin(pe)*je)}C.closePath();let N=qe(new pi(C,{depth:.03,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02}),Ve,y,1.95,T),V=Bt(.6,.6,.03,R[1],y,1.95,T+.055,64);V.rotation.x=nt/2;let K=qe(new zi(.6,.025,12,80),Ve,y,1.95,T+.07);I.add(N,V,K,B),x.medal=I}{let I=new bt,B=Tt("#fff",{roughness:.95}),C=qe(new wn(1.2,1.3,1,1),B,y,1.92,T+.05),N=Bt(.022,.022,1.42,Ve,y,2.6,T+.06,14);N.rotation.z=nt/2,I.add(C,N,qe(new fn(.045,16,12),Ve,y-.72,2.6,T+.06),qe(new fn(.045,16,12),Ve,y+.72,2.6,T+.06));for(let V=0;V<9;V++){let K=y-.54+V*.135;I.add(qe(new fn(.024,10,8),R[V%3],K,1.25,T+.06),Bt(.012,.026,.12,R[V%3],K,1.17,T+.06,10))}I.userData.dress=V=>{B.map&&B.map.dispose(),B.map=pn(an(768,832,(K,_e,pe)=>{K.fillStyle=V[1],K.fillRect(0,0,_e,pe),Kr(K,0,0,_e,150,V,8),Kr(K,0,160,_e,250,[V[4],V[0],V[2],V[3],V[1]],5),Kr(K,0,420,_e,250,[V[4],V[0],V[2],V[3],V[1]],5),Kr(K,0,682,_e,150,V,8),Qr(K,_e,pe)})),B.needsUpdate=!0},x.weave=I}}{let x=new bt,y=new Vn;y.absarc(0,0,.62,.5,nt*2-.5,!1),y.absarc(.24,0,.5,nt*2-.82,.82,!0);let T=qe(new pi(y,{depth:.09,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:4,curveSegments:40}),Ve,0,2.42,-.05);T.rotation.z=.5,x.add(T,Te(-.16,0,3));let I=new Vn;for(let C=0;C<10;C++){let N=C*nt/5+nt/2,V=C%2?.045:.11;I[C?"lineTo":"moveTo"](Math.cos(N)*V,Math.sin(N)*V)}I.closePath();let B=new pi(I,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012});[[.2,2.5,0,1.5],[.55,2.2,.3,1],[-.72,2.12,.35,1],[.62,2.75,-.35,1.1],[-.6,2.78,-.4,.9],[.05,1.98,-.3,.8]].forEach(([C,N,V,K])=>{let _e=qe(B,Ve,C,N,V);_e.scale.setScalar(K),x.add(_e,Te(C,V,N+.1*K),...ve(C,N-.17*K,V,.034))}),x.add(...ve(.05,2.44,.12,.06)),ee.light.moon=x}{let x=new bt;x.add(Te(0,0,2.95)),[[.78,2.42,12],[.46,2.72,7]].forEach(([y,T,I])=>{x.add(gi(y,.026,Ve,0,T,0));for(let B=0;B<I;B++){let C=B/I*nt*2,N=Math.cos(C)*y,V=Math.sin(C)*y;x.add(Bt(.026,.034,.09,Ve,N,T+.06,V,14),...ve(N,T+.14,V,.042))}for(let B=0;B<4;B++){let C=B*nt/2+.4,N=qe(new fi(.007,.007,1,6),Ve),V=vt(Math.cos(C)*y,T,Math.sin(C)*y),K=vt(0,3.02,0);N.position.copy(V).lerp(K,.5),N.scale.y=V.distanceTo(K),N.quaternion.setFromUnitVectors(vt(0,1,0),K.clone().sub(V).normalize()),x.add(N)}}),x.add(Mn([[0,0],[.05,.03],[.08,.1],[.04,.18],[.02,.3]],Ve,0,2.86,0)),ee.light.ring=x}{let x=new bt,y=pn(go,1,.5);[[0,2.15,0,1.15],[.72,2.52,.3,.85],[-.62,2.42,.42,.8],[.28,2.72,-.62,.72],[-.5,2.78,-.4,.66]].forEach(([T,I,B,C])=>{let N=new bt,V=new Wn({map:y,alphaTest:.45,metalness:1,roughness:.3,color:"#e0ac4e",side:sn});N.add(Mn([[.1,0],[.21,.12],[.22,.34],[.11,.48]],V,0,0,0,8),Mn([[.13,.46],[.06,.56],[.03,.6],[.03,.66],[0,.68]],Ve,0,0,0,8),Mn([[0,-.1],[.03,-.06],[.11,.02]],Ve,0,0,0,8),...ve(0,.24,0,.085)),N.scale.setScalar(C),N.position.set(T,I-.25,B),x.add(N,Te(T,B,I-.25+.66*C))}),ee.light.lantern=x}{let x=new bt,y=new In({color:"#fff3e2",roughness:.03,metalness:.1,clearcoat:1,emissive:"#ffbf80",emissiveIntensity:.32,flatShading:!0}),T=150,I=new di(new Ha(.05),y,T),B=new hn,C=0;[[.82,2.62,34],[.7,2.46,30],[.57,2.31,26],[.43,2.17,22],[.29,2.04,18],[.15,1.93,12],[.01,1.82,8]].forEach(([N,V,K])=>{for(let _e=0;_e<K&&C<T;_e++,C++){let pe=_e/K*nt*2+V;B.position.set(Math.cos(pe)*N,V,Math.sin(pe)*N),B.scale.set(1,1.75,1),B.rotation.y=pe,B.updateMatrix(),I.setMatrixAt(C,B.matrix)}}),x.add(I,gi(.84,.035,Ve,0,2.73,0),gi(.5,.02,Ve,0,2.78,0),Bt(.05,.09,.2,Ve,0,2.86,0),Te(0,0,2.9),...ve(0,2.5,0,.12));for(let N=0;N<8;N++){let V=N*nt/4;x.add(...ve(Math.cos(V)*.84,2.8,Math.sin(V)*.84,.035))}ee.light.crystal=x}let He=[],F=(x,y,T,I,B,C="#fff")=>{for(let N=0;N<y;N++){let V=new Ur(new Vs({map:xo,color:C,transparent:!0,opacity:0,depthWrite:!1}));x.add(V),He.push({o:V,t:N/y,y:T,s:I,op:B,dx:xt(-1,1)})}};F(Et[0],4,.12,.16,.16),F(Et[2],4,.12,.16,.16);{let x=new bt,y=v;x.add(ut(.62,.1,.62,.03,y,0,.06,0),ut(.5,.62,.5,.03,y,0,.42,0),ut(.6,.05,.6,.015,Ve,0,.75,0));for(let[T,I]of[[-.21,-.21],[.21,-.21],[.21,.21],[-.21,.21]])x.add(Mn([[.03,0],[.02,.1],[.04,.2],[.015,.3],[.03,.36],[0,.4]],Ve,T*1.15,.77,I*1.15,16));x.add(Mn([[0,0],[.12,.02],[.19,.12],[.2,.2],[.17,.2],[.1,.1]],Ve,0,.8,0)),x.add(qe(new fn(.1,16,10),new _n({color:"#ff6a24",toneMapped:!1}),0,.87,0,!1),tr("#ff7a30",.75,0,.95,0,.55));for(let T=0;T<4;T++){let I=qe(new wn(.36,.1),w,Math.sin(T*nt/2)*.252,.42,Math.cos(T*nt/2)*.252,!1);I.rotation.y=T*nt/2,x.add(I)}F(x,12,1,.5,.15,"#e9dcff"),x.scale.setScalar(1.12),te.oud=x}{let x=new bt;x.add(Mn([[0,0],[.2,0],[.29,.2],[.31,.42],[.27,.46],[.25,.4]],Ve),Bt(.24,.24,.02,Tt("#3a2418"),0,.41,0));let y=Tt("#8a5a34",{roughness:.95});for(let N=0;N<9;N++)x.add(Bt(.085-N*.003,.062,.13,y,Math.sin(N*.16)*.06,.46+N*.125,0,10));let T=new Vn;T.moveTo(0,0),T.quadraticCurveTo(.13,.45,0,1.05),T.quadraticCurveTo(-.13,.45,0,0);let I=new ss(T,14),B=Tt("#2f8f4e",{side:sn,roughness:.6}),C=Tt("#56b25a",{side:sn,roughness:.6});x.userData.leaf=[];for(let N=0;N<17;N++){let V=I.clone(),K=V.attributes.position,_e=N>10?.5:1;for(let je=0;je<K.count;je++){let ke=K.getY(je),ft=K.getX(je);K.setXYZ(je,ft,ke*.62*(2-_e)-ke*ke*.62*_e,ke*.84*_e+Math.abs(ft)*-.6)}V.computeVertexNormals();let pe=qe(V,N%2?B:C,.06,1.55,0);pe.rotation.y=N*2.4,x.add(pe),x.userData.leaf.push(pe)}te.palm=x}let se=document.createElement("canvas");se.width=256,se.height=224;let he=se.getContext("2d"),ye=pn(se);{let x=new bt,y=new Vn;[[0,0],[.72,0],[.72,.78],[.86,.92],[.8,.98],[.56,1.06],[.44,1.52],[.62,1.6],[.6,1.84],[0,1.84]].forEach((pe,je)=>y[je?"lineTo":"moveTo"](...pe));let T=Oc("#ff2e74",{roughness:.4}),I=qe(new pi(y,{depth:.66,bevelEnabled:!0,bevelSize:.02,bevelThickness:.03,bevelSegments:3}),T,0,0,-.33);x.add(I);let B=Tt("#12122e",{roughness:.35}),C=qe(new wn(.56,.46),new _n({map:ye,toneMapped:!1}),.53,1.29,0,!1);C.rotation.set(0,nt/2,0),C.rotation.order="YXZ",C.rotation.x=-.255;let N=ut(.62,.52,.02,.01,B,.515,1.287,0);N.rotation.copy(C.rotation),N.rotation.order="YXZ",x.add(N,C);let V=qe(new wn(.62,.19),new _n({toneMapped:!1,map:pn(an(512,160,(pe,je,ke)=>{pe.fillStyle="#ffd23c",pe.fillRect(0,0,je,ke),pe.fillStyle="#1a0d45",pe.font="118px Lalezar",pe.textAlign="center",pe.textBaseline="middle",pe.fillText("عمو عمر",je/2,ke/2+10)}))}),.645,1.72,0,!1);V.rotation.y=nt/2,x.add(V);let K=ut(.2,.02,.6,.01,B,.71,1.02,0);K.rotation.z=-.24,x.add(K,Bt(.012,.012,.12,Ve,.7,1.09,-.17,10),qe(new fn(.036,16,12),Tt("#ffd23c",{roughness:.25}),.7,1.16,-.17)),[["#00d5ff",0],["#3bdc6a",.1],["#ffd23c",.2]].forEach(([pe,je])=>x.add(Bt(.032,.032,.03,Tt(pe,{roughness:.3,emissive:pe,emissiveIntensity:.5}),.72,1.04,je,18))),x.add(tr("#6a7cff",1.1,.75,1.3,0,.28)),x.position.x=-.4;let _e=qn(x);te.arcade=_e}let be,Le=[],at;{let x=new bt,y=Tt("#5b3a24",{roughness:.75}),T=Tt("#3a2417",{roughness:.75}),I=Tt("#f1e2c6",{roughness:.8}),B=Tt("#f2b632",{roughness:.4}),C=(je,ke,ft,Nt,Ot,Fn,jn)=>{let _i=qe(new fn(1,28,20),je,Ot,Fn,jn);return _i.scale.set(ke,ft,Nt),_i};x.add(Mn([[0,0],[.24,0],[.25,.03],[.1,.07],[.035,.14],[.03,.7],[.06,.74],[.17,.8],[.18,.86],[0,.88]],Ve),Bt(.165,.165,.05,R[1],0,.89,0));let N=qn(C(I,.1,.23,.1,0,.27,0),C(y,.095,.21,.08,0,.29,-.045));N.rotation.x=.16;for(let je of[-1,1]){let ke=C(T,.04,.29,.085,je*.092,.22,-.05);ke.rotation.set(.2,0,je*-.07),N.add(ke,Bt(.02,.013,.09,B,je*.045,.035,.03,10),Bt(.03,.034,.06,I,je*.045,.09,.025,12));for(let ft=0;ft<3;ft++)N.add(ut(.02,.035,.02,.004,B,je*.045+(ft-1)*.016,0,.05))}let V=ut(.1,.3,.025,.012,T,0,-.06,-.13);V.rotation.x=.3,N.add(V);for(let je=0;je<12;je++){let ke=.17+(je/3|0)*.055,ft=(je%3-1)*.045+(je/3|0)%2*.018;N.add(C(T,.009,.016,.006,ft,ke,.1*Math.sqrt(Math.max(.05,1-((ke-.27)/.23)**2-(ft/.1)**2))))}let K=new bt,_e=Tt("#5e2414",{roughness:.4});K.position.set(0,.51,.015),K.rotation.order="YXZ",K.add(C(I,.07,.07,.07,0,.02,0),C(_e,.079,.076,.08,0,.04,-.004),gi(.074,.007,Ve,0,.012,0));for(let je of[-1,1])K.add(C(Ve,.024,.02,.012,je*.048,.045,.062));K.add(Bt(.012,.018,.03,Ve,0,.125,0,12));for(let je=0;je<5;je++){let ke=C(je%2?B:I,.007,.034,.007,(je-2)*.011,.155,0);ke.rotation.z=(2-je)*.2,K.add(ke)}let pe=qe(new Ys(new Ss([vt(0,.025,.06),vt(0,.025,.1),vt(0,-.012,.112)]),12,.016,10),Tt("#3a3540",{roughness:.3}));K.add(pe,C(B,.02,.018,.014,0,.026,.072)),N.add(K),N.position.y=.91,N.scale.setScalar(1.35),x.add(N),be={h:K,b:N,t:0,y:0},te.falcon=x}{let C=function(N,V,K,_e,pe,je,ke){let ft=qe(new Va(1,1),N,pe,je,ke);return ft.scale.set(V,K,_e),ft},x=new bt,y=new In({color:"#7fd8ff",transparent:!0,opacity:.2,roughness:.04,clearcoat:1,depthWrite:!1}),T=new _n({map:pn(an(8,128,(N,V,K)=>{let _e=N.createLinearGradient(0,0,0,K);_e.addColorStop(0,"#3fc4e8"),_e.addColorStop(1,"#0b3f86"),N.fillStyle=_e,N.fillRect(0,0,V,K)}))});x.add(ut(1.3,.56,.5,.05,v,0,.3,0),ut(1.34,.03,.54,.012,Ve,0,.59,0),ut(1.34,.03,.54,.012,Ve,0,.04,0),qe(new wn(1.2,.66),T,0,.94,-.2,!1),ut(1.22,.08,.42,.02,Tt("#e9cf9a",{roughness:1}),0,.64,0),ut(1.26,.05,.48,.015,Ve,0,1.3,0));let I=qe(new Gn(1.24,.68,.46),y,0,.94,0,!1);I.renderOrder=3,x.add(I,tr("#5fd8ff",1.9,0,1,.1,.22));let B=Tt("#2fae6a",{side:sn,roughness:.6});for(let N=0;N<9;N++){let V=xt(.16,.4),K=qe(new Ms(.022,V,6),N%3?B:Tt("#ff6f91"),-.54+N*.135,.68+V/2,xt(-.14,.04),!1);x.add(K)}x.add(C(Tt("#8a7a9a",{roughness:.9}),.13,.09,.1,.32,.7,.02),C(Tt("#6a5a86",{roughness:.9}),.09,.06,.08,.16,.69,.07)),["#ff8a2b","#ffd23c","#ff3f7d","#ffffff","#ff8a2b","#8a5bff"].forEach((N,V)=>{let K=new Wn({color:N,roughness:.35,emissive:N,emissiveIntensity:.25,side:sn}),_e=new bt,pe=qe(new fn(.065,16,12),K,0,0,0,!1);pe.scale.set(1.25,.8,.45);let je=qe(new Ms(.055,.09,3),K,-.105,0,0,!1);je.rotation.z=-nt/2,je.scale.z=.3,_e.add(pe,je);for(let ke of[-1,1])_e.add(qe(new fn(.009,8,6),fe,.04,.01,ke*.018,!1));_e.userData={s:xt(.35,.7)*(V%2?1:-1),p:xt(0,6),y:.78+V*.075},x.add(_e),Le.push(_e)}),te.tank=x}{let x=new bt,y=pn(go,1,.5);[[0,0,1.5,"#ffb25a"],[.36,.2,1,"#ff7a90"],[-.3,.26,.78,"#7fd0ff"]].forEach(([T,I,B,C])=>{let N=new bt,V=new Wn({map:y,alphaTest:.45,metalness:1,roughness:.3,color:"#e0ac4e",side:sn}),K=new _n({color:C,toneMapped:!1,transparent:!0,opacity:.8});N.add(Bt(.2,.22,.04,Ve,0,.02,0,8),qe(new fi(.17,.17,.42,8,1,!0),V,0,.26,0),Bt(.1,.1,.36,K,0,.25,0,8),Bt(.2,.2,.03,Ve,0,.48,0,8),Mn([[.18,.49],[.12,.58],[.04,.68],[.03,.72],[0,.73]],Ve,0,0,0,8),qe(new zi(.05,.009,8,24),Ve,0,.77,0),tr(C,1,0,.28,0,.4)),N.scale.setScalar(B),N.position.set(T,0,I),x.add(N)}),te.lamps=x}{let x=new bt,y=new In({color:"#f3e9dc",roughness:.2,clearcoat:.7,side:sn}),T=new In({color:"#4fc3e8",roughness:.05,clearcoat:1,transparent:!0,opacity:.85});x.add(Bt(.62,.66,.26,y,0,.13,0,8),Bt(.64,.64,.03,Ve,0,.26,0,8),Bt(.54,.54,.02,T,0,.275,0,8),Mn([[.1,.26],[.06,.34],[.05,.58],[.09,.64],[.3,.74],[.34,.8],[.31,.8],[.1,.7]],y),Bt(.29,.29,.015,T,0,.785,0,32),Mn([[.05,.7],[.03,.84],[.05,.9],[.12,.98],[.13,1.01],[.02,.96]],y));let I=90,B=new Float32Array(I*3),C=new tn;C.setAttribute("position",new Pn(B,3));let N=new Hs(C,new ys({map:xo,size:.055,color:"#d8f6ff",transparent:!0,opacity:.9,depthWrite:!1,blending:ki}));N.frustumCulled=!1,N.raycast=()=>{},x.add(N),at={n:I,p:B,q:C},te.fountain=x}te.oud.userData.r=.48,te.palm.userData.r=.45,te.arcade.userData.r=.6,te.falcon.userData.r=.36,te.tank.userData.r=.72,te.lamps.userData.r=.55,te.fountain.userData.r=.72;let me={oud:[-2.45,2.65,0],palm:[2.75,-1.3,0],arcade:[2.55,1.2,-.35],falcon:[-.35,2.65,.5],tank:[1.1,2.55,0],lamps:[2.65,0,.6],fountain:[2.35,2.4,0]},De={};for(let x in te){let y=new bt;y.add(te[x]),y.visible=!1,a.add(y),De[x]={w:y,on:!1,x:me[x][0],z:me[x][1],r:me[x][2],lift:0,s:0,sv:0}}for(let x in ee.light)ee.light[x].position.set(.15,.42,.1);for(let x in ee)for(let y in ee[x])ee[x][y].visible=!1,a.add(ee[x][y]);let Xe={crown(){let x=new bt,y=new fi(.15,.13,.1,40,1,!0);x.add(qe(y,Object.assign(Ve.clone(),{side:sn}),0,.05,0));for(let T=0;T<7;T++){let I=T/7*nt*2,B=qe(new Ms(.035,.1,4),Ve,Math.cos(I)*.145,.14,Math.sin(I)*.145);x.add(B,qe(new fn(.018,10,8),Tt(["#ff2e74","#00d5ff"][T%2],{roughness:.1}),Math.cos(I)*.145,.195,Math.sin(I)*.145))}return x},phones(){let x=Tt("#1a1a3a",{roughness:.3}),y=qe(new zi(.2,.024,10,40,nt),x,0,-.08,0),T=qn(y);for(let I of[-1,1]){let B=Bt(.08,.08,.07,Tt("#00d5ff",{roughness:.3}),I*.205,-.1,0,24);B.rotation.z=nt/2,T.add(B)}return T},bow(){let x=Oc("#ff2e74"),y=qn(qe(new fn(.035,14,10),x));for(let T of[-1,1]){let I=qe(new Ms(.075,.13,20),x,T*.075,0,0);I.rotation.z=T*nt/2,I.scale.z=.55,y.add(I)}return y},none(){return new bt},cap(){let x=Tt("#e23a3a",{roughness:.6}),y=qn(qe(new fn(.16,28,14,0,nt*2,0,nt/2),x)),T=Bt(.12,.12,.018,x,0,.005,.13,28);return T.scale.z=1.2,y.add(T),y}};Xe.ghutra=x=>{let y=new bt,T=pn(an(256,256,(V,K)=>{if(V.fillStyle="#fff",V.fillRect(0,0,K,K),x===!0){V.fillStyle="#c4141f";for(let _e=0;_e<8;_e++)for(let pe=0;pe<8;pe++)(_e+pe)%2&&(V.fillRect(_e*32+1,pe*32+1,30,30),ls(V,_e*32+32,pe*32+32,9,9))}}),5,2.5),I=Tt("#fff",{map:T,side:sn,roughness:.9}),B=Tt("#0f0d14",{roughness:.6});y.add(qe(new fn(.215,32,16,0,nt*2,0,nt/2),I,0,0,0),qe(new kr([[.215,.005],[.235,-.12],[.262,-.3],[.285,-.44]].map(V=>new ge(...V)),40,1.05,nt*2-2.1),I));let C=gi(.213,.02,B,0,.045,0),N=gi(.203,.02,B,0,.082,0);return y.add(C,N),y},Xe.shemagh=()=>Xe.ghutra(!0);function Ce(x){let y=Xe[x]();return y.position.set(.03,{phones:.86,bow:.98,ghutra:.86,shemagh:.86}[x]||.93,0),y.rotation.z=x==="bow"?-.3:/gh|sh/.test(x)?0:-.1,y}function Mt(x){let y=new bt,T=new bt,I=qe(S,new In({color:x.color,roughness:.3,clearcoat:.9,clearcoatRoughness:.2}));T.add(I);let B=[[-.055,.765],[.135,.765]].map(([N,V])=>{let K=new bt;K.position.set(N,V,.135);let _e=qe(new fn(.1,24,18),J);_e.scale.z=.55;let pe=qe(new fn(.05,18,14),fe,0,0,.045);pe.scale.z=.5;let je=qe(new fn(.014,8,6),new _n({color:"#fff"}),.018,.022,.07,!1);return pe.add(je),je.position.set(.018,.02,.045),K.add(_e,pe),T.add(K),{e:K,p:pe}}),C=Ce(x.hat||"none");return T.add(C),y.add(T),y.scale.setScalar(x.k||1),Object.assign(y.userData,{pal:y,b:T,body:I,h:C,eyes:B,o:x,blink:xt(1,4),hop:0,on:!1}),y.visible=!1,n.add(y),y}let Qt=[[-.9,.55,-2.42,.12],[1.72,.55,-2.42,-.35],[.42,.55,-2.42,-.08],[-1.62,.4,1.75,1.15],[-2,.4,0,1.2]],jt=[{id:"me",color:"#ffb40a",hat:"crown",k:1.06},{id:"a",color:"#ff3f7d",hat:"bow"},{id:"b",color:"#3aa0ff",hat:"phones"},{id:"c",color:"#33c26b",hat:"cap"},{id:"d",color:"#ff8a2b"}].map((x,y)=>{let T=Mt(x);return T.userData.seat=Qt[y],T}),U=[];{let x=C=>an(128,128,(N,V)=>{N.fillStyle="#fff",N.fillRect(0,0,V,V),N.fillStyle="#2a1140";let K=32,_e=64,pe=96;({1:[[_e,_e]],2:[[K,K],[pe,pe]],3:[[K,K],[_e,_e],[pe,pe]],4:[[K,K],[pe,pe],[K,pe],[pe,K]],5:[[K,K],[pe,pe],[K,pe],[pe,K],[_e,_e]],6:[[K,K],[K,_e],[K,pe],[pe,K],[pe,_e],[pe,pe]]})[C].forEach(ke=>{N.beginPath(),N.arc(...ke,13,0,7),N.fill()})}),y=()=>qe(new Gn(.6,.6,.6),[1,6,2,5,3,4].map(C=>Tt("#fff",{map:pn(x(C)),roughness:.3}))),T=C=>{let N=qn(ut(.9,.22,.22,.1,Tt(C,{roughness:.3})),ut(.22,.9,.22,.1,Tt(C,{roughness:.3})));return N.rotation.z=nt/4,qn(N)},I=C=>qe(new zi(.36,.12,18,44),Tt(C,{roughness:.3})),B=C=>Mn([[0,0],[.28,0],[.28,.07],[.16,.14],[.1,.45],[.17,.5],[.09,.54],[.17,.64],[.17,.74],[.09,.86],[0,.88]],Tt(C,{roughness:.3}));[[y(),-6.2,-1.4,-3.6],[T("#ff3f7d"),5.4,3.9,-6.4],[I("#29c7e8"),-5.4,5,1.2],[B("#f4ead8"),6.4,.4,-3.4],[I("#ffc928"),-7.2,-.6,-1.4],[y(),5.1,-1.7,3.6],[T("#33c26b"),-5.6,-1.2,5],[B("#8a5bff"),5.8,6.6,-2.2]].forEach(([C,N,V,K])=>{C.traverse(_e=>{_e.castShadow=_e.receiveShadow=!1}),C.position.set(N,V,K),C.userData.y=V,C.rotation.set(xt(0,3),xt(0,3),xt(0,3)),U.push(C),n.add(C)})}let W=0,oe=[],Fe=!0,et=Array.from({length:9},(x,y)=>({x:xt(120,520),y:xt(110,280),vx:xt(-3,3),vy:xt(-3,3),c:["#fff","#ffc928","#2f6bff","#e23a3a","#7a3cff","#ff8a2b","#1f9d57","#8a2430","#17121f"][y]})),Ze=(x,y,T,I,B,C="center")=>{Ue.font=I,Ue.fillStyle=B,Ue.textAlign=C,Ue.textBaseline="middle",Ue.fillText(x,y,T)},mt={ar:!0},Zt=(x,y)=>mt.ar?x:y;function Dn(x){if(Ue.direction=mt.ar?"rtl":"ltr",W===0){Ue.fillStyle="#5a2c14",Ue.fillRect(0,0,640,360);let y=Ue.createRadialGradient(320,200,30,320,200,330);y.addColorStop(0,"#1fa275"),y.addColorStop(1,"#0c5a44"),Ue.fillStyle=y,Ue.fillRect(50,84,540,240),Ue.fillStyle="#0a0a12";for(let[T,I]of[[56,90],[320,84],[584,90],[56,318],[320,324],[584,318]])Ue.beginPath(),Ue.arc(T,I,17,0,7),Ue.fill();for(let T of et)T.x+=T.vx,T.y+=T.vy,T.vx*=.992,T.vy*=.992,(T.x<66||T.x>574)&&(T.vx*=-1),(T.y<100||T.y>308)&&(T.vy*=-1),T.x=Xi(T.x,66,574),T.y=Xi(T.y,100,308),Ue.fillStyle="rgba(0,0,0,.3)",Ue.beginPath(),Ue.arc(T.x+4,T.y+5,12,0,7),Ue.fill(),Ue.fillStyle=T.c,Ue.beginPath(),Ue.arc(T.x,T.y,12,0,7),Ue.fill(),Ue.fillStyle="rgba(255,255,255,.75)",Ue.beginPath(),Ue.arc(T.x-4,T.y-4,3,0,7),Ue.fill();et.every(T=>Math.abs(T.vx)+Math.abs(T.vy)<.5)&&(et[0].vx=xt(-9,9),et[0].vy=xt(-7,7),et.slice(1).forEach(T=>{T.vx=xt(-4,4),T.vy=xt(-4,4)})),Ue.fillStyle="#1a0d2e",Ue.fillRect(0,0,640,60),Ze(Zt("بلياردو ع ع","Pool"),320,33,"34px Lalezar","#ffc928")}else if(W===1){Ue.fillStyle="#2a0f4a",Ue.fillRect(0,0,640,360),Ze(Zt("أكثر ألعابك فوز","Your top games"),320,42,"40px Lalezar","#ffc928");let y=Math.max(1,...oe.map(I=>I[1])),T=["#ffc928","#ff3f7d","#3aa0ff","#33c26b","#ff8a2b"];oe.length||Ze(Zt("افوز وتطلع هنا","Win and it shows here"),320,200,"700 30px Tajawal","#fff"),oe.slice(0,5).forEach(([I,B],C)=>{let N=92+C*52,V=(120+330*B/y)*Math.min(1,x%14/1.4),K=mt.ar?548:92;Ue.fillStyle=T[C],Ue.beginPath(),Ue.roundRect(mt.ar?K-V:K,N-19,V,38,10),Ue.fill(),Ze(String(C+1),mt.ar?584:56,N+2,"34px Lalezar","#fff"),Ue.lineJoin="round",Ue.lineWidth=6,Ue.strokeStyle="#2a0f4a",Ue.font="700 24px Tajawal",Ue.textAlign=mt.ar?"right":"left";let _e=`${I}  ${B}`,pe=mt.ar?K-14:K+14;Ue.strokeText(_e,pe,N+2),Ue.fillStyle="#fff",Ue.fillText(_e,pe,N+2)})}else{let y=Ue.createLinearGradient(0,0,0,360);y.addColorStop(0,"#1a0708"),y.addColorStop(1,"#5a1608"),Ue.fillStyle=y,Ue.fillRect(0,0,640,360),Ue.globalCompositeOperation="lighter";for(let T=0;T<46;T++){let I=(x*.55+T*.137)%1,B=320+Math.sin(T*7.3+x)*120*(1-I*.75)+Math.sin(T*3)*60*(1-I),C=312-I*230,N=54*(1-I),V=Ue.createRadialGradient(B,C,0,B,C,N+1);V.addColorStop(0,`rgba(255,${190-I*130|0},60,.42)`),V.addColorStop(1,"rgba(255,60,0,0)"),Ue.fillStyle=V,Ue.fillRect(B-N,C-N,N*2,N*2)}Ue.globalCompositeOperation="source-over",Ue.fillStyle="#2b0f08";for(let[T,I]of[[250,.12],[390,-.12]])Ue.save(),Ue.translate(T,322),Ue.rotate(I),Ue.beginPath(),Ue.roundRect(-110,-14,220,28,14),Ue.fill(),Ue.restore()}Rt.needsUpdate=!0}function Nn(x){he.fillStyle="#080822",he.fillRect(0,0,256,224),he.fillStyle="#fff";for(let T=0;T<26;T++)he.fillRect(T*73%256,(T*41+x*34*(1+T%3))%224,2,2);let y=128+Math.sin(x*1.3)*74;he.fillStyle="#ffd23c",he.beginPath(),he.moveTo(y,176),he.lineTo(y-15,204),he.lineTo(y+15,204),he.fill(),he.fillStyle="#00d5ff",he.fillRect(y-2,172-x*240%150,4,14);for(let T=0;T<3;T++)for(let I=0;I<6;I++){he.fillStyle=["#ff2e74","#7a3cff","#3bdc6a"][T];let B=30+I*34+Math.sin(x*2)*14,C=30+T*28;he.fillRect(B,C,20,8),he.fillRect(B+4,C-6,12,6),he.fillRect(B,C+8,5,5),he.fillRect(B+15,C+8,5,5)}ye.needsUpdate=!0}let At={look:"night",rug:"sadu",light:"ring",sofa:"arab",table:"marble",wall:"win",floor:"marble",time:"night",edge:"off",name:"مجلس عمر",me:{color:"#ffb40a",hat:"crown"},col:{}},on=At.col,Ri=1,qi=0,Is=7,Ls=!0,Ds=x=>new ht(x),_o=vt(0,0,0),ai=[],ea=(x,y=1,T)=>{if(T||ri)return x(1);ai.push({t:0,d:y,f:x})},b=(x,y)=>{let T=x.clone(),I=Ds(y);return B=>x.lerpColors(T,I,B)},k=(x,y,T)=>{let I=x[y];return B=>{x[y]=I+(T-I)*B}},ne=0;function $(x,y){if(A.forEach(T=>T.userData.u.uP.value.copy(T.color)),f.userData.u.uB.value=f.map,g.o.value.copy(x||_o),y||ri){g.r.value=99,g.g.value=0;return}g.r.value=0,g.g.value=1,ne=1}let Q=new Map,Pe={marble:()=>ip(os[At.look].floor),zellige:()=>Av(on.sadu),parquet:()=>Ev(on.wood),dunes:Rv},Je=()=>At.floor+({marble:At.look,zellige:on.sadu,parquet:on.wood}[At.floor]||"");function Re(){let x=Je(),y=Q.get(x);if(!y&&(y=pn(Pe[At.floor](),1.5,1.5),Q.set(x,y),Q.size>9)){let B=[...Q].find(([,C])=>C!==f.map&&C!==f.userData.u.uB.value&&C!==y);B[1].dispose(),Q.delete(B[0])}f.map=y;let T=At.floor==="dunes",I=At.floor==="parquet";f.roughness=T?1:I?.42:.34,f.clearcoat=T?0:I?.25:.45}function Oe(){_.color.set(on.wall),M.color.copy(Ds(on.wall)).multiplyScalar(.62),m.color.set(on.sofa),m.sheenColor.copy(m.color).lerp(Ds("#fff"),.25),v.color.set(on.wood),R.forEach((x,y)=>{x.color.set(on.pil[y]),x.sheenColor.set(on.pil[y]).lerp(Ds("#fff"),.4)})}let ct="";function gt(){let x=on.sadu.join();x!==ct&&(w.map&&w.map.dispose(),w.map=Mv(on.sadu,16,1),w.needsUpdate=!0,ct=x);for(let y of[ee.rug[At.rug],ee.wall[At.wall]])y&&y.userData.dress&&y.userData.k!==x&&(y.userData.dress(on.sadu),y.userData.k=x)}function Lt(x,y){At.time=x;let T=os[At.look],I={...Bc[x],...x==="night"?{...T.neon?yv:{},...T.bg?{bg:T.bg}:{}}:{}},B=[b(h.color,I.key),b(u.color,I.moon),b(c.color,I.hemi[0]),b(c.groundColor,I.hemi[1]),k(h,"intensity",I.keyI),k(u,"intensity",I.moonI),k(c,"intensity",I.hemi[2]),b(P.a.value,I.sky[0]),b(P.b.value,I.sky[1]),b(P.c.value,I.sky[2]),k(P.sun.value,"x",I.sun[0]),k(P.sun.value,"y",I.sun[1]),b(P.sc.value,I.sun[2]),b(P.city.value,I.city),k(P.lit,"value",I.lit),k(P.star,"value",I.star),b(Y.a.value,I.bg[0]),b(Y.b.value,I.bg[1]),b(ae.color,I.ray[0]),k(ae,"opacity",I.ray[1]),b(pt.color,I.ray[0]),k(pt,"opacity",x==="day"?.32:x==="night"?.2:.3),C=>{Is+=(I.lampI-Is)*C}];for(let C=ai.length;C--;)ai[C].k==="time"&&ai.splice(C,1);ea(C=>B.forEach(N=>N(C)),1.7,y),ai.length&&!y&&(ai[ai.length-1].k="time")}function Ke(x,y){At.edge=x;let T=mo[x];q.visible=!!T,T&&(L.color.set(T[0]),E.color.set(T[1]),Pt.color.set(T[1]),y||ta(vt(0,.2,3.2)))}function It(x,y){let T=os[x];At.look=x,$(null,y),Object.assign(on,{wall:T.wall,sofa:T.sofa,wood:T.wood,pil:[...T.pil],sadu:[...T.sadu]}),Oe(),gt(),Re(),ue.color.set(T.neon?"#3a3fd0":"#7a4a26"),Ke(T.edge,!0),Lt(T.time,y)}function ln(x,y){if(x==="me"){At.me.color=y;let T=jt[0].userData.body.material.color;ea(b(T,y),.5),mn(0);return}x!=="sadu"&&$({wall:vt(-3,1.6,-3),sofa:vt(.4,.5,-2.4),pil:vt(.4,.7,-2.7),wood:vt(0,.1,0)}[x]),on[x]=y,Oe(),x==="sadu"&&(gt(),At.floor==="zellige"&&($(),Re()),ta("rug")),x==="wood"&&At.floor==="parquet"&&Re()}function $t(x){At.floor=x,$(vt(.15,0,.1)),Re()}function qt(x){At.me.hat=x;let y=jt[0].userData;y.b.remove(y.h),y.h=Ce(x),y.b.add(y.h),mn(0)}function Sn(x,y){let T=jt[x].userData;T.body.material.color.set(y.color),T.b.remove(T.h),T.h=Ce(Xe[y.hat]?y.hat:"none"),T.b.add(T.h)}function Ye(x){At.name=x,Ie.userData.draw(x),ee.wall.neon.userData.name.userData.draw(x)}let mn=x=>{let y=jt[x].userData;jt[x].visible&&!y.walk&&(y.hop=1)},Dt=[];function Ci(x,y,T){let I=ee[x];for(let C in I)I[C].visible=C===y;At[x]=y,on.sadu&&gt();let B=I[y];for(let C=Dt.length;C--;)if(Dt[C].k===x){let N=Dt[C];N.o.position.y=N.y,N.o.scale.setScalar(1),Dt.splice(C,1)}!T&&!ri&&(Dt.push({o:B,t:0,y:B.position.y,k:x}),ta(x),x==="sofa"&&[0,1,2].forEach(mn))}let bn=[[.15,.1,.92],[-1.62,1.75,.47],[-2,0,.47]],ds=(x,y,T)=>{let I=te[x].userData.r;if(y<-3+I||y>3.32-I||T>3.32-I||T<-2.02+I*.8||y<-2.5+I&&T>-.7-I&&T<2.35+I*.3||bn.some(([B,C,N])=>Math.hypot(y-B,T-C)<N+I-.06))return!1;for(let B in De)if(B!==x&&De[B].on&&Math.hypot(y-De[B].x,T-De[B].z)<I+te[B].userData.r-.08)return!1;return!0},xi=(x,y,T)=>{if(ds(x,y,T))return[y,T];for(let I=.12;I<6.5;I+=.12)for(let B=0;B<28;B++){let C=B/28*nt*2,N=y+Math.cos(C)*I,V=T+Math.sin(C)*I;if(ds(x,N,V))return[N,V]}return null};function Pi(x,y,T){let I=De[x],B=y||[I.x,I.z,I.r],C=xi(x,B[0],B[1]);return C?(Object.assign(I,{x:C[0],z:C[1],r:B[2]??I.r,on:!0}),I.w.position.set(I.x,0,I.z),I.w.rotation.y=I.r,I.w.visible=!0,T||ri?I.s=1:(I.s=.01,I.sv=0,ta(vt(I.x,.5,I.z))),!0):!1}let kt=x=>{De[x].on=!1},Kt=qe(new Wa(.9,1,64),new _n({color:"#ffd27a",transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,toneMapped:!1}),0,.06,0,!1);Kt.rotation.x=-nt/2,Kt.renderOrder=9,Kt.raycast=()=>{},a.add(Kt);let Yn=()=>JSON.parse(JSON.stringify({...At,decor:Object.fromEntries(Object.entries(De).filter(([,x])=>x.on).map(([x,y])=>[x,[y.x,y.z,y.r]]))}));function Jt(x,y){At.look=os[x.look]?x.look:"night",$(null,y),Object.assign(on,os[At.look],x.col);for(let T of Object.keys(on))["wall","sofa","wood","pil","sadu"].includes(T)||delete on[T];At.floor=Pe[x.floor]?x.floor:"marble",Oe(),Re();for(let T in ee){let I=ee[T][x[T]]?x[T]:Object.keys(ee[T])[0];(y||At[T]!==I||!ee[T][I].visible)&&Ci(T,I,y)}gt(),Ke(x.edge in mo?x.edge:"off",!0),Lt(Bc[x.time]?x.time:"night",y);for(let T in De){let I=(x.decor||{})[T];I?(y||!De[T].on)&&Pi(T,I,y):kt(T)}x.me&&(At.me={color:x.me.color,hat:Xe[x.me.hat]?x.me.hat:"crown"},jt[0].userData.body.material.color.set(At.me.color),qt(At.me.hat)),ue.color.set(os[At.look].neon?"#3a3fd0":"#7a4a26")}let cn=70,Hn=new tn,Yi=new Float32Array(cn*3),ir=[];for(let x=0;x<cn;x++)ir.push(vt(0,0,0));Hn.setAttribute("position",new Pn(Yi,3));let Vc=new Hs(Hn,new ys({map:xo,size:.17,color:"#ffd27a",transparent:!0,opacity:0,blending:ki,depthWrite:!1}));Vc.frustumCulled=!1,n.add(Vc);let vo=9,dp={rug:vt(.2,.15,.1),light:vt(.15,2.7,.1),sofa:vt(.4,.9,-2.3),wall:vt(.35,1.9,-2.9),table:vt(.15,.8,.1),shelf:vt(-2.9,1.6,-1.6)};function ta(x){let y=dp[x]||x;for(let T=0;T<cn;T++){Yi.set([y.x,y.y,y.z],T*3);let I=x==="rug"?3.4:1.7;ir[T].set(xt(-I,I),xt(.6,3),xt(-I,I))}vo=0}let Eu={home:[.74,1.06,1,0,.95,-.15],rug:[.7,.74,.72,.2,.1,.1],floor:[.74,.7,.95,0,.2,.1],light:[.72,1.32,.56,.1,2.45,0],time:[.5,1.2,.74,.3,1.5,-1.4],edge:[.74,1.06,1,0,.95,-.15],decor:[.74,.86,.98,0,.5,.15],tv:[1.12,1.24,.47,-3,1.55,.85],shelf:[1.5,1.3,.42,-2.95,1.4,-1.6],sofa:[.34,1.17,.62,.4,.85,-2.4],table:[.7,1,.44,.15,.55,.1],wall:[.26,1.44,.47,.3,1.6,-3],look:[.78,1.1,.96,0,1.05,-.2],me:[.34,1.46,.34,-.9,1.2,-2.4]},Ru=20,Tn={a:1.9,p:.5,d:2.1,x:0,y:2,z:0},Hc={a:0,p:0,d:0,x:0,y:0,z:0},Un={a:.74,p:1.06,d:1,x:0,y:.95,z:-.15},na=[0,0],Ns=.95,Cu=x=>{let[y,T,I,B,C,N]=Eu[x];Un={a:y,p:T,d:I,x:B,y:C,z:N},Ns=.62,fs=0},fp=(x,y,T,I)=>{let B=2/T,C=B*I,N=1/(1+C+.48*C*C+.235*C*C*C),V=Tn[x]-y,K=(Hc[x]+B*V)*I;Hc[x]=(Hc[x]-B*K)*N,Tn[x]=y+(V+K)*N};function sr(){let x=i.clientWidth,y=i.clientHeight;if(!x||!y)return;e.setSize(x,y,!1),s.aspect=x/y;let T=Math.max(.3,1-(na[0]+na[1])/y),I=Math.tan(s.fov*nt/360);Ru=Math.max(7.9/(2*I*s.aspect),7.7/(2*I*T)),s.setViewOffset(x,y,0,(na[1]-na[0])/2,x,y),s.updateProjectionMatrix()}let Pu=new ResizeObserver(sr);Pu.observe(i);let ji=new Map,yo=0,Mo=0,fs=0,ia=0,Ht=null,So=new Ja,Zi={fn:()=>{}},Iu=new Qn(vt(0,1,0),0),rr=vt(0,0,0),Wc=x=>{let y=i.getBoundingClientRect();So.setFromCamera(new ge((x.clientX-y.left)/y.width*2-1,1-(x.clientY-y.top)/y.height*2),s)},pp=(x,y)=>{for(;x&&!y.includes(x);)x=x.parent;return x};function Lu(x){let y=So.intersectObjects(x,!0).find(T=>!T.object.isSprite&&!T.object.isPoints);return y&&[pp(y.object,x),y.point]}let Du=()=>[...jt.filter(x=>x.visible),zt,st,xe,...Object.keys(ee).map(x=>ee[x][At[x]]),...Object.values(De).filter(x=>x.on).map(x=>x.w)];i.addEventListener("pointerdown",x=>{if(i.setPointerCapture(x.pointerId),ji.set(x.pointerId,[x.clientX,x.clientY]),yo=0,fs=0,ia=0,ji.size>1){Ht&&Nu();return}if(Ls){Wc(x);let y=Lu(Du()),T=y&&Object.keys(De).find(I=>De[I].w===y[0]);T&&So.ray.intersectPlane(Iu,rr)&&(Ht={k:T,ox:De[T].x-rr.x,oz:De[T].z-rr.z,x:De[T].x,z:De[T].z,live:!1})}}),i.addEventListener("pointermove",x=>{let y=ji.get(x.pointerId);if(!y)return;let T=x.clientX-y[0],I=x.clientY-y[1];if(y[0]=x.clientX,y[1]=x.clientY,yo+=Math.abs(T)+Math.abs(I),ji.size>1){let[B,C]=[...ji.values()],N=Math.hypot(B[0]-C[0],B[1]-C[1]);Mo&&(Un.d=Xi(Un.d*Mo/N,.3,1.25)),Mo=N;return}if(Ht){if(yo<9)return;if(Ht.live||(Ht.live=!0,Zi.fn("grab",Ht.k)),Wc(x),So.ray.intersectPlane(Iu,rr)){let B=te[Ht.k].userData.r;Ht.x=Xi(rr.x+Ht.ox,-3+B,3.3-B),Ht.z=Xi(rr.z+Ht.oz,-2+B*.8,3.3-B)}return}Ns=.13,Un.a-=T*.0066,fs=fs*.5-T*.0033,Un.p=Xi(Un.p-I*.0048,.4,1.42)});function Nu(){let x=Ht;if(Ht=null,!x.live)return;let y=xi(x.k,x.x,x.z);y&&(De[x.k].x=y[0],De[x.k].z=y[1]),Zi.fn("drop",x.k)}let Uu=x=>{if(ji.delete(x.pointerId)){if(Mo=0,Ht&&Ht.live)return Nu();Ht=null,x.type==="pointerup"&&yo<9&&!ji.size&&mp(x)}};i.addEventListener("pointerup",Uu),i.addEventListener("pointercancel",Uu),i.addEventListener("wheel",x=>{x.preventDefault(),Ns=.25,Un.d=Xi(Un.d*(1+x.deltaY*.0011),.3,1.25),ia=0},{passive:!1});function mp(x){Wc(x);let y=Lu(Du());if(!y)return;let[T,I]=y;_o.copy(I);let B=jt.indexOf(T);if(B>=0)return Zi.fn("pal",B);if(T===zt)return Zi.fn("tv");if(T===st)return Zi.fn("shelf");if(T===xe)return Zi.fn("pour");for(let N in ee)if(ee[N][At[N]]===T)return Zi.fn(N);let C=Object.keys(De).find(N=>De[N].w===T);C&&(Ls&&(De[C].r+=nt/4,De[C].sv=3),Zi.fn("decor",C))}function gp(x,y=0){let T=jt[x],I=T.userData,[B,C,N,V]=I.seat,K=vt(3.9,0,3.6),_e=x===0?[vt(3,0,2.9),vt(-1.1,0,1.55),vt(-1.45,0,-.9)]:x===1?[vt(3,0,2.9),vt(2.75,0,-.9)]:x===2?[vt(2.9,0,2.9),vt(2.6,0,-.9),vt(1.1,0,-1.35)]:x===3?[vt(2.4,0,2.7),vt(-.6,0,2.5)]:[vt(2.2,0,2.5),vt(-.9,0,2.1),vt(-1.1,0,.9)],pe=[K,..._e,vt(B,C,N)];I.walk={pts:pe,i:0,t:-y},I.r=V,T.position.copy(K),ri&&(I.walk=null,T.position.set(B,C,N),T.rotation.y=V),T.visible=!0,I.on=!0}let xp=x=>{let y=jt[x].userData;y.on&&(y.on=!1,y.out=0)},bo=performance.now(),Fu=0,wo=0,To=0,Ou=0,sa=()=>{},Us=9,ar=!0,Bu=!1,ra=vt(0,0,0);function zu(x){Fu+=x;let y=Fu;ia+=x;let T=!1;P.t.value=y,!ji.size&&Math.abs(fs)>4e-4&&(Un.a+=fs*x*60,fs*=Math.pow(.92,x*60)),Un.a=Xi(Un.a,-.05,1.6),ji.size===0&&Ns<.6&&Math.abs(fs)<.001&&(Ns+=(.6-Ns)*Math.min(1,x*1.5));let I=ri||ia<5||Ls==="hold"?0:Math.sin((ia-5)*.22)*.07;for(let C in Tn)fp(C,C==="a"?Un.a+I:Un[C],Ns,x);let B=Ru*Tn.d;s.position.set(Tn.x+Math.sin(Tn.a)*Math.sin(Tn.p)*B,Tn.y+Math.cos(Tn.p)*B,Tn.z+Math.cos(Tn.a)*Math.sin(Tn.p)*B),s.lookAt(Tn.x,Tn.y,Tn.z);for(let C=ai.length;C--;){let N=ai[C];N.t=Math.min(1,N.t+x/N.d),N.f(N.t*N.t*(3-2*N.t)),N.t===1&&ai.splice(C,1)}ne&&(g.r.value+=x*(4+g.r.value*1.7),g.r.value>6&&(g.g.value=Math.max(0,g.g.value-x*2.2)),(g.g.value===0||g.r.value>14)&&(ne=0,g.r.value=99,g.g.value=0)),qi+=(Ri-qi)*(1-Math.exp(-x*4)),d.intensity=Is*qi;for(let[C,N]of le)C.color.setRGB(.25+qi*.95,.2+qi*.72,.16+qi*.42),N.material.opacity=.42*qi;{let C=ee.light[At.light];C.rotation.y=ri?0:At.light==="crystal"?y*.12:Math.sin(y*.5)*(At.light==="moon"?.22:.03)}for(let C=Dt.length;C--;){T=!0;let N=Dt[C];N.t+=x/.85;let V=Math.min(1,N.t),K=Math.max(.001,tp(V));N.k==="light"?N.o.position.y=N.y+(1-tp(V))*2.2:N.k==="rug"?N.o.scale.set(po(V),1,po(V)):N.k==="sofa"||N.k==="table"?N.o.scale.set(1,.25+K*.75,1):N.o.scale.set(1,.4+K*.6,1),V===1&&(N.o.position.y=N.y,N.o.scale.setScalar(1),Dt.splice(C,1))}for(let C in De){let N=De[C];if(!N.w.visible)continue;let V=Ht&&Ht.live&&Ht.k===C,K=1-Math.exp(-x*(V?22:11));N.w.position.x+=((V?Ht.x:N.x)-N.w.position.x)*K,N.w.position.z+=((V?Ht.z:N.z)-N.w.position.z)*K,N.lift+=((V?.2:0)-N.lift)*(1-Math.exp(-x*14)),N.w.position.y=N.lift;let _e=N.r-N.w.rotation.y;N.w.rotation.y+=_e*(1-Math.exp(-x*9)),N.on?(N.sv+=((1-N.s)*190-N.sv*15)*x,N.s+=N.sv*x):(N.s-=x*5,N.s<=.02&&(N.w.visible=!1));let pe=Math.max(.001,N.s);N.w.scale.set(2-pe>0&&N.on&&pe>.8?2-pe:pe,pe,2-pe>0&&N.on&&pe>.8?2-pe:pe),(V||Math.abs(N.sv)>.02||Math.abs(_e)>.01||!N.on)&&(T=!0)}{let C=Ht&&Ht.live,N=Kt.material;if(N.opacity+=((C?.95:0)-N.opacity)*Math.min(1,x*12),Kt.visible=N.opacity>.02,C){let V=De[Ht.k].w.position;Kt.position.x=V.x,Kt.position.z=V.z,Kt.scale.setScalar(te[Ht.k].userData.r*1.12),N.color.set(ds(Ht.k,Ht.x,Ht.z)?"#3dff9a":"#ff4f6a")}}if(vo<1.5){vo+=x;for(let C=0;C<cn;C++)ir[C].y-=3.2*x,Yi[C*3]+=ir[C].x*x,Yi[C*3+1]=Math.max(.05,Yi[C*3+1]+ir[C].y*x),Yi[C*3+2]+=ir[C].z*x;Hn.attributes.position.needsUpdate=!0,Vc.material.opacity=Math.max(0,1-vo/1.5)}for(let C of He){C.t=(C.t+x*(C.s>.3?.16:.3))%1;let N=C.t,V=C.s>.3?1.5:.34;C.o.position.set(Math.sin(N*5+C.dx*3)*V*.09,C.y+N*V,Math.cos(N*4+C.dx)*V*.07),C.o.scale.setScalar(C.s*(.4+N*1.3)),C.o.material.opacity=ri?0:C.op*Math.sin(N*nt)}if(ri||(U.forEach((C,N)=>{C.position.y=C.userData.y+Math.sin(y*.6+N*1.7)*.28,C.rotation.x+=x*.16,C.rotation.y+=x*.22}),Ne.position.set(Math.sin(y*.13)*.3,Math.sin(y*.19)*.18,Math.cos(y*.11)*.3),Ne.material.opacity=.5+Math.sin(y*.8)*.15),tt[tt.length-1].rotation.y=ri?0:y*.7,De.palm.w.visible&&te.palm.userData.leaf.forEach((C,N)=>{C.rotation.z=Math.sin(y*.9+N)*.03}),De.falcon.w.visible&&(be.t-=x,be.t<0&&(be.t=xt(.8,2.8),be.y=xt(-1.1,1.1)),be.h.rotation.y+=(be.y-be.h.rotation.y)*(1-Math.exp(-x*13)),be.b.scale.y=1.35*(1+Math.sin(y*2.2)*.012)),De.tank.w.visible)for(let C of Le){let N=C.userData,V=y*N.s+N.p;C.position.set(Math.sin(V)*.48,N.y+Math.sin(V*2.3)*.025,Math.cos(V*1.7)*.09),C.rotation.y=(Math.cos(V)*N.s>0?0:nt)+Math.sin(y*9+N.p)*.16}if(De.fountain.w.visible){for(let C=0;C<at.n;C++){let N=C<50,V=(y*(N?1:.85)+C*.618)%1,K=C*2.4,_e=N?.3:.24;N?at.p.set([Math.cos(K)*V*_e,1+V*1.15-V*V*1.42,Math.sin(K)*V*_e],C*3):at.p.set([Math.cos(K)*(.33+V*.1),.8-V*V*.52,Math.sin(K)*(.33+V*.1)],C*3)}at.q.attributes.position.needsUpdate=!0}if(Us<2.6){T=!0,Us+=x;let C=Us<.6?po(Us/.6):Us>2?1-po((Us-2)/.6):1;dt.position.set(-.28+C*.12,.56+C*.3,-.02+C*.12),dt.rotation.z=-C*.75}jt.forEach((C,N)=>{if(!C.visible)return;let V=C.userData,K=V.walk;if(K){if(T=!0,K.t+=x*2.2,K.t>=0&&(K.t>=1&&(K.t=0,K.i++,K.i>=K.pts.length-1?(V.walk=null,V.sq=0,C.position.copy(K.pts[K.pts.length-1]),sa("sit",N)):sa("hop",N)),V.walk)){let Nt=K.pts[K.i],Ot=K.pts[K.i+1],Fn=Math.max(1,Math.round(Nt.distanceTo(Ot)/1.5)),jn=K.t;if(C.position.lerpVectors(Nt,Ot,jn),K.i<K.pts.length-2){for(let _i in De)if(De[_i].on){let gn=De[_i],oi=C.position.x-gn.x,Fs=C.position.z-gn.z,Zn=Math.hypot(oi,Fs)||.01,Jn=te[_i].userData.r+.32;Zn<Jn&&(C.position.x=gn.x+oi/Zn*Jn,C.position.z=gn.z+Fs/Zn*Jn)}}C.position.y+=Math.abs(Math.sin(jn*nt*Fn))*(.42+(Ot.y>Nt.y?.35:0)),C.rotation.y=Math.atan2(Ot.x-Nt.x,Ot.z-Nt.z),K.t-=x*2.2*(1-1/Fn)}}else if(V.out!=null)T=!0,V.out+=x*2,C.scale.setScalar(Math.max(.001,(V.o.k||1)*(1-po(Math.min(1,V.out))))),V.out>=1&&(V.out=null,C.visible=!1,C.scale.setScalar(V.o.k||1));else{let Nt=V.r-C.rotation.y;if(Nt=Math.atan2(Math.sin(Nt),Math.cos(Nt)),C.rotation.y+=Nt*(1-Math.exp(-x*6)),V.sq<1){T=!0,V.sq=Math.min(1,V.sq+x*2.4);let Ot=Math.sin(V.sq*nt*2.5)*(1-V.sq)*.22;V.b.scale.set(1+Ot,1-Ot,1+Ot)}else{let Ot=ri?0:Math.sin(y*2+N*1.3)*.012;V.b.scale.set(1-Ot,1+Ot,1-Ot)}V.hop>0?(T=!0,V.hop=Math.max(0,V.hop-x*1.7),V.b.position.y=Math.abs(Math.sin(V.hop*nt*2))*.32*V.hop,V.b.rotation.y=Math.sin(V.hop*nt)*.5):V.b.rotation.z=ri?0:Math.sin(y*1.1+N*2)*.035}V.blink-=x,V.blink<0&&(V.blink=xt(2,5));let _e=V.blink<.13?.12:1;ra.copy(Ht&&Ht.live?De[Ht.k].w.position:s.position),Ht&&Ht.live&&(ra.y=.8),C.worldToLocal(ra);let pe=Ht&&Ht.live?4:14,je=Xi(ra.x/pe,-1,1)*.045,ke=Xi((ra.y-.8)/pe,-1,1)*.035,ft=1-Math.exp(-x*7);for(let{e:Nt,p:Ot}of V.eyes)Nt.scale.y=_e,Ot.position.x+=(je-Ot.position.x)*ft,Ot.position.y+=(ke-Ot.position.y)*ft}),wo++,wo%4===0&&Dn(y),De.arcade.w.visible&&wo%5===0&&Nn(y),p.color.set(["#5fe0b0","#b08cff","#ff9a4a"][W]),p.intensity=4.5+(W===2?Math.sin(y*9)*.8:0),(T||wo%12===0)&&(e.shadowMap.needsUpdate=!0)}function Xc(x){if(!ar||Bu)return;requestAnimationFrame(Xc);let y=(x-bo)/1e3,T=Math.max(0,Math.min(.05,y));bo=x,zu(T),e.render(n,s),sa("frame"),++Ou>40&&y<.5&&(To=To*.95+y*.05,To>.024&&t>1&&Ou%45===0&&(t=Math.max(1,t-.25),e.setPixelRatio(t),sr(),To=.016))}let ku=()=>{let x=!document.hidden;x&&!ar?(ar=!0,bo=performance.now(),requestAnimationFrame(Xc)):x||(ar=!1)};document.addEventListener("visibilitychange",ku),e.shadowMap.autoUpdate=!1;let Ao={look:"night",rug:"sadu",light:"ring",sofa:"arab",table:"marble",wall:"win",floor:"marble",time:"night",edge:"off",col:{},decor:{oud:me.oud},me:{color:"#ffb40a",hat:"crown"}};Jt(Ao,!0),Ye(At.name),sr();function Gu(x,y,T=8,I=1.05){e.setPixelRatio(1),e.setSize(x,y,!1),s.clearViewOffset(),s.aspect=x/y,s.updateProjectionMatrix();let B=Math.tan(s.fov*nt/360),C=Math.max(T/(2*B*s.aspect),T*.82/(2*B)),N=Eu.home;s.position.set(Math.sin(N[0])*Math.sin(N[1])*C,I+Math.cos(N[1])*C,-.15+Math.cos(N[0])*Math.sin(N[1])*C),s.lookAt(0,I,-.15),e.shadowMap.needsUpdate=!0,e.render(n,s);let V=an(x,y,K=>K.drawImage(i,0,0,x,y));return e.setPixelRatio(t),sr(),V}async function _p(x=()=>{}){Dn(0);let y={},T=ke=>ke.toDataURL("image/webp",.88),I=()=>new Promise(ke=>setTimeout(ke)),B=new _s,C=new An(26,1.25,.1,60);B.environment=n.environment,B.environmentIntensity=.6;let N=new js("#fff",3);N.position.set(3,6,5),B.add(N,new Vr("#fff","#5a3a6a",1.4));let V=os.night.sadu;for(let ke in ee.rug)ee.rug[ke].userData.dress(V);ee.wall.weave.userData.dress(V),te.falcon.updateMatrixWorld();let K=[];for(let ke in ee)for(let ft in ee[ke])K.push([ke,ft,ee[ke][ft]]);for(let ke in te)K.push(["decor",ke,te[ke]]);for(let ke of["crown","ghutra","shemagh","cap","phones","bow","none"]){let ft=Mt({color:"#ffb40a",hat:ke});ft.visible=!0,K.push(["hat",ke,ft,!0])}let _e=0,pe=200,je=160;for(let[ke,ft,Nt,Ot]of K){e.setPixelRatio(1),e.setSize(pe,je,!1);let Fn=Nt.visible,jn=Nt.parent,_i=Nt.position.clone();Nt.visible=!0,B.add(Nt),Nt.position.set(0,0,0),ft==="arcade"&&Nn(1);let gn=new ui;Nt.updateMatrixWorld(!0),Nt.traverse(or=>{or.isMesh&&!(ke==="light"&&or.geometry.parameters&&or.geometry.parameters.height>1.5)&&gn.expandByObject(or)});let oi=gn.getCenter(vt(0,0,0)),Fs=gn.getSize(vt(0,0,0));ke==="light"&&(oi.y=2.42,Fs.set(1.7,1.1,1.7));let Zn,Jn;ke==="rug"?(Zn=7.2,Jn=[.1,1,.75]):ke==="sofa"?(oi.x-=1.2,Zn=6.2,Jn=[.42,.4,.8]):ke==="wall"?(Zn=4.6,Jn=[.12,.05,1]):ke==="hat"?(oi.y=.82,Zn=2.5,Jn=[.3,.14,1]):ke==="table"?(Zn=4.2,Jn=[.6,.55,.7]):(Zn=Math.max(Fs.x/1.15,Fs.y,Fs.z)*(ke==="decor"?2.75:2.3),Jn=[.6,.36,.78]),C.position.set(oi.x+Zn*Jn[0],oi.y+Zn*Jn[1],oi.z+Zn*Jn[2]),C.lookAt(oi),B.background=Ds({rug:"#5c2a6e",light:"#2b1245",decor:"#8a3a62",sofa:"#2f5a6e",table:"#7a4a2a",wall:"#3a2050",hat:"#4b3aa0"}[ke]),e.render(B,C),y[ke+"."+ft]=T(an(pe,je,or=>or.drawImage(i,0,0,pe,je))),Ot?B.remove(Nt):jn.add(Nt),Nt.position.copy(_i),Nt.visible=Fn,x(++_e/(K.length+5)),_e%3===0&&await I()}for(let ke in os)It(ke,!0),d.intensity=Is,y["look."+ke]=T(Gu(250,200,6.4,.84)),x(++_e/(K.length+5)),await I();Jt(Ao,!0);for(let ke in Pe){At.floor=ke;let ft=pn(Pe[ke]());y["floor."+ke]=T(an(pe,je,Nt=>Nt.drawImage(ft.image,0,0,640,512,0,0,pe,je))),ft.dispose(),await I()}At.floor=Ao.floor;for(let ke in Bc){let ft=Bc[ke],Nt=ke==="night"?"#0d0620":ft.city;y["time."+ke]=T(an(pe,je,(Ot,Fn,jn)=>{let _i=Ot.createLinearGradient(0,0,0,jn);if(ft.sky.forEach((gn,oi)=>_i.addColorStop([0,.55,.9][oi],gn)),Ot.fillStyle=_i,Ot.fillRect(0,0,Fn,jn),Ot.fillStyle=ft.sun[2],Ot.beginPath(),Ot.arc(Fn*ft.sun[0],jn*(1-ft.sun[1])*.95+8,17,0,7),Ot.fill(),ke==="night"){Ot.fillStyle="#fff";for(let gn=0;gn<24;gn++)Ot.fillRect(gn*53%Fn,gn*31%90,2,2)}Ot.fillStyle=Nt;for(let gn=0;gn<11;gn++)Ot.fillRect(gn*19,jn-26-gn*37%41,17,80)}))}for(let ke in mo)y["edge."+ke]=T(an(pe,je,(ft,Nt,Ot)=>{ft.fillStyle="#1a1030",ft.fillRect(0,0,Nt,Ot),(mo[ke]||["#4a3a5e","#4a3a5e"]).forEach((Fn,jn)=>{ft.strokeStyle=Fn,ft.shadowColor=Fn,ft.shadowBlur=mo[ke]?22:0,ft.lineWidth=8,ft.lineCap="round",ft.beginPath(),jn?(ft.moveTo(Nt/2,34),ft.lineTo(Nt-24,60),ft.lineTo(Nt-24,130)):(ft.moveTo(Nt/2,34),ft.lineTo(24,60),ft.lineTo(24,130)),ft.stroke()})}));return e.setPixelRatio(t),sr(),e.compile(n,s),y}return{thumbs:_p,look:It,put:Ci,view:Cu,enter:gp,leave:xp,burst:ta,hit:Zi,pals:jt,now:At,L:mt,cam:s,canvas:i,color:ln,floor:$t,time:Lt,edge:Ke,hat:qt,guest:Sn,name:Ye,place:Pi,away:kt,dst:De,state:Yn,load:Jt,hop:mn,FIRST:Ao,edit(x){Ls=x},start(){bo=performance.now(),ri&&Object.assign(Tn,Un),requestAnimationFrame(Xc)},on:x=>{sa=x},pad(x,y){na=[x,y],sr()},lamp(x){return Ri=x??+!Ri,Ri},tv(){return W=(W+1)%3,W===1&&!Fe&&(W=2),Cu("tv"),W},rows(x){Fe=!!x,oe=x||[],!Fe&&W===1&&(W=0)},cups(x){tt.forEach((y,T)=>{y.visible=T<x})},pour(){Us=0},head(x,y){return y.set(0,1.24,0),jt[x].localToWorld(y),y.project(s),y},at(x,y){return y.copy(De[x].w.position),y.y=.5,y.project(s),y},shot:Gu,skip(){Object.assign(Tn,Un)},sim(x){for(let y=0;y<x*30;y++)zu(1/30);e.shadowMap.needsUpdate=!0,e.render(n,s),sa("frame")},stop(){ar=!1},ready(){e.compile(n,s)},dispose(){Bu=!0,ar=!1,Pu.disconnect(),document.removeEventListener("visibilitychange",ku),n.traverse(x=>{x.geometry&&x.geometry.dispose(),[].concat(x.material||[]).forEach(y=>{y.map&&y.map.dispose(),y.dispose()})}),Q.forEach(x=>x.dispose()),n.environment&&n.environment.dispose(),r.dispose(),e.dispose(),e.forceContextLoss()}}}var sp=`#mj{--ink:#fff6e8;--pan:#26103c;--pan2:#3a1a56;--sun:#ffc928;--on:#2a1140;--dis:Lalezar,Tajawal,sans-serif;position:fixed;inset:0;z-index:9200;background:#1b0c33;color:var(--ink);font:500 16px/1.5 Tajawal,sans-serif;overflow:hidden;overscroll-behavior:none;user-select:none;-webkit-user-select:none;color-scheme:dark;text-align:start}
#mj *{box-sizing:border-box;min-width:0}
#mj button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;margin:0;letter-spacing:0;text-transform:none;box-shadow:none;min-height:0}
#mj :is(button,label):focus-visible{outline:3px solid #fff;outline-offset:2px}
#mj [hidden]{display:none!important}
#mj svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#mj-stage{position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block;cursor:grab}
#mj-stage:active{cursor:grabbing}
#mj-shade{position:absolute;inset:0 0 auto;height:150px;background:linear-gradient(#170a2cb8,#170a2c00);pointer-events:none}
#mj>header{position:absolute;inset:env(safe-area-inset-top) 0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;pointer-events:none;background:none;margin:0}
#mj h1{margin:0;font:400 clamp(28px,8vw,46px)/1.15 var(--dis);color:var(--ink);text-shadow:0 2px 18px #1b0c33;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#mj-purse{display:flex;align-items:center;gap:8px;background:var(--pan);border-radius:99px;padding:6px 8px;padding-inline-start:8px;font:400 22px/1.2 var(--dis);font-variant-numeric:tabular-nums;white-space:nowrap;flex:none;direction:ltr}
#mj-purse span{padding-inline-start:8px}
#mj-purse i{width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#ffe89a 0 18%,#f3b52c 20% 62%,#c98512 64%);flex:none}
#mj.vis #mj-purse{display:none}
#mj-side{position:absolute;inset-inline-end:16px;top:calc(68px + env(safe-area-inset-top));display:flex;gap:7px}
#mj-side button{width:44px;height:44px;border-radius:15px;background:var(--pan);display:grid;place-items:center;transition:transform .15s,background .2s;padding:0}
#mj-side button:active{transform:scale(.9)}
#mj-side button[aria-pressed=true]{background:var(--sun);color:var(--on)}
#mj .say{position:absolute;left:0;top:0;pointer-events:none;will-change:transform;text-align:center}
#mj .say b{display:inline-block;background:var(--pan);border-radius:99px;padding:1px 11px;font-weight:700;font-size:13px;white-space:nowrap}
#mj .say span{display:block;width:max-content;max-width:210px;background:#fff;color:#2a1140;border-radius:18px;padding:7px 14px;font-weight:700;font-size:15px;line-height:1.35;margin:0 auto 5px;transform-origin:50% 100%;animation:mjpop .32s cubic-bezier(.3,1.5,.5,1)}
@keyframes mjpop{from{transform:scale(.3);opacity:0}}
#mj-dock{position:absolute;inset:auto 0 0;margin:auto;max-width:900px;background:var(--pan);border-radius:28px 28px 0 0;padding:12px 0 calc(12px + env(safe-area-inset-bottom));transition:transform .5s cubic-bezier(.2,.9,.25,1);will-change:transform}
#mj-dock.off{transform:translateY(calc(100% + 60px))}
#mj-top{display:flex;gap:8px;padding:0 12px;align-items:center}
#mj-hide{flex:none;width:44px;height:44px;border-radius:14px!important;background:var(--pan2)!important;display:grid;place-items:center;padding:0}
#mj-tabs{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;flex:1;scroll-behavior:smooth;-webkit-mask:linear-gradient(90deg,#0000,#000 14px calc(100% - 14px),#0000);mask:linear-gradient(90deg,#0000,#000 14px calc(100% - 14px),#0000);padding:0 10px}
#mj #mj-tabs button{flex:1 0 auto;min-height:44px;padding:0 13px;border-radius:14px;font-weight:700;transition:background .2s,color .2s}
#mj #mj-tabs [aria-selected=true]{background:var(--sun);color:var(--on)}
#mj-body{height:136px;margin-top:10px;overflow:hidden}
#mj .row{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding:4px 14px;height:100%;align-items:stretch;overscroll-behavior-x:contain;margin:0}
#mj .row::-webkit-scrollbar,#mj-tabs::-webkit-scrollbar,#mj-talk::-webkit-scrollbar,#mj-parts::-webkit-scrollbar{display:none}
#mj .row h2{writing-mode:vertical-rl;margin:0;font:700 14px/1.2 Tajawal;color:#d9c2ec;display:grid;place-items:center;flex:none}
#mj[dir=ltr] .row h2{transform:rotate(180deg)}
#mj .card{flex:0 0 122px;border-radius:20px;overflow:hidden;background:var(--pan2);padding:0;text-align:start;transition:box-shadow .2s,transform .18s cubic-bezier(.3,1.6,.5,1);display:flex;flex-direction:column}
#mj .card:active{transform:scale(.94)}
#mj .card[aria-pressed=true]{box-shadow:0 0 0 3px var(--sun)}
#mj .card i{display:block;width:100%;height:78px;background-size:1000% 500%;background-color:var(--pan2);flex:none}
#mj .card div{padding:4px 11px 0;line-height:1.2}
#mj .card b{display:block;font:400 17px/1.25 var(--dis);white-space:nowrap}
#mj .card small{font-size:14px;font-weight:700;color:#ffdf8a;font-variant-numeric:tabular-nums}
#mj .act{flex:0 0 104px;display:grid;place-content:center;justify-items:center;gap:6px;border-radius:20px;background:var(--pan2);font:400 17px/1.2 var(--dis)}
#mj .act svg{width:32px;height:32px;color:var(--sun)}
#mj-col{display:flex;flex-direction:column;height:100%;gap:8px}
#mj-parts{display:flex;gap:6px;padding:0 14px;overflow-x:auto;scrollbar-width:none;flex:none}
#mj #mj-parts button{min-height:44px;padding:0 15px;border-radius:99px;background:var(--pan2);font-weight:700;flex:none}
#mj #mj-parts [aria-pressed=true]{background:#fff;color:var(--on)}
#mj-col .row{align-items:center;height:auto;flex:1;padding-block:0}
#mj .sw{flex:none;width:58px;height:58px;border-radius:50%;border:4px solid var(--pan);box-shadow:0 0 0 2px #ffffff55;padding:0;margin:0;position:relative;overflow:hidden;transition:transform .2s cubic-bezier(.3,1.8,.5,1),box-shadow .2s;cursor:pointer}
#mj .sw:active{transform:scale(.86)}
#mj .sw[aria-pressed=true]{box-shadow:0 0 0 4px var(--sun);transform:scale(1.06)}
#mj .sw input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
#mj .sw:focus-within{outline:3px solid #fff;outline-offset:4px}
#mj-nm{flex:0 0 220px;display:grid;align-content:center;gap:8px}
#mj-nm label{font-weight:700;font-size:15px}
#mj-nm input{width:100%;min-height:52px;border-radius:16px;border:0;background:#fff;color:#2a1140;font:400 24px/1 var(--dis);padding:4px 16px;margin:0}
#mj-nm input:focus-visible{outline:3px solid var(--sun)}
#mj-low{position:absolute;inset:auto 0 calc(var(--dk,240px) + 14px);display:flex;gap:10px;align-items:center;padding:0 16px;max-width:900px;margin:auto;transition:transform .5s cubic-bezier(.2,.9,.25,1);pointer-events:none}
#mj-low>*{pointer-events:auto}
#mj #mj-inv,#mj #mj-open,#mj .mj-y{background:var(--sun);color:var(--on);font:400 20px/1.2 var(--dis);border-radius:18px;min-height:50px;padding:4px 20px;box-shadow:0 4px 0 #b8860b;flex:none}
#mj .mj-y:disabled{background:#5a4470;color:#e5d6f3;box-shadow:none;cursor:default}
#mj .mj-n{background:var(--pan2);color:var(--ink);font:400 18px/1.2 var(--dis);border-radius:16px;min-height:48px;padding:4px 16px;flex:none}
#mj-talk{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:3px 0}
#mj #mj-talk button{flex:none;background:#fff;color:#2a1140;border-radius:99px;min-height:44px;padding:0 16px;font-weight:700;font-size:15px}
#mj #mj-talk button:active{transform:scale(.94)}
#mj #mj-open{position:absolute;inset-inline-end:16px;bottom:calc(20px + env(safe-area-inset-bottom));transition:transform .5s cubic-bezier(.2,.9,.25,1),opacity .3s}
#mj #mj-open.off{transform:translateY(120px);opacity:0;pointer-events:none}
#mj.wide #mj-low{transform:translateY(calc(var(--dk,240px) - 6px));padding-inline-end:176px}
#mj.vis #mj-low{bottom:calc(20px + env(safe-area-inset-bottom))}
#mj-try{position:absolute;left:50%;translate:-50% 0;bottom:calc(var(--dk,240px) + 12px);width:min(560px,calc(100vw - 20px));display:flex;align-items:center;gap:8px;background:#fff;color:#2a1140;border-radius:24px;padding:9px;z-index:3;animation:mjpop .3s cubic-bezier(.3,1.4,.5,1)}
#mj-try span{flex:1;font:400 18px/1.2 var(--dis);padding-inline-start:9px}
#mj #mj-try .mj-n{background:#efe6f7;color:#2a1140}
#mj #mj-try .mj-y{font-size:18px;padding:4px 14px}
#mj-msg{position:absolute;left:50%;top:calc(124px + env(safe-area-inset-top));translate:-50% 0;background:#fff;color:#2a1140;border-radius:18px;padding:10px 20px;font-weight:700;pointer-events:none;animation:mjpop .3s;width:max-content;max-width:84vw;text-align:center;z-index:4}
#mj-load{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:14px;background:#1b0c33;z-index:6;transition:opacity .6s;text-align:center;padding:20px}
#mj-load.off{opacity:0;pointer-events:none}
#mj-load b{font:400 36px/1.1 var(--dis)}
#mj-load div{width:200px;height:8px;border-radius:9px;background:#3a1a56;overflow:hidden}
#mj-load i{display:block;height:100%;width:8%;background:var(--sun);transition:width 1.2s cubic-bezier(.1,.7,.3,1)}
#mj-sheet{position:absolute;inset:0;background:#120722c9;z-index:7;display:grid;place-items:end center}
#mj-sheet>div{width:min(520px,100%);max-height:82%;overflow:auto;background:var(--pan);border-radius:28px 28px 0 0;padding:16px 16px calc(20px + env(safe-area-inset-bottom));display:grid;gap:10px;justify-items:stretch;align-content:start;animation:mjup .3s cubic-bezier(.2,.9,.3,1)}
@keyframes mjup{from{transform:translateY(60px);opacity:0}}
#mj-sheet header{display:flex;align-items:center;justify-content:space-between;padding:0;position:static;background:none;margin:0}
#mj-sheet h2{margin:0;font:400 28px/1.2 var(--dis);color:var(--ink)}
#mj .mj-xx{width:44px;height:44px;border-radius:14px;background:var(--pan2);font-size:18px}
#mj-sheet p{margin:0;font-weight:700;text-align:center;padding:8px}
#mj-sheet img{width:min(100%,360px);max-height:56vh;object-fit:contain;border-radius:22px;display:block;margin:auto}
#mj .fr{display:flex;align-items:center;gap:10px;background:var(--pan2);border-radius:20px;padding:9px 11px}
#mj .fr>div{flex:1}
#mj .fr b{display:block;font:400 19px/1.25 var(--dis);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#mj .fr small{font-size:14px;color:#dcc7ee;font-weight:500}
#mj .fa{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font-size:25px;flex:none;background:var(--pan);position:relative;overflow:visible}
#mj .fa img{width:46px;height:46px;border-radius:50%;object-fit:cover}
#mj .fa.on:after{content:"";position:absolute;inset-inline-end:0;bottom:0;width:13px;height:13px;border-radius:50%;background:#33d17a;border:3px solid var(--pan2)}
#mj .fr .mj-y{min-height:46px;font-size:17px;padding:4px 14px;box-shadow:none;border-radius:14px}
#mj .fr .mj-n{min-height:46px;font-size:17px;padding:4px 12px;background:#54307a;border-radius:14px}
@media(min-width:760px){#mj .card{flex-basis:136px}#mj .sw{width:64px;height:64px}#mj-sheet{place-items:center}#mj-sheet>div{border-radius:28px}}
@media(max-height:560px){#mj-body{height:112px}#mj .card i{height:54px}#mj-side{top:12px;inset-inline-end:200px}#mj h1{max-width:34vw}#mj-msg{top:70px}}
@media(prefers-reduced-motion:reduce){#mj *{animation:none!important;transition:none!important}}
html.calm #mj *{animation:none!important}
`;var cs={look:{night:["ليلة الرياض","Riyadh night",0],sand:["بيت الطين","Clay house",0],palace:["القصر","The palace",0],sea:["بيت البحر","Sea house",0],game:["نيون","Neon",0]},sofa:{arab:["جلسة عربية","Arabic seating",0],cloud:["غيمة","Cloud",45e3],royal:["ملكي","Royal",12e4]},table:{marble:["رخام","Marble",0],carved:["خشب محفور","Carved wood",18e3],board:["شطرنج","Chess",36e3]},rug:{sadu:["سدو","Sadu",0],maze:["المتاهة","The maze",15e3],sun:["الشمس","The sun",24e3],royal:["ملكي","Royal",45e3]},floor:{marble:["رخام","Marble",0],parquet:["باركيه","Parquet",15e3],dunes:["رمل النفود","Desert sand",24e3],zellige:["زليج","Zellige",36e3]},light:{ring:["حلقات ذهب","Gold rings",0],lantern:["فوانيس","Lanterns",18e3],moon:["هلال ونجوم","Moon and stars",6e4],crystal:["كريستال","Crystal",15e4]},time:{dawn:["الفجر","Dawn",0],day:["الظهر","Noon",0],sunset:["المغرب","Sunset",0],night:["الليل","Night",0]},edge:{off:["بدون","None",0],candy:["وردي وأزرق","Pink and blue",0],gold:["ذهبي","Gold",0],mint:["نعناعي","Mint",0]},wall:{win:["مشربية","Window",0],weave:["نسيج سدو","Sadu weaving",15e3],medal:["ختم ع","Gold seal",45e3],neon:["اسمك نيون","Your neon name",75e3]},decor:{oud:["مبخرة","Oud burner",0],palm:["نخلة","Palm",12e3],lamps:["فوانيس أرض","Floor lanterns",15e3],fountain:["نافورة","Fountain",45e3],tank:["حوض سمك","Aquarium",6e4],arcade:["جهاز آركيد","Arcade",75e3],falcon:["صقر","Falcon",9e4]},hat:{crown:["تاج","Crown",0],ghutra:["غترة","Ghutra",0],shemagh:["شماغ","Shemagh",0],cap:["كاب","Cap",0],phones:["سماعات","Headphones",0],bow:["فيونكة","Bow",0],none:["بدون","None",0]}},rp=Object.keys(cs).flatMap(i=>Object.keys(cs[i]).map(e=>i+"."+e)),zc=10,ap={look:["الستايل","Style"],color:["الألوان","Colours"],decor:["الديكور","Decor"],seat:["الجلسة","Seating"],floor:["الأرض","Floor"],light:["الإضاءة","Lighting"],wall:["الجدار والاسم","Wall and name"],me:["شخصيتك","Your look"]},op={sofa:["الكنب","Sofa"],table:["الطاولة","Table"],rug:["السجاد","Rugs"],floor:["البلاط","Tiles"],light:["الثريا","Lamp"],time:["الوقت","Time"],edge:["الحواف","Edges"],hat:["الراس","Head"]},lp={wall:["الجدار","Walls"],sofa:["الكنب","Sofa"],pil:["المخدات","Cushions"],sadu:["النقشة","Pattern"],wood:["الخشب","Wood"]},Au=[["نوّرت المجلس","Glad you came"],["الله، ايش الفخامة!","Wow, so fancy!"],["فين القهوة؟","Where is the coffee?"],["يلا نلعب؟","Shall we play?"],["ههههههه","Hahaha"],["المجلس مرة حلو","I love this place"],["أنا أكسبكم كلكم","I can beat you all"],["كفو!","Nice one!"],["أبغى زي هذي","I want one like this"],["مين يبغى يخسر اليوم؟","Who wants to lose today?"],["تقهووا","Have some coffee"],["تصبحوا على خير","Good night"]],cp=35,Ei="0123456789abcdefghijklmnopqrstuvwxyz",Gc=["look","rug","light","sofa","table","wall","floor","time","edge"],hs=i=>Object.keys(cs[i]),Lv=/^[0-9a-f]{6}$/,hp=i=>Math.max(0,Math.min(1295,i)).toString(36).padStart(2,"0"),up=(i,e)=>{let t=i.col,n=s=>/^#[0-9a-f]{6}$/i.test(s)?s.slice(1).toLowerCase():"888888";return"1"+Gc.map(s=>Ei[Math.max(0,hs(s).indexOf(i[s]))]).join("")+n(t.wall)+n(t.sofa)+n(t.wood)+t.pil.map(n).join("")+Ei[Math.max(0,nr.sadu.findIndex(s=>s.join()===t.sadu.join()))]+n(i.me.color)+Ei[Math.max(0,hs("hat").indexOf(i.me.hat))]+Ei[e]+Ei[Object.keys(i.decor).length]+Object.entries(i.decor).map(([s,r])=>Ei[hs("decor").indexOf(s)]+hp(Math.round((r[0]+4)*100))+hp(Math.round((r[1]+4)*100))+Ei[(Math.round(r[2]/(Math.PI/8))%16+16)%16]).join("")+(i.name||"")};function kc(i){if(typeof i!="string"||i[0]!=="1"||i.length>260)return null;let e=1,t=!1,n=()=>{let c=Ei.indexOf(i[e++]);return c<0&&(t=!0),c},s=()=>{let c=i.substr(e,6);return e+=6,Lv.test(c)||(t=!0),"#"+c},r=()=>{let c=parseInt(i.substr(e,2),36);return e+=2,c>=0||(t=!0),c/100-4},a=(c,h)=>hs(c)[h]||hs(c)[0],o={decor:{}};for(let c of Gc)o[c]=a(c,n());o.col={wall:s(),sofa:s(),wood:s(),pil:[s(),s(),s()],sadu:nr.sadu[n()]||nr.sadu[0]},o.me={color:s(),hat:a("hat",n())},o.cups=Math.min(6,n());let l=Math.min(12,n());for(let c=0;c<l&&!t;c++){let h=hs("decor")[n()],u=[r(),r(),n()*Math.PI/8];h&&Math.abs(u[0])<3.6&&Math.abs(u[1])<3.6&&(o.decor[h]=u)}return t?null:(o.name=i.slice(e,e+16).replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069<>]/g,"").trim(),o)}var us=null;async function GS(i,e){Dv(!0);let t=i.T,n=i.ar(),s=!e,r=(U,W,oe)=>{let Fe=document.createElement(U);return W&&(Fe.className=W),oe!=null&&(Fe.textContent=oe),Fe},a=r("div");a.id="mj",a.dir=n?"rtl":"ltr",a.lang=n?"ar":"en",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label",t("المجلس","Majlis")),a.className=s?"mine":"vis";let o=U=>`<svg viewBox="0 0 24 24" aria-hidden="true">${U}</svg>`;a.innerHTML=`<style>${sp}</style><canvas id="mj-stage"></canvas><div id="mj-shade"></div><div id="mj-says"></div><header><h1 id="mj-ttl"></h1><div id="mj-purse"><span id="mj-bal"></span><i></i></div></header>
  <div id="mj-side"><button id="mj-x">${o('<path d="M6 6l12 12M18 6 6 18"/>')}</button><button id="mj-lamp" aria-pressed="true">${o('<path d="M12 3v3M6 14a6 6 0 0 1 12 0zM10 17a2 2 0 0 0 4 0"/>')}</button><button id="mj-tour" aria-pressed="false">${o('<path d="M9 7l8 5-8 5z"/><circle cx="12" cy="12" r="9.500"/>')}</button><button id="mj-pic">${o('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>')}</button></div>
  <div id="mj-low"><button id="mj-inv"></button><div id="mj-talk"></div></div><button id="mj-open" class="off"></button><div id="mj-try" hidden></div>
  <section id="mj-dock"><div id="mj-top"><div id="mj-tabs" role="tablist"></div><button id="mj-hide">${o('<path d="M5 9l7 7 7-7"/>')}</button></div><div id="mj-body"></div></section>
  <div id="mj-msg" role="status" hidden></div><div id="mj-sheet" hidden></div><div id="mj-load"><b>${t("نجهّز المجلس","Getting the majlis ready")}</b><div><i></i></div></div>`,document.body.append(a);let l=U=>a.querySelector("#mj-"+U),c=l("load").querySelector("i");requestAnimationFrame(()=>{c.style.width="70%"});let h=us={B:a,dead:!1,tm:[],pub:0};if(await Promise.all(["40px Lalezar","700 16px Tajawal"].map(U=>document.fonts.load(U,"ع").catch(()=>{}))),await new Promise(U=>setTimeout(U,60)),h.dead)return;let u;try{u=h.M=await Tu(l("stage"))}catch(U){console.warn("mj",U),l("load").innerHTML="",l("load").append(r("b","",t("جهازك ما قدر يفتح المجلس","This device could not open the majlis")),Object.assign(r("button","mj-y",t("رجوع","Back")),{onclick:()=>i.close()}));return}if(h.dead)return u.dispose();u.L.ar=n;let d=()=>i.wal(),p=new Set(d().own||[]),_="look",M="wall",f=null,m=!1,v=i.coins(),R=v,w=0,L=(U,W)=>!cs[U][W][2]||p.has(U+"."+W),E=U=>{for(let W of Gc)(!cs[W][U[W]]||!L(W,U[W]))&&(U[W]=hs(W)[0]);for(let W in U.decor)(!cs.decor[W]||!L("decor",W))&&delete U.decor[W];return U},g=()=>({...u.FIRST,col:{},decor:{oud:u.FIRST.decor.oud},me:{color:i.me.g==="f"?"#ff3f7d":"#ffb40a",hat:i.me.g==="f"?"bow":"crown"}}),A=null,O=()=>s?A||t(`مجلس ${i.me.n}`,`${i.me.n}'s majlis`):A||t(`مجلس ${e.n}`,`${e.n}'s majlis`),P=()=>{l("ttl").textContent=O(),u.name(O())},X=(U,W)=>{U||(U={...u.FIRST,col:{},me:{color:e.g==="f"?"#ff3f7d":"#ffb40a",hat:e.g==="f"?"bow":"crown"},cups:0}),u.load(U,W),A=U.name||null,u.cups(U.cups||0),P()};if(s){let U=d().s;U&&U.col&&(A=typeof U.nm=="string"?U.nm.slice(0,16):null);try{u.load(U&&U.col?E(JSON.parse(JSON.stringify(U))):g(),!0)}catch{u.load(g(),!0)}let W=i.cups();w=Math.min(6,W.length),u.cups(w),u.rows(W),P()}else{if(u.rows(null),X(kc(await i.soc.rec(e.id)),!0),h.dead)return;let U=d().s||{},W=U.me||g().me;u.guest(1,{color:/^#[0-9a-f]{6}$/i.test(W.color)?W.color:"#ffb40a",hat:W.hat}),u.edit(!1)}let Y=s?0:1,G,j=(U,W=.15,oe=.12,Fe="sine",et=0,Ze)=>{let mt=i.vol();if(!mt||!G)return;let Zt=G.currentTime+et,Dn=G.createOscillator(),Nn=G.createGain();Dn.type=Fe,Dn.frequency.setValueAtTime(U,Zt),Ze&&Dn.frequency.exponentialRampToValueAtTime(Ze,Zt+W),Nn.gain.setValueAtTime(0,Zt),Nn.gain.linearRampToValueAtTime(oe*Math.min(1.3,mt),Zt+.012),Nn.gain.exponentialRampToValueAtTime(1e-4,Zt+W),Dn.connect(Nn).connect(G.destination),Dn.start(Zt),Dn.stop(Zt+W+.02)},q={tap:()=>j(520,.08,.07),hop:()=>j(230,.13,.09,"triangle",0,430),sit:()=>j(170,.16,.14,"sine",0,90),buy:()=>[784,988,1319,1568].forEach((U,W)=>j(U,.32,.08,"triangle",W*.075)),wave:()=>{j(300,.9,.05,"sine",0,1100),j(1319,.5,.04,"triangle",.35)},pour:()=>{for(let U=0;U<20;U++)j(500+Math.random()*700,.06,.025,"sine",.55+U*.07)},click:()=>j(900,.03,.06,"square"),lift:()=>j(380,.1,.07,"sine",0,620),drop:()=>{j(140,.14,.16,"sine",0,70),j(700,.05,.04,"triangle",.03)},snap:()=>{j(1700,.03,.09,"square"),j(1100,.04,.09,"square",.07)},no:()=>j(200,.18,.1,"sawtooth",0,120)},re=()=>{try{G=G||new AudioContext,G.resume(),h.ac=G}catch{}};re(),a.addEventListener("pointerdown",re,!0);let Z=[s?{n:i.me.n}:{n:e.n,id:e.id},s?null:{n:i.me.n},null,null,null],ce=Z.map(()=>{let U=r("div","say");U.hidden=!0;let W=r("b");return U.append(W),l("says").append(U),{d:U,b:W,t:0}}),ie=U=>ce[U].d.querySelector("span")?.remove(),ue=(U,W)=>{let oe=ce[U];ie(U),oe.d.prepend(r("span","",t(...W))),clearTimeout(oe.t),oe.t=setTimeout(()=>ie(U),3600)},Se=u.cam.position.clone(),Be=U=>u.pals[U].visible&&u.pals[U].userData.on&&!u.pals[U].userData.walk,pt=()=>ce.forEach((U,W)=>{U.b.textContent=Z[W]?Z[W].n:""});function ae(){let U=a.clientWidth,W=a.clientHeight;if(ce.forEach((oe,Fe)=>{let et=Be(Fe)&&!!Z[Fe];if(oe.d.hidden===et&&(oe.d.hidden=!et),!et)return;u.head(Fe,Se),oe.d.style.visibility=Math.abs(Se.x)>1.02||Se.y>1.02||Se.y<-.95?"hidden":"";let Ze=(Se.x+1)/2*U,mt=(1-Se.y)/2*W,Zt=oe.d.offsetWidth/2;oe.d.style.transform=`translate3d(${Math.max(8,Math.min(U-Zt*2-8,Ze-Zt))}px,${Math.max(4,mt-oe.d.offsetHeight)}px,0)`}),R!==v){let oe=v-R;R+=Math.abs(oe)<60?oe:Math.round(oe*.14),l("bal").textContent=i.N(R)}}let Ne,ze=(U,W)=>{let oe=l("msg");oe.hidden=!0,oe.offsetWidth,oe.textContent=t(U,W),oe.hidden=!1,clearTimeout(Ne),Ne=setTimeout(()=>oe.hidden=!0,2600)},rt=0,Ie="z0",$e={},Vt=U=>{rt=(rt+1)%36,Ie=Ei[U]+Ei[rt],i.soc.say(Ie,it())},it=()=>Z.map((U,W)=>W&&U&&U.id).filter(Boolean),lt=(U,W,oe)=>{if(!oe)return;let Fe=$e[W];if($e[W]=oe,Fe==null||Fe===oe)return;let et=Ei.indexOf(oe[0]);if(et===cp-1&&!s)return i.soc.rec(e.id).then(Ze=>{let mt=kc(Ze);mt&&!h.dead&&(X(mt),q.wave(),ze(`${e.n} غيّر المجلس`,`${e.n} changed the room`))});if(Au[et]){let Ze=0,mt=()=>{if(!(h.dead||$e[W]!==oe)){if(!Be(U))return++Ze<20&&setTimeout(mt,400);u.hop(U),q.hop(),ue(U,Au[et])}};mt()}};function ot(){if(!(h.dead||!i.soc.on))if(s){let U=i.soc.guests();Z.forEach((W,oe)=>{oe&&W&&W.id&&!U.some(Fe=>Fe.id===W.id)&&(Z[oe]=null,delete $e[W.id],u.leave(oe),u.pals[oe].userData.walk=null,q.lift())});for(let W of U){let oe=Z.findIndex(Fe=>Fe&&Fe.id===W.id);if(oe<0){if(oe=[1,2,3,4].find(et=>!Z[et]&&!u.pals[et].visible),!oe)continue;Z[oe]={id:W.id,n:W.n},u.guest(oe,{color:"#3aa0ff",hat:"none"});let Fe=oe;i.soc.rec(W.id).then(et=>{let Ze=kc(et);Z[Fe]&&Z[Fe].id===W.id&&u.guest(Fe,Ze?Ze.me:{color:W.g==="f"?"#ff3f7d":"#3aa0ff",hat:"none"})}),pt(),u.enter(oe),ze(`${W.n} في مجلسك!`,`${W.n} is in your majlis!`),q.buy()}lt(oe,W.id,W.c)}Le()}else{let U=i.soc.host(e.id);U&&!Z.in?(Z.in=1,pt(),u.enter(0,.4)):!U&&Z.in&&(Z.in=0,delete $e[e.id],u.leave(0),u.pals[0].userData.walk=null),lt(0,e.id,U)}}h.sync=ot;let de=()=>{if(f&&f.k==="look")return f.s;let U=u.state();return f&&(f.k==="decor"?delete U.decor[f.id]:U[f.k]=f.old),delete U.name,A&&(U.nm=A),U},Me,xe,We=()=>{let U=de();return up({...U,name:A||""},w)},we=()=>{clearTimeout(Me),Me=0,i.save({s:de(),own:[...p]})},dt=()=>{clearTimeout(xe),xe=0,i.soc.on&&i.soc.publish(We()).then(U=>{U&&!h.dead&&it().length&&Vt(cp-1)})},Qe=()=>{s&&(clearTimeout(Me),Me=setTimeout(we,500),clearTimeout(xe),xe=setTimeout(dt,it().length?1800:15e3))};h.end=()=>{s&&(Me&&we(),(xe||!h.pub)&&dt()),clearTimeout(Me),clearTimeout(xe)};let Ct=(U,W)=>U==="floor"?u.floor(W):U==="look"?u.look(W):U==="time"?u.time(W):U==="edge"?u.edge(W):U==="hat"?u.hat(W):U==="decor"?u.place(W):u.put(U,W);function Et(){if(!f)return;let U=f;f=null,U.k==="decor"?u.away(U.id):Ct(U.k,U.old),Pt(),st()}function Pt(){let U=l("try");if(U.hidden=!f,!f)return;let[W,oe,Fe]=cs[f.k][f.id],et=i.coins()<Fe,Ze=r("button","mj-y",et?t(`ينقصك ${i.N(Fe-i.coins())}`,`${i.N(Fe-i.coins())} short`):t(`اشترِها بـ${i.N(Fe)}`,`Buy for ${i.N(Fe)}`)),mt=r("button","mj-n",t("رجّعها","Undo"));Ze.disabled=et,Ze.id="mj-buy",Ze.onclick=H,mt.onclick=()=>{q.tap(),Et()},U.replaceChildren(r("span","",t(`تجرّب: ${W}`,`Trying: ${oe}`)),Ze,mt)}function H(){let U=f,W=cs[U.k][U.id][2];if(!i.pay(W,oe=>(p=new Set([...oe,U.k+"."+U.id]),[...p])))return q.no();f=null,v=i.coins(),q.buy(),u.burst(U.k==="decor"?"table":U.k==="floor"?"rug":U.k),Be(0)&&(u.hop(0),ue(0,["مبروك علينا!","Congrats to us!"])),Pt(),Qe(),st()}let Ue=(U,W)=>U==="decor"?u.dst[W].on:U==="hat"?u.now.me.hat===W:u.now[U]===W,Rt={hat:"me"},zt=!1;function Ee(U,W){if(f&&f.k===U&&f.id===W)return q.tap();if(U==="decor"&&u.dst[W].on)return q.lift(),u.away(W),Wt();if(Ue(U,W))return u.view(Rt[U]||U),q.tap();Et();let oe=L(U,W),Fe=u.now[U];if(U==="decor"&&!u.place(W))return ze("المجلس مليان، شيل قطعة أول","The room is full, remove something first");U!=="decor"&&Ct(U,W),oe||(f={k:U,id:W,old:Fe}),/look|time|floor/.test(U)?q.wave():q.tap(),U==="decor"&&!zt&&(zt=!0,ze("اسحبها بإصبعك وحطها وين ما تبغى","Drag it anywhere you like")),u.view(Rt[U]||U),Pt(),Wt()}let Wt=()=>{Qe(),st()},tt=[],st=()=>tt.forEach(U=>U());function D(U,W){let[oe,Fe,et]=cs[U][W],Ze=r("button","card"),mt=r("i"),Zt=r("div"),Dn=r("small"),Nn=rp.indexOf(U+"."+W);return mt.style.cssText=`background-image:url(${i.sprite});background-position:${Nn%zc/(zc-1)*100}% ${(Nn/zc|0)/(Math.ceil(rp.length/zc)-1)*100}%`,Zt.append(r("b","",t(oe,Fe)),Dn),Ze.append(mt,Zt),Ze.id="mj-c-"+U+"-"+W,Ze.onclick=()=>Ee(U,W),tt.push(()=>{let At=Ue(U,W),on=f&&f.k===U&&f.id===W;Ze.ariaPressed=At,Ze.classList.toggle("lk",!L(U,W)),Dn.textContent=on?t("تجرّبها","Trying"):At?U==="decor"?t("المسها تنشال","Tap to remove"):t("محطوطة","In place"):L(U,W)?et?t("عندك","Yours"):"":"🪙 "+i.N(et)}),Ze}let S=(U,W,oe)=>{let Fe=r("button","act");return Fe.innerHTML=o(U),Fe.append(r("span","",W)),Fe.onclick=oe,Fe},J=(...U)=>{let W=r("div","row");return W.append(...U),W.addEventListener("wheel",oe=>{Math.abs(oe.deltaY)>Math.abs(oe.deltaX)&&(W.scrollLeft+=oe.deltaY,oe.preventDefault())},{passive:!1}),W},fe=U=>[...op[U]?[r("h2","",t(...op[U]))]:[],...hs(U).map(W=>D(U,W))],le=U=>`conic-gradient(${U.map((W,oe)=>`${W} ${oe/U.length*100}% ${(oe+1)/U.length*100}%`).join(",")})`,ve=(U,W)=>String(U)===String(W);function Te(U,W,oe){let Fe=U.map((et,Ze)=>{let mt=r("button","sw");return mt.style.background=Array.isArray(et)?le(et):et,mt.ariaLabel=t("لون","Colour")+" "+(Ze+1),mt.onclick=()=>{oe(et),Wt()},tt.push(()=>{mt.ariaPressed=ve(W(),et)}),mt});if(!Array.isArray(U[0])){let et=r("label","sw"),Ze=r("input");Ze.type="color",Ze.ariaLabel=t("لون من عندك","Your own colour"),et.style.background="conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)",Ze.value=W();let mt;Ze.oninput=()=>{clearTimeout(mt),mt=setTimeout(()=>{h.dead||(oe(Ze.value),Wt())},60)},et.append(Ze),tt.push(()=>et.setAttribute("aria-pressed",!U.some(Zt=>ve(W(),Zt)))),Fe.unshift(et)}return Fe}function te(){tt=[];let U;if(_==="look")U=J(S('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9h.01M15 15h.01M15 9h.01M9 15h.01M12 12h.01" stroke-width="3"/>',t("فاجئني","Surprise me"),ye),...fe("look"));else if(_==="color"){U=r("div"),U.id="mj-col";let W=r("div");W.id="mj-parts",Object.keys(lp).forEach(oe=>{let Fe=r("button","",t(...lp[oe]));Fe.ariaPressed=oe===M,Fe.onclick=()=>{M=oe,q.tap(),te(),u.view(oe==="sofa"||oe==="pil"?"sofa":oe==="sadu"?"floor":"look")},W.append(Fe)}),U.append(W,J(...Te(nr[M],()=>u.now.col[M],oe=>{u.color(M,oe),q.wave()})))}else if(_==="decor")U=J(...fe("decor"));else if(_==="seat")U=J(...fe("sofa"),...fe("table"));else if(_==="floor")U=J(...fe("rug"),...fe("floor"));else if(_==="light")U=J(...fe("time"),...fe("light"),...fe("edge"));else if(_==="wall"){let W=r("div"),oe=r("label","",t("اسم المجلس","Majlis name")),Fe=r("input");W.id="mj-nm",Fe.id="mj-nmI",oe.htmlFor="mj-nmI",Fe.maxLength=16,Fe.value=O(),Fe.autocomplete="off",Fe.oninput=()=>{A=Fe.value.replace(/[<>]/g,"").trim()||null,P(),Qe()},Fe.onkeydown=et=>{et.stopPropagation(),et.key==="Enter"&&Fe.blur()},W.append(oe,Fe),U=J(W,...fe("wall"))}else U=J(...Te(nr.me,()=>u.now.me.color,W=>{u.color("me",W),q.hop(),u.view("me")}).map(W=>(W.style.alignSelf="center",W)),...fe("hat"));l("body").replaceChildren(U),st()}let ee=()=>{let U=l("tab-"+_),W=l("tabs");W.scrollTo({left:U.offsetLeft-W.offsetLeft-(W.clientWidth-U.offsetWidth)/2})},Ae={look:"home",color:"look",decor:"decor",seat:"sofa",floor:"floor",light:"light",wall:"wall",me:"me"};function He(U,W){_=U,q.tap(),Mt(!1);for(let oe of l("tabs").children)oe.ariaSelected=oe.id==="mj-tab-"+U;ee(),te(),W||u.view(Ae[U])}let F=U=>U[Math.random()*U.length|0],se=U=>[1,3,5].map(W=>parseInt(U.substr(W,2),16)/255),he=(U,W)=>{let oe=se(U),Fe=se(W);return Math.hypot(...oe.map((et,Ze)=>et-Fe[Ze]))/1.73};function ye(){Et();let U=u.state(),W=nr,oe=F(W.sadu),Fe,et;do Fe=F(W.wall),et=F(W.sofa);while(he(Fe,et)<.24);U.col={wall:Fe,sofa:et,wood:F(W.wood),sadu:oe,pil:[oe[2],oe[4],oe[3]]};for(let Ze of Gc)Ze!=="look"&&(U[Ze]=F(hs(Ze).filter(mt=>L(Ze,mt))));u.load(U),u.burst("table"),q.wave(),u.view("home"),Wt()}let be="";function Le(){let U=it().length,W=(s?"m":"v")+(s?U>0:Z.in?1:0);W!==be&&(be=W,l("inv").textContent=s?t("أصحابك","Friends"):t("مجلسي","My majlis"),l("talk").replaceChildren(...W==="mfalse"?[]:Au.map((oe,Fe)=>{let et=r("button","",t(...oe));return et.onclick=()=>{!Be(Y)||Date.now()-(h.sp||0)<900||(h.sp=Date.now(),q.hop(),u.hop(Y),ue(Y,oe),Vt(Fe))},et})))}let at=(U,W)=>{let oe=l("sheet"),Fe=r("button","mj-xx","✕"),et=r("div");Fe.ariaLabel=t("إغلاق","Close"),Fe.onclick=()=>{oe.hidden=!0};let Ze=r("header");Ze.append(r("h2","",U),Fe),et.append(Ze,...W),oe.replaceChildren(et),oe.hidden=!1,oe.onclick=mt=>{mt.target===oe&&(oe.hidden=!0)}};function me(){q.tap();let U=i.soc.on?i.soc.list():[];if(!U.length)return at(t("أصحابك","Friends"),[r("p","",t("لسا ما عندك أصحاب في الموقع. ضيفهم من صفحة «أصحابي»، وبعدها اعزمهم هنا.","No friends yet. Add them from the Friends page, then invite them here."))]);at(t("أصحابك","Friends"),U.map(W=>{let oe=r("div","fr"),Fe=r("span","fa"+(W.on?" on":""),null),et=r("div"),Ze=r("button","mj-n",i.pick(W,"زوره","زورها","Visit")),mt=r("button","mj-y",i.pick(W,"اعزمه","اعزمها","Invite"));return Fe.append(i.face(W.e)),Fe.style.background=W.b,et.append(r("b","",W.n),r("small","",W.at?t("في مجلسه دحين","In their majlis now").replace("مجلسه",i.pick(W,"مجلسه","مجلسها","مجلسه")):W.on?i.pick(W,"متصل","متصلة","Online"):i.pick(W,"غير متصل","غير متصلة","Offline"))),Ze.onclick=()=>i.visit(W.id),mt.onclick=async()=>{mt.disabled=!0;let Zt=await i.soc.invite(W.id);mt.textContent=Zt?t("انرسلت ✓","Sent ✓"):t("ما زبطت","Failed"),Zt?q.buy():q.no(),Zt||setTimeout(()=>{mt.disabled=!1,mt.textContent=i.pick(W,"اعزمه","اعزمها","Invite")},2500)},oe.append(Fe,et,Ze,mt),oe}))}l("inv").onclick=()=>s?me():i.visit(null);function De(U){s&&(m=!U,m&&Et(),l("dock").classList.toggle("off",m),l("open").classList.toggle("off",!m),a.classList.toggle("wide",m),l("dock").inert=m,u.edit(!m),jt())}l("hide").onclick=()=>{q.tap(),De(!1),u.view("home")},l("open").onclick=()=>{q.tap(),Mt(!1),De(!0)};let Xe=["home","sofa","table","shelf","tv","light","wall","decor"],Ce=0;function Mt(U){if(clearInterval(Ce),Ce=0,l("tour").ariaPressed=!!U,!U)return;De(!1);let W=0,oe=()=>u.view(Xe[W++%Xe.length]);oe(),h.tm.push(Ce=setInterval(oe,3600))}l("tour").onclick=()=>{q.tap();let U=!Ce;Mt(U),U||(De(!0),u.view("home"))},l("stage").addEventListener("pointerdown",()=>Ce&&Mt(!1)),l("lamp").onclick=()=>{q.click(),l("lamp").ariaPressed=!!u.lamp()},l("x").onclick=()=>i.close(),l("pic").onclick=()=>{q.snap();let U=u.shot(1080,1080),W=r("canvas");W.width=1080,W.height=1300;let oe=W.getContext("2d");oe.fillStyle="#26103c",oe.fillRect(0,0,1080,1300),oe.drawImage(U,0,0),oe.direction=/[؀-ۿ]/.test(O())?"rtl":"ltr",oe.textAlign="center",oe.fillStyle="#fff6e8",oe.font="92px Lalezar",oe.fillText(O(),540,1196,960),oe.direction="ltr",oe.fillStyle="#ffc928",oe.font="700 28px Tajawal",oe.fillText("OMAR • GAME DEVELOPER",540,1256);let Fe=new Image;Fe.alt=O(),Fe.src=W.toDataURL("image/jpeg",.92);let et=[Fe,r("p","",t("اضغط على الصورة ضغطة طويلة واحفظها","Press and hold the picture to save it"))];W.toBlob(Ze=>{let mt=Ze&&new File([Ze],"majlis.jpg",{type:"image/jpeg"});if(mt&&navigator.canShare&&navigator.canShare({files:[mt]})){let Zt=r("button","mj-y",t("أرسلها","Share"));Zt.onclick=()=>navigator.share({files:[mt]}).catch(()=>{}),Fe.after(Zt)}},"image/jpeg",.92),at(t("صورة المجلس","Your picture"),et)},a.addEventListener("keydown",U=>{U.stopPropagation(),U.key==="Escape"&&(l("sheet").hidden?i.close():l("sheet").hidden=!0)});let Qt={sofa:"seat",rug:"floor",light:"light",wall:"wall"};u.hit.fn=(U,W)=>{if(U==="pal"){if(u.pals[W].userData.walk)return;u.hop(W),q.hop(),s&&!W&&!m&&_!=="me"&&He("me",!0)}else if(U==="tv")q.click(),u.tv();else if(U==="pour"||U==="table")u.pour(),q.pour();else if(U==="shelf"){if(u.view("shelf"),q.tap(),!s)return;let oe=i.cups();if(!oe.length)return ze("كل لعبة تفوز فيها يجيك كأسها هنا","Win a game and its cup lands here");u.burst("shelf"),at(t("كؤوسك","Your cups"),oe.slice(0,12).map(([Fe,et])=>{let Ze=r("div","fr");return Ze.append(r("span","fa","🏆"),Object.assign(r("div"),{innerHTML:""})),Ze.lastChild.append(r("b","",Fe),r("small","",t(`${i.N(et)} فوز`,`${i.N(et)} wins`))),Ze}))}else U==="light"&&(m||!s)?l("lamp").click():s?U==="grab"?(q.lift(),_!=="decor"&&He("decor",!0)):U==="drop"?(q.drop(),Wt()):U==="decor"?(q.tap(),m||(_!=="decor"&&He("decor",!0),Wt())):!m&&Qt[U]&&_!==Qt[U]?He(Qt[U],!0):q.tap():q.tap()},u.on((U,W)=>{U==="frame"?ae():U==="hop"?q.hop():q.sit()}),h.coin=()=>{v=i.coins(),f&&Pt()};let jt=()=>{let U=s?l("dock").offsetHeight:0;a.style.setProperty("--dk",U+"px"),u.pad(m||!s?60:66,m||!s?92:U-4)};h.ro=new ResizeObserver(jt),h.ro.observe(l("dock"));for(let[U,W,oe]of[["x","اطلع من المجلس","Leave the majlis"],["lamp","الثريا","Lamp"],["tour","جولة بالكاميرا","Camera tour"],["pic","صوّر المجلس","Take a picture"],["hide","خبّي اللوحة","Hide the panel"]])l(U).ariaLabel=t(W,oe);l("open").textContent=t("رتّب المجلس","Decorate"),l("bal").textContent=i.N(R),s?(l("tabs").replaceChildren(...Object.keys(ap).map(U=>{let W=r("button","",t(...ap[U]));return W.role="tab",W.id="mj-tab-"+U,W.ariaSelected=U===_,W.onclick=()=>He(U),W})),te()):(l("dock").hidden=!0,u.view("home")),pt(),Le(),jt(),u.ready(),u.start(),c.style.width="100%",setTimeout(()=>l("load")&&l("load").classList.add("off"),150),u.enter(Y,.9),h.tm.push(setTimeout(()=>{ot(),!s&&!i.soc.host(e.id)&&ze(i.pick(e,`${e.n} مو في مجلسه دحين. خذ راحتك`,`${e.n} مو في مجلسها دحين. خذ راحتك`,`${e.n} is not here right now. Make yourself at home`),`${e.n} is not here right now. Make yourself at home`),Le()},2600),setInterval(()=>{ot(),Le()},4e3)),s&&i.soc.on&&i.soc.publish(We(),!0).then(()=>{h.pub=1}),window.__mjT&&(window.__mj={M:u,G:h,code:We,pick:Ee,buy:H,X:i,unpack:kc,pack:up,S:()=>({trial:f,who:Z,bal:v})})}function Dv(){let i=us;if(i){us=null,i.end&&i.end(),i.dead=!0,i.tm.forEach(e=>{clearInterval(e),clearTimeout(e)}),i.ro&&i.ro.disconnect(),i.ac&&i.ac.close().catch(()=>{});try{i.M&&i.M.dispose()}catch{}i.B.remove()}}var VS=()=>us&&us.sync&&us.sync(),HS=()=>us&&us.coin&&us.coin(),WS=Tu;export{zc as COLS,rp as ORDER,cs as SHOP,Dv as close,HS as coin,WS as make,GS as open,up as pack,VS as sync,kc as unpack};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
