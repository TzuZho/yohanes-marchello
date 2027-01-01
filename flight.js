var xu=0,Do=1,Mu=2,xn=1,Su=2,_a=3,Si=0,or=1,Pr=2,Ki=0,Ma=1,An=2,Oo=3,Fo=4,yu=5,Wi=100,Tu=101,Eu=102,bu=103,wu=104,Au=200,Ru=201,Cu=202,Pu=203,$l=204,Ql=205,Lu=206,Uu=207,Iu=208,Nu=209,Du=210,Ou=211,Fu=212,zu=213,Bu=214,Es=0,bs=1,ws=2,Ra=3,As=4,Rs=5,Cs=6,Ps=7,eh=0,Hu=1,ku=2,Qr=0,th=1,rh=2,ih=3,vo=4,ah=5,nh=6,sh=7,oh=300,ci=301,yi=302,Sa=303,Mn=304,Rn=1e3,Lr=1001,Ls=1002,Dt=1003,kn=1004,zo=1005,Bt=1006,Vu=1007,Ti=1008,dr=1009,lh=1010,hh=1011,Ca=1012,_o=1013,kr=1014,ir=1015,Wt=1016,xo=1017,Mo=1018,Qi=1020,uh=35902,ch=35899,dh=1021,ph=1022,Yt=1023,ri=1026,Kr=1027,Yi=1028,So=1029,vr=1030,yo=1031,To=1033,Sn=33776,yn=33777,Tn=33778,En=33779,Us=35840,Is=35841,Ns=35842,Ds=35843,Os=36196,Fs=37492,zs=37496,Bs=37488,Hs=37489,Cn=37490,ks=37491,Vs=37808,Gs=37809,Ws=37810,Xs=37811,js=37812,qs=37813,Ys=37814,Zs=37815,Js=37816,Ks=37817,$s=37818,Qs=37819,eo=37820,to=37821,ro=36492,io=36494,ao=36495,no=36283,so=36284,Pn=36285,oo=36286,Ln=2300,lo=2301,Vn=2302,Bo=2303,Ho=2400,ko=2401,Vo=2402,Gu=3200,ho=0,Wu=1,ui="",nr="srgb",Ar="srgb-linear",Un="linear",bt="srgb",Gn=7680,Xu=519,ju=512,qu=513,Yu=514,fh=515,Zu=516,Ju=517,mh=518,gh=519,vh=35044,Go="300 es",Ur=2e3,Pa=2001;function Ku(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var $u={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($u.Float16Array=Float16Array);function Qu(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function La(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ec(){let e=La("canvas");return e.style.display="block",e}var Wo={},ea=null;function In(...e){let t="THREE."+e.shift();ea?ea("log",t,...e):console.log(t,...e)}function _h(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let r=e[1];r&&r.isStackTrace?e[0]+=" "+r.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ke(...e){e=_h(e);let t="THREE."+e.shift();if(ea)ea("warn",t,...e);else{let r=e[0];r&&r.isStackTrace?console.warn(r.getError(t)):console.warn(t,...e)}}function et(...e){e=_h(e);let t="THREE."+e.shift();if(ea)ea("error",t,...e);else{let r=e[0];r&&r.isStackTrace?console.error(r.getError(t)):console.error(t,...e)}}function Ir(...e){let t=e.join(" ");t in Wo||(Wo[t]=!0,Ke(...e))}function tc(e,t,r){return new Promise(function(i,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,r);break;default:i()}}setTimeout(n,r)})}var rc={[Es]:Es,[ws]:Cs,[As]:As,[Ra]:Rs,[bs]:bs,[Cs]:ws,[Ps]:Ps,[Rs]:Ra},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let i=r[e];if(i!==void 0){let a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let i=r.slice(0);for(let a=0,n=i.length;a<n;a++)i[a].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xo=1234567,ya=Math.PI/180,Ua=180/Math.PI;function di(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[e&255]+Kt[e>>8&255]+Kt[e>>16&255]+Kt[e>>24&255]+"-"+Kt[t&255]+Kt[t>>8&255]+"-"+Kt[t>>16&15|64]+Kt[t>>24&255]+"-"+Kt[r&63|128]+Kt[r>>8&255]+"-"+Kt[r>>16&255]+Kt[r>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function st(e,t,r){return Math.max(t,Math.min(r,e))}function Eo(e,t){return(e%t+t)%t}function ic(e,t,r,i,a){return i+(e-t)*(a-i)/(r-t)}function ac(e,t,r){return e!==t?(r-e)/(t-e):0}function Ta(e,t,r){return(1-r)*e+r*t}function nc(e,t,r,i){return Ta(e,t,1-Math.exp(-r*i))}function sc(e,t=1){return t-Math.abs(Eo(e,t*2)-t)}function oc(e,t,r){return e<=t?0:e>=r?1:(e=(e-t)/(r-t),e*e*(3-2*e))}function lc(e,t,r){return e<=t?0:e>=r?1:(e=(e-t)/(r-t),e*e*e*(e*(e*6-15)+10))}function hc(e,t){return e+Math.floor(Math.random()*(t-e+1))}function uc(e,t){return e+Math.random()*(t-e)}function cc(e){return e*(.5-Math.random())}function dc(e){e!==void 0&&(Xo=e);let t=Xo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pc(e){return e*ya}function fc(e){return e*Ua}function mc(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function gc(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Nn(e){return Math.pow(2,Math.floor(Math.log2(e)))}function vc(e,t,r,i,a){let n=Math.cos,s=Math.sin,l=n(r/2),o=s(r/2),h=n((t+i)/2),c=s((t+i)/2),p=n((t-i)/2),d=s((t-i)/2),g=n((i-t)/2),x=s((i-t)/2);switch(a){case"XYX":e.set(l*c,o*p,o*d,l*h);break;case"YZY":e.set(o*d,l*c,o*p,l*h);break;case"ZXZ":e.set(o*p,o*d,l*c,l*h);break;case"XZX":e.set(l*c,o*x,o*g,l*h);break;case"YXY":e.set(o*g,l*c,o*x,l*h);break;case"ZYZ":e.set(o*x,o*g,l*c,l*h);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Fn(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bo(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=Fn(t);if(r===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/r,-1)}function wo(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=Fn(t);if(r===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*r)}var xh={DEG2RAD:ya,RAD2DEG:Ua,generateUUID:di,clamp:st,euclideanModulo:Eo,mapLinear:ic,inverseLerp:ac,lerp:Ta,damp:nc,pingpong:sc,smoothstep:oc,smootherstep:lc,randInt:hc,randFloat:uc,randFloatSpread:cc,seededRandom:dc,degToRad:pc,radToDeg:fc,isPowerOfTwo:mc,ceilPowerOfTwo:gc,floorPowerOfTwo:Nn,setQuaternionFromProperEuler:vc,normalize:wo,denormalize:bo},Ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,r=this.y,i=e.elements;return this.x=i[0]*t+i[3]*r+i[6],this.y=i[1]*t+i[4]*r+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(st(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(st(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let r=Math.cos(t),i=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*r-n*i+e.x,this.y=a*i+n*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bi=class{constructor(e=0,t=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=i}static slerpFlat(e,t,r,i,a,n,s){let l=r[i+0],o=r[i+1],h=r[i+2],c=r[i+3],p=a[n+0],d=a[n+1],g=a[n+2],x=a[n+3];if(c!==x||l!==p||o!==d||h!==g){let S=l*p+o*d+h*g+c*x;S<0&&(p=-p,d=-d,g=-g,x=-x,S=-S);let v=1-s;if(S<.9995){let m=Math.acos(S),w=Math.sin(m);v=Math.sin(v*m)/w,s=Math.sin(s*m)/w,l=l*v+p*s,o=o*v+d*s,h=h*v+g*s,c=c*v+x*s}else{l=l*v+p*s,o=o*v+d*s,h=h*v+g*s,c=c*v+x*s;let m=1/Math.sqrt(l*l+o*o+h*h+c*c);l*=m,o*=m,h*=m,c*=m}}e[t]=l,e[t+1]=o,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,r,i,a,n){let s=r[i],l=r[i+1],o=r[i+2],h=r[i+3],c=a[n],p=a[n+1],d=a[n+2],g=a[n+3];return e[t]=s*g+h*c+l*d-o*p,e[t+1]=l*g+h*p+o*c-s*d,e[t+2]=o*g+h*d+s*p-l*c,e[t+3]=h*g-s*c-l*p-o*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,a=e._z,n=e._order,s=Math.cos,l=Math.sin,o=s(r/2),h=s(i/2),c=s(a/2),p=l(r/2),d=l(i/2),g=l(a/2);switch(n){case"XYZ":this._x=p*h*c+o*d*g,this._y=o*d*c-p*h*g,this._z=o*h*g+p*d*c,this._w=o*h*c-p*d*g;break;case"YXZ":this._x=p*h*c+o*d*g,this._y=o*d*c-p*h*g,this._z=o*h*g-p*d*c,this._w=o*h*c+p*d*g;break;case"ZXY":this._x=p*h*c-o*d*g,this._y=o*d*c+p*h*g,this._z=o*h*g+p*d*c,this._w=o*h*c-p*d*g;break;case"ZYX":this._x=p*h*c-o*d*g,this._y=o*d*c+p*h*g,this._z=o*h*g-p*d*c,this._w=o*h*c+p*d*g;break;case"YZX":this._x=p*h*c+o*d*g,this._y=o*d*c+p*h*g,this._z=o*h*g-p*d*c,this._w=o*h*c-p*d*g;break;case"XZY":this._x=p*h*c-o*d*g,this._y=o*d*c-p*h*g,this._z=o*h*g+p*d*c,this._w=o*h*c+p*d*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],a=t[8],n=t[1],s=t[5],l=t[9],o=t[2],h=t[6],c=t[10],p=r+s+c;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-o)*d,this._z=(n-i)*d}else if(r>s&&r>c){let d=2*Math.sqrt(1+r-s-c);this._w=(h-l)/d,this._x=.25*d,this._y=(i+n)/d,this._z=(a+o)/d}else if(s>c){let d=2*Math.sqrt(1+s-r-c);this._w=(a-o)/d,this._x=(i+n)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+c-r-s);this._w=(n-i)/d,this._x=(a+o)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,s=t._x,l=t._y,o=t._z,h=t._w;return this._x=r*h+n*s+i*o-a*l,this._y=i*h+n*l+a*s-r*o,this._z=a*h+n*o+r*l-i*s,this._w=n*h-r*s-i*l-a*o,this._onChangeCallback(),this}slerp(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(r=-r,i=-i,a=-a,n=-n,s=-s);let l=1-t;if(s<.9995){let o=Math.acos(s),h=Math.sin(o);l=Math.sin(l*o)/h,t=Math.sin(t*o)/h,this._x=this._x*l+r*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+n*t,this._onChangeCallback()}else this._x=this._x*l+r*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+n*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,r=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6]*i,this.y=a[1]*t+a[4]*r+a[7]*i,this.z=a[2]*t+a[5]*r+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,r=this.y,i=this.z,a=e.elements,n=1/(a[3]*t+a[7]*r+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*r+a[8]*i+a[12])*n,this.y=(a[1]*t+a[5]*r+a[9]*i+a[13])*n,this.z=(a[2]*t+a[6]*r+a[10]*i+a[14])*n,this}applyQuaternion(e){let t=this.x,r=this.y,i=this.z,a=e.x,n=e.y,s=e.z,l=e.w,o=2*(n*i-s*r),h=2*(s*t-a*i),c=2*(a*r-n*t);return this.x=t+l*o+n*c-s*h,this.y=r+l*h+s*o-a*c,this.z=i+l*c+a*h-n*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,r=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*i,this.y=a[1]*t+a[5]*r+a[9]*i,this.z=a[2]*t+a[6]*r+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(st(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let r=e.x,i=e.y,a=e.z,n=t.x,s=t.y,l=t.z;return this.x=i*l-a*s,this.y=a*n-r*l,this.z=r*s-i*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Wn.copy(this).projectOnVector(e),this.sub(Wn)}reflect(e){return this.sub(Wn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(st(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y,i=this.z-e.z;return t*t+r*r+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){let i=Math.sin(t)*e;return this.x=i*Math.sin(r),this.y=Math.cos(t)*e,this.z=i*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wn=new B,jo=new bi,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,r,i,a,n,s,l,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,i,a,n,s,l,o)}set(e,t,r,i,a,n,s,l,o){let h=this.elements;return h[0]=e,h[1]=i,h[2]=s,h[3]=t,h[4]=a,h[5]=l,h[6]=r,h[7]=n,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,i=t.elements,a=this.elements,n=r[0],s=r[3],l=r[6],o=r[1],h=r[4],c=r[7],p=r[2],d=r[5],g=r[8],x=i[0],S=i[3],v=i[6],m=i[1],w=i[4],A=i[7],T=i[2],P=i[5],C=i[8];return a[0]=n*x+s*m+l*T,a[3]=n*S+s*w+l*P,a[6]=n*v+s*A+l*C,a[1]=o*x+h*m+c*T,a[4]=o*S+h*w+c*P,a[7]=o*v+h*A+c*C,a[2]=p*x+d*m+g*T,a[5]=p*S+d*w+g*P,a[8]=p*v+d*A+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[1],i=e[2],a=e[3],n=e[4],s=e[5],l=e[6],o=e[7],h=e[8];return t*n*h-t*s*o-r*a*h+r*s*l+i*a*o-i*n*l}invert(){let e=this.elements,t=e[0],r=e[1],i=e[2],a=e[3],n=e[4],s=e[5],l=e[6],o=e[7],h=e[8],c=h*n-s*o,p=s*l-h*a,d=o*a-n*l,g=t*c+r*p+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=c*x,e[1]=(i*o-h*r)*x,e[2]=(s*r-i*n)*x,e[3]=p*x,e[4]=(h*t-i*l)*x,e[5]=(i*a-s*t)*x,e[6]=d*x,e[7]=(r*l-o*t)*x,e[8]=(n*t-r*a)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,i,a,n,s){let l=Math.cos(a),o=Math.sin(a);return this.set(r*l,r*o,-r*(l*n+o*s)+n+e,-i*o,i*l,-i*(-o*n+l*s)+s+t,0,0,1),this}scale(e,t){return Ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xn.makeScale(e,t)),this}rotate(e){return Ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xn.makeRotation(-e)),this}translate(e,t){return Ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,r=e.elements;for(let i=0;i<9;i++)if(t[i]!==r[i])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xn=new at,qo=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yo=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _c(){let e={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===bt&&(a.r=ei(a.r),a.g=ei(a.g),a.b=ei(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===bt&&(a.r=$i(a.r),a.g=$i(a.g),a.b=$i(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ui?Un:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Ar]:{primaries:t,whitePoint:i,transfer:Un,toXYZ:qo,fromXYZ:Yo,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:nr},outputColorSpaceConfig:{drawingBufferColorSpace:nr}},[nr]:{primaries:t,whitePoint:i,transfer:bt,toXYZ:qo,fromXYZ:Yo,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:nr}}}),e}var mt=_c();function ei(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function $i(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var wi,xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{wi===void 0&&(wi=La("canvas")),wi.width=e.width,wi.height=e.height;let i=wi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),r=wi}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=La("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),a=i.data;for(let n=0;n<a.length;n++)a[n]=ei(a[n]/255)*255;return r.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ei(t[r]/255)*255):t[r]=ei(t[r]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mc=0,Ao=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mc++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let n=0,s=i.length;n<s;n++)i[n].isDataTexture?a.push(jn(i[n].image)):a.push(jn(i[n]))}else a=jn(i);r.url=a}return t||(e.images[this.uuid]=r),r}};function jn(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?xc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Sc=0,qn=new B,fr=class bn extends Ei{constructor(t=bn.DEFAULT_IMAGE,r=bn.DEFAULT_MAPPING,i=Lr,a=Lr,n=Bt,s=Ti,l=Yt,o=dr,h=bn.DEFAULT_ANISOTROPY,c=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sc++}),this.uuid=di(),this.name="",this.source=new Ao(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qn).x}get height(){return this.source.getSize(qn).y}get depth(){return this.source.getSize(qn).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let i=t[r];if(i===void 0){Ke(`Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let a=this[r];if(a===void 0){Ke(`Texture.setValues(): property '${r}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[r]=i}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),r||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rn:t.x=t.x-Math.floor(t.x);break;case Lr:t.x=t.x<0?0:1;break;case Ls:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rn:t.y=t.y-Math.floor(t.y);break;case Lr:t.y=t.y<0?0:1;break;case Ls:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fr.DEFAULT_IMAGE=null;fr.DEFAULT_MAPPING=oh;fr.DEFAULT_ANISOTROPY=1;var Lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,r=0,i=1){this.x=e,this.y=t,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,i){return this.x=e,this.y=t,this.z=r,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,i=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*r+n[8]*i+n[12]*a,this.y=n[1]*t+n[5]*r+n[9]*i+n[13]*a,this.z=n[2]*t+n[6]*r+n[10]*i+n[14]*a,this.w=n[3]*t+n[7]*r+n[11]*i+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let r=Math.sqrt(1-t*t);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/r,this.y=e.y/r,this.z=e.z/r),this}setAxisAngleFromRotationMatrix(e){let t,r,i,a,n=e.elements,s=n[0],l=n[4],o=n[8],h=n[1],c=n[5],p=n[9],d=n[2],g=n[6],x=n[10];if(Math.abs(l-h)<.01&&Math.abs(o-d)<.01&&Math.abs(p-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(o+d)<.1&&Math.abs(p+g)<.1&&Math.abs(s+c+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(s+1)/2,m=(c+1)/2,w=(x+1)/2,A=(l+h)/4,T=(o+d)/4,P=(p+g)/4;return v>m&&v>w?v<.01?(r=0,i=.707106781,a=.707106781):(r=Math.sqrt(v),i=A/r,a=T/r):m>w?m<.01?(r=.707106781,i=0,a=.707106781):(i=Math.sqrt(m),r=A/i,a=P/i):w<.01?(r=.707106781,i=.707106781,a=0):(a=Math.sqrt(w),r=T/a,i=P/a),this.set(r,i,a,t),this}let S=Math.sqrt((g-p)*(g-p)+(o-d)*(o-d)+(h-l)*(h-l));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(o-d)/S,this.z=(h-l)/S,this.w=Math.acos((s+c+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(st(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yc=class extends Ei{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let i=r.count;for(let a=0;a<i;a++)this.textures[a]=new fr({width:e,height:t,depth:r.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],l=s.images?s.images[0]:s.image;l.width=e,l.height=t,l.depth=r,s.isData3DTexture!==!0&&(s.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ao(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pr=class extends yc{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},Mh=class extends fr{constructor(e=null,t=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Tc=class extends fr{constructor(e=null,t=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},At=class Sh{static{this.prototype.isMatrix4=!0}constructor(t,r,i,a,n,s,l,o,h,c,p,d,g,x,S,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,s,l,o,h,c,p,d,g,x,S,v)}set(t,r,i,a,n,s,l,o,h,c,p,d,g,x,S,v){let m=this.elements;return m[0]=t,m[4]=r,m[8]=i,m[12]=a,m[1]=n,m[5]=s,m[9]=l,m[13]=o,m[2]=h,m[6]=c,m[10]=p,m[14]=d,m[3]=g,m[7]=x,m[11]=S,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sh().fromArray(this.elements)}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],r[9]=i[9],r[10]=i[10],r[11]=i[11],r[12]=i[12],r[13]=i[13],r[14]=i[14],r[15]=i[15],this}copyPosition(t){let r=this.elements,i=t.elements;return r[12]=i[12],r[13]=i[13],r[14]=i[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,i){return this.determinantAffine()===0?(t.set(1,0,0),r.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,r,i){return this.set(t.x,r.x,i.x,0,t.y,r.y,i.y,0,t.z,r.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let r=this.elements,i=t.elements,a=1/Ai.setFromMatrixColumn(t,0).length(),n=1/Ai.setFromMatrixColumn(t,1).length(),s=1/Ai.setFromMatrixColumn(t,2).length();return r[0]=i[0]*a,r[1]=i[1]*a,r[2]=i[2]*a,r[3]=0,r[4]=i[4]*n,r[5]=i[5]*n,r[6]=i[6]*n,r[7]=0,r[8]=i[8]*s,r[9]=i[9]*s,r[10]=i[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,i=t.x,a=t.y,n=t.z,s=Math.cos(i),l=Math.sin(i),o=Math.cos(a),h=Math.sin(a),c=Math.cos(n),p=Math.sin(n);if(t.order==="XYZ"){let d=s*c,g=s*p,x=l*c,S=l*p;r[0]=o*c,r[4]=-o*p,r[8]=h,r[1]=g+x*h,r[5]=d-S*h,r[9]=-l*o,r[2]=S-d*h,r[6]=x+g*h,r[10]=s*o}else if(t.order==="YXZ"){let d=o*c,g=o*p,x=h*c,S=h*p;r[0]=d+S*l,r[4]=x*l-g,r[8]=s*h,r[1]=s*p,r[5]=s*c,r[9]=-l,r[2]=g*l-x,r[6]=S+d*l,r[10]=s*o}else if(t.order==="ZXY"){let d=o*c,g=o*p,x=h*c,S=h*p;r[0]=d-S*l,r[4]=-s*p,r[8]=x+g*l,r[1]=g+x*l,r[5]=s*c,r[9]=S-d*l,r[2]=-s*h,r[6]=l,r[10]=s*o}else if(t.order==="ZYX"){let d=s*c,g=s*p,x=l*c,S=l*p;r[0]=o*c,r[4]=x*h-g,r[8]=d*h+S,r[1]=o*p,r[5]=S*h+d,r[9]=g*h-x,r[2]=-h,r[6]=l*o,r[10]=s*o}else if(t.order==="YZX"){let d=s*o,g=s*h,x=l*o,S=l*h;r[0]=o*c,r[4]=S-d*p,r[8]=x*p+g,r[1]=p,r[5]=s*c,r[9]=-l*c,r[2]=-h*c,r[6]=g*p+x,r[10]=d-S*p}else if(t.order==="XZY"){let d=s*o,g=s*h,x=l*o,S=l*h;r[0]=o*c,r[4]=-p,r[8]=h*c,r[1]=d*p+S,r[5]=s*c,r[9]=g*p-x,r[2]=x*p-g,r[6]=l*c,r[10]=S*p+d}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ec,t,bc)}lookAt(t,r,i){let a=this.elements;return ur.subVectors(t,r),ur.lengthSq()===0&&(ur.z=1),ur.normalize(),ni.crossVectors(i,ur),ni.lengthSq()===0&&(Math.abs(i.z)===1?ur.x+=1e-4:ur.z+=1e-4,ur.normalize(),ni.crossVectors(i,ur)),ni.normalize(),ka.crossVectors(ur,ni),a[0]=ni.x,a[4]=ka.x,a[8]=ur.x,a[1]=ni.y,a[5]=ka.y,a[9]=ur.y,a[2]=ni.z,a[6]=ka.z,a[10]=ur.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,s=i[0],l=i[4],o=i[8],h=i[12],c=i[1],p=i[5],d=i[9],g=i[13],x=i[2],S=i[6],v=i[10],m=i[14],w=i[3],A=i[7],T=i[11],P=i[15],C=a[0],f=a[4],b=a[8],I=a[12],G=a[1],O=a[5],j=a[9],H=a[13],Z=a[2],J=a[6],oe=a[10],X=a[14],pe=a[3],K=a[7],$=a[11],ze=a[15];return n[0]=s*C+l*G+o*Z+h*pe,n[4]=s*f+l*O+o*J+h*K,n[8]=s*b+l*j+o*oe+h*$,n[12]=s*I+l*H+o*X+h*ze,n[1]=c*C+p*G+d*Z+g*pe,n[5]=c*f+p*O+d*J+g*K,n[9]=c*b+p*j+d*oe+g*$,n[13]=c*I+p*H+d*X+g*ze,n[2]=x*C+S*G+v*Z+m*pe,n[6]=x*f+S*O+v*J+m*K,n[10]=x*b+S*j+v*oe+m*$,n[14]=x*I+S*H+v*X+m*ze,n[3]=w*C+A*G+T*Z+P*pe,n[7]=w*f+A*O+T*J+P*K,n[11]=w*b+A*j+T*oe+P*$,n[15]=w*I+A*H+T*X+P*ze,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[12],s=t[1],l=t[5],o=t[9],h=t[13],c=t[2],p=t[6],d=t[10],g=t[14],x=t[3],S=t[7],v=t[11],m=t[15],w=o*g-h*d,A=l*g-h*p,T=l*d-o*p,P=s*g-h*c,C=s*d-o*c,f=s*p-l*c;return r*(S*w-v*A+m*T)-i*(x*w-v*P+m*C)+a*(x*A-S*P+m*f)-n*(x*T-S*C+v*f)}determinantAffine(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[1],s=t[5],l=t[9],o=t[2],h=t[6],c=t[10];return r*(s*c-l*h)-i*(n*c-l*o)+a*(n*h-s*o)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,i){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=r,a[14]=i),this}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],l=t[5],o=t[6],h=t[7],c=t[8],p=t[9],d=t[10],g=t[11],x=t[12],S=t[13],v=t[14],m=t[15],w=r*l-i*s,A=r*o-a*s,T=r*h-n*s,P=i*o-a*l,C=i*h-n*l,f=a*h-n*o,b=c*S-p*x,I=c*v-d*x,G=c*m-g*x,O=p*v-d*S,j=p*m-g*S,H=d*m-g*v,Z=w*H-A*j+T*O+P*G-C*I+f*b;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/Z;return t[0]=(l*H-o*j+h*O)*J,t[1]=(a*j-i*H-n*O)*J,t[2]=(S*f-v*C+m*P)*J,t[3]=(d*C-p*f-g*P)*J,t[4]=(o*G-s*H-h*I)*J,t[5]=(r*H-a*G+n*I)*J,t[6]=(v*T-x*f-m*A)*J,t[7]=(c*f-d*T+g*A)*J,t[8]=(s*j-l*G+h*b)*J,t[9]=(i*G-r*j-n*b)*J,t[10]=(x*C-S*T+m*w)*J,t[11]=(p*T-c*C-g*w)*J,t[12]=(l*I-s*O-o*b)*J,t[13]=(r*O-i*I+a*b)*J,t[14]=(S*A-x*P-v*w)*J,t[15]=(c*P-p*A+d*w)*J,this}scale(t){let r=this.elements,i=t.x,a=t.y,n=t.z;return r[0]*=i,r[4]*=a,r[8]*=n,r[1]*=i,r[5]*=a,r[9]*=n,r[2]*=i,r[6]*=a,r[10]*=n,r[3]*=i,r[7]*=a,r[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,i,a))}makeTranslation(t,r,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,i,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,r,-i,0,0,i,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,0,i,0,0,1,0,0,-i,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,0,i,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let i=Math.cos(r),a=Math.sin(r),n=1-i,s=t.x,l=t.y,o=t.z,h=n*s,c=n*l;return this.set(h*s+i,h*l-a*o,h*o+a*l,0,h*l+a*o,c*l+i,c*o-a*s,0,h*o-a*l,c*o+a*s,n*o*o+i,0,0,0,0,1),this}makeScale(t,r,i){return this.set(t,0,0,0,0,r,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,r,i,a,n,s){return this.set(1,i,n,0,t,1,s,0,r,a,1,0,0,0,0,1),this}compose(t,r,i){let a=this.elements,n=r._x,s=r._y,l=r._z,o=r._w,h=n+n,c=s+s,p=l+l,d=n*h,g=n*c,x=n*p,S=s*c,v=s*p,m=l*p,w=o*h,A=o*c,T=o*p,P=i.x,C=i.y,f=i.z;return a[0]=(1-(S+m))*P,a[1]=(g+T)*P,a[2]=(x-A)*P,a[3]=0,a[4]=(g-T)*C,a[5]=(1-(d+m))*C,a[6]=(v+w)*C,a[7]=0,a[8]=(x+A)*f,a[9]=(v-w)*f,a[10]=(1-(d+S))*f,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,r,i){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return i.set(1,1,1),r.identity(),this;let s=Ai.set(a[0],a[1],a[2]).length(),l=Ai.set(a[4],a[5],a[6]).length(),o=Ai.set(a[8],a[9],a[10]).length();n<0&&(s=-s),Mr.copy(this);let h=1/s,c=1/l,p=1/o;return Mr.elements[0]*=h,Mr.elements[1]*=h,Mr.elements[2]*=h,Mr.elements[4]*=c,Mr.elements[5]*=c,Mr.elements[6]*=c,Mr.elements[8]*=p,Mr.elements[9]*=p,Mr.elements[10]*=p,r.setFromRotationMatrix(Mr),i.x=s,i.y=l,i.z=o,this}makePerspective(t,r,i,a,n,s,l=Ur,o=!1){let h=this.elements,c=2*n/(r-t),p=2*n/(i-a),d=(r+t)/(r-t),g=(i+a)/(i-a),x,S;if(o)x=n/(s-n),S=s*n/(s-n);else if(l===Ur)x=-(s+n)/(s-n),S=-2*s*n/(s-n);else if(l===Pa)x=-s/(s-n),S=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=p,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,r,i,a,n,s,l=Ur,o=!1){let h=this.elements,c=2/(r-t),p=2/(i-a),d=-(r+t)/(r-t),g=-(i+a)/(i-a),x,S;if(o)x=1/(s-n),S=s/(s-n);else if(l===Ur)x=-2/(s-n),S=-(s+n)/(s-n);else if(l===Pa)x=-1/(s-n),S=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=p,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=x,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<16;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<16;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t[r+9]=i[9],t[r+10]=i[10],t[r+11]=i[11],t[r+12]=i[12],t[r+13]=i[13],t[r+14]=i[14],t[r+15]=i[15],t}},Ai=new B,Mr=new At,Ec=new B(0,0,0),bc=new B(1,1,1),ni=new B,ka=new B,ur=new B,Zo=new At,Jo=new bi,ta=class yh{constructor(t=0,r=0,i=0,a=yh.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,i,a=this._order){return this._x=t,this._y=r,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,i=!0){let a=t.elements,n=a[0],s=a[4],l=a[8],o=a[1],h=a[5],c=a[9],p=a[2],d=a[6],g=a[10];switch(r){case"XYZ":this._y=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,g),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-st(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(o,h)):(this._y=Math.atan2(-p,n),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(o,n));break;case"ZYX":this._y=Math.asin(-st(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(o,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-p,n)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-st(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(l,n)):(this._x=Math.atan2(-c,g),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,i){return Zo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zo,r,i)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return Jo.setFromEuler(this),this.setFromQuaternion(Jo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ta.DEFAULT_ORDER="XYZ";var Th=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wc=0,Ko=new B,Ri=new bi,Gr=new At,Va=new B,la=new B,Ac=new B,Rc=new bi,$o=new B(1,0,0),Qo=new B(0,1,0),el=new B(0,0,1),tl={type:"added"},Cc={type:"removed"},Ci={type:"childadded",child:null},Yn={type:"childremoved",child:null},Zn=!0,Jn=!0,Dr=class Eh extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wc++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Eh.DEFAULT_UP.clone();let t=new B,r=new ta,i=new bi,a=new B(1,1,1);function n(){i.setFromEuler(r,!1)}function s(){r.setFromQuaternion(i,void 0,!1)}r._onChange(n),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new At},normalMatrix:{value:new at}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Zn,this.matrixWorldAutoUpdate=Jn,this.matrixWorldNeedsUpdate=!1,this.layers=new Th,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return Ri.setFromAxisAngle(t,r),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(t,r){return Ri.setFromAxisAngle(t,r),this.quaternion.premultiply(Ri),this}rotateX(t){return this.rotateOnAxis($o,t)}rotateY(t){return this.rotateOnAxis(Qo,t)}rotateZ(t){return this.rotateOnAxis(el,t)}translateOnAxis(t,r){return Ko.copy(t).applyQuaternion(this.quaternion),this.position.add(Ko.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis($o,t)}translateY(t){return this.translateOnAxis(Qo,t)}translateZ(t){return this.translateOnAxis(el,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gr.copy(this.matrixWorld).invert())}lookAt(t,r,i){t.isVector3?Va.copy(t):Va.set(t,r,i);let a=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gr.lookAt(la,Va,this.up):Gr.lookAt(Va,la,this.up),this.quaternion.setFromRotationMatrix(Gr),a&&(Gr.extractRotation(a.matrixWorld),Ri.setFromRotationMatrix(Gr),this.quaternion.premultiply(Ri.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(et("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tl),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(Cc),Yn.child=t,this.dispatchEvent(Yn),Yn.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tl),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let i=0,a=this.children.length;i<a;i++){let n=this.children[i].getObjectByProperty(t,r);if(n!==void 0)return n}}getObjectsByProperty(t,r,i=[]){this[t]===r&&i.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,r,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,t,Ac),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,Rc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let r=t.x,i=t.y,a=t.z,n=this.matrix.elements;n[12]+=r-n[0]*r-n[4]*i-n[8]*a,n[13]+=i-n[1]*r-n[5]*i-n[9]*a,n[14]+=a-n[2]*r-n[6]*i-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].updateMatrixWorld(t)}updateWorldMatrix(t,r,i=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),r===!0){let n=this.children;for(let s=0,l=n.length;s<l;s++)n[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let r=t===void 0||typeof t=="string",i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(l=>({...l})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let h=0,c=o.length;h<c;h++){let p=o[h];n(t.shapes,p)}else n(t.shapes,o)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,h=this.material.length;o<h;o++)l.push(n(t.materials,this.material[o]));a.material=l}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let l=0;l<this.children.length;l++)a.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];a.animations.push(n(t.animations,o))}}if(r){let l=s(t.geometries),o=s(t.materials),h=s(t.textures),c=s(t.images),p=s(t.shapes),d=s(t.skeletons),g=s(t.animations),x=s(t.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=a,i;function s(l){let o=[];for(let h in l){let c=l[h];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let i=0;i<t.children.length;i++){let a=t.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ir('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zn}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ir('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zn=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ir('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ir('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jn=t}};Dr.DEFAULT_UP=new B(0,1,0);var Zi=class extends Dr{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pc={type:"move"},Kn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let i=null,a=null,n=null,s=this._targetRay,l=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){n=!0;for(let x of e.hand.values()){let S=t.getJointPose(x,r),v=this._getHandJoint(o,x);S!==null&&(v.matrix.fromArray(S.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=S.radius),v.visible=S!==null}let h=o.joints["index-finger-tip"],c=o.joints["thumb-tip"],p=h.position.distanceTo(c.position),d=.02,g=.005;o.inputState.pinching&&p>d+g?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&p<=d-g&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(i=t.getPose(e.targetRaySpace,r),i===null&&a!==null&&(i=a),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Pc)))}return s!==null&&(s.visible=i!==null),l!==null&&(l.visible=a!==null),o!==null&&(o.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new Zi;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},gi={h:0,s:0,l:0};function $n(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var nt=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,i=mt.workingColorSpace){return this.r=e,this.g=t,this.b=r,mt.colorSpaceToWorking(this,i),this}setHSL(e,t,r,i=mt.workingColorSpace){if(e=Eo(e,1),t=st(t,0,1),r=st(r,0,1),t===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+t):r+t-r*t,n=2*r-a;this.r=$n(n,a,e+1/3),this.g=$n(n,a,e),this.b=$n(n,a,e-1/3)}return mt.colorSpaceToWorking(this,i),this}setStyle(e,t=nr){function r(a){a!==void 0&&parseFloat(a)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=i[1],s=i[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nr){let r=bh[e.toLowerCase()];return r!==void 0?this.setHex(r,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nr){return mt.workingToColorSpace($t.copy(this),e),Math.round(st($t.r*255,0,255))*65536+Math.round(st($t.g*255,0,255))*256+Math.round(st($t.b*255,0,255))}getHexString(e=nr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace($t.copy(this),t);let r=$t.r,i=$t.g,a=$t.b,n=Math.max(r,i,a),s=Math.min(r,i,a),l,o,h=(s+n)/2;if(s===n)l=0,o=0;else{let c=n-s;switch(o=h<=.5?c/(n+s):c/(2-n-s),n){case r:l=(i-a)/c+(i<a?6:0);break;case i:l=(a-r)/c+2;break;case a:l=(r-i)/c+4;break}l/=6}return e.h=l,e.s=o,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=nr){mt.workingToColorSpace($t.copy(this),e);let t=$t.r,r=$t.g,i=$t.b;return e!==nr?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,t,r){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(gi),Sr.s===0&&(Sr.h=gi.h),gi.s===0&&(gi.h=Sr.h);let r=Ta(Sr.h,gi.h,t),i=Ta(Sr.s,gi.s,t),a=Ta(Sr.l,gi.l,t);return this.setHSL(r,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*i,this.g=a[1]*t+a[4]*r+a[7]*i,this.b=a[2]*t+a[5]*r+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new nt;nt.NAMES=bh;var Lc=class extends Dr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ta,this.environmentIntensity=1,this.environmentRotation=new ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yr=new B,Wr=new B,Qn=new B,Xr=new B,Pi=new B,Li=new B,rl=new B,es=new B,ts=new B,rs=new B,is=new Lt,as=new Lt,ns=new Lt,uo=class Xi{constructor(t=new B,r=new B,i=new B){this.a=t,this.b=r,this.c=i}static getNormal(t,r,i,a){a.subVectors(i,r),yr.subVectors(t,r),a.cross(yr);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,r,i,a,n){yr.subVectors(a,r),Wr.subVectors(i,r),Qn.subVectors(t,r);let s=yr.dot(yr),l=yr.dot(Wr),o=yr.dot(Qn),h=Wr.dot(Wr),c=Wr.dot(Qn),p=s*h-l*l;if(p===0)return n.set(0,0,0),null;let d=1/p,g=(h*o-l*c)*d,x=(s*c-l*o)*d;return n.set(1-g-x,x,g)}static containsPoint(t,r,i,a){return this.getBarycoord(t,r,i,a,Xr)===null?!1:Xr.x>=0&&Xr.y>=0&&Xr.x+Xr.y<=1}static getInterpolation(t,r,i,a,n,s,l,o){return this.getBarycoord(t,r,i,a,Xr)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(n,Xr.x),o.addScaledVector(s,Xr.y),o.addScaledVector(l,Xr.z),o)}static getInterpolatedAttribute(t,r,i,a,n,s){return is.setScalar(0),as.setScalar(0),ns.setScalar(0),is.fromBufferAttribute(t,r),as.fromBufferAttribute(t,i),ns.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(is,n.x),s.addScaledVector(as,n.y),s.addScaledVector(ns,n.z),s}static isFrontFacing(t,r,i,a){return yr.subVectors(i,r),Wr.subVectors(t,r),yr.cross(Wr).dot(a)<0}set(t,r,i){return this.a.copy(t),this.b.copy(r),this.c.copy(i),this}setFromPointsAndIndices(t,r,i,a){return this.a.copy(t[r]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,r,i,a){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yr.subVectors(this.c,this.b),Wr.subVectors(this.a,this.b),yr.cross(Wr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return Xi.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,i,a,n){return Xi.getInterpolation(t,this.a,this.b,this.c,r,i,a,n)}containsPoint(t){return Xi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let i=this.a,a=this.b,n=this.c,s,l;Pi.subVectors(a,i),Li.subVectors(n,i),es.subVectors(t,i);let o=Pi.dot(es),h=Li.dot(es);if(o<=0&&h<=0)return r.copy(i);ts.subVectors(t,a);let c=Pi.dot(ts),p=Li.dot(ts);if(c>=0&&p<=c)return r.copy(a);let d=o*p-c*h;if(d<=0&&o>=0&&c<=0&&o-c>0)return s=o/(o-c),r.copy(i).addScaledVector(Pi,s);rs.subVectors(t,n);let g=Pi.dot(rs),x=Li.dot(rs);if(x>=0&&g<=x)return r.copy(n);let S=g*h-o*x;if(S<=0&&h>=0&&x<=0)return l=h/(h-x),r.copy(i).addScaledVector(Li,l);let v=c*x-g*p;if(v<=0&&p-c>=0&&g-x>=0)return rl.subVectors(n,a),l=(p-c)/(p-c+(g-x)),r.copy(a).addScaledVector(rl,l);let m=1/(v+S+d);return s=S*m,l=d*m,r.copy(i).addScaledVector(Pi,s).addScaledVector(Li,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},aa=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Tr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Tr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=Tr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Tr):Tr.fromBufferAttribute(a,n),Tr.applyMatrix4(e.matrixWorld),this.expandByPoint(Tr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Ga.copy(r.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}let i=e.children;for(let a=0,n=i.length;a<n;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Tr),Tr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),Wa.subVectors(this.max,ha),Ui.subVectors(e.a,ha),Ii.subVectors(e.b,ha),Ni.subVectors(e.c,ha),!ss(Uc,Ui,Ii,Ni,Wa)))return!1;si.subVectors(Ii,Ui),oi.subVectors(Ni,Ii),vi.subVectors(Ui,Ni);let t=[0,-si.z,si.y,0,-oi.z,oi.y,0,-vi.z,vi.y,si.z,0,-si.x,oi.z,0,-oi.x,vi.z,0,-vi.x,-si.y,si.x,0,-oi.y,oi.x,0,-vi.y,vi.x,0];return ss(t,Ui,Ii,Ni,Wa)?(Xa.crossVectors(si,oi),t=[Xa.x,Xa.y,Xa.z],ss(t,Ui,Ii,Ni,Wa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jr=[new B,new B,new B,new B,new B,new B,new B,new B],Tr=new B,Ga=new aa,Ui=new B,Ii=new B,Ni=new B,si=new B,oi=new B,vi=new B,ha=new B,Wa=new B,Xa=new B,_i=new B,Uc=[1,0,0,0,1,0,0,0,1];function ss(e,t,r,i,a){for(let n=0,s=e.length-3;n<=s;n+=3){_i.fromArray(e,n);let l=a.x*Math.abs(_i.x)+a.y*Math.abs(_i.y)+a.z*Math.abs(_i.z),o=t.dot(_i),h=r.dot(_i),c=i.dot(_i);if(Math.max(-Math.max(o,h,c),Math.min(o,h,c))>l)return!1}return!0}var Ft=new B,ja=new Ue,Ic=0,ti=class extends Ei{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ic++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=vh,this.updateRanges=[],this.gpuType=ir,this.version=0,this._normalizationScale=e!==void 0?Fn(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,t,r,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bo(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wo(e,this.array)}},wh=class extends ti{constructor(e,t,r){super(new Uint16Array(e),t,r)}},Ah=class extends ti{constructor(e,t,r){super(new Uint32Array(e),t,r)}},Ct=class extends ti{constructor(e,t,r){super(new Float32Array(e),t,r)}},Nc=new aa,ua=new B,os=new B,Na=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):Nc.setFromPoints(e).getCenter(r);let i=0;for(let a=0,n=e.length;a<n;a++)i=Math.max(i,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),i=(r-this.radius)*.5;this.center.addScaledVector(ua,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(os.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(os)),this.expandByPoint(ua.copy(e.center).sub(os))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dc=0,mr=new At,ls=new Dr,Di=new B,cr=new aa,ca=new aa,Fr=new B,qa=new B,Ya=new B,lr=class Rh extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dc++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ku(t)?Ah:wh)(t,1):this.index=t,this}setIndirect(t,r=0){return this.indirect=t,this.indirectOffset=r,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,i=0){this.groups.push({start:t,count:r,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new at().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mr.makeRotationFromQuaternion(t),this.applyMatrix4(mr),this}rotateX(t){return mr.makeRotationX(t),this.applyMatrix4(mr),this}rotateY(t){return mr.makeRotationY(t),this.applyMatrix4(mr),this}rotateZ(t){return mr.makeRotationZ(t),this.applyMatrix4(mr),this}translate(t,r,i){return mr.makeTranslation(t,r,i),this.applyMatrix4(mr),this}scale(t,r,i){return mr.makeScale(t,r,i),this.applyMatrix4(mr),this}lookAt(t){return ls.lookAt(t),ls.updateMatrix(),this.applyMatrix4(ls.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let i=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ct(i,3))}else{let i=Math.min(t.length,r.count);for(let a=0;a<i;a++){let n=t[a];r.setXYZ(a,n.x,n.y,n.z||0)}t.length>r.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new aa);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let i=0,a=r.length;i<a;i++){let n=r[i];cr.setFromBufferAttribute(n),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,cr.min),Ya.addVectors(this.boundingBox.max,cr.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Ya)):(this.boundingBox.expandByPoint(cr.min),this.boundingBox.expandByPoint(cr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Na);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(cr.setFromBufferAttribute(t),r)for(let n=0,s=r.length;n<s;n++){let l=r[n];ca.setFromBufferAttribute(l),this.morphTargetsRelative?(qa.addVectors(cr.min,ca.min),Ya.addVectors(cr.max,ca.max),cr.expandByPoint(qa),cr.expandByPoint(Ya)):(cr.expandByPoint(ca.min),cr.expandByPoint(ca.max))}cr.getCenter(i);let a=0;for(let n=0,s=t.count;n<s;n++)Fr.fromBufferAttribute(t,n),a=Math.max(a,i.distanceToSquared(Fr));if(r)for(let n=0,s=r.length;n<s;n++){let l=r[n],o=this.morphTargetsRelative;for(let h=0,c=l.count;h<c;h++)Fr.fromBufferAttribute(l,h),o&&(Di.fromBufferAttribute(t,h),Fr.add(Di)),a=Math.max(a,i.distanceToSquared(Fr))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=r.position,a=r.normal,n=r.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new ti(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let l=[],o=[],h=new Uint8Array(i.count);for(let I=0;I<i.count;I++)l[I]=new B,o[I]=new B;let c=new B,p=new B,d=new B,g=new Ue,x=new Ue,S=new Ue,v=new B,m=new B;function w(I,G,O){h[I]=h[G]=h[O]=1,c.fromBufferAttribute(i,I),p.fromBufferAttribute(i,G),d.fromBufferAttribute(i,O),g.fromBufferAttribute(n,I),x.fromBufferAttribute(n,G),S.fromBufferAttribute(n,O),p.sub(c),d.sub(c),x.sub(g),S.sub(g);let j=1/(x.x*S.y-S.x*x.y);isFinite(j)&&(v.copy(p).multiplyScalar(S.y).addScaledVector(d,-x.y).multiplyScalar(j),m.copy(d).multiplyScalar(x.x).addScaledVector(p,-S.x).multiplyScalar(j),l[I].add(v),l[G].add(v),l[O].add(v),o[I].add(m),o[G].add(m),o[O].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let I=0,G=A.length;I<G;++I){let O=A[I],j=O.start,H=O.count;for(let Z=j,J=Math.min(t.count,j+H);Z<J;Z+=3)w(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let T=new B,P=new B,C=new B,f=new B;function b(I){C.fromBufferAttribute(a,I),f.copy(C);let G=l[I];T.copy(G),T.sub(C.multiplyScalar(C.dot(G))).normalize(),T.lengthSq()===0&&(Math.abs(f.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(f,T).normalize()),P.crossVectors(f,G);let O=P.dot(o[I])<0?-1:1;s.setXYZW(I,T.x,T.y,T.z,O)}for(let I=0,G=i.count;I<G;++I)h[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==r.count)i=new ti(new Float32Array(r.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let a=new B,n=new B,s=new B,l=new B,o=new B,h=new B,c=new B,p=new B;if(t)for(let d=0,g=t.count;d<g;d+=3){let x=t.getX(d+0),S=t.getX(d+1),v=t.getX(d+2);a.fromBufferAttribute(r,x),n.fromBufferAttribute(r,S),s.fromBufferAttribute(r,v),c.subVectors(s,n),p.subVectors(a,n),c.cross(p),l.fromBufferAttribute(i,x),o.fromBufferAttribute(i,S),h.fromBufferAttribute(i,v),l.add(c),o.add(c),h.add(c),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(S,o.x,o.y,o.z),i.setXYZ(v,h.x,h.y,h.z)}else for(let d=0,g=r.count;d<g;d+=3)a.fromBufferAttribute(r,d+0),n.fromBufferAttribute(r,d+1),s.fromBufferAttribute(r,d+2),c.subVectors(s,n),p.subVectors(a,n),c.cross(p),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,i=t.count;r<i;r++)Fr.fromBufferAttribute(t,r),Fr.normalize(),t.setXYZ(r,Fr.x,Fr.y,Fr.z)}toNonIndexed(){function t(l,o){let h=l.array,c=l.itemSize,p=l.normalized,d=new h.constructor(o.length*c),g=0,x=0;for(let S=0,v=o.length;S<v;S++){l.isInterleavedBufferAttribute?g=o[S]*l.data.stride+l.offset:g=o[S]*c;for(let m=0;m<c;m++)d[x++]=h[g++]}return new ti(d,c,p)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new Rh,i=this.index.array,a=this.attributes;for(let l in a){let o=a[l],h=t(o,i);r.setAttribute(l,h)}let n=this.morphAttributes;for(let l in n){let o=[],h=n[l];for(let c=0,p=h.length;c<p;c++){let d=h[c],g=t(d,i);o.push(g)}r.morphAttributes[l]=o}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let l=0,o=s.length;l<o;l++){let h=s[l];r.addGroup(h.start,h.count,h.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let h in o)o[h]!==void 0&&(t[h]=o[h]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let i=this.attributes;for(let o in i){let h=i[o];t.data.attributes[o]=h.toJSON(t.data)}let a={},n=!1;for(let o in this.morphAttributes){let h=this.morphAttributes[o],c=[];for(let p=0,d=h.length;p<d;p++){let g=h[p];c.push(g.toJSON(t.data))}c.length>0&&(a[o]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(r))}let n=t.morphAttributes;for(let h in n){let c=[],p=n[h];for(let d=0,g=p.length;d<g;d++)c.push(p[d].clone(r));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let p=s[h];this.addGroup(p.start,p.count,p.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vh,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[r+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=il(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let r=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(r,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=il(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let r={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return r.usage=this.usage,r}};function il(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=di()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var er=new B,al=class Ch{constructor(t,r,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=r,this.offset=i,this.normalized=a,this._normalizationScale=t!==void 0?Fn(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let r=0,i=this.data.count;r<i;r++)er.fromBufferAttribute(this,r),er.applyMatrix4(t),this.setXYZ(r,er.x,er.y,er.z);return this}applyNormalMatrix(t){for(let r=0,i=this.count;r<i;r++)er.fromBufferAttribute(this,r),er.applyNormalMatrix(t),this.setXYZ(r,er.x,er.y,er.z);return this}transformDirection(t){for(let r=0,i=this.count;r<i;r++)er.fromBufferAttribute(this,r),er.transformDirection(t),this.setXYZ(r,er.x,er.y,er.z);return this}getComponent(t,r){let i=this.array[t*this.data.stride+this.offset+r];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,r,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+r]=i,this}setX(t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset]=r,this}setY(t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+1]=r,this}setZ(t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+2]=r,this}setW(t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+3]=r,this}getX(t){let r=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(r=this._denormalize(r)),r}getY(t){let r=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(r=this._denormalize(r)),r}getZ(t){let r=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(r=this._denormalize(r)),r}getW(t){let r=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(r=this._denormalize(r)),r}setXY(t,r,i){return t=t*this.data.stride+this.offset,this.normalized&&(r=this._normalize(r),i=this._normalize(i)),this.data.array[t+0]=r,this.data.array[t+1]=i,this}setXYZ(t,r,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(r=this._normalize(r),i=this._normalize(i),a=this._normalize(a)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=a,this}setXYZW(t,r,i,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(r=this._normalize(r),i=this._normalize(i),a=this._normalize(a),n=this._normalize(n)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){In("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)r.push(this.data.array[a+n])}return new ti(new this.array.constructor(r),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ch(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){In("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)r.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:r,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let r=this._normalizationScale;return r!==void 0?Math.max(t/r,-1):bo(t,this.data.array)}_normalize(t){let r=this._normalizationScale;return r!==void 0?Math.round(t*r):wo(t,this.data.array)}},hs=new B,Fc=new B,zc=new at,hi=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=hs.subVectors(r,t).cross(Fc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let i=e.delta(hs),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return r===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||zc.getNormalMatrix(e),i=this.coplanarPoint(hs).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bc=0,na=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bc++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Ma,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=Ql,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gn,this.stencilZFail=Gn,this.stencilZPass=Gn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector2&&r&&r.isVector2||i&&i.isEuler&&r&&r.isEuler||i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(a){let n=[];for(let s in a){let l=a[s];delete l.metadata,n.push(l)}return n}if(t){let a=i(e.textures),n=i(e.images);a.length>0&&(r.textures=a),n.length>0&&(r.images=n)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new hi().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Ue().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let i=t.length;r=new Array(i);for(let a=0;a!==i;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ph=class extends na{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oi,da=new B,Fi=new B,zi=new B,Bi=new Ue,pa=new Ue,Lh=new At,Za=new B,fa=new B,Ja=new B,nl=new Ue,us=new Ue,sl=new Ue,Hc=class extends Dr{constructor(e=new Ph){if(super(),this.isSprite=!0,this.type="Sprite",Oi===void 0){Oi=new lr;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new Oc(t,5);Oi.setIndex([0,1,2,0,2,3]),Oi.setAttribute("position",new al(r,3,0,!1)),Oi.setAttribute("uv",new al(r,2,3,!1))}this.geometry=Oi,this.material=e,this.center=new Ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fi.setFromMatrixScale(this.matrixWorld),Lh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fi.multiplyScalar(-zi.z);let r=this.material.rotation,i,a;r!==0&&(a=Math.cos(r),i=Math.sin(r));let n=this.center;Ka(Za.set(-.5,-.5,0),zi,n,Fi,i,a),Ka(fa.set(.5,-.5,0),zi,n,Fi,i,a),Ka(Ja.set(.5,.5,0),zi,n,Fi,i,a),nl.set(0,0),us.set(1,0),sl.set(1,1);let s=e.ray.intersectTriangle(Za,fa,Ja,!1,da);if(s===null&&(Ka(fa.set(-.5,.5,0),zi,n,Fi,i,a),us.set(0,1),s=e.ray.intersectTriangle(Za,Ja,fa,!1,da),s===null))return;let l=e.ray.origin.distanceTo(da);l<e.near||l>e.far||t.push({distance:l,point:da.clone(),uv:uo.getInterpolation(da,Za,fa,Ja,nl,us,sl,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ka(e,t,r,i,a,n){Bi.subVectors(e,r).addScalar(.5).multiply(i),a!==void 0?(pa.x=n*Bi.x-a*Bi.y,pa.y=a*Bi.x+n*Bi.y):pa.copy(Bi),e.copy(t),e.x+=pa.x,e.y+=pa.y,e.applyMatrix4(Lh)}var qr=new B,cs=new B,$a=new B,Qa=new B,Uh=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qr.copy(this.origin).addScaledVector(this.direction,t),qr.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){cs.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),Qa.copy(this.origin).sub(cs);let a=e.distanceTo(t)*.5,n=-this.direction.dot($a),s=Qa.dot(this.direction),l=-Qa.dot($a),o=Qa.lengthSq(),h=Math.abs(1-n*n),c,p,d,g;if(h>0)if(c=n*l-s,p=n*s-l,g=a*h,c>=0)if(p>=-g)if(p<=g){let x=1/h;c*=x,p*=x,d=c*(c+n*p+2*s)+p*(n*c+p+2*l)+o}else p=a,c=Math.max(0,-(n*p+s)),d=-c*c+p*(p+2*l)+o;else p=-a,c=Math.max(0,-(n*p+s)),d=-c*c+p*(p+2*l)+o;else p<=-g?(c=Math.max(0,-(-n*a+s)),p=c>0?-a:Math.min(Math.max(-a,-l),a),d=-c*c+p*(p+2*l)+o):p<=g?(c=0,p=Math.min(Math.max(-a,-l),a),d=p*(p+2*l)+o):(c=Math.max(0,-(n*a+s)),p=c>0?a:Math.min(Math.max(-a,-l),a),d=-c*c+p*(p+2*l)+o);else p=n>0?-a:a,c=Math.max(0,-(n*p+s)),d=-c*c+p*(p+2*l)+o;return r&&r.copy(this.origin).addScaledVector(this.direction,c),i&&i.copy(cs).addScaledVector($a,p),d}intersectSphere(e,t){if(e.radius<0)return null;qr.subVectors(e.center,this.origin);let r=qr.dot(this.direction),i=qr.dot(qr)-r*r,a=e.radius*e.radius;if(i>a)return null;let n=Math.sqrt(a-i),s=r-n,l=r+n;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,i,a,n,s,l,o=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,p=this.origin;return o>=0?(r=(e.min.x-p.x)*o,i=(e.max.x-p.x)*o):(r=(e.max.x-p.x)*o,i=(e.min.x-p.x)*o),h>=0?(a=(e.min.y-p.y)*h,n=(e.max.y-p.y)*h):(a=(e.max.y-p.y)*h,n=(e.min.y-p.y)*h),r>n||a>i||((a>r||isNaN(r))&&(r=a),(n<i||isNaN(i))&&(i=n),c>=0?(s=(e.min.z-p.z)*c,l=(e.max.z-p.z)*c):(s=(e.max.z-p.z)*c,l=(e.min.z-p.z)*c),r>l||s>i)||((s>r||r!==r)&&(r=s),(l<i||i!==i)&&(i=l),i<0)?null:this.at(r>=0?r:i,t)}intersectsBox(e){return this.intersectBox(e,qr)!==null}intersectTriangle(e,t,r,i,a){let n=this.origin,s=this.direction,l=s.x,o=s.y,h=s.z,c=e.x-n.x,p=e.y-n.y,d=e.z-n.z,g=t.x-n.x,x=t.y-n.y,S=t.z-n.z,v=r.x-n.x,m=r.y-n.y,w=r.z-n.z,A=Math.abs(l),T=Math.abs(o),P=Math.abs(h),C,f,b,I,G,O,j,H,Z,J,oe,X;if(A>=T&&A>=P?(b=l,O=c,Z=g,X=v,l>=0?(C=o,f=h,I=p,G=d,j=x,H=S,J=m,oe=w):(C=h,f=o,I=d,G=p,j=S,H=x,J=w,oe=m)):T>=P?(b=o,O=p,Z=x,X=m,o>=0?(C=h,f=l,I=d,G=c,j=S,H=g,J=w,oe=v):(C=l,f=h,I=c,G=d,j=g,H=S,J=v,oe=w)):(b=h,O=d,Z=S,X=w,h>=0?(C=l,f=o,I=c,G=p,j=g,H=x,J=v,oe=m):(C=o,f=l,I=p,G=c,j=x,H=g,J=m,oe=v)),b===0)return null;let pe=C/b,K=f/b,$=1/b,ze=I-pe*O,Ve=G-K*O,ie=j-pe*Z,me=H-K*Z,Ne=J-pe*X,Ge=oe-K*X,qe=Ne*me-Ge*ie,ye=ze*Ge-Ve*Ne,it=ie*Ve-me*ze;if(i){if(qe<0||ye<0||it<0)return null}else if((qe<0||ye<0||it<0)&&(qe>0||ye>0||it>0))return null;let ut=qe+ye+it;if(ut===0)return null;let je=$*(qe*O+ye*Z+it*X);return(ut>0?je<0:je>0)?null:this.at(je/ut,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dn=class extends na{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ol=new At,xi=new Uh,en=new Na,ll=new B,tn=new B,rn=new B,an=new B,hl=new B,ul=new B,cl=new B,nn=new Ue,sn=new Ue,on=new Ue,ds=new Lt,ln=new Lt,dl=new B,hn=new B,sr=class extends Dr{constructor(e=new lr,t=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){let i=this.geometry,a=i.attributes[e],n=i.morphAttributes[e],s=i.morphTargetsRelative;r.fromBufferAttribute(a,t);let l=this.morphTargetInfluences;if(n&&l){ln.setScalar(0);for(let o=0,h=n.length;o<h;o++){let c=l[o];c!==0&&(ds.fromBufferAttribute(n[o],t),s?ln.addScaledVector(ds,c):ln.addScaledVector(ds.sub(r),c))}r.add(ln)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),en.copy(r.boundingSphere),en.applyMatrix4(a),xi.copy(e.ray).recast(e.near),!(en.containsPoint(xi.origin)===!1&&(xi.intersectSphere(en,ll)===null||xi.origin.distanceToSquared(ll)>(e.far-e.near)**2))&&(ol.copy(a).invert(),xi.copy(e.ray).applyMatrix4(ol),!(r.boundingBox!==null&&xi.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,r){let i,a=this.geometry,n=this.material,s=a.index,l=a.attributes.position,o=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,p=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let g=0,x=p.length;g<x;g++){let S=p[g],v=n[S.materialIndex],m=Math.max(S.start,d.start),w=Math.min(s.count,Math.min(S.start+S.count,d.start+d.count));for(let A=m,T=w;A<T;A+=3){let P=s.getX(A),C=s.getX(A+1),f=s.getX(A+2);i=un(this,v,e,r,o,h,c,P,C,f),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=S.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(s.count,d.start+d.count);for(let S=g,v=x;S<v;S+=3){let m=s.getX(S),w=s.getX(S+1),A=s.getX(S+2);i=un(this,n,e,r,o,h,c,m,w,A),i&&(i.faceIndex=Math.floor(S/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(n))for(let g=0,x=p.length;g<x;g++){let S=p[g],v=n[S.materialIndex],m=Math.max(S.start,d.start),w=Math.min(l.count,Math.min(S.start+S.count,d.start+d.count));for(let A=m,T=w;A<T;A+=3){let P=A,C=A+1,f=A+2;i=un(this,v,e,r,o,h,c,P,C,f),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=S.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let S=g,v=x;S<v;S+=3){let m=S,w=S+1,A=S+2;i=un(this,n,e,r,o,h,c,m,w,A),i&&(i.faceIndex=Math.floor(S/3),t.push(i))}}}};function kc(e,t,r,i,a,n,s,l){let o;if(t.side===or?o=i.intersectTriangle(s,n,a,!0,l):o=i.intersectTriangle(a,n,s,t.side===Si,l),o===null)return null;hn.copy(l),hn.applyMatrix4(e.matrixWorld);let h=r.ray.origin.distanceTo(hn);return h<r.near||h>r.far?null:{distance:h,point:hn.clone(),object:e}}function un(e,t,r,i,a,n,s,l,o,h){e.getVertexAttribute("position",l,tn),e.getVertexAttribute("position",o,rn),e.getVertexAttribute("position",h,an);let c=kc(e,t,r,i,tn,rn,an,dl);if(c){let p=new B;uo.getBarycoord(dl,tn,rn,an,p),a&&(e.getVertexAttribute("uv",l,nn),e.getVertexAttribute("uv",o,sn),e.getVertexAttribute("uv",h,on),c.uv=new Ue().addScaledVector(nn,p.x).addScaledVector(sn,p.y).addScaledVector(on,p.z)),n&&(e.getVertexAttribute("uv1",l,nn),e.getVertexAttribute("uv1",o,sn),e.getVertexAttribute("uv1",h,on),c.uv1=new Ue().addScaledVector(nn,p.x).addScaledVector(sn,p.y).addScaledVector(on,p.z)),s&&(e.getVertexAttribute("normal",l,hl),e.getVertexAttribute("normal",o,ul),e.getVertexAttribute("normal",h,cl),c.normal=new B().addScaledVector(hl,p.x).addScaledVector(ul,p.y).addScaledVector(cl,p.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:l,b:o,c:h,normal:new B,materialIndex:0};uo.getNormal(tn,rn,an,d.normal),c.face=d,c.barycoord=p}return c}var co=class extends fr{constructor(e=null,t=1,r=1,i,a,n,s,l,o=Dt,h=Dt,c,p){super(null,n,s,l,o,h,i,a,c,p),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pv=new At,Lv=new At;var Uv=new aa,Iv=new At,Nv=new sr,Dv=new Na;var Mi=new Na,Vc=new Ue(.5,.5),cn=new B,Ia=class{constructor(e=new hi,t=new hi,r=new hi,i=new hi,a=new hi,n=new hi){this.planes=[e,t,r,i,a,n]}set(e,t,r,i,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(i),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ur,r=!1){let i=this.planes,a=e.elements,n=a[0],s=a[1],l=a[2],o=a[3],h=a[4],c=a[5],p=a[6],d=a[7],g=a[8],x=a[9],S=a[10],v=a[11],m=a[12],w=a[13],A=a[14],T=a[15];if(i[0].setComponents(o-n,d-h,v-g,T-m).normalize(),i[1].setComponents(o+n,d+h,v+g,T+m).normalize(),i[2].setComponents(o+s,d+c,v+x,T+w).normalize(),i[3].setComponents(o-s,d-c,v-x,T-w).normalize(),r)i[4].setComponents(l,p,S,A).normalize(),i[5].setComponents(o-l,d-p,v-S,T-A).normalize();else if(i[4].setComponents(o-l,d-p,v-S,T-A).normalize(),t===Ur)i[5].setComponents(o+l,d+p,v+S,T+A).normalize();else if(t===Pa)i[5].setComponents(l,p,S,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);let t=Vc.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(cn.x=i.normal.x>0?e.max.x:e.min.x,cn.y=i.normal.y>0?e.max.y:e.min.y,cn.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(cn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pl=new At,Gc=class Ih{constructor(){this.coordinateSystem=Ur,this._frustums=[],this._count=0}setFromArrayCamera(t){let r=t.cameras,i=this._frustums;for(let a=0;a<r.length;a++){let n=r[a];pl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),i[a]===void 0&&(i[a]=new Ia),i[a].setFromProjectionMatrix(pl,n.coordinateSystem,n.reversedDepth)}return this._count=r.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsBox(t))return!0;return!1}containsPoint(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let r=this._frustums,i=t._frustums;for(let a=0;a<t._count;a++)r[a]===void 0&&(r[a]=new Ia),r[a].copy(i[a]);return this._count=t._count,this}clone(){return new Ih().copy(this)}};var Ov=new At,Fv=new Uh,zv=new Na,Bv=new B;var Nh=class extends fr{constructor(e=[],t=ci,r,i,a,n,s,l,o,h){super(e,t,r,i,a,n,s,l,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wc=class extends fr{constructor(e,t,r,i,a,n,s,l,o){super(e,t,r,i,a,n,s,l,o),this.isCanvasTexture=!0,this.needsUpdate=!0}},ra=class extends fr{constructor(e,t,r=kr,i,a,n,s=Dt,l=Dt,o,h=ri,c=1){if(h!==ri&&h!==Kr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:c};super(p,i,a,n,s,l,h,r,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ao(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Dh=class extends ra{constructor(e,t=kr,r=ci,i,a,n=Dt,s=Dt,l,o=ri){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,r,i,a,n,s,l,o),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Oh=class extends fr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zn=class Fh extends lr{constructor(t=1,r=1,i=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:i,widthSegments:a,heightSegments:n,depthSegments:s};let l=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let o=[],h=[],c=[],p=[],d=0,g=0;x("z","y","x",-1,-1,i,r,t,s,n,0),x("z","y","x",1,-1,i,r,-t,s,n,1),x("x","z","y",1,1,t,i,r,a,s,2),x("x","z","y",1,-1,t,i,-r,a,s,3),x("x","y","z",1,-1,t,r,i,a,n,4),x("x","y","z",-1,-1,t,r,-i,a,n,5),this.setIndex(o),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(p,2));function x(S,v,m,w,A,T,P,C,f,b,I){let G=T/f,O=P/b,j=T/2,H=P/2,Z=C/2,J=f+1,oe=b+1,X=0,pe=0,K=new B;for(let $=0;$<oe;$++){let ze=$*O-H;for(let Ve=0;Ve<J;Ve++){let ie=Ve*G-j;K[S]=ie*w,K[v]=ze*A,K[m]=Z,h.push(K.x,K.y,K.z),K[S]=0,K[v]=0,K[m]=C>0?1:-1,c.push(K.x,K.y,K.z),p.push(Ve/f),p.push(1-$/b),X+=1}}for(let $=0;$<b;$++)for(let ze=0;ze<f;ze++){let Ve=d+ze+J*$,ie=d+ze+J*($+1),me=d+(ze+1)+J*($+1),Ne=d+(ze+1)+J*$;o.push(Ve,ie,Ne),o.push(ie,me,Ne),pe+=6}l.addGroup(g,pe,I),g+=pe,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fh(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Xc=class zh extends lr{constructor(t=1,r=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:r,thetaStart:i,thetaLength:a},r=Math.max(3,r);let n=[],s=[],l=[],o=[],h=new B,c=new Ue;s.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let p=0,d=3;p<=r;p++,d+=3){let g=i+p/r*a;h.x=t*Math.cos(g),h.y=t*Math.sin(g),s.push(h.x,h.y,h.z),l.push(0,0,1),c.x=(s[d]/t+1)/2,c.y=(s[d+1]/t+1)/2,o.push(c.x,c.y)}for(let p=1;p<=r;p++)n.push(p,p+1,0);this.setIndex(n),this.setAttribute("position",new Ct(s,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zh(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jc=class Bh extends lr{constructor(t=1,r=1,i=1,a=32,n=1,s=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:i,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:l,thetaLength:o};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],p=[],d=[],g=[],x=0,S=[],v=i/2,m=0;w(),s===!1&&(t>0&&A(!0),r>0&&A(!1)),this.setIndex(c),this.setAttribute("position",new Ct(p,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(g,2));function w(){let T=new B,P=new B,C=0,f=(r-t)/i;for(let b=0;b<=n;b++){let I=[],G=b/n,O=G*(r-t)+t;for(let j=0;j<=a;j++){let H=j/a,Z=H*o+l,J=Math.sin(Z),oe=Math.cos(Z);P.x=O*J,P.y=-G*i+v,P.z=O*oe,p.push(P.x,P.y,P.z),T.set(J,f,oe).normalize(),d.push(T.x,T.y,T.z),g.push(H,1-G),I.push(x++)}S.push(I)}for(let b=0;b<a;b++)for(let I=0;I<n;I++){let G=S[I][b],O=S[I+1][b],j=S[I+1][b+1],H=S[I][b+1];(t>0||I!==0)&&(c.push(G,O,H),C+=3),(r>0||I!==n-1)&&(c.push(O,j,H),C+=3)}h.addGroup(m,C,0),m+=C}function A(T){let P=x,C=new Ue,f=new B,b=0,I=T===!0?t:r,G=T===!0?1:-1;for(let j=1;j<=a;j++)p.push(0,v*G,0),d.push(0,G,0),g.push(.5,.5),x++;let O=x;for(let j=0;j<=a;j++){let H=j/a*o+l,Z=Math.cos(H),J=Math.sin(H);f.x=I*J,f.y=v*G,f.z=I*Z,p.push(f.x,f.y,f.z),d.push(0,G,0),C.x=Z*.5+.5,C.y=J*.5*G+.5,g.push(C.x,C.y),x++}for(let j=0;j<a;j++){let H=P+j,Z=O+j;T===!0?c.push(Z,Z+1,H):c.push(Z+1,Z,H),b+=3}h.addGroup(m,b,T===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bh(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],r,i=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)r=this.getPoint(n/e),a+=r.distanceTo(i),t.push(a),i=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let r=this.getLengths(),i=0,a=r.length,n;t?n=t:n=e*r[a-1];let s=0,l=a-1,o;for(;s<=l;)if(i=Math.floor(s+(l-s)/2),o=r[i]-n,o<0)s=i+1;else if(o>0)l=i-1;else{l=i;break}if(i=l,r[i]===n)return i/(a-1);let h=r[i],c=r[i+1]-h,p=(n-h)/c;return(i+p)/(a-1)}getTangent(e,t){let r=e-1e-4,i=e+1e-4;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),n=this.getPoint(i),s=t||(a.isVector2?new Ue:new B);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){let r=new B,i=[],a=[],n=[],s=new B,l=new At;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new B)}a[0]=new B,n[0]=new B;let o=Number.MAX_VALUE,h=Math.abs(i[0].x),c=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=o&&(o=h,r.set(1,0,0)),c<=o&&(o=c,r.set(0,1,0)),p<=o&&r.set(0,0,1),s.crossVectors(i[0],r).normalize(),a[0].crossVectors(i[0],s),n[0].crossVectors(i[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(i[d-1],i[d]),s.length()>Number.EPSILON){s.normalize();let g=Math.acos(st(i[d-1].dot(i[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(s,g))}n[d].crossVectors(i[d],a[d])}if(t===!0){let d=Math.acos(st(a[0].dot(a[e]),-1,1));d/=e,i[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let g=1;g<=e;g++)a[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),n[g].crossVectors(i[g],a[g])}return{tangents:i,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Hh=class extends ii{constructor(e=0,t=0,r=1,i=1,a=0,n=Math.PI*2,s=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=l}getPoint(e,t=new Ue){let r=t,i=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(n?a=0:a=i),this.aClockwise===!0&&!n&&(a===i?a=-i:a=a-i);let s=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(s),o=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),p=l-this.aX,d=o-this.aY;l=p*h-d*c+this.aX,o=p*c+d*h+this.aY}return r.set(l,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qc=class extends Hh{constructor(e,t,r,i,a,n){super(e,t,r,r,i,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Ro(){let e=0,t=0,r=0,i=0;function a(n,s,l,o){e=n,t=l,r=-3*n+3*s-2*l-o,i=2*n-2*s+l+o}return{initCatmullRom:function(n,s,l,o,h){a(s,l,h*(l-n),h*(o-s))},initNonuniformCatmullRom:function(n,s,l,o,h,c,p){let d=(s-n)/h-(l-n)/(h+c)+(l-s)/c,g=(l-s)/c-(o-s)/(c+p)+(o-l)/p;d*=c,g*=c,a(s,l,d,g)},calc:function(n){let s=n*n,l=s*n;return e+t*n+r*s+i*l}}}var fl=new B,ml=new B,ps=new Ro,fs=new Ro,ms=new Ro,Yc=class extends ii{constructor(e=[],t=!1,r="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=i}getPoint(e,t=new B){let r=t,i=this.points,a=i.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),l=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:l===0&&s===a-1&&(s=a-2,l=1);let o,h;this.closed||s>0?o=i[(s-1)%a]:(ml.subVectors(i[0],i[1]).add(i[0]),o=ml);let c=i[s%a],p=i[(s+1)%a];if(this.closed||s+2<a?h=i[(s+2)%a]:(fl.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=fl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(c),d),x=Math.pow(c.distanceToSquared(p),d),S=Math.pow(p.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),S<1e-4&&(S=x),ps.initNonuniformCatmullRom(o.x,c.x,p.x,h.x,g,x,S),fs.initNonuniformCatmullRom(o.y,c.y,p.y,h.y,g,x,S),ms.initNonuniformCatmullRom(o.z,c.z,p.z,h.z,g,x,S)}else this.curveType==="catmullrom"&&(ps.initCatmullRom(o.x,c.x,p.x,h.x,this.tension),fs.initCatmullRom(o.y,c.y,p.y,h.y,this.tension),ms.initCatmullRom(o.z,c.z,p.z,h.z,this.tension));return r.set(ps.calc(l),fs.calc(l),ms.calc(l)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new B().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gl(e,t,r,i,a){let n=(i-t)*.5,s=(a-r)*.5,l=e*e,o=e*l;return(2*r-2*i+n+s)*o+(-3*r+3*i-2*n-s)*l+n*e+r}function Zc(e,t){let r=1-e;return r*r*t}function Jc(e,t){return 2*(1-e)*e*t}function Kc(e,t){return e*e*t}function Ea(e,t,r,i){return Zc(e,t)+Jc(e,r)+Kc(e,i)}function $c(e,t){let r=1-e;return r*r*r*t}function Qc(e,t){let r=1-e;return 3*r*r*e*t}function ed(e,t){return 3*(1-e)*e*e*t}function td(e,t){return e*e*e*t}function ba(e,t,r,i,a){return $c(e,t)+Qc(e,r)+ed(e,i)+td(e,a)}var rd=class extends ii{constructor(e=new Ue,t=new Ue,r=new Ue,i=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new Ue){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(ba(e,i.x,a.x,n.x,s.x),ba(e,i.y,a.y,n.y,s.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},id=class extends ii{constructor(e=new B,t=new B,r=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new B){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(ba(e,i.x,a.x,n.x,s.x),ba(e,i.y,a.y,n.y,s.y),ba(e,i.z,a.z,n.z,s.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ad=class extends ii{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends ii{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sd=class extends ii{constructor(e=new Ue,t=new Ue,r=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Ue){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(Ea(e,i.x,a.x,n.x),Ea(e,i.y,a.y,n.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},od=class extends ii{constructor(e=new B,t=new B,r=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new B){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(Ea(e,i.x,a.x,n.x),Ea(e,i.y,a.y,n.y),Ea(e,i.z,a.z,n.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ld=class extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let r=t,i=this.points,a=(i.length-1)*e,n=Math.floor(a),s=a-n,l=i[n===0?n:n-1],o=i[n],h=i[n>i.length-2?i.length-1:n+1],c=i[n>i.length-3?i.length-1:n+2];return r.set(gl(s,l.x,o.x,h.x,c.x),gl(s,l.y,o.y,h.y,c.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new Ue().fromArray(i))}return this}},Hv=Object.freeze({__proto__:null,ArcCurve:qc,CatmullRomCurve3:Yc,CubicBezierCurve:rd,CubicBezierCurve3:id,EllipseCurve:Hh,LineCurve:ad,LineCurve3:nd,QuadraticBezierCurve:sd,QuadraticBezierCurve3:od,SplineCurve:ld});var kh=class Vh extends lr{constructor(t=1,r=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:i,heightSegments:a};let n=t/2,s=r/2,l=Math.floor(i),o=Math.floor(a),h=l+1,c=o+1,p=t/l,d=r/o,g=[],x=[],S=[],v=[];for(let m=0;m<c;m++){let w=m*d-s;for(let A=0;A<h;A++){let T=A*p-n;x.push(T,-w,0),S.push(0,0,1),v.push(A/l),v.push(1-m/o)}}for(let m=0;m<o;m++)for(let w=0;w<l;w++){let A=w+h*m,T=w+h*(m+1),P=w+1+h*(m+1),C=w+1+h*m;g.push(A,T,C),g.push(T,P,C)}this.setIndex(g),this.setAttribute("position",new Ct(x,3)),this.setAttribute("normal",new Ct(S,3)),this.setAttribute("uv",new Ct(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vh(t.width,t.height,t.widthSegments,t.heightSegments)}};var dn=class Gh extends lr{constructor(t=1,r=32,i=16,a=0,n=Math.PI*2,s=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:i,phiStart:a,phiLength:n,thetaStart:s,thetaLength:l},r=Math.max(3,Math.floor(r)),i=Math.max(2,Math.floor(i));let o=Math.min(s+l,Math.PI),h=0,c=[],p=new B,d=new B,g=[],x=[],S=[],v=[];for(let m=0;m<=i;m++){let w=[],A=m/i,T=s+A*l,P=t*Math.cos(T),C=Math.sqrt(t*t-P*P),f=0;m===0&&s===0?f=.5/r:m===i&&o===Math.PI&&(f=-.5/r);for(let b=0;b<=r;b++){let I=b/r,G=a+I*n;p.x=-C*Math.cos(G),p.y=P,p.z=C*Math.sin(G),x.push(p.x,p.y,p.z),d.copy(p).normalize(),S.push(d.x,d.y,d.z),v.push(I+f,1-A),w.push(h++)}c.push(w)}for(let m=0;m<i;m++)for(let w=0;w<r;w++){let A=c[m][w+1],T=c[m][w],P=c[m+1][w],C=c[m+1][w+1];(m!==0||s>0)&&g.push(A,T,C),(m!==i-1||o<Math.PI)&&g.push(T,P,C)}this.setIndex(g),this.setAttribute("position",new Ct(x,3)),this.setAttribute("normal",new Ct(S,3)),this.setAttribute("uv",new Ct(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gh(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},gs=class Wh extends lr{constructor(t=1,r=.4,i=12,a=48,n=Math.PI*2,s=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:r,radialSegments:i,tubularSegments:a,arc:n,thetaStart:s,thetaLength:l},i=Math.floor(i),a=Math.floor(a);let o=[],h=[],c=[],p=[],d=new B,g=new B,x=new B;for(let S=0;S<=i;S++){let v=s+S/i*l;for(let m=0;m<=a;m++){let w=m/a*n;g.x=(t+r*Math.cos(v))*Math.cos(w),g.y=(t+r*Math.cos(v))*Math.sin(w),g.z=r*Math.sin(v),h.push(g.x,g.y,g.z),d.x=t*Math.cos(w),d.y=t*Math.sin(w),x.subVectors(g,d).normalize(),c.push(x.x,x.y,x.z),p.push(m/a),p.push(S/i)}}for(let S=1;S<=i;S++)for(let v=1;v<=a;v++){let m=(a+1)*S+v-1,w=(a+1)*(S-1)+v-1,A=(a+1)*(S-1)+v,T=(a+1)*S+v;o.push(m,w,T),o.push(w,A,T)}this.setIndex(o),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wh(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ia(e){let t={};for(let r in e){t[r]={};for(let i in e[r]){let a=e[r][i];if(vl(a))a.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][i]=null):t[r][i]=a.clone();else if(Array.isArray(a))if(vl(a[0])){let n=[];for(let s=0,l=a.length;s<l;s++)n[s]=a[s].clone();t[r][i]=n}else t[r][i]=a.slice();else t[r][i]=a}}return t}function rr(e){let t={};for(let r=0;r<e.length;r++){let i=ia(e[r]);for(let a in i)t[a]=i[a]}return t}function vl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function hd(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function Xh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mt.workingColorSpace}var po={clone:ia,merge:rr},ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nr=class extends na{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ia(e.uniforms),this.uniformsGroups=hd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let i=e.uniforms[r];switch(this.uniforms[r]={},i.type){case"t":this.uniforms[r].value=t[i.value]||null;break;case"c":this.uniforms[r].value=new nt().setHex(i.value);break;case"v2":this.uniforms[r].value=new Ue().fromArray(i.value);break;case"v3":this.uniforms[r].value=new B().fromArray(i.value);break;case"v4":this.uniforms[r].value=new Lt().fromArray(i.value);break;case"m3":this.uniforms[r].value=new at().fromArray(i.value);break;case"m4":this.uniforms[r].value=new At().fromArray(i.value);break;default:this.uniforms[r].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dd=class extends Nr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ji=class extends na{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ho,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pd=class extends ji{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},fd=class extends na{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},md=class extends na{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hi(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function pn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Da=class{constructor(e,t,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,i=t[r],a=t[r-1];r:{e:{let n;t:{i:if(!(e<i)){for(let s=r+2;;){if(i===void 0){if(e<a)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(a=i,i=t[++r],e<i)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(r=2,a=s);for(let l=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===l)break;if(i=a,a=t[--r-1],e>=a)break e}n=r,r=0;break t}break r}for(;r<n;){let s=r+n>>>1;e<t[s]?n=s:r=s+1}if(i=t[r],a=t[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,i)}return this.interpolate_(r,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,a=e*i;for(let n=0;n!==i;++n)t[n]=r[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gd=class extends Da{constructor(e,t,r,i){super(e,t,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ho,endingEnd:Ho}}intervalChanged_(e,t,r){let i=this.parameterPositions,a=e-2,n=e+1,s=i[a],l=i[n];if(s===void 0)switch(this.getSettings_().endingStart){case ko:a=e,s=2*t-r;break;case Vo:a=i.length-2,s=t+i[a]-i[a+1];break;default:a=e,s=r}if(l===void 0)switch(this.getSettings_().endingEnd){case ko:n=e,l=2*r-t;break;case Vo:n=1,l=r+i[1]-i[0];break;default:n=e-1,l=t}let o=(r-t)*.5,h=this.valueSize;this._weightPrev=o/(t-s),this._weightNext=o/(l-r),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=e*s,o=l-s,h=this._offsetPrev,c=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(r-t)/(i-t),x=g*g,S=x*g,v=-p*S+2*p*x-p*g,m=(1+p)*S+(-1.5-2*p)*x+(-.5+p)*g+1,w=(-1-d)*S+(1.5+d)*x+.5*g,A=d*S-d*x;for(let T=0;T!==s;++T)a[T]=v*n[h+T]+m*n[o+T]+w*n[l+T]+A*n[c+T];return a}},vd=class extends Da{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=e*s,o=l-s,h=(r-t)/(i-t),c=1-h;for(let p=0;p!==s;++p)a[p]=n[o+p]*c+n[l+p]*h;return a}},_d=class extends Da{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e){return this.copySampleValue_(e-1)}},xd=class extends Da{interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=e*s,o=l-s,h=this.inTangents,c=this.outTangents;if(!h||!c){let g=(r-t)/(i-t),x=1-g;for(let S=0;S!==s;++S)a[S]=n[o+S]*x+n[l+S]*g;return a}let p=s*2,d=e-1;for(let g=0;g!==s;++g){let x=n[o+g],S=n[l+g],v=d*p+g*2,m=c[v],w=c[v+1],A=e*p+g*2,T=h[A],P=h[A+1],C=Sd(r,t,m,T,i);a[g]=jh(C,x,w,P,S)}return a}};function jh(e,t,r,i,a){let n=1-e;return n*n*n*t+3*n*n*e*r+3*n*e*e*i+e*e*e*a}function Md(e,t,r,i,a){let n=1-e;return 3*n*n*(r-t)+6*n*e*(i-r)+3*e*e*(a-i)}function Sd(e,t,r,i,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let l=jh(n,t,r,i,a)-e;if(Math.abs(l)<1e-10)break;let o=Md(n,t,r,i,a);if(Math.abs(o)<1e-10)break;n=Math.max(0,Math.min(1,n-l/o))}return n}var Vr=class{constructor(e,t,r,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hi(t,this.TimeBufferType),this.values=Hi(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:Hi(e.times,Array),values:Hi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(r.interpolation=i),pn(e.settings)&&(r.settings={inTangents:Hi(e.settings.inTangents,Array),outTangents:Hi(e.settings.outTangents,Array)})}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new _d(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ln:t=this.InterpolantFactoryMethodDiscrete;break;case lo:t=this.InterpolantFactoryMethodLinear;break;case Vn:t=this.InterpolantFactoryMethodSmooth;break;case Bo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return Ke("KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ln;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return Vn;case this.InterpolantFactoryMethodBezier:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]+=e;pn(this.settings)&&(_l(this.settings.inTangents,e),_l(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]*=e;pn(this.settings)&&(xl(this.settings.inTangents,e),xl(this.settings.outTangents,e))}return this}trim(e,t){let r=this.times,i=r.length,a=0,n=i-1;for(;a!==i&&r[a]<e;)++a;for(;n!==-1&&r[n]>t;)--n;if(++n,a!==0||n!==i){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=r.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,a=r.length;a===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let l=r[s];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,s,l),e=!1;break}if(n!==null&&n>l){et("KeyframeTrack: Out of order keys.",this,s,l,n),e=!1;break}n=l}if(i!==void 0&&Qu(i))for(let s=0,l=i.length;s!==l;++s){let o=i[s];if(isNaN(o)){et("KeyframeTrack: Value is not a valid number.",this,s,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===Vn,a=e.length-1,n=1;for(let s=1;s<a;++s){let l=!1,o=e[s],h=e[s+1];if(o!==h&&(s!==1||o!==e[0]))if(i)l=!0;else{let c=s*r,p=c-r,d=c+r;for(let g=0;g!==r;++g){let x=t[c+g];if(x!==t[p+g]||x!==t[d+g]){l=!0;break}}}if(l){if(s!==n){e[n]=e[s];let c=s*r,p=n*r;for(let d=0;d!==r;++d)t[p+d]=t[c+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*r,l=n*r,o=0;o!==r;++o)t[l+o]=t[s+o];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,i=new r(this.name,e,t);return i.createInterpolant=this.createInterpolant,pn(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function _l(e,t){for(let r=0,i=e.length;r!==i;r+=2)e[r]+=t}function xl(e,t){for(let r=0,i=e.length;r!==i;r+=2)e[r]*=t}Vr.prototype.ValueTypeName="";Vr.prototype.TimeBufferType=Float32Array;Vr.prototype.ValueBufferType=Float32Array;Vr.prototype.DefaultInterpolation=lo;var Oa=class extends Vr{constructor(e,t,r){super(e,t,r)}};Oa.prototype.ValueTypeName="bool";Oa.prototype.ValueBufferType=Array;Oa.prototype.DefaultInterpolation=Ln;Oa.prototype.InterpolantFactoryMethodLinear=void 0;Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var yd=class extends Vr{constructor(e,t,r,i){super(e,t,r,i)}};yd.prototype.ValueTypeName="color";var Td=class extends Vr{constructor(e,t,r,i){super(e,t,r,i)}};Td.prototype.ValueTypeName="number";var Ed=class extends Da{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=(r-t)/(i-t),o=e*s;for(let h=o+s;o!==h;o+=4)bi.slerpFlat(a,0,n,o-s,n,o,l);return a}},qh=class extends Vr{constructor(e,t,r,i){super(e,t,r,i)}InterpolantFactoryMethodLinear(e){return new Ed(this.times,this.values,this.getValueSize(),e)}};qh.prototype.ValueTypeName="quaternion";qh.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Vr{constructor(e,t,r){super(e,t,r)}};Fa.prototype.ValueTypeName="string";Fa.prototype.ValueBufferType=Array;Fa.prototype.DefaultInterpolation=Ln;Fa.prototype.InterpolantFactoryMethodLinear=void 0;Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var bd=class extends Vr{constructor(e,t,r,i){super(e,t,r,i)}};bd.prototype.ValueTypeName="vector";var wa={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Ml(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Ml(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Ml(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var wd=class{constructor(e,t,r){let i=this,a=!1,n=0,s=0,l,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(h){s++,a===!1&&i.onStart!==void 0&&i.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,i.onProgress!==void 0&&i.onProgress(h,n,s),n===s&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,c){return o.push(h,c),this},this.removeHandler=function(h){let c=o.indexOf(h);return c!==-1&&o.splice(c,2),this},this.getHandler=function(h){for(let c=0,p=o.length;c<p;c+=2){let d=o[c],g=o[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ad=new wd,za=class{constructor(e){this.manager=e!==void 0?e:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let r=this;return new Promise(function(i,a){r.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr={},Rd=class extends Error{constructor(e,t){super(e),this.response=t}},Cd=class extends za{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,r,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=wa.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(Yr[e]!==void 0){Yr[e].push({onLoad:t,onProgress:r,onError:i});return}Yr[e]=[],Yr[e].push({onLoad:t,onProgress:r,onError:i});let n=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),s=this.mimeType,l=this.responseType;fetch(n).then(o=>{if(o.status===200||o.status===0){if(o.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||o.body===void 0||o.body.getReader===void 0)return o;let h=Yr[e],c=o.body.getReader(),p=o.headers.get("X-File-Size")||o.headers.get("Content-Length"),d=p?parseInt(p):0,g=d!==0,x=0,S=new ReadableStream({start(v){m();function m(){c.read().then(({done:w,value:A})=>{if(w)v.close();else{x+=A.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let P=0,C=h.length;P<C;P++){let f=h[P];f.onProgress&&f.onProgress(T)}v.enqueue(A),m()}},w=>{v.error(w)})}}});return new Response(S)}else throw new Rd(`fetch for "${o.url}" responded with ${o.status}: ${o.statusText}`,o)}).then(o=>{switch(l){case"arraybuffer":return o.arrayBuffer();case"blob":return o.blob();case"document":return o.text().then(h=>new DOMParser().parseFromString(h,s));case"json":return o.json();default:if(s==="")return o.text();{let h=/charset="?([^;"\s]*)"?/i.exec(s),c=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(c);return o.arrayBuffer().then(d=>p.decode(d))}}}).then(o=>{wa.add(`file:${e}`,o);let h=Yr[e];delete Yr[e];for(let c=0,p=h.length;c<p;c++){let d=h[c];d.onLoad&&d.onLoad(o)}}).catch(o=>{let h=Yr[e];if(h===void 0)throw this.manager.itemError(e),o;delete Yr[e];for(let c=0,p=h.length;c<p;c++){let d=h[c];d.onError&&d.onError(o)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ki=new WeakMap,Pd=class extends za{constructor(e){super(e)}load(e,t,r,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=wa.get(`image:${e}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);else{let c=ki.get(n);c===void 0&&(c=[],ki.set(n,c)),c.push({onLoad:t,onError:i})}return n}let s=La("img");function l(){h(),t&&t(this);let c=ki.get(this)||[];for(let p=0;p<c.length;p++){let d=c[p];d.onLoad&&d.onLoad(this)}ki.delete(this),a.manager.itemEnd(e)}function o(c){h(),i&&i(c),wa.remove(`image:${e}`);let p=ki.get(this)||[];for(let d=0;d<p.length;d++){let g=p[d];g.onError&&g.onError(c)}ki.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){s.removeEventListener("load",l,!1),s.removeEventListener("error",o,!1)}return s.addEventListener("load",l,!1),s.addEventListener("error",o,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),wa.add(`image:${e}`,s),a.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}},Ld=class extends za{constructor(e){super(e)}load(e,t,r,i){let a=this,n=new co,s=new Cd(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(a.withCredentials),s.load(e,function(l){let o;try{o=a.parse(l)}catch(h){i!==void 0?i(h):et(h);return}a._applyTexData(n,o),t&&t(n,o)},r,i),n}createDataTexture(e){let t=new co;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Lr,e.wrapT=t.wrapT!==void 0?t.wrapT:Lr,e.magFilter=t.magFilter!==void 0?t.magFilter:Bt,e.minFilter=t.minFilter!==void 0?t.minFilter:Bt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Ti),t.mipmapCount===1&&(e.minFilter=Bt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Ud=class extends za{constructor(e){super(e)}load(e,t,r,i){let a=new fr,n=new Pd(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},r,i),a}},Id=class extends Dr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vs=new At,Sl=new B,yl=new B,Nd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=dr,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ia,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sl),yl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,i){vs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(vs,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=i?i.z/a.x:1,s=i?i.w/a.y:1,l=i?i.x/a.x:0,o=i?i.y/a.y:0;e.coordinateSystem===Pa||e.reversedDepth?t.set(.5*n,0,0,.5*n+l,0,.5*s,0,.5*s+o,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+l,0,.5*s,0,.5*s+o,0,0,.5,.5,0,0,0,1),t.multiply(vs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fn=new B,mn=new bi,zr=new B,Yh=class extends Dr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Ur,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fn,mn,zr),zr.x===1&&zr.y===1&&zr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fn,mn,zr.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){let i=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(fn,mn,zr),zr.x===1&&zr.y===1&&zr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fn,mn,zr.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},li=new B,Tl=new Ue,El=new Ue,Rr=class extends Yh{constructor(e=50,t=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,Tl,El),t.subVectors(El,Tl)}setViewOffset(e,t,r,i,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ya*.5*this.fov)/this.zoom,r=2*t,i=this.aspect*r,a=-.5*i,n=this.view;if(this.view!==null&&this.view.enabled){let l=n.fullWidth,o=n.fullHeight;a+=n.offsetX*i/l,t-=n.offsetY*r/o,i*=n.width/l,r*=n.height/o}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Co=class extends Yh{constructor(e=-1,t=1,r=1,i=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=r-e,n=r+e,s=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=o*this.view.offsetX,n=a+o*this.view.width,s-=h*this.view.offsetY,l=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dd=class extends Nd{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Od=class extends Id{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dr.DEFAULT_UP),this.updateMatrix(),this.target=new Dr,this.shadow=new Dd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vi=-90,Gi=1,Po=class extends Dr{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Rr(Vi,Gi,e,t);i.layers=this.layers,this.add(i);let a=new Rr(Vi,Gi,e,t);a.layers=this.layers,this.add(a);let n=new Rr(Vi,Gi,e,t);n.layers=this.layers,this.add(n);let s=new Rr(Vi,Gi,e,t);s.layers=this.layers,this.add(s);let l=new Rr(Vi,Gi,e,t);l.layers=this.layers,this.add(l);let o=new Rr(Vi,Gi,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,i,a,n,s,l]=t;for(let o of t)this.remove(o);if(e===Ur)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pa)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,l,o,h]=this.children,c=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(r,0,i),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(r,1,i),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(r,2,i),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(r,3,i),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,4,i),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),r.texture.mipmapsAutoUpdate=x,e.setRenderTarget(r,5,i),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,p,d),e.xr.enabled=g,r.texture.needsPMREMUpdate=!0}},Fd=class extends Rr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Lo="\\[\\]\\.:\\/",zd=new RegExp("["+Lo+"]","g"),Uo="[^"+Lo+"]",Bd="[^"+Lo.replace("\\.","")+"]",Hd=/((?:WC+[\/:])*)/.source.replace("WC",Uo),kd=/(WCOD+)?/.source.replace("WCOD",Bd),Vd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uo),Gd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uo),Wd=new RegExp("^"+Hd+kd+Vd+Gd+"$"),Xd=["material","materials","bones","map"],gn=["__proto__","constructor","prototype"],jd=class{constructor(e,t,r){let i=r||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=r.length;i!==a;++i)r[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},Nt=class qi{constructor(t,r,i){this.path=r,this.parsedPath=i||qi.parseTrackName(r),this.node=qi.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,i){return t&&t.isAnimationObjectGroup?new qi.Composite(t,r,i):new qi(t,r,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zd,"")}static parseTrackName(t){let r=Wd.exec(t);if(r===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=i.nodeName.substring(a+1);Xd.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(r);if(i!==void 0)return i}if(t.children){let i=function(n){for(let s=0;s<n.length;s++){let l=n[s];if(l.name===r||l.uuid===r)return l;let o=i(l.children);if(o)return o}return null},a=i(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)t[r++]=i[a]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,i=r.objectName,a=r.propertyName,n=r.propertyIndex;if(t||(t=qi.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(gn.includes(i)||gn.includes(r.objectIndex)||gn.includes(a)||gn.includes(n)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=r.objectIndex;switch(i){case"materials":if(!t.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=r.nodeName;et("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=jd;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kv=new Float32Array(1),Vv=new At;var Gv=class{static{this.prototype.isMatrix2=!0}constructor(e,t,r,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,r,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let r=0;r<4;r++)this.elements[r]=e[r+t];return this}set(e,t,r,i){let a=this.elements;return a[0]=e,a[2]=t,a[1]=r,a[3]=i,this}},$r=qd();function qd(){let e=new ArrayBuffer(4),t=new Float32Array(e),r=new Uint32Array(e),i=new Uint32Array(512),a=new Uint32Array(512);for(let o=0;o<256;++o){let h=o-127;h<-27?(i[o]=0,i[o|256]=32768,a[o]=24,a[o|256]=24):h<-14?(i[o]=1024>>-h-14,i[o|256]=1024>>-h-14|32768,a[o]=-h-1,a[o|256]=-h-1):h<=15?(i[o]=h+15<<10,i[o|256]=h+15<<10|32768,a[o]=13,a[o|256]=13):h<128?(i[o]=31744,i[o|256]=64512,a[o]=24,a[o|256]=24):(i[o]=31744,i[o|256]=64512,a[o]=13,a[o|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let h=o<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,n[o]=h|c}for(let o=1024;o<2048;++o)n[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)s[o]=o<<23;s[31]=1199570944,s[32]=2147483648;for(let o=33;o<63;++o)s[o]=2147483648+(o-32<<23);s[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:r,baseTable:i,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:l}}function Yd(e){Math.abs(e)>65504&&Ke("DataUtils.toHalfFloat(): Value out of range."),e=st(e,-65504,65504),$r.floatView[0]=e;let t=$r.uint32View[0],r=t>>23&511;return $r.baseTable[r]+((t&8388607)>>$r.shiftTable[r])}function Zd(e){let t=e>>10;return $r.uint32View[0]=$r.mantissaTable[$r.offsetTable[t]+(e&1023)]+$r.exponentTable[t],$r.floatView[0]}var Ae=class{static toHalfFloat(e){return Yd(e)}static fromHalfFloat(e){return Zd(e)}};function bl(e,t,r,i){let a=Jd(i);switch(r){case dh:return e*t;case Yi:return e*t/a.components*a.byteLength;case So:return e*t/a.components*a.byteLength;case vr:return e*t*2/a.components*a.byteLength;case yo:return e*t*2/a.components*a.byteLength;case ph:return e*t*3/a.components*a.byteLength;case Yt:return e*t*4/a.components*a.byteLength;case To:return e*t*4/a.components*a.byteLength;case Sn:case yn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tn:case En:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Is:case Ds:return Math.max(e,16)*Math.max(t,8)/4;case Us:case Ns:return Math.max(e,8)*Math.max(t,8)/2;case Os:case Fs:case Bs:case Hs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case zs:case Cn:case ks:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Vs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Gs:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ws:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Xs:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case js:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case qs:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ys:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Zs:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Js:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ks:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case $s:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Qs:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case eo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case to:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ro:case io:case ao:return Math.ceil(e/4)*Math.ceil(t/4)*16;case no:case so:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Pn:case oo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function Jd(e){switch(e){case dr:case lh:return{byteLength:1,components:1};case Ca:case hh:case Wt:return{byteLength:2,components:1};case xo:case Mo:return{byteLength:2,components:4};case kr:case _o:case ir:return{byteLength:4,components:1};case uh:case ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zh(){let e=null,t=!1,r=null,i=null;function a(n,s){i=e.requestAnimationFrame(a),r(n,s)}return{start:function(){t!==!0&&r!==null&&e!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(n){r=n},setContext:function(n){e=n}}}function Kd(e){let t=new WeakMap;function r(o,h){let c=o.array,p=o.usage,d=c.byteLength,g=e.createBuffer();e.bindBuffer(h,g),e.bufferData(h,c,p),o.onUploadCallback();let x;if(c instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=e.HALF_FLOAT;else if(c instanceof Uint16Array)x=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=e.SHORT;else if(c instanceof Uint32Array)x=e.UNSIGNED_INT;else if(c instanceof Int32Array)x=e.INT;else if(c instanceof Int8Array)x=e.BYTE;else if(c instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,h,c){let p=h.array,d=h.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,p);else{d.sort(a);let g=0;for(let x=1;x<d.length;x++){let S=d[g],v=d[x];v.start<=S.start+S.count+1?S.count=Math.max(S.count,v.start+v.count-S.start):(++g,d[g]=v)}d.length=g+1;for(let x=0,S=d.length;x<S;x++){let v=d[x];e.bufferSubData(c,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(o,h){return o.start-h.start}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(e.deleteBuffer(h.buffer),t.delete(o))}function l(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=t.get(o);(!p||p.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,r(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,h),c.version=o.version}}return{get:n,remove:s,update:l}}var $d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qd=`#ifdef USE_ALPHAHASH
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
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ap=`#ifdef USE_AOMAP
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
#endif`,np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sp=`#ifdef USE_BATCHING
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
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cp=`#ifdef USE_IRIDESCENCE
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sp=`#define PI 3.141592653589793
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
} // validated`,yp=`vec3 transformedNormal = objectNormal;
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
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gp=`#ifdef USE_ANISOTROPY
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
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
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
#endif`,Zp=`uniform sampler2D dfgLUT;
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
}`,Jp=`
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lf=`#if defined( USE_POINTS_UV )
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
#endif`,hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,df=`#if defined( USE_MORPHCOLORS )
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
#endif`,pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ff=`#ifdef USE_MORPHTARGETS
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
#endif`,mf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sf=`#ifdef USE_NORMALMAP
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
#endif`,yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ef=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Af=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,If=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Of=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ff=`float getShadowMask() {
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
}`,zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bf=`#ifdef USE_SKINNING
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
#endif`,Hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kf=`#ifdef USE_SKINNING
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
#endif`,Vf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jf=`#ifdef USE_TRANSMISSION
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
#endif`,qf=`#ifdef USE_TRANSMISSION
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
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$f=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qf=`uniform sampler2D t2D;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform float backgroundBlurriness;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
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
}`,nm=`#if DEPTH_PACKING == 3200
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
}`,sm=`#define DISTANCE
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
}`,om=`#define DISTANCE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,cm=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,pm=`uniform vec3 diffuse;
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
}`,fm=`#define LAMBERT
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define MATCAP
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
}`,vm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,xm=`#define NORMAL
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
}`,Mm=`#define PHONG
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
}`,Sm=`#define PHONG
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
}`,ym=`#define STANDARD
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
}`,Tm=`#define STANDARD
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
}`,Em=`#define TOON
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
}`,bm=`#define TOON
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
}`,wm=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Cm=`uniform vec3 color;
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
}`,Pm=`uniform float rotation;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:$d,alphahash_pars_fragment:Qd,alphamap_fragment:ep,alphamap_pars_fragment:tp,alphatest_fragment:rp,alphatest_pars_fragment:ip,aomap_fragment:ap,aomap_pars_fragment:np,batching_pars_vertex:sp,batching_vertex:op,begin_vertex:lp,beginnormal_vertex:hp,bsdfs:up,iridescence_fragment:cp,bumpmap_pars_fragment:dp,clipping_planes_fragment:pp,clipping_planes_pars_fragment:fp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:gp,color_fragment:vp,color_pars_fragment:_p,color_pars_vertex:xp,color_vertex:Mp,common:Sp,defaultnormal_vertex:yp,displacementmap_pars_vertex:Tp,displacementmap_vertex:Ep,emissivemap_fragment:bp,emissivemap_pars_fragment:wp,colorspace_fragment:Ap,colorspace_pars_fragment:Rp,envmap_fragment:Cp,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Lp,envmap_pars_vertex:Up,envmap_physical_pars_fragment:Gp,envmap_vertex:Ip,fog_vertex:Np,fog_pars_vertex:Dp,fog_fragment:Op,fog_pars_fragment:Fp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:Bp,lights_lambert_fragment:Hp,lights_lambert_pars_fragment:kp,lights_pars_begin:Vp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Xp,lights_phong_fragment:jp,lights_phong_pars_fragment:qp,lights_physical_fragment:Yp,lights_physical_pars_fragment:Zp,lights_fragment_begin:Jp,lights_fragment_maps:Kp,lights_fragment_end:$p,lightprobes_pars_fragment:Qp,logdepthbuf_fragment:ef,logdepthbuf_pars_fragment:tf,logdepthbuf_pars_vertex:rf,logdepthbuf_vertex:af,map_fragment:nf,map_pars_fragment:sf,map_particle_fragment:of,map_particle_pars_fragment:lf,metalnessmap_fragment:hf,metalnessmap_pars_fragment:uf,morphinstance_vertex:cf,morphcolor_vertex:df,morphnormal_vertex:pf,morphtarget_pars_vertex:ff,morphtarget_vertex:mf,normal_fragment_begin:gf,normal_fragment_maps:vf,normal_pars_fragment:_f,normal_pars_vertex:xf,normal_vertex:Mf,normalmap_pars_fragment:Sf,clearcoat_normal_fragment_begin:yf,clearcoat_normal_fragment_maps:Tf,clearcoat_pars_fragment:Ef,iridescence_pars_fragment:bf,opaque_fragment:wf,packing:Af,premultiplied_alpha_fragment:Rf,project_vertex:Cf,dithering_fragment:Pf,dithering_pars_fragment:Lf,roughnessmap_fragment:Uf,roughnessmap_pars_fragment:If,shadowmap_pars_fragment:Nf,shadowmap_pars_vertex:Df,shadowmap_vertex:Of,shadowmask_pars_fragment:Ff,skinbase_vertex:zf,skinning_pars_vertex:Bf,skinning_vertex:Hf,skinnormal_vertex:kf,specularmap_fragment:Vf,specularmap_pars_fragment:Gf,tonemapping_fragment:Wf,tonemapping_pars_fragment:Xf,transmission_fragment:jf,transmission_pars_fragment:qf,uv_pars_fragment:Yf,uv_pars_vertex:Zf,uv_vertex:Jf,worldpos_vertex:Kf,background_vert:$f,background_frag:Qf,backgroundCube_vert:em,backgroundCube_frag:tm,cube_vert:rm,cube_frag:im,depth_vert:am,depth_frag:nm,distance_vert:sm,distance_frag:om,equirect_vert:lm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:cm,meshbasic_vert:dm,meshbasic_frag:pm,meshlambert_vert:fm,meshlambert_frag:mm,meshmatcap_vert:gm,meshmatcap_frag:vm,meshnormal_vert:_m,meshnormal_frag:xm,meshphong_vert:Mm,meshphong_frag:Sm,meshphysical_vert:ym,meshphysical_frag:Tm,meshtoon_vert:Em,meshtoon_frag:bm,points_vert:wm,points_frag:Am,shadow_vert:Rm,shadow_frag:Cm,sprite_vert:Pm,sprite_frag:Lm},Io=class extends pr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new Nh(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new zn(5,5,5),a=new Nr({name:"CubemapFromEquirect",uniforms:ia(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:or,blending:Ki});a.uniforms.tEquirect.value=t;let n=new sr(i,a),s=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Bt),new Po(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,r=!0,i=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,r,i);e.setRenderTarget(a)}},Jh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Po(1,10,null),this._boxMesh=new sr(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let r;return e.mapping===ci||e.mapping===yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Al(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wl(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=e,this.render(t,0,r),t}render(e,t,r){let i=this._boxMesh,a=this._cubeCamera;i.material=r,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Al(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function On(e,t,r){return new Io(e,{minFilter:Ti,generateMipmaps:t,type:Wt,colorSpace:Ar,depthBuffer:r})}function sa(e,t,r){return new Nr({name:e,uniforms:t,vertexShader:ot.cube_vert,fragmentShader:r,side:or,blending:Ki,depthTest:!1,depthWrite:!1})}function wl(e){return sa(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Al(e){return sa(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Um=256,Rl=256,Im=512,Nm=class{constructor(e){this._cubeMapGenerator=new Jh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){let i=t*9-1,a=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,n=Math.min(Math.max(Nn(6/a),16),Um),s=Math.min(2*n,Rl),l=2/s,o=2/n,h=Math.max(Math.sqrt(Math.max(a*a-o*o/3-l*l/6,0)),.25*o);r!==null&&r.width!==n&&(r.dispose(),r=null),r===null&&(r=On(n,!1,!1),r.texture.minFilter=Bt);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Dm());let p=this._blurMaterial.uniforms;return p.envMap.value=c.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(c.width/s),p.sourceSize.value=s,p.radius.value=n>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===ci||e.mapping===yi?t[0].width||t[0].image.width:t.width/8,i=Math.min(Math.max(Nn(r),Rl),Im);return this._sourceTarget!==null&&this._sourceTarget.width!==i&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=On(i,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Dm(){return sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Hr={basic:{uniforms:rr([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:rr([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:rr([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:rr([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:rr([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new nt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:rr([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:rr([Ce.points,Ce.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:rr([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:rr([Ce.common,Ce.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:rr([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:rr([Ce.sprite,Ce.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:rr([Ce.common,Ce.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:rr([Ce.lights,Ce.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Hr.physical={uniforms:rr([Hr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var vn={r:0,b:0,g:0},Om=new At,Kh=new at;Kh.set(-1,0,0,0,1,0,0,0,1);function Fm(e,t,r,i,a,n){let s=new nt(0),l=a===!0?0:1,o,h,c=null,p=0,d=null,g=new WeakMap,x=null;function S(P){let C=P.isScene===!0?P.background:null;if(C&&C.isTexture){let f=C.mapping;(f===ci||f===yi||f===Sa||f===Mn)&&P.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=v(P):C=t.get(C)}return C}function v(P){let C=P.background,f=g.get(P);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},g.set(P,f));let b=P.backgroundBlurriness;if(f.texture!==C||f.version!==C.pmremVersion||f.blurriness!==b){let I=C.image;if(!(I&&(C.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new Nm(e)),f.renderTarget=x.fromTexture(C,b,f.renderTarget),f.texture!==C&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),C.addEventListener("dispose",f.onTextureDispose),f.texture=C),f.version=C.pmremVersion,f.blurriness=b}return f.renderTarget.texture}function m(P){let C=!1,f=S(P);f===null?A(s,l):f&&f.isColor&&(A(f,1),C=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?r.buffers.color.setClear(0,0,0,1,n):b==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,n),(e.autoClear||C)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function w(P,C){let f=S(C);f&&f.isCubeTexture?(h===void 0&&(h=new sr(new zn(1,1,1),new Nr({name:"BackgroundCubeMaterial",uniforms:ia(Hr.backgroundCube.uniforms),vertexShader:Hr.backgroundCube.vertexShader,fragmentShader:Hr.backgroundCube.fragmentShader,side:or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,I,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=f,h.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(C.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Kh),h.material.toneMapped=mt.getTransfer(f.colorSpace)!==bt,(c!==f||p!==f.version||d!==e.toneMapping)&&(h.material.needsUpdate=!0,c=f,p=f.version,d=e.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new sr(new kh(2,2),new Nr({name:"BackgroundMaterial",uniforms:ia(Hr.background.uniforms),vertexShader:Hr.background.vertexShader,fragmentShader:Hr.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,o.material.toneMapped=mt.getTransfer(f.colorSpace)!==bt,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),(c!==f||p!==f.version||d!==e.toneMapping)&&(o.material.needsUpdate=!0,c=f,p=f.version,d=e.toneMapping),o.layers.enableAll(),P.unshift(o,o.geometry,o.material,0,0,null))}function A(P,C){P.getRGB(vn,Xh(e)),r.buffers.color.setClear(vn.r,vn.g,vn.b,C,n)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return s},setClearColor:function(P,C=1){s.set(P),l=C,A(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,A(s,l)},render:m,addToRenderList:w,dispose:T}}function zm(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=d(null),n=a,s=!1;function l(O,j,H,Z,J){let oe=!1,X=p(O,Z,H,j);n!==X&&(n=X,h(n.object)),oe=g(O,Z,H,J),oe&&x(O,Z,H,J),J!==null&&t.update(J,e.ELEMENT_ARRAY_BUFFER),(oe||s)&&(s=!1,T(O,j,H,Z),J!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function o(){return e.createVertexArray()}function h(O){return e.bindVertexArray(O)}function c(O){return e.deleteVertexArray(O)}function p(O,j,H,Z){let J=Z.wireframe===!0,oe=i[j.id];oe===void 0&&(oe={},i[j.id]=oe);let X=O.isInstancedMesh===!0?O.id:0,pe=oe[X];pe===void 0&&(pe={},oe[X]=pe);let K=pe[H.id];K===void 0&&(K={},pe[H.id]=K);let $=K[J];return $===void 0&&($=d(o()),K[J]=$),$}function d(O){let j=[],H=[],Z=[];for(let J=0;J<r;J++)j[J]=0,H[J]=0,Z[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:H,attributeDivisors:Z,object:O,attributes:{},index:null}}function g(O,j,H,Z){let J=n.attributes,oe=j.attributes,X=0,pe=H.getAttributes();for(let K in pe)if(pe[K].location>=0){let $=J[K],ze=oe[K];if(ze===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(ze=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(ze=O.instanceColor)),$===void 0||$.attribute!==ze||ze&&$.data!==ze.data)return!0;X++}return n.attributesNum!==X||n.index!==Z}function x(O,j,H,Z){let J={},oe=j.attributes,X=0,pe=H.getAttributes();for(let K in pe)if(pe[K].location>=0){let $=oe[K];$===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&($=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&($=O.instanceColor));let ze={};ze.attribute=$,$&&$.data&&(ze.data=$.data),J[K]=ze,X++}n.attributes=J,n.attributesNum=X,n.index=Z}function S(){let O=n.newAttributes;for(let j=0,H=O.length;j<H;j++)O[j]=0}function v(O){m(O,0)}function m(O,j){let H=n.newAttributes,Z=n.enabledAttributes,J=n.attributeDivisors;H[O]=1,Z[O]===0&&(e.enableVertexAttribArray(O),Z[O]=1),J[O]!==j&&(e.vertexAttribDivisor(O,j),J[O]=j)}function w(){let O=n.newAttributes,j=n.enabledAttributes;for(let H=0,Z=j.length;H<Z;H++)j[H]!==O[H]&&(e.disableVertexAttribArray(H),j[H]=0)}function A(O,j,H,Z,J,oe,X){X===!0?e.vertexAttribIPointer(O,j,H,J,oe):e.vertexAttribPointer(O,j,H,Z,J,oe)}function T(O,j,H,Z){S();let J=Z.attributes,oe=H.getAttributes(),X=j.defaultAttributeValues;for(let pe in oe){let K=oe[pe];if(K.location>=0){let $=J[pe];if($===void 0&&(pe==="instanceMatrix"&&O.instanceMatrix&&($=O.instanceMatrix),pe==="instanceColor"&&O.instanceColor&&($=O.instanceColor)),$!==void 0){let ze=$.normalized,Ve=$.itemSize,ie=t.get($);if(ie===void 0)continue;let me=ie.buffer,Ne=ie.type,Ge=ie.bytesPerElement,qe=Ne===e.INT||Ne===e.UNSIGNED_INT||$.gpuType===_o;if($.isInterleavedBufferAttribute){let ye=$.data,it=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,ut=$.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let je=0;je<K.locationSize;je++)m(K.location+je,ye.meshPerAttribute);O.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let je=0;je<K.locationSize;je++)v(K.location+je);e.bindBuffer(e.ARRAY_BUFFER,me);for(let je=0;je<K.locationSize;je++)A(K.location+je,Ve/K.locationSize,Ne,ze,it*Ge,(ut+Ve/K.locationSize*je)*Ge,qe)}else{if($.isInstancedBufferAttribute){for(let ye=0;ye<K.locationSize;ye++)m(K.location+ye,$.meshPerAttribute);O.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ye=0;ye<K.locationSize;ye++)v(K.location+ye);e.bindBuffer(e.ARRAY_BUFFER,me);for(let ye=0;ye<K.locationSize;ye++)A(K.location+ye,Ve/K.locationSize,Ne,ze,Ve*Ge,Ve/K.locationSize*ye*Ge,qe)}}else if(X!==void 0){let ze=X[pe];if(ze!==void 0)switch(ze.length){case 2:e.vertexAttrib2fv(K.location,ze);break;case 3:e.vertexAttrib3fv(K.location,ze);break;case 4:e.vertexAttrib4fv(K.location,ze);break;default:e.vertexAttrib1fv(K.location,ze)}}}}w()}function P(){I();for(let O in i){let j=i[O];for(let H in j){let Z=j[H];for(let J in Z){let oe=Z[J];for(let X in oe)c(oe[X].object),delete oe[X];delete Z[J]}}delete i[O]}}function C(O){if(i[O.id]===void 0)return;let j=i[O.id];for(let H in j){let Z=j[H];for(let J in Z){let oe=Z[J];for(let X in oe)c(oe[X].object),delete oe[X];delete Z[J]}}delete i[O.id]}function f(O){for(let j in i){let H=i[j];for(let Z in H){let J=H[Z];if(J[O.id]===void 0)continue;let oe=J[O.id];for(let X in oe)c(oe[X].object),delete oe[X];delete J[O.id]}}}function b(O){for(let j in i){let H=i[j],Z=O.isInstancedMesh===!0?O.id:0,J=H[Z];if(J!==void 0){for(let oe in J){let X=J[oe];for(let pe in X)c(X[pe].object),delete X[pe];delete J[oe]}delete H[Z],Object.keys(H).length===0&&delete i[j]}}}function I(){G(),s=!0,n!==a&&(n=a,h(n.object))}function G(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:l,reset:I,resetDefaultState:G,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:b,releaseStatesOfProgram:f,initAttributes:S,enableAttribute:v,disableUnusedAttributes:w}}function Bm(e,t,r){let i;function a(o){i=o}function n(o,h){e.drawArrays(i,o,h),r.update(h,i,1)}function s(o,h,c){c!==0&&(e.drawArraysInstanced(i,o,h,c),r.update(h,i,c))}function l(o,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,h,0,c);let p=0;for(let d=0;d<c;d++)p+=h[d];r.update(p,i,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=l}function Hm(e,t,r,i){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(f){return!(f!==Yt&&i.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let b=f===Wt&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==dr&&f!==ir&&!b&&i.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function o(f){if(f==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=r.precision!==void 0?r.precision:"highp",c=o(h);c!==h&&(Ke("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let p=r.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.logarithmicDepthBuffer===!0&&p===!1;r.reversedDepthBuffer===!0&&p===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),r.logarithmicDepthBuffer===!0&&p===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:o,textureFormatReadable:s,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:T,maxSamples:P,samples:C}}function km(e){let t=this,r=null,i=0,a=!1,n=!1,s=new hi,l=new at,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let g=p.length!==0||d||i!==0||a;return a=d,i=p.length,g},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(p,d){r=c(p,d,0)},this.setState=function(p,d,g){let x=p.clippingPlanes,S=p.clipIntersection,v=p.clipShadows,m=e.get(p);if(!a||x===null||x.length===0||n&&!v)n?c(null):h();else{let w=n?0:i,A=w*4,T=m.clippingState||null;o.value=T,T=c(x,d,A,g);for(let P=0;P!==A;++P)T[P]=r[P];m.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=w}};function h(){o.value!==r&&(o.value=r,o.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(p,d,g,x){let S=p!==null?p.length:0,v=null;if(S!==0){if(v=o.value,x!==!0||v===null){let m=g+S*4,w=d.matrixWorldInverse;l.getNormalMatrix(w),(v===null||v.length<m)&&(v=new Float32Array(m));for(let A=0,T=g;A!==S;++A,T+=4)s.copy(p[A]).applyMatrix4(w,l),s.normal.toArray(v,T),v[T+3]=s.constant}o.value=v,o.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,v}}var Cl=256,Vm=3,Gm=20,$h=256,Qh=16,Wm=3,Xm=new B,jm=new nt,Pl=class eu{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,r=0,i=.1,a=100,n={}){let{size:s=256,position:l=Xm}=n,o=this._renderer;this._setSize(s);let h=this._allocateTarget(),c=this._getSourceTarget(!0);r>0&&(c.texture.mipmapsAutoUpdate=!1);let p=o.autoClear,d=o.autoClearColor,g=o.autoClearDepth,x=o.autoClearStencil,S=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,S===null&&(t.background=o.getClearColor(jm));let v=new Po(i,a,c);return v.position.copy(l),v.update(o,t),o.autoClear=p,o.autoClearColor=d,o.autoClearDepth=g,o.autoClearStencil=x,t.background=S,r>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,r)),this._applyPMREM(h),h}fromEquirectangular(t,r=null){return this._fromTexture(t,r)}fromCubemap(t,r=null){return this._fromTexture(t,r)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,r){return r>0?1-Math.sqrt(1-t/r):0}_setSize(t){this._cubeSize=Math.max(Cl,Nn(t))}_fromTexture(t,r){t.mapping===ci||t.mapping===yi?this._setSize(t.image.length===0?Cl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=r||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,r=On(t,!1,!1),i=Math.log2(t)-Vm;for(let a=0;a<=i;a++)r.texture.mipmaps.push({width:t>>a,height:t>>a});return r.texture.name="PMREM",r.texture.isPMREMTexture=!0,r}_getSourceTarget(t=!1){let r=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==r||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=On(r,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qm(),this._integrationMaterial=Ym());let r=this._cubeSize,i=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(r/Qh);for(let s=0;s<=i;s++){let l=eu.lodToRoughness(s,i);if(s>i-Wm)n.roughness.value=l,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let o=l>0?Math.log2(r)+.5*Math.log2(6/($h*Math.pow(l,4)))+.5:0;a.roughness.value=l,a.lodBias.value=o,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,r){this._blurMaterial===null&&(this._blurMaterial=Zm());let i=this._blurMaterial,a=i.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(r,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,i),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,i)}};function qm(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$h}u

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
	`)}function Ym(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qh}},`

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
	`)}function Zm(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gm}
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
	`)}function Jm(e){let t=new WeakMap,r=new WeakMap,i=null;function a(d,g=!1){return d==null?null:g?s(d):n(d)}function n(d){if(d&&d.isTexture){let g=d.mapping;if(g===Sa||g===Mn)if(t.has(d)){let x=t.get(d).texture;return l(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let S=new Io(x.height);return S.fromEquirectangularTexture(e,d),t.set(d,S),d.addEventListener("dispose",h),l(S.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,x=g===Sa||g===Mn,S=g===ci||g===yi;if(x||S){let v=r.get(d),m=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Pl(e)),v=x?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,r.set(d,v),v.texture;if(v!==void 0)return v.texture;{let w=d.image;return x&&w&&w.height>0||S&&w&&o(w)?(i===null&&(i=new Pl(e)),v=x?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,r.set(d,v),d.addEventListener("dispose",c),v.texture):null}}}return d}function l(d,g){return g===Sa?d.mapping=ci:g===Mn&&(d.mapping=yi),d}function o(d){let g=0,x=6;for(let S=0;S<x;S++)d[S]!==void 0&&g++;return g===x}function h(d){let g=d.target;g.removeEventListener("dispose",h);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function c(d){let g=d.target;g.removeEventListener("dispose",c);let x=r.get(g);x!==void 0&&(r.delete(g),x.dispose())}function p(){t=new WeakMap,r=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:p}}function Km(e){let t={};function r(i){if(t[i]!==void 0)return t[i];let a=e.getExtension(i);return t[i]=a,a}return{has:function(i){return r(i)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(i){let a=r(i);return a===null&&Ir("WebGLRenderer: "+i+" extension not supported."),a}}}function $m(e,t,r,i){let a={},n=new WeakMap,s=new FinalizationRegistry(x=>delete a[x]);function l(x){o(x.target)}function o(x){x.index!==null&&t.remove(x.index);for(let v in x.attributes)t.remove(x.attributes[v]);x.removeEventListener("dispose",l),delete a[x.id],s.unregister(x);let S=n.get(x);S&&(t.remove(S),n.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,r.memory.geometries--}function h(x,S){return a[S.id]!==void 0||(S.addEventListener("dispose",l),a[S.id]=new WeakRef(S),s.register(S,S.id,S),r.memory.geometries++),S}function c(x){let S=x.attributes;for(let v in S)t.update(S[v],e.ARRAY_BUFFER)}function p(x){let S=x.index,v=x.attributes.position,m=0;if(v===void 0)return;let w=S!==null?S.count:v.count-1,A=v.count>=65535?Ah:wh,T=new A(Math.ceil(w/3)*6,1),P=T.array;if(S!==null){let f=S.array;m=S.version;for(let b=0,I=0;b<w;b+=3){let G=f[b+0],O=f[b+1],j=f[b+2];P[I++]=G,P[I++]=O,P[I++]=O,P[I++]=j,P[I++]=j,P[I++]=G}}else{m=v.version;for(let f=0,b=0;f<w;f+=3){let I=f+0,G=f+1,O=f+2;P[b++]=I,P[b++]=G,P[b++]=G,P[b++]=O,P[b++]=O,P[b++]=I}}T.version=m;let C=n.get(x);C&&t.remove(C),n.set(x,T)}function d(x){let S=n.get(x);if(S){let v=x.index;v!==null&&S.version<v.version&&p(x)}else p(x);return n.get(x)}function g(){for(let x in a){let S=a[x].deref();S!==void 0&&o(S)}}return{get:h,update:c,getWireframeAttribute:d,dispose:g}}function Qm(e,t,r){let i;function a(p){i=p}let n,s;function l(p){n=p.type,s=p.bytesPerElement}function o(p,d){e.drawElements(i,d,n,p*s),r.update(d,i,1)}function h(p,d,g){g!==0&&(e.drawElementsInstanced(i,d,n,p*s,g),r.update(d,i,g))}function c(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,n,p,0,g);let x=0;for(let S=0;S<g;S++)x+=d[S];r.update(x,i,1)}this.setMode=a,this.setIndex=l,this.render=o,this.renderInstances=h,this.renderMultiDraw=c}function eg(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,s,l){switch(r.calls++,s){case e.TRIANGLES:r.triangles+=l*(n/3);break;case e.LINES:r.lines+=l*(n/2);break;case e.LINE_STRIP:r.lines+=l*(n-1);break;case e.LINE_LOOP:r.lines+=l*n;break;case e.POINTS:r.points+=l*n;break;default:et("WebGLInfo: Unknown draw mode:",s);break}}function a(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:a,update:i}}function tg(e,t,r){let i=new WeakMap,a=new Lt;function n(s,l,o){let h=s.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=c!==void 0?c.length:0,d=i.get(l);if(d===void 0||d.count!==p){let g=function(){b.dispose(),i.delete(l),l.removeEventListener("dispose",g)};d!==void 0&&d.texture.dispose();let x=l.morphAttributes.position!==void 0,S=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],w=l.morphAttributes.normal||[],A=l.morphAttributes.color||[],T=0;x===!0&&(T=1),S===!0&&(T=2),v===!0&&(T=3);let P=l.attributes.position.count*T,C=1;P>t.maxTextureSize&&(C=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let f=new Float32Array(P*C*4*p),b=new Mh(f,P,C,p);b.type=ir,b.needsUpdate=!0;let I=T*4;for(let G=0;G<p;G++){let O=m[G],j=w[G],H=A[G],Z=P*C*4*G;for(let J=0;J<O.count;J++){let oe=J*I;x===!0&&(a.fromBufferAttribute(O,J),f[Z+oe+0]=a.x,f[Z+oe+1]=a.y,f[Z+oe+2]=a.z,f[Z+oe+3]=0),S===!0&&(a.fromBufferAttribute(j,J),f[Z+oe+4]=a.x,f[Z+oe+5]=a.y,f[Z+oe+6]=a.z,f[Z+oe+7]=0),v===!0&&(a.fromBufferAttribute(H,J),f[Z+oe+8]=a.x,f[Z+oe+9]=a.y,f[Z+oe+10]=a.z,f[Z+oe+11]=H.itemSize===4?a.w:1)}}d={count:p,texture:b,size:new Ue(P,C)},i.set(l,d),l.addEventListener("dispose",g)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(e,"morphTexture",s.morphTexture,r);else{let g=0;for(let S=0;S<h.length;S++)g+=h[S];let x=l.morphTargetsRelative?1:1-g;o.getUniforms().setValue(e,"morphTargetBaseInfluence",x),o.getUniforms().setValue(e,"morphTargetInfluences",h)}o.getUniforms().setValue(e,"morphTargetsTexture",d.texture,r),o.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function rg(e,t,r,i,a){let n=new WeakMap;function s(h){let c=a.render.frame,p=h.geometry,d=t.get(h,p);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),n.get(h)!==c&&(r.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&r.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,c))),h.isSkinnedMesh){let g=h.skeleton;n.get(g)!==c&&(g.update(),n.set(g,c))}return d}function l(){n=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),i.releaseStatesOfObject(c),r.remove(c.instanceMatrix),c.instanceColor!==null&&r.remove(c.instanceColor)}return{update:s,dispose:l}}var ig={[th]:"LINEAR_TONE_MAPPING",[rh]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[vo]:"ACES_FILMIC_TONE_MAPPING",[nh]:"AGX_TONE_MAPPING",[sh]:"NEUTRAL_TONE_MAPPING",[ah]:"CUSTOM_TONE_MAPPING"};function ag(e,t,r,i,a,n){let s=new pr(t,r,{type:e,depthBuffer:a,stencilBuffer:n,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,h=null,c=new lr;c.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ct([0,2,0,0,2,0],2));let p=new dd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new sr(c,p),g=new Co(-1,1,1,-1,0,1),x=null,S=null,v=!1,m,w=null,A=[],T=!1,P=performance.now();this.setSize=function(C,f){s.setSize(C,f),l!==null&&l.setSize(C,f),o!==null&&o.setSize(C,f);for(let b=0;b<A.length;b++){let I=A[b];I.setSize&&I.setSize(C,f)}},this.setEffects=function(C){A=C,T=A.length>0&&A[0].isRenderPass===!0;let f=s.width,b=s.height;A.length>0&&l===null&&(l=new pr(f,b,{type:Wt,depthBuffer:!1,stencilBuffer:!1}),o=new pr(f,b,{type:Wt,depthBuffer:!1,stencilBuffer:!1}));let I=a===!0&&A.some(G=>G.needsDepthTexture===!0);I!==(s.depthTexture!==null)&&(I===!0&&h===null&&(h=new ra(f,b),n===!0&&(h.format=Kr,h.type=Qi)),s.dispose(),s.depthTexture=I?h:null,s.resolveDepthBuffer=I,s.storeMultisampledDepthBuffer=I);for(let G=0;G<A.length;G++){let O=A[G];O.setSize&&O.setSize(f,b),I&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(h)}},this.begin=function(C,f){if(v||C.toneMapping===Qr&&A.length===0)return!1;if(w=f,f!==null){let b=f.width,I=f.height;(s.width!==b||s.height!==I)&&this.setSize(b,I)}return T===!1&&C.setRenderTarget(s),m=C.toneMapping,C.toneMapping=Qr,!0},this.hasRenderPass=function(){return T},this.end=function(C){C.toneMapping=m,v=!0;let f=performance.now(),b=(f-P)/1e3;P=f;let I=s,G=l;for(let O=0;O<A.length;O++){let j=A[O];j.enabled!==!1&&(j.render(C,G,I,b),j.needsSwap!==!1&&(I=G,G=G===l?o:l))}if(x!==C.outputColorSpace||S!==C.toneMapping){x=C.outputColorSpace,S=C.toneMapping,p.defines={},mt.getTransfer(x)===bt&&(p.defines.SRGB_TRANSFER="");let O=ig[S];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=I.texture,C.setRenderTarget(w),C.render(d,g),w=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),c.dispose(),p.dispose()}}var tu=new fr,ru=new ra(1,1),iu=new Dh(1),au=new Mh,nu=new Tc,su=new Nh,Ll=[],Ul=[],Il=new Float32Array(16),Nl=new Float32Array(9),Dl=new Float32Array(4);function oa(e,t,r){let i=e[0];if(i<=0||i>0)return e;let a=t*r,n=Ll[a];if(n===void 0&&(n=new Float32Array(a),Ll[a]=n),t!==0){i.toArray(n,0);for(let s=1,l=0;s!==t;++s)l+=r,e[s].toArray(n,l)}return n}function Ht(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function kt(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function Bn(e,t){let r=Ul[t];r===void 0&&(r=new Int32Array(t),Ul[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function ng(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function sg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Ht(r,t))return;e.uniform2fv(this.addr,t),kt(r,t)}}function og(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(Ht(r,t))return;e.uniform3fv(this.addr,t),kt(r,t)}}function lg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Ht(r,t))return;e.uniform4fv(this.addr,t),kt(r,t)}}function hg(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Ht(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),kt(r,t)}else{if(Ht(r,i))return;Dl.set(i),e.uniformMatrix2fv(this.addr,!1,Dl),kt(r,i)}}function ug(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Ht(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),kt(r,t)}else{if(Ht(r,i))return;Nl.set(i),e.uniformMatrix3fv(this.addr,!1,Nl),kt(r,i)}}function cg(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Ht(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),kt(r,t)}else{if(Ht(r,i))return;Il.set(i),e.uniformMatrix4fv(this.addr,!1,Il),kt(r,i)}}function dg(e,t){let r=this.cache;t=Number(t),r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function pg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Ht(r,t))return;e.uniform2iv(this.addr,t),kt(r,t)}}function fg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Ht(r,t))return;e.uniform3iv(this.addr,t),kt(r,t)}}function mg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Ht(r,t))return;e.uniform4iv(this.addr,t),kt(r,t)}}function gg(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function vg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Ht(r,t))return;e.uniform2uiv(this.addr,t),kt(r,t)}}function _g(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Ht(r,t))return;e.uniform3uiv(this.addr,t),kt(r,t)}}function xg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Ht(r,t))return;e.uniform4uiv(this.addr,t),kt(r,t)}}function Hn(e){return e.version===0&&(e.compareFunction=gh,e.needsUpdate=!0),e}function Mg(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=Hn(ru):n=tu,r.setTexture2D(t||n,a)}function Sg(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture3D(t||nu,a)}function yg(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=Hn(iu):n=su,r.setTextureCube(t||n,a)}function Tg(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture2DArray(t||au,a)}function Eg(e){switch(e){case 5126:return ng;case 35664:return sg;case 35665:return og;case 35666:return lg;case 35674:return hg;case 35675:return ug;case 35676:return cg;case 5124:case 35670:return dg;case 35667:case 35671:return pg;case 35668:case 35672:return fg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return vg;case 36295:return _g;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Tg}}function bg(e,t){e.uniform1fv(this.addr,t)}function wg(e,t){let r=oa(t,this.size,2);e.uniform2fv(this.addr,r)}function Ag(e,t){let r=oa(t,this.size,3);e.uniform3fv(this.addr,r)}function Rg(e,t){let r=oa(t,this.size,4);e.uniform4fv(this.addr,r)}function Cg(e,t){let r=oa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function Pg(e,t){let r=oa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function Lg(e,t){let r=oa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function Ug(e,t){e.uniform1iv(this.addr,t)}function Ig(e,t){e.uniform2iv(this.addr,t)}function Ng(e,t){e.uniform3iv(this.addr,t)}function Dg(e,t){e.uniform4iv(this.addr,t)}function Og(e,t){e.uniform1uiv(this.addr,t)}function Fg(e,t){e.uniform2uiv(this.addr,t)}function zg(e,t){e.uniform3uiv(this.addr,t)}function Bg(e,t){e.uniform4uiv(this.addr,t)}function Hg(e,t,r){let i=this.cache,a=t.length,n=Bn(r,a);Ht(i,n)||(e.uniform1iv(this.addr,n),kt(i,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=Hn(ru):s=tu;for(let l=0;l!==a;++l)r.setTexture2D(t[l]||s,n[l])}function kg(e,t,r){let i=this.cache,a=t.length,n=Bn(r,a);Ht(i,n)||(e.uniform1iv(this.addr,n),kt(i,n));for(let s=0;s!==a;++s)r.setTexture3D(t[s]||nu,n[s])}function Vg(e,t,r){let i=this.cache,a=t.length,n=Bn(r,a);Ht(i,n)||(e.uniform1iv(this.addr,n),kt(i,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Hn(iu):s=su;for(let l=0;l!==a;++l)r.setTextureCube(t[l]||s,n[l])}function Gg(e,t,r){let i=this.cache,a=t.length,n=Bn(r,a);Ht(i,n)||(e.uniform1iv(this.addr,n),kt(i,n));for(let s=0;s!==a;++s)r.setTexture2DArray(t[s]||au,n[s])}function Wg(e){switch(e){case 5126:return bg;case 35664:return wg;case 35665:return Ag;case 35666:return Rg;case 35674:return Cg;case 35675:return Pg;case 35676:return Lg;case 5124:case 35670:return Ug;case 35667:case 35671:return Ig;case 35668:case 35672:return Ng;case 35669:case 35673:return Dg;case 5125:return Og;case 36294:return Fg;case 36295:return zg;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Gg}}var Xg=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=Eg(t.type)}},jg=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wg(t.type)}},qg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let i=this.seq;for(let a=0,n=i.length;a!==n;++a){let s=i[a];s.setValue(e,t[s.id],r)}}},_s=/(\w+)(\])?(\[|\.)?/g;function Ol(e,t){e.seq.push(t),e.map[t.id]=t}function Yg(e,t,r){let i=e.name,a=i.length;for(_s.lastIndex=0;;){let n=_s.exec(i),s=_s.lastIndex,l=n[1],o=n[2]==="]",h=n[3];if(o&&(l=l|0),h===void 0||h==="["&&s+2===a){Ol(r,h===void 0?new Xg(l,e,t):new jg(l,e,t));break}else{let c=r.map[l];c===void 0&&(c=new qg(l),Ol(r,c)),r=c}}}var wn=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<r;++n){let s=e.getActiveUniform(t,n),l=e.getUniformLocation(t,s.name);Yg(s,l,this)}let i=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(n):a.push(n);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,r,i){let a=this.map[t];a!==void 0&&a.setValue(e,r,i)}setOptional(e,t,r){let i=t[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,t,r,i){for(let a=0,n=t.length;a!==n;++a){let s=t[a],l=r[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,i)}}static seqWithValue(e,t){let r=[];for(let i=0,a=e.length;i!==a;++i){let n=e[i];n.id in t&&r.push(n)}return r}};function Fl(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}var Zg=37297,Jg=0;function Kg(e,t){let r=e.split(`
`),i=[],a=Math.max(t-6,0),n=Math.min(t+6,r.length);for(let s=a;s<n;s++){let l=s+1;i.push(`${l===t?">":" "} ${l}: ${r[s]}`)}return i.join(`
`)}var zl=new at;function $g(e){mt._getMatrix(zl,mt.workingColorSpace,e);let t=`mat3( ${zl.elements.map(r=>r.toFixed(4))} )`;switch(mt.getTransfer(e)){case Un:return[t,"LinearTransferOETF"];case bt:return[t,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Bl(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return r.toUpperCase()+`

`+a+`

`+Kg(e.getShaderSource(t),s)}else return a}function Qg(e,t){let r=$g(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( ${r[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var e0={[th]:"Linear",[rh]:"Reinhard",[ih]:"Cineon",[vo]:"ACESFilmic",[nh]:"AgX",[sh]:"Neutral",[ah]:"Custom"};function t0(e,t){let r=e0[t];return r===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var _n=new B;function r0(){mt.getLuminanceCoefficients(_n);let e=_n.x.toFixed(4),t=_n.y.toFixed(4),r=_n.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i0(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function a0(e){let t=[];for(let r in e){let i=e[r];i!==!1&&t.push("#define "+r+" "+i)}return t.join(`
`)}function n0(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let n=e.getActiveAttrib(t,a),s=n.name,l=1;n.type===e.FLOAT_MAT2&&(l=2),n.type===e.FLOAT_MAT3&&(l=3),n.type===e.FLOAT_MAT4&&(l=4),r[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:l}}return r}function xa(e){return e!==""}function Hl(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s0=/^[ \t]*#include +<([\w\d./]+)>/gm;function fo(e){return e.replace(s0,o0)}function o0(e,t){let r=ot[t];if(r===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fo(r)}var l0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vl(e){return e.replace(l0,h0)}function h0(e,t,r,i){let a="";for(let n=parseInt(t);n<parseInt(r);n++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Gl(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var u0={[xn]:"SHADOWMAP_TYPE_PCF",[_a]:"SHADOWMAP_TYPE_VSM"};function c0(e){return u0[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var d0={[yi]:"ENVMAP_MODE_REFRACTION"};function p0(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":d0[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f0={[eh]:"ENVMAP_BLENDING_MULTIPLY",[Hu]:"ENVMAP_BLENDING_MIX",[ku]:"ENVMAP_BLENDING_ADD"};function m0(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":f0[e.combine]||"ENVMAP_BLENDING_NONE"}function g0(e,t,r,i){let a=e.getContext(),n=r.defines,s=r.vertexShader,l=r.fragmentShader,o=c0(r),h=r.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=p0(r),p=m0(r),d=i0(r),g=a0(n),x=a.createProgram(),S,v,m=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(S=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,g].filter(xa).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,g].filter(xa).join(`
`),v.length>0&&(v+=`
`)):(S=[Gl(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,g,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+c:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+r.diffuseRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexNormals?"#define HAS_NORMAL":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+o:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),v=[Gl(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,g,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.envMap?"#define "+c:"",r.envMap?"#define "+p:"",r.envMapPMREM?"#define ENVMAP_MAX_LOD "+r.envMapMaxLod+".0":"",r.envMapPMREM?"#define ENVMAP_SIZE "+r.envMapSize+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.retroreflection?"#define USE_RETROREFLECTION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor?"#define USE_COLOR":"",r.vertexAlphas||r.batchingColor?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+o:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==Qr?"#define TONE_MAPPING":"",r.toneMapping!==Qr?ot.tonemapping_pars_fragment:"",r.toneMapping!==Qr?t0("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Qg("linearToOutputTexel",r.outputColorSpace),r0(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(xa).join(`
`)),s=fo(s),s=Hl(s,r),s=kl(s,r),l=fo(l),l=Hl(l,r),l=kl(l,r),s=Vl(s),l=Vl(l),r.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",r.glslVersion===Go?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===Go?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let w=m+S+s,A=m+v+l,T=Fl(a,a.VERTEX_SHADER,w),P=Fl(a,a.FRAGMENT_SHADER,A);a.attachShader(x,T),a.attachShader(x,P),r.index0AttributeName!==void 0?a.bindAttribLocation(x,0,r.index0AttributeName):r.hasPositionAttribute===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function C(G){if(e.debug.checkShaderErrors){let O=a.getProgramInfoLog(x)||"",j=a.getShaderInfoLog(T)||"",H=a.getShaderInfoLog(P)||"",Z=O.trim(),J=j.trim(),oe=H.trim(),X=!0,pe=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,x,T,P);else{let K=Bl(a,T,"vertex"),$=Bl(a,P,"fragment");et("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+Z+`
`+K+`
`+$)}else Z!==""?Ke("WebGLProgram: Program Info Log:",Z):(J===""||oe==="")&&(pe=!1);pe&&(G.diagnostics={runnable:X,programLog:Z,vertexShader:{log:J,prefix:S},fragmentShader:{log:oe,prefix:v}})}a.deleteShader(T),a.deleteShader(P),f=new wn(a,x),b=n0(a,x)}let f;this.getUniforms=function(){return f===void 0&&C(this),f};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let I=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=a.getProgramParameter(x,Zg)),I},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=Jg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=P,this}var v0=0,_0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(r)===!1&&(i.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new x0(e),t.set(e,r)),r}},x0=class{constructor(e){this.id=v0++,this.code=e,this.usedTimes=0}};function M0(e){return e===vr||e===Cn||e===Pn}function S0(e,t,r,i,a,n){let s=new Th,l=new _0,o=new Set,h=[],c=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return o.add(f),f===0?"uv":`uv${f}`}function x(f,b,I,G,O,j){let H=G.fog,Z=O.geometry,J=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?G.environment:null,oe=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,X=t.get(f.envMap||J,oe),pe=d[f.type],K=i.precision;f.precision!==null&&(K=i.getMaxPrecision(f.precision),K!==f.precision&&Ke("WebGLProgram.getParameters:",f.precision,"not supported, using",K,"instead."));let $=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ze=$!==void 0?$.length:0,Ve=0;Z.morphAttributes.position!==void 0&&(Ve=1),Z.morphAttributes.normal!==void 0&&(Ve=2),Z.morphAttributes.color!==void 0&&(Ve=3);let ie,me,Ne,Ge;if(pe){let _=Hr[pe];ie=_.vertexShader,me=_.fragmentShader}else{ie=f.vertexShader,me=f.fragmentShader;let _=l.getVertexShaderStage(f),E=l.getFragmentShaderStage(f);l.update(f,_,E),Ne=_.id,Ge=E.id}let qe=e.getRenderTarget(),ye=e.state.buffers.depth.getReversed(),it=O.isInstancedMesh===!0,ut=O.isBatchedMesh===!0,je=!!f.map,Ut=!!f.matcap,Xt=!!X,zt=Xt&&X.isPMREMTexture===!0,ft=!!f.aoMap,xt=!!f.lightMap,ar=!!f.bumpMap&&f.wireframe===!1,yt=!!f.normalMap,pt=!!f.displacementMap,Tt=!!f.emissiveMap,jt=!!f.metalnessMap,qt=!!f.roughnessMap,V=f.anisotropy>0,hr=f.clearcoat>0,Et=f.diffuseRoughness>0,Ot=f.dispersion>0,Te=f.retroreflectivity>0,wt=f.iridescence>0,$e=f.sheen>0,rt=f.transmission>0,Vt=V&&!!f.anisotropyMap,R=hr&&!!f.clearcoatMap,y=hr&&!!f.clearcoatNormalMap,q=hr&&!!f.clearcoatRoughnessMap,ce=Et&&!!f.diffuseRoughnessMap,ee=wt&&!!f.iridescenceMap,be=wt&&!!f.iridescenceThicknessMap,Ee=$e&&!!f.sheenColorMap,F=$e&&!!f.sheenRoughnessMap,de=!!f.specularMap,Pe=!!f.specularColorMap,Ye=!!f.specularIntensityMap,L=rt&&!!f.transmissionMap,fe=rt&&!!f.thicknessMap,le=!!f.gradientMap,_e=!!f.alphaMap,De=f.alphaTest>0,Re=!!f.alphaHash,he=!!f.extensions,Oe=Qr;f.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(Oe=e.toneMapping);let Qe=zt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,u={shaderID:pe,shaderType:f.type,shaderName:f.name,vertexShader:ie,fragmentShader:me,defines:f.defines,customVertexShaderID:Ne,customFragmentShaderID:Ge,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:K,batching:ut,batchingColor:ut&&O._colorsTexture!==null,instancing:it,instancingColor:it&&O.instanceColor!==null,instancingMorph:it&&O.morphTexture!==null,outputColorSpace:qe===null?e.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:je,matcap:Ut,envMap:Xt,envMapMode:Xt&&X.mapping,envMapPMREM:zt,envMapMaxLod:zt?Qe.length-1:null,envMapSize:zt?Qe[0].width:null,aoMap:ft,lightMap:xt,bumpMap:ar,normalMap:yt,displacementMap:pt,emissiveMap:Tt,normalMapObjectSpace:yt&&f.normalMapType===Wu,normalMapTangentSpace:yt&&f.normalMapType===ho,packedNormalMap:yt&&f.normalMapType===ho&&M0(f.normalMap.format),metalnessMap:jt,roughnessMap:qt,anisotropy:V,anisotropyMap:Vt,clearcoat:hr,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:q,diffuseRoughness:Et,diffuseRoughnessMap:ce,dispersion:Ot,retroreflection:Te,iridescence:wt,iridescenceMap:ee,iridescenceThicknessMap:be,sheen:$e,sheenColorMap:Ee,sheenRoughnessMap:F,specularMap:de,specularColorMap:Pe,specularIntensityMap:Ye,transmission:rt,transmissionMap:L,thicknessMap:fe,gradientMap:le,opaque:f.transparent===!1&&f.blending===Ma&&f.alphaToCoverage===!1,alphaMap:_e,alphaTest:De,alphaHash:Re,combine:f.combine,mapUv:je&&g(f.map.channel),aoMapUv:ft&&g(f.aoMap.channel),lightMapUv:xt&&g(f.lightMap.channel),bumpMapUv:ar&&g(f.bumpMap.channel),normalMapUv:yt&&g(f.normalMap.channel),displacementMapUv:pt&&g(f.displacementMap.channel),emissiveMapUv:Tt&&g(f.emissiveMap.channel),metalnessMapUv:jt&&g(f.metalnessMap.channel),roughnessMapUv:qt&&g(f.roughnessMap.channel),anisotropyMapUv:Vt&&g(f.anisotropyMap.channel),clearcoatMapUv:R&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:y&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&g(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&g(f.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:be&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:F&&g(f.sheenRoughnessMap.channel),specularMapUv:de&&g(f.specularMap.channel),specularColorMapUv:Pe&&g(f.specularColorMap.channel),specularIntensityMapUv:Ye&&g(f.specularIntensityMap.channel),transmissionMapUv:L&&g(f.transmissionMap.channel),thicknessMapUv:fe&&g(f.thicknessMap.channel),alphaMapUv:_e&&g(f.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(yt||V),vertexNormals:!!Z.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(je||_e),fog:!!H,useFog:f.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||Z.attributes.normal===void 0&&yt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ye,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ze,morphTextureStride:Ve,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:j.filter(_=>_.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:je&&f.map.isVideoTexture===!0&&mt.getTransfer(f.map.colorSpace)===bt,decodeVideoTextureEmissive:Tt&&f.emissiveMap.isVideoTexture===!0&&mt.getTransfer(f.emissiveMap.colorSpace)===bt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Pr,flipSided:f.side===or,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:he&&f.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&f.extensions.multiDraw===!0||ut)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return u.vertexUv1s=o.has(1),u.vertexUv2s=o.has(2),u.vertexUv3s=o.has(3),o.clear(),u}function S(f){let b=[];if(f.shaderID?b.push(f.shaderID):(b.push(f.customVertexShaderID),b.push(f.customFragmentShaderID)),f.defines!==void 0)for(let I in f.defines)b.push(I),b.push(f.defines[I]);return f.isRawShaderMaterial===!1&&(v(b,f),m(b,f)),b.push(f.customProgramCacheKey),b.join()}function v(f,b){f.push(b.precision),f.push(b.outputColorSpace),f.push(b.envMapMode),f.push(b.envMapPMREM),f.push(b.envMapMaxLod),f.push(b.envMapSize),f.push(b.mapUv),f.push(b.alphaMapUv),f.push(b.lightMapUv),f.push(b.aoMapUv),f.push(b.bumpMapUv),f.push(b.normalMapUv),f.push(b.displacementMapUv),f.push(b.emissiveMapUv),f.push(b.metalnessMapUv),f.push(b.roughnessMapUv),f.push(b.anisotropyMapUv),f.push(b.clearcoatMapUv),f.push(b.clearcoatNormalMapUv),f.push(b.clearcoatRoughnessMapUv),f.push(b.diffuseRoughnessMapUv),f.push(b.iridescenceMapUv),f.push(b.iridescenceThicknessMapUv),f.push(b.sheenColorMapUv),f.push(b.sheenRoughnessMapUv),f.push(b.specularMapUv),f.push(b.specularColorMapUv),f.push(b.specularIntensityMapUv),f.push(b.transmissionMapUv),f.push(b.thicknessMapUv),f.push(b.combine),f.push(b.fogExp2),f.push(b.sizeAttenuation),f.push(b.morphTargetsCount),f.push(b.numSunLights),f.push(b.numDirLights),f.push(b.numPointLights),f.push(b.numSpotLights),f.push(b.numSpotLightMaps),f.push(b.numHemiLights),f.push(b.numRectAreaLights),f.push(b.numSunLightShadows),f.push(b.numDirLightShadows),f.push(b.numPointLightShadows),f.push(b.numSpotLightShadows),f.push(b.numSpotLightShadowsWithMaps),f.push(b.numLightProbeGrids),f.push(b.shadowMapType),f.push(b.toneMapping),f.push(b.numClippingPlanes),f.push(b.numClipIntersection),f.push(b.depthPacking)}function m(f,b){s.disableAll(),b.instancing&&s.enable(0),b.instancingColor&&s.enable(1),b.instancingMorph&&s.enable(2),b.matcap&&s.enable(3),b.envMap&&s.enable(4),b.normalMapObjectSpace&&s.enable(5),b.normalMapTangentSpace&&s.enable(6),b.clearcoat&&s.enable(7),b.iridescence&&s.enable(8),b.alphaTest&&s.enable(9),b.vertexColors&&s.enable(10),b.vertexAlphas&&s.enable(11),b.vertexUv1s&&s.enable(12),b.vertexUv2s&&s.enable(13),b.vertexUv3s&&s.enable(14),b.vertexTangents&&s.enable(15),b.anisotropy&&s.enable(16),b.alphaHash&&s.enable(17),b.batching&&s.enable(18),b.dispersion&&s.enable(19),b.retroreflection&&s.enable(24),b.diffuseRoughness&&s.enable(25),b.batchingColor&&s.enable(20),b.gradientMap&&s.enable(21),b.packedNormalMap&&s.enable(22),b.vertexNormals&&s.enable(23),f.push(s.mask),s.disableAll(),b.fog&&s.enable(0),b.useFog&&s.enable(1),b.flatShading&&s.enable(2),b.logarithmicDepthBuffer&&s.enable(3),b.reversedDepthBuffer&&s.enable(4),b.skinning&&s.enable(5),b.morphTargets&&s.enable(6),b.morphNormals&&s.enable(7),b.morphColors&&s.enable(8),b.premultipliedAlpha&&s.enable(9),b.shadowMapEnabled&&s.enable(10),b.doubleSided&&s.enable(11),b.flipSided&&s.enable(12),b.useDepthPacking&&s.enable(13),b.dithering&&s.enable(14),b.transmission&&s.enable(15),b.sheen&&s.enable(16),b.opaque&&s.enable(17),b.pointsUvs&&s.enable(18),b.decodeVideoTexture&&s.enable(19),b.decodeVideoTextureEmissive&&s.enable(20),b.alphaToCoverage&&s.enable(21),b.numLightProbeGrids>0&&s.enable(22),b.hasPositionAttribute&&s.enable(23),f.push(s.mask)}function w(f){let b=d[f.type],I;if(b){let G=Hr[b];I=po.clone(G.uniforms)}else I=f.uniforms;return I}function A(f,b){let I=c.get(b);return I!==void 0?++I.usedTimes:(I=new g0(e,b,f,a),h.push(I),c.set(b,I)),I}function T(f){if(--f.usedTimes===0){let b=h.indexOf(f);h[b]=h[h.length-1],h.pop(),c.delete(f.cacheKey),f.destroy()}}function P(f){l.remove(f)}function C(){l.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:w,acquireProgram:A,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:C}}function y0(){let e=new WeakMap;function t(s){return e.has(s)}function r(s){let l=e.get(s);return l===void 0&&(l={},e.set(s,l)),l}function i(s){e.delete(s)}function a(s,l,o){e.get(s)[l]=o}function n(){e=new WeakMap}return{has:t,get:r,remove:i,update:a,dispose:n}}function T0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Wl(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Xl(){let e=[],t=0,r=[],i=[],a=[];function n(){t=0,r.length=0,i.length=0,a.length=0}function s(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function l(d,g,x,S,v,m){let w=e[t];return w===void 0?(w={id:d.id,object:d,geometry:g,material:x,materialVariant:s(d),groupOrder:S,renderOrder:d.renderOrder,z:v,group:m},e[t]=w):(w.id=d.id,w.object=d,w.geometry=g,w.material=x,w.materialVariant=s(d),w.groupOrder=S,w.renderOrder=d.renderOrder,w.z=v,w.group=m),t++,w}function o(d,g,x,S,v,m,w){w.reversedDepth===!0&&(v=-v);let A=l(d,g,x,S,v,m);x.transmission>0?i.push(A):x.transparent===!0?a.push(A):r.push(A)}function h(d,g,x,S,v,m){let w=l(d,g,x,S,v,m);x.transmission>0?i.unshift(w):x.transparent===!0?a.unshift(w):r.unshift(w)}function c(d,g){r.length>1&&r.sort(d||T0),i.length>1&&i.sort(g||Wl),a.length>1&&a.sort(g||Wl)}function p(){for(let d=t,g=e.length;d<g;d++){let x=e[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:r,transmissive:i,transparent:a,init:n,push:o,unshift:h,finish:p,sort:c}}function E0(){let e=new WeakMap;function t(i,a){let n=e.get(i),s;return n===void 0?(s=new Xl,e.set(i,[s])):a>=n.length?(s=new Xl,n.push(s)):s=n[a],s}function r(){e=new WeakMap}return{get:t,dispose:r}}function b0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={direction:new B,color:new nt};break;case"SpotLight":r={position:new B,direction:new B,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new B,color:new nt,distance:0,decay:0};break;case"HemisphereLight":r={direction:new B,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":r={color:new nt,position:new B,halfWidth:new B,halfHeight:new B};break}return e[t.id]=r,r}}}function w0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var A0=0;function R0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function C0(e){let t=new b0,r=w0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new B,n=new At,s=new At;function l(h){let c=0,p=0,d=0,g=0,x=0,S=0,v=0,m=0,w=0,A=0,T=0,P=0,C=0,f=0,b=0,I=0;h.sort(R0);for(let O=0,j=h.length;O<j;O++){let H=h[O],Z=H.color,J=H.intensity,oe=H.distance,X=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===vr?X=H.shadow.map.texture:X=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)c+=Z.r*J,p+=Z.g*J,d+=Z.b*J;else if(H.isSunLight){let pe=t.get(H);if(pe.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let K=H.shadow,$=r.get(H);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[x]=$,i.sunShadowMap[x]=X;let ze=K.getViewportCount();for(let Ve=0;Ve<ze;Ve++)i.sunShadowMatrix[S+Ve]=K.getMatrix(Ve),i.sunShadowCascade[S+Ve]=K._cascadeData[Ve];S+=ze,x++}i.sun[g]=pe,g++}else if(H.isDirectionalLight){let pe=t.get(H);if(pe.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let K=H.shadow,$=r.get(H);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,i.directionalShadow[v]=$,i.directionalShadowMap[v]=X,i.directionalShadowMatrix[v]=H.shadow.matrix,P++}i.directional[v]=pe,v++}else if(H.isSpotLight){let pe=t.get(H);pe.position.setFromMatrixPosition(H.matrixWorld),pe.color.copy(Z).multiplyScalar(J),pe.distance=oe,pe.coneCos=Math.cos(H.angle),pe.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),pe.decay=H.decay,i.spot[w]=pe;let K=H.shadow;if(H.map&&(i.spotLightMap[b]=H.map,b++,K.updateMatrices(H),H.castShadow&&I++),i.spotLightMatrix[w]=K.matrix,H.castShadow){let $=r.get(H);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,i.spotShadow[w]=$,i.spotShadowMap[w]=X,f++}w++}else if(H.isRectAreaLight){let pe=t.get(H);pe.color.copy(Z).multiplyScalar(J),pe.halfWidth.set(H.width*.5,0,0),pe.halfHeight.set(0,H.height*.5,0),i.rectArea[A]=pe,A++}else if(H.isPointLight){let pe=t.get(H);if(pe.color.copy(H.color).multiplyScalar(H.intensity),pe.distance=H.distance,pe.decay=H.decay,H.castShadow){let K=H.shadow,$=r.get(H);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,$.shadowCameraNear=K.camera.near,$.shadowCameraFar=K.camera.far,i.pointShadow[m]=$,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=H.shadow.matrix,C++}i.point[m]=pe,m++}else if(H.isHemisphereLight){let pe=t.get(H);pe.skyColor.copy(H.color).multiplyScalar(J),pe.groundColor.copy(H.groundColor).multiplyScalar(J),i.hemi[T]=pe,T++}}A>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=p,i.ambient[2]=d;let G=i.hash;(G.sunLength!==g||G.directionalLength!==v||G.pointLength!==m||G.spotLength!==w||G.rectAreaLength!==A||G.hemiLength!==T||G.numSunShadows!==x||G.numDirectionalShadows!==P||G.numPointShadows!==C||G.numSpotShadows!==f||G.numSpotMaps!==b)&&(i.sun.length=g,i.directional.length=v,i.spot.length=w,i.rectArea.length=A,i.point.length=m,i.hemi.length=T,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+b-I,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=I,G.sunLength=g,G.directionalLength=v,G.pointLength=m,G.spotLength=w,G.rectAreaLength=A,G.hemiLength=T,G.numSunShadows=x,G.numDirectionalShadows=P,G.numPointShadows=C,G.numSpotShadows=f,G.numSpotMaps=b,i.version=A0++)}function o(h,c){let p=0,d=0,g=0,x=0,S=0,v=0,m=c.matrixWorldInverse;for(let w=0,A=h.length;w<A;w++){let T=h[w];if(T.isSunLight){let P=i.sun[p];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(m),p++}else if(T.isDirectionalLight){let P=i.directional[d];P.direction.setFromMatrixPosition(T.matrixWorld),a.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(a),P.direction.transformDirection(m),d++}else if(T.isSpotLight){let P=i.spot[x];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(T.matrixWorld),a.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(a),P.direction.transformDirection(m),x++}else if(T.isRectAreaLight){let P=i.rectArea[S];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(m),s.identity(),n.copy(T.matrixWorld),n.premultiply(m),s.extractRotation(n),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),P.halfWidth.applyMatrix4(s),P.halfHeight.applyMatrix4(s),S++}else if(T.isPointLight){let P=i.point[g];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(m),g++}else if(T.isHemisphereLight){let P=i.hemi[v];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(m),v++}}}return{setup:l,setupView:o,state:i}}function jl(e){let t=new C0(e),r=[],i=[],a=[];function n(p){c.camera=p,r.length=0,i.length=0,a.length=0}function s(p){p.isLightProbeGrid?a.push(p):r.push(p)}function l(p){i.push(p)}function o(){t.setup(r),a.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function h(p){t.setupView(r,p)}let c={lightsArray:r,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:c,setupLights:o,setupLightsView:h,pushLight:s,pushShadow:l}}function P0(e){let t=new WeakMap;function r(a,n=0){let s=t.get(a),l;return s===void 0?(l=new jl(e),t.set(a,[l])):n>=s.length?(l=new jl(e),s.push(l)):l=s[n],l}function i(){t=new WeakMap}return{get:r,dispose:i}}var L0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U0=`uniform sampler2D shadow_pass;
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
}`,I0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],N0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ql=new At,ma=new B,xs=new B;function D0(e,t,r){let i=new Ia,a=new Ue,n=new Ue,s=new Lt,l=new fd,o=new md,h={},c=r.maxTextureSize,p={[Si]:or,[or]:Si,[Pr]:Pr},d=new Nr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:L0,fragmentShader:U0}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let x=new lr;x.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new sr(x,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xn;let m=this.type;this.render=function(C,f,b){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||C.length===0)return;this.type===Su&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xn);let I=e.getRenderTarget(),G=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),j=e.state;j.setBlending(Ki),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let H=m!==this.type;H&&f.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(J=>J.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,J=C.length;Z<J;Z++){let oe=C[Z],X=oe.shadow;if(X===void 0){Ke("WebGLShadowMap:",oe,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;a.copy(X.mapSize);let pe=X.getFrameExtents();a.multiply(pe),n.copy(X.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/pe.x),a.x=n.x*pe.x,X.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/pe.y),a.y=n.y*pe.y,X.mapSize.y=n.y));let K=e.state.buffers.depth.getReversed();if(X.camera._reversedDepth=K,X.map===null||H===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===_a){if(oe.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new pr(a.x,a.y,{format:vr,type:Wt,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),X.map.texture.name=oe.name+".shadowMap",X.map.depthTexture=new ra(a.x,a.y,ir),X.map.depthTexture.name=oe.name+".shadowMapDepth",X.map.depthTexture.format=ri,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Dt,X.map.depthTexture.magFilter=Dt}else oe.isPointLight?(X.map=new Io(a.x),X.map.depthTexture=new Dh(a.x,kr)):(X.map=new pr(a.x,a.y),X.map.depthTexture=new ra(a.x,a.y,kr)),X.map.depthTexture.name=oe.name+".shadowMap",X.map.depthTexture.format=ri,this.type===xn?(X.map.depthTexture.compareFunction=K?mh:fh,X.map.depthTexture.minFilter=Bt,X.map.depthTexture.magFilter=Bt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Dt,X.map.depthTexture.magFilter=Dt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==a.x||X.map.height!==a.y)&&X.map.setSize(a.x,a.y);let $=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();oe.isPointLight!==!0&&X.updateMatrices(oe,b);let ze=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let Ve=0;Ve<$;Ve++){let ie=X.getCamera(Ve);if(oe.isPointLight){let me=X.camera,Ne=X.matrix,Ge=oe.distance||me.far;Ge!==me.far&&(me.far=Ge,me.updateProjectionMatrix()),ma.setFromMatrixPosition(oe.matrixWorld),me.position.copy(ma),xs.copy(me.position),xs.add(I0[Ve]),me.up.copy(N0[Ve]),me.lookAt(xs),me.updateMatrixWorld(),Ne.makeTranslation(-ma.x,-ma.y,-ma.z),ql.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),X._frustum.setFromProjectionMatrix(ql,me.coordinateSystem,me.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)e.setRenderTarget(X.map,Ve),e.clear();else{Ve===0&&(e.setRenderTarget(X.map),e.clear());let me=X.getViewport(Ve);s.set(n.x*me.x,n.y*me.y,n.x*me.z,n.y*me.w),j.viewport(s)}i=X.getFrustum(Ve),T(f,b,ie,oe,ze,this.type)}X.isPointLightShadow!==!0&&this.type===_a&&w(X,b),X.needsUpdate=!1}m=this.type,v.needsUpdate=!1,e.setRenderTarget(I,G,O)};function w(C,f){let b=t.update(S);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),C.mapPass===null?C.mapPass=new pr(a.x,a.y,{format:vr,type:Wt}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(f,null,b,d,S,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value.set(C.map.width,C.map.height),g.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(f,null,b,g,S,null)}function A(C,f,b,I){let G=null,O=b.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(O!==void 0)G=O;else if(G=b.isPointLight===!0?o:l,e.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let j=G.uuid,H=f.uuid,Z=h[j];Z===void 0&&(Z={},h[j]=Z);let J=Z[H];J===void 0&&(J=G.clone(),Z[H]=J,f.addEventListener("dispose",P)),G=J}if(G.visible=f.visible,G.wireframe=f.wireframe,I===_a?G.side=f.shadowSide!==null?f.shadowSide:f.side:G.side=f.shadowSide!==null?f.shadowSide:p[f.side],G.alphaMap=f.alphaMap,G.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,G.map=f.map,G.clipShadows=f.clipShadows,G.clippingPlanes=f.clippingPlanes,G.clipIntersection=f.clipIntersection,G.displacementMap=f.displacementMap,G.displacementScale=f.displacementScale,G.displacementBias=f.displacementBias,G.wireframeLinewidth=f.wireframeLinewidth,G.linewidth=f.linewidth,b.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let j=e.properties.get(G);j.light=b}return G}function T(C,f,b,I,G,O){if(C.visible===!1)return;if(C.layers.test(G)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&O===_a)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,C.matrixWorld);let H=t.update(C),Z=C.material;if(Array.isArray(Z)){let J=H.groups;for(let oe=0,X=J.length;oe<X;oe++){let pe=J[oe],K=Z[pe.materialIndex];if(K&&K.visible){let $=A(C,K,I,O);C.onBeforeShadow(e,C,f,b,H,$,pe),e.renderBufferDirect(b,null,H,$,C,pe),C.onAfterShadow(e,C,f,b,H,$,pe)}}}else if(Z.visible){let J=A(C,Z,I,O);C.onBeforeShadow(e,C,f,b,H,J,null),e.renderBufferDirect(b,null,H,J,C,null),C.onAfterShadow(e,C,f,b,H,J,null)}}let j=C.children;for(let H=0,Z=j.length;H<Z;H++)T(j[H],f,b,I,G,O)}function P(C){C.target.removeEventListener("dispose",P);for(let f in h){let b=h[f],I=C.target.uuid;I in b&&(b[I].dispose(),delete b[I])}}}function O0(e,t){function r(){let L=!1,fe=new Lt,le=null,_e=new Lt(0,0,0,0);return{setMask:function(De){le!==De&&!L&&(e.colorMask(De,De,De,De),le=De)},setLocked:function(De){L=De},setClear:function(De,Re,he,Oe,Qe){Qe===!0&&(De*=Oe,Re*=Oe,he*=Oe),fe.set(De,Re,he,Oe),_e.equals(fe)===!1&&(e.clearColor(De,Re,he,Oe),_e.copy(fe))},reset:function(){L=!1,le=null,_e.set(-1,0,0,0)}}}function i(){let L=!1,fe=!1,le=null,_e=null,De=null;return{setReversed:function(Re){if(fe!==Re){let he=t.get("EXT_clip_control");Re?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),fe=Re;let Oe=De;De=null,this.setClear(Oe)}},getReversed:function(){return fe},setTest:function(Re){Re?ye(e.DEPTH_TEST):it(e.DEPTH_TEST)},setMask:function(Re){le!==Re&&!L&&(e.depthMask(Re),le=Re)},setFunc:function(Re){if(fe&&(Re=rc[Re]),_e!==Re){switch(Re){case Es:e.depthFunc(e.NEVER);break;case bs:e.depthFunc(e.ALWAYS);break;case ws:e.depthFunc(e.LESS);break;case Ra:e.depthFunc(e.LEQUAL);break;case As:e.depthFunc(e.EQUAL);break;case Rs:e.depthFunc(e.GEQUAL);break;case Cs:e.depthFunc(e.GREATER);break;case Ps:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_e=Re}},setLocked:function(Re){L=Re},setClear:function(Re){De!==Re&&(De=Re,fe&&(Re=1-Re),e.clearDepth(Re))},reset:function(){L=!1,le=null,_e=null,De=null,fe=!1}}}function a(){let L=!1,fe=null,le=null,_e=null,De=null,Re=null,he=null,Oe=null,Qe=null;return{setTest:function(u){L||(u?ye(e.STENCIL_TEST):it(e.STENCIL_TEST))},setMask:function(u){fe!==u&&!L&&(e.stencilMask(u),fe=u)},setFunc:function(u,_,E){(le!==u||_e!==_||De!==E)&&(e.stencilFunc(u,_,E),le=u,_e=_,De=E)},setOp:function(u,_,E){(Re!==u||he!==_||Oe!==E)&&(e.stencilOp(u,_,E),Re=u,he=_,Oe=E)},setLocked:function(u){L=u},setClear:function(u){Qe!==u&&(e.clearStencil(u),Qe=u)},reset:function(){L=!1,fe=null,le=null,_e=null,De=null,Re=null,he=null,Oe=null,Qe=null}}}let n=new r,s=new i,l=new a,o={},h=new WeakMap,c={},p={},d={},g=new WeakMap,x=[],S=null,v=!1,m=null,w=null,A=null,T=null,P=null,C=null,f=null,b=new nt(0,0,0),I=0,G=!1,O=null,j=null,H=null,Z=null,J=null,oe=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,pe=0,K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(K)[1]),X=pe>=1):K.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),X=pe>=2);let $=null,ze={},Ve=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),me=new Lt().fromArray(Ve),Ne=new Lt().fromArray(ie);function Ge(L,fe,le,_e){let De=new Uint8Array(4),Re=e.createTexture();e.bindTexture(L,Re),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let he=0;he<le;he++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(fe,0,e.RGBA,1,1,_e,0,e.RGBA,e.UNSIGNED_BYTE,De):e.texImage2D(fe+he,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,De);return Re}let qe={};qe[e.TEXTURE_2D]=Ge(e.TEXTURE_2D,e.TEXTURE_2D,1),qe[e.TEXTURE_CUBE_MAP]=Ge(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[e.TEXTURE_2D_ARRAY]=Ge(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),qe[e.TEXTURE_3D]=Ge(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),l.setClear(0),ye(e.DEPTH_TEST),s.setFunc(Ra),yt(!1),pt(Do),ye(e.CULL_FACE),xt(Ki);function ye(L){c[L]!==!0&&(e.enable(L),c[L]=!0)}function it(L){c[L]!==!1&&(e.disable(L),c[L]=!1)}function ut(L,fe){return L===e.FRAMEBUFFER?d[e.DRAW_FRAMEBUFFER]===fe&&d[e.READ_FRAMEBUFFER]===fe?!1:(e.bindFramebuffer(e.FRAMEBUFFER,fe),d[e.DRAW_FRAMEBUFFER]=fe,d[e.READ_FRAMEBUFFER]=fe,!0):d[L]===fe?!1:(e.bindFramebuffer(L,fe),d[L]=fe,!0)}function je(L){return L===e.FRAMEBUFFER&&(L=e.DRAW_FRAMEBUFFER),d[L]||null}function Ut(L,fe){let le=x,_e=!1;if(L){le=g.get(fe),le===void 0&&(le=[],g.set(fe,le));let De=L.textures;if(le.length!==De.length||le[0]!==e.COLOR_ATTACHMENT0){for(let Re=0,he=De.length;Re<he;Re++)le[Re]=e.COLOR_ATTACHMENT0+Re;le.length=De.length,_e=!0}}else le[0]!==e.BACK&&(le[0]=e.BACK,_e=!0);_e&&e.drawBuffers(le)}function Xt(L){return S!==L?(e.useProgram(L),S=L,!0):!1}let zt={[Wi]:e.FUNC_ADD,[Tu]:e.FUNC_SUBTRACT,[Eu]:e.FUNC_REVERSE_SUBTRACT};zt[bu]=e.MIN,zt[wu]=e.MAX;let ft={[Au]:e.ZERO,[Ru]:e.ONE,[Cu]:e.SRC_COLOR,[$l]:e.SRC_ALPHA,[Du]:e.SRC_ALPHA_SATURATE,[Iu]:e.DST_COLOR,[Lu]:e.DST_ALPHA,[Pu]:e.ONE_MINUS_SRC_COLOR,[Ql]:e.ONE_MINUS_SRC_ALPHA,[Nu]:e.ONE_MINUS_DST_COLOR,[Uu]:e.ONE_MINUS_DST_ALPHA,[Ou]:e.CONSTANT_COLOR,[Fu]:e.ONE_MINUS_CONSTANT_COLOR,[zu]:e.CONSTANT_ALPHA,[Bu]:e.ONE_MINUS_CONSTANT_ALPHA};function xt(L,fe,le,_e,De,Re,he,Oe,Qe,u){if(L===Ki){v===!0&&(it(e.BLEND),v=!1);return}if(v===!1&&(ye(e.BLEND),v=!0),L!==yu){if(L!==m||u!==G){if((w!==Wi||P!==Wi)&&(e.blendEquation(e.FUNC_ADD),w=Wi,P=Wi),u)switch(L){case Ma:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case An:e.blendFunc(e.ONE,e.ONE);break;case Oo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Fo:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:et("WebGLState: Invalid blending: ",L);break}else switch(L){case Ma:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case An:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Oo:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fo:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",L);break}A=null,T=null,C=null,f=null,b.set(0,0,0),I=0,m=L,G=u}return}De=De||fe,Re=Re||le,he=he||_e,(fe!==w||De!==P)&&(e.blendEquationSeparate(zt[fe],zt[De]),w=fe,P=De),(le!==A||_e!==T||Re!==C||he!==f)&&(e.blendFuncSeparate(ft[le],ft[_e],ft[Re],ft[he]),A=le,T=_e,C=Re,f=he),(Oe.equals(b)===!1||Qe!==I)&&(e.blendColor(Oe.r,Oe.g,Oe.b,Qe),b.copy(Oe),I=Qe),m=L,G=!1}function ar(L,fe){L.side===Pr?it(e.CULL_FACE):ye(e.CULL_FACE);let le=L.side===or;fe&&(le=!le),yt(le),L.blending===Ma&&L.transparent===!1?xt(Ki):xt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),s.setFunc(L.depthFunc),s.setTest(L.depthTest),s.setMask(L.depthWrite),n.setMask(L.colorWrite);let _e=L.stencilWrite;l.setTest(_e),_e&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),jt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ye(e.SAMPLE_ALPHA_TO_COVERAGE):it(e.SAMPLE_ALPHA_TO_COVERAGE)}function yt(L){O!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),O=L)}function pt(L){L!==xu?(ye(e.CULL_FACE),L!==j&&(L===Do?e.cullFace(e.BACK):L===Mu?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):it(e.CULL_FACE),j=L}function Tt(L){L!==H&&(X&&e.lineWidth(L),H=L)}function jt(L,fe,le){L?(ye(e.POLYGON_OFFSET_FILL),(Z!==fe||J!==le)&&(Z=fe,J=le,s.getReversed()&&(fe=-fe,le=-le),e.polygonOffset(fe,le))):it(e.POLYGON_OFFSET_FILL)}function qt(L){L?ye(e.SCISSOR_TEST):it(e.SCISSOR_TEST)}function V(L){L===void 0&&(L=e.TEXTURE0+oe-1),$!==L&&(e.activeTexture(L),$=L)}function hr(L,fe,le){le===void 0&&($===null?le=e.TEXTURE0+oe-1:le=$);let _e=ze[le];_e===void 0&&(_e={type:void 0,texture:void 0},ze[le]=_e),(_e.type!==L||_e.texture!==fe)&&($!==le&&(e.activeTexture(le),$=le),e.bindTexture(L,fe||qe[L]),_e.type=L,_e.texture=fe)}function Et(){let L=ze[$];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ot(){try{e.compressedTexImage2D(...arguments)}catch(L){et("WebGLState:",L)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(L){et("WebGLState:",L)}}function wt(){try{e.texSubImage2D(...arguments)}catch(L){et("WebGLState:",L)}}function $e(){try{e.texSubImage3D(...arguments)}catch(L){et("WebGLState:",L)}}function rt(){try{e.compressedTexSubImage2D(...arguments)}catch(L){et("WebGLState:",L)}}function Vt(){try{e.compressedTexSubImage3D(...arguments)}catch(L){et("WebGLState:",L)}}function R(){try{e.texStorage2D(...arguments)}catch(L){et("WebGLState:",L)}}function y(){try{e.texStorage3D(...arguments)}catch(L){et("WebGLState:",L)}}function q(){try{e.texImage2D(...arguments)}catch(L){et("WebGLState:",L)}}function ce(){try{e.texImage3D(...arguments)}catch(L){et("WebGLState:",L)}}function ee(L){return p[L]!==void 0?p[L]:e.getParameter(L)}function be(L,fe){p[L]!==fe&&(e.pixelStorei(L,fe),p[L]=fe)}function Ee(L){me.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),me.copy(L))}function F(L){Ne.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),Ne.copy(L))}function de(L,fe){let le=h.get(fe);le===void 0&&(le=new WeakMap,h.set(fe,le));let _e=le.get(L);_e===void 0&&(_e=e.getUniformBlockIndex(fe,L.name),e.uniformBlockBinding(fe,_e,_e),le.set(L,_e))}function Pe(L,fe,le){let _e=h.get(fe).get(L);o[_e]!==le&&(e.bindBufferBase(e.UNIFORM_BUFFER,_e,le),o[_e]=le)}function Ye(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},p={},$=null,ze={},d={},o={},g=new WeakMap,x=[],S=null,v=!1,m=null,w=null,A=null,T=null,P=null,C=null,f=null,b=new nt(0,0,0),I=0,G=!1,O=null,j=null,H=null,Z=null,J=null,me.set(0,0,e.canvas.width,e.canvas.height),Ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),l.reset()}return{buffers:{color:n,depth:s,stencil:l},enable:ye,disable:it,bindFramebuffer:ut,getBoundFramebuffer:je,drawBuffers:Ut,useProgram:Xt,setBlending:xt,setMaterial:ar,setFlipSided:yt,setCullFace:pt,setLineWidth:Tt,setPolygonOffset:jt,setScissorTest:qt,activeTexture:V,bindTexture:hr,unbindTexture:Et,compressedTexImage2D:Ot,compressedTexImage3D:Te,texImage2D:q,texImage3D:ce,pixelStorei:be,getParameter:ee,updateUBOMapping:de,uniformBlockBinding:Pe,texStorage2D:R,texStorage3D:y,texSubImage2D:wt,texSubImage3D:$e,compressedTexSubImage2D:rt,compressedTexSubImage3D:Vt,scissor:Ee,viewport:F,reset:Ye}}function F0(e,t,r,i,a,n,s){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ue,c=new WeakMap,p=new Set,d,g=new WeakMap,x=new Set,S=new FinalizationRegistry(R=>x.delete(R)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return v?new OffscreenCanvas(R,y):La("canvas")}function w(R,y,q){let ce=1,ee=Vt(R);if((ee.width>q||ee.height>q)&&(ce=q/Math.max(ee.width,ee.height)),ce<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let be=Math.floor(ce*ee.width),Ee=Math.floor(ce*ee.height);d===void 0&&(d=m(be,Ee));let F=y?m(be,Ee):d;return F.width=be,F.height=Ee,F.getContext("2d").drawImage(R,0,0,be,Ee),Ke("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+be+"x"+Ee+")."),F}else return"data"in R&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function A(R){return R.type===ir&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function T(R){e.generateMipmap(R)}function P(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(R,y,q,ce,ee,be=!1){if(R!==null){if(e[R]!==void 0)return e[R];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ee;ce&&(Ee=t.get("EXT_texture_norm16"),Ee||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=y;if(y===e.RED&&(q===e.FLOAT&&(F=e.R32F),q===e.HALF_FLOAT&&(F=e.R16F),q===e.UNSIGNED_BYTE&&(F=e.R8),q===e.UNSIGNED_SHORT&&Ee&&(F=Ee.R16_EXT),q===e.SHORT&&Ee&&(F=Ee.R16_SNORM_EXT)),y===e.RED_INTEGER&&(q===e.UNSIGNED_BYTE&&(F=e.R8UI),q===e.UNSIGNED_SHORT&&(F=e.R16UI),q===e.UNSIGNED_INT&&(F=e.R32UI),q===e.BYTE&&(F=e.R8I),q===e.SHORT&&(F=e.R16I),q===e.INT&&(F=e.R32I)),y===e.RG&&(q===e.FLOAT&&(F=e.RG32F),q===e.HALF_FLOAT&&(F=e.RG16F),q===e.UNSIGNED_BYTE&&(F=e.RG8),q===e.UNSIGNED_SHORT&&Ee&&(F=Ee.RG16_EXT),q===e.SHORT&&Ee&&(F=Ee.RG16_SNORM_EXT)),y===e.RG_INTEGER&&(q===e.UNSIGNED_BYTE&&(F=e.RG8UI),q===e.UNSIGNED_SHORT&&(F=e.RG16UI),q===e.UNSIGNED_INT&&(F=e.RG32UI),q===e.BYTE&&(F=e.RG8I),q===e.SHORT&&(F=e.RG16I),q===e.INT&&(F=e.RG32I)),y===e.RGB_INTEGER&&(q===e.UNSIGNED_BYTE&&(F=e.RGB8UI),q===e.UNSIGNED_SHORT&&(F=e.RGB16UI),q===e.UNSIGNED_INT&&(F=e.RGB32UI),q===e.BYTE&&(F=e.RGB8I),q===e.SHORT&&(F=e.RGB16I),q===e.INT&&(F=e.RGB32I)),y===e.RGBA_INTEGER&&(q===e.UNSIGNED_BYTE&&(F=e.RGBA8UI),q===e.UNSIGNED_SHORT&&(F=e.RGBA16UI),q===e.UNSIGNED_INT&&(F=e.RGBA32UI),q===e.BYTE&&(F=e.RGBA8I),q===e.SHORT&&(F=e.RGBA16I),q===e.INT&&(F=e.RGBA32I)),y===e.RGB&&(q===e.UNSIGNED_SHORT&&Ee&&(F=Ee.RGB16_EXT),q===e.SHORT&&Ee&&(F=Ee.RGB16_SNORM_EXT),q===e.UNSIGNED_INT_5_9_9_9_REV&&(F=e.RGB9_E5),q===e.UNSIGNED_INT_10F_11F_11F_REV&&(F=e.R11F_G11F_B10F)),y===e.RGBA){let de=be?Un:mt.getTransfer(ee);q===e.FLOAT&&(F=e.RGBA32F),q===e.HALF_FLOAT&&(F=e.RGBA16F),q===e.UNSIGNED_BYTE&&(F=de===bt?e.SRGB8_ALPHA8:e.RGBA8),q===e.UNSIGNED_SHORT&&Ee&&(F=Ee.RGBA16_EXT),q===e.SHORT&&Ee&&(F=Ee.RGBA16_SNORM_EXT),q===e.UNSIGNED_SHORT_4_4_4_4&&(F=e.RGBA4),q===e.UNSIGNED_SHORT_5_5_5_1&&(F=e.RGB5_A1)}return(F===e.R16F||F===e.R32F||F===e.RG16F||F===e.RG32F||F===e.RGBA16F||F===e.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function f(R,y){let q;return R?y===null||y===kr||y===Qi?q=e.DEPTH24_STENCIL8:y===ir?q=e.DEPTH32F_STENCIL8:y===Ca&&(q=e.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===kr||y===Qi?q=e.DEPTH_COMPONENT24:y===ir?q=e.DEPTH_COMPONENT32F:y===Ca&&(q=e.DEPTH_COMPONENT16),q}function b(R,y){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==Dt&&R.minFilter!==Bt?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function I(R){let y=new WeakRef(R);i.get(R).__ref=y,x.add(y),S.register(R,y,y)}function G(R){let y=i.get(R).__ref;y!==void 0&&(x.delete(y),S.unregister(y))}function O(R){H(R.target)}function j(R){Z(R.target)}function H(R){R.removeEventListener("dispose",O),G(R),oe(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&p.delete(R)}function Z(R){R.removeEventListener("dispose",j),G(R),pe(R)}function J(){for(let R of x){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?Z(y):H(y))}x.clear(),p.clear()}function oe(R){let y=i.get(R);if(y.__webglInit===void 0)return;let q=R.source,ce=g.get(q);if(ce){let ee=ce[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&X(R),Object.keys(ce).length===0&&g.delete(q)}i.remove(R)}function X(R){let y=i.get(R);e.deleteTexture(y.__webglTexture);let q=R.source,ce=g.get(q);delete ce[y.__cacheKey],s.memory.textures--}function pe(R){let y=i.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&H(q),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let be=0;be<y.__webglFramebuffer[ee].length;be++)e.deleteFramebuffer(y.__webglFramebuffer[ee][be]);else e.deleteFramebuffer(y.__webglFramebuffer[ee]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)e.deleteFramebuffer(y.__webglFramebuffer[ee]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)y.__webglColorRenderbuffer[ee]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[ee]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ce=R.textures;for(let ee=0,be=ce.length;ee<be;ee++){let Ee=i.get(ce[ee]);Ee.__webglTexture&&(e.deleteTexture(Ee.__webglTexture),s.memory.textures--),i.remove(ce[ee])}i.remove(R)}let K=0;function $(){K=0}function ze(){return K}function Ve(R){K=R}function ie(){let R=K;return R>=a.maxTextures&&Ke("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+a.maxTextures),K+=1,R}function me(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function Ne(R,y){let q=i.get(R);if(R.isVideoTexture&&$e(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let ce=R.image;if(ce===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(q,R,y);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,q.__webglTexture,e.TEXTURE0+y)}function Ge(R,y){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){xt(q,R,y);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);r.bindTexture(e.TEXTURE_2D_ARRAY,q.__webglTexture,e.TEXTURE0+y)}function qe(R,y){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){xt(q,R,y);return}r.bindTexture(e.TEXTURE_3D,q.__webglTexture,e.TEXTURE0+y)}function ye(R,y){let q=i.get(R);if(R.version>0&&q.__version!==R.version){ar(q,R,y);return}r.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture,e.TEXTURE0+y)}let it={[Rn]:e.REPEAT,[Lr]:e.CLAMP_TO_EDGE,[Ls]:e.MIRRORED_REPEAT},ut={[Dt]:e.NEAREST,[kn]:e.NEAREST_MIPMAP_NEAREST,[zo]:e.NEAREST_MIPMAP_LINEAR,[Bt]:e.LINEAR,[Vu]:e.LINEAR_MIPMAP_NEAREST,[Ti]:e.LINEAR_MIPMAP_LINEAR},je={[ju]:e.NEVER,[gh]:e.ALWAYS,[qu]:e.LESS,[fh]:e.LEQUAL,[Yu]:e.EQUAL,[mh]:e.GEQUAL,[Zu]:e.GREATER,[Ju]:e.NOTEQUAL};function Ut(R,y){let q=y.magFilter,ce=y.minFilter;if(y.type===ir&&y.format!==ri&&y.format!==Kr&&t.has("OES_texture_float_linear")===!1&&((q!==Dt||ce!==Dt&&ce!==kn)&&Ir("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Dt,ce=ce!==Dt&&ce!==Bt&&y.mipmaps.length>0?kn:Dt),e.texParameteri(R,e.TEXTURE_WRAP_S,it[y.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,it[y.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,it[y.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,ut[q]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,ut[ce]),y.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,je[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Dt||y.minFilter!==zo&&y.minFilter!==Ti||y.type===ir&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let ee=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Xt(R,y){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",O),I(y));let ce=y.source,ee=g.get(ce);ee===void 0&&(ee={},g.set(ce,ee));let be=me(y);if(be!==R.__cacheKey){ee[be]===void 0&&(ee[be]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,q=!0),ee[be].usedTimes++;let Ee=ee[R.__cacheKey];Ee!==void 0&&(ee[R.__cacheKey].usedTimes--,Ee.usedTimes===0&&X(y)),R.__cacheKey=be,R.__webglTexture=ee[be].texture}return q}function zt(R,y,q){return Math.floor(Math.floor(R/q)/y)}function ft(R,y,q,ce){let ee=R.updateRanges;if(ee.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,q,ce,y.data);else{ee.sort((Pe,Ye)=>Pe.start-Ye.start);let be=0;for(let Pe=1;Pe<ee.length;Pe++){let Ye=ee[be],L=ee[Pe],fe=Ye.start+Ye.count,le=zt(L.start,y.width,4),_e=zt(Ye.start,y.width,4);L.start<=fe+1&&le===_e&&zt(L.start+L.count-1,y.width,4)===le?Ye.count=Math.max(Ye.count,L.start+L.count-Ye.start):(++be,ee[be]=L)}ee.length=be+1;let Ee=r.getParameter(e.UNPACK_ROW_LENGTH),F=r.getParameter(e.UNPACK_SKIP_PIXELS),de=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let Pe=0,Ye=ee.length;Pe<Ye;Pe++){let L=ee[Pe],fe=Math.floor(L.start/4),le=Math.ceil(L.count/4),_e=fe%y.width,De=Math.floor(fe/y.width),Re=le;r.pixelStorei(e.UNPACK_SKIP_PIXELS,_e),r.pixelStorei(e.UNPACK_SKIP_ROWS,De),r.texSubImage2D(e.TEXTURE_2D,0,_e,De,Re,1,q,ce,y.data)}R.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,Ee),r.pixelStorei(e.UNPACK_SKIP_PIXELS,F),r.pixelStorei(e.UNPACK_SKIP_ROWS,de)}}function xt(R,y,q){let ce=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ce=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ce=e.TEXTURE_3D);let ee=Xt(R,y),be=y.source;r.bindTexture(ce,R.__webglTexture,e.TEXTURE0+q);let Ee=i.get(be);if(be.version!==Ee.__version||ee===!0){if(r.activeTexture(e.TEXTURE0+q),!(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)){let he=mt.getPrimaries(mt.workingColorSpace),Oe=y.colorSpace===ui?null:mt.getPrimaries(y.colorSpace),Qe=y.colorSpace===ui||he===Oe?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}r.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let F=w(y.image,!1,a.maxTextureSize);F=rt(y,F);let de=n.convert(y.format,y.colorSpace),Pe=n.convert(y.type),Ye=C(y.internalFormat,de,Pe,y.normalized,y.colorSpace,y.isVideoTexture);Ut(ce,y);let L,fe=y.mipmaps,le=y.isVideoTexture!==!0,_e=Ee.__version===void 0||ee===!0,De=be.dataReady,Re=b(y,F);if(y.isDepthTexture)Ye=f(y.format===Kr,y.type),_e&&(le?r.texStorage2D(e.TEXTURE_2D,1,Ye,F.width,F.height):r.texImage2D(e.TEXTURE_2D,0,Ye,F.width,F.height,0,de,Pe,null));else if(y.isDataTexture)if(fe.length>0){le&&_e&&r.texStorage2D(e.TEXTURE_2D,Re,Ye,fe[0].width,fe[0].height);for(let he=0,Oe=fe.length;he<Oe;he++)L=fe[he],le?De&&r.texSubImage2D(e.TEXTURE_2D,he,0,0,L.width,L.height,de,Pe,L.data):r.texImage2D(e.TEXTURE_2D,he,Ye,L.width,L.height,0,de,Pe,L.data);y.generateMipmaps=!1}else le?(_e&&r.texStorage2D(e.TEXTURE_2D,Re,Ye,F.width,F.height),De&&ft(y,F,de,Pe)):r.texImage2D(e.TEXTURE_2D,0,Ye,F.width,F.height,0,de,Pe,F.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){le&&_e&&r.texStorage3D(e.TEXTURE_2D_ARRAY,Re,Ye,fe[0].width,fe[0].height,F.depth);for(let he=0,Oe=fe.length;he<Oe;he++)if(L=fe[he],y.format!==Yt)if(de!==null)if(le){if(De)if(y.layerUpdates.size>0){let Qe=bl(L.width,L.height,y.format,y.type);for(let u of y.layerUpdates){let _=L.data.subarray(u*Qe/L.data.BYTES_PER_ELEMENT,(u+1)*Qe/L.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,he,0,0,u,L.width,L.height,1,de,_)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,he,0,0,0,L.width,L.height,F.depth,de,L.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,he,Ye,L.width,L.height,F.depth,0,L.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?De&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,he,0,0,0,L.width,L.height,F.depth,de,Pe,L.data):r.texImage3D(e.TEXTURE_2D_ARRAY,he,Ye,L.width,L.height,F.depth,0,de,Pe,L.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{le&&_e&&r.texStorage2D(e.TEXTURE_2D,Re,Ye,fe[0].width,fe[0].height);for(let he=0,Oe=fe.length;he<Oe;he++)L=fe[he],y.format!==Yt?de!==null?le?De&&r.compressedTexSubImage2D(e.TEXTURE_2D,he,0,0,L.width,L.height,de,L.data):r.compressedTexImage2D(e.TEXTURE_2D,he,Ye,L.width,L.height,0,L.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?De&&r.texSubImage2D(e.TEXTURE_2D,he,0,0,L.width,L.height,de,Pe,L.data):r.texImage2D(e.TEXTURE_2D,he,Ye,L.width,L.height,0,de,Pe,L.data)}else if(y.isDataArrayTexture)if(le){if(_e&&r.texStorage3D(e.TEXTURE_2D_ARRAY,Re,Ye,F.width,F.height,F.depth),De)if(y.layerUpdates.size>0){let he=bl(F.width,F.height,y.format,y.type);for(let Oe of y.layerUpdates){let Qe=F.data.subarray(Oe*he/F.data.BYTES_PER_ELEMENT,(Oe+1)*he/F.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Oe,F.width,F.height,1,de,Pe,Qe)}y.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,de,Pe,F.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,Ye,F.width,F.height,F.depth,0,de,Pe,F.data);else if(y.isData3DTexture)le?(_e&&r.texStorage3D(e.TEXTURE_3D,Re,Ye,F.width,F.height,F.depth),De&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,de,Pe,F.data)):r.texImage3D(e.TEXTURE_3D,0,Ye,F.width,F.height,F.depth,0,de,Pe,F.data);else if(y.isFramebufferTexture){if(_e)if(le)r.texStorage2D(e.TEXTURE_2D,Re,Ye,F.width,F.height);else{let he=F.width,Oe=F.height;for(let Qe=0;Qe<Re;Qe++)r.texImage2D(e.TEXTURE_2D,Qe,Ye,he,Oe,0,de,Pe,null),he>>=1,Oe>>=1}}else if(y.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let he=e.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),F.hasAttribute("drawable")||F.setAttribute("drawable",""),F.parentNode!==he){he.appendChild(F),p.add(y),he.onpaint=_=>{let E=_.changedElements;for(let U of p)E.includes(U.image)&&(U.needsUpdate=!0)},he.requestPaint();return}let Oe;try{Oe=he.getElementImageDefaultSize(F)}catch(_){if(_.name!=="InvalidStateError")throw _;he.requestPaint();return}let Qe=Math.ceil(Oe.width),u=Math.ceil(Oe.height);if(Qe===0||u===0)return;(_e||R.__width!==Qe||R.__height!==u)&&(r.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Qe,u,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=Qe,R.__height=u),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,F,{width:Qe,height:u}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(fe.length>0){if(le&&_e){let he=Vt(fe[0]);r.texStorage2D(e.TEXTURE_2D,Re,Ye,he.width,he.height)}for(let he=0,Oe=fe.length;he<Oe;he++)L=fe[he],le?De&&r.texSubImage2D(e.TEXTURE_2D,he,0,0,de,Pe,L):r.texImage2D(e.TEXTURE_2D,he,Ye,de,Pe,L);y.generateMipmaps=!1}else if(le){if(_e){let he=Vt(F);r.texStorage2D(e.TEXTURE_2D,Re,Ye,he.width,he.height)}De&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,de,Pe,F)}else r.texImage2D(e.TEXTURE_2D,0,Ye,de,Pe,F);A(y)&&y.mipmapsAutoUpdate===!0&&T(ce),Ee.__version=be.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ar(R,y,q){if(y.image.length!==6)return;let ce=Xt(R,y),ee=y.source;r.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+q);let be=i.get(ee);if(ee.version!==be.__version||ce===!0){r.activeTexture(e.TEXTURE0+q);let Ee=mt.getPrimaries(mt.workingColorSpace),F=y.colorSpace===ui?null:mt.getPrimaries(y.colorSpace),de=y.colorSpace===ui||Ee===F?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Pe=y.isCompressedTexture||y.image[0].isCompressedTexture,Ye=y.image[0]&&y.image[0].isDataTexture,L=[];for(let _=0;_<6;_++)!Pe&&!Ye?L[_]=w(y.image[_],!0,a.maxCubemapSize):L[_]=Ye?y.image[_].image:y.image[_],L[_]=rt(y,L[_]);let fe=L[0],le=n.convert(y.format,y.colorSpace),_e=n.convert(y.type),De=C(y.internalFormat,le,_e,y.normalized,y.colorSpace),Re=y.isVideoTexture!==!0,he=be.__version===void 0||ce===!0,Oe=ee.dataReady,Qe=b(y,fe);Ut(e.TEXTURE_CUBE_MAP,y);let u;if(y.isDepthTexture){if(De=f(y.format===Kr,y.type),he)if(Re)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,De,fe.width,fe.height);else for(let _=0;_<6;_++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_,0,De,fe.width,fe.height,0,le,_e,null)}else if(Pe){Re&&he&&r.texStorage2D(e.TEXTURE_CUBE_MAP,Qe,De,fe.width,fe.height);for(let _=0;_<6;_++){u=L[_].mipmaps;for(let E=0;E<u.length;E++){let U=u[E];y.format!==Yt?le!==null?Re?Oe&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_,E,0,0,U.width,U.height,le,U.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_,E,De,U.width,U.height,0,U.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?Oe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_,E,0,0,U.width,U.height,le,_e,U.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_,E,De,U.width,U.height,0,le,_e,U.data)}}}else{if(u=y.mipmaps,Re&&he){u.length>0&&Qe++;let _=Vt(L[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,Qe,De,_.width,_.height)}for(let _=0;_<6;_++)if(Ye){Re?Oe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_,0,0,0,L[_].width,L[_].height,le,_e,L[_].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_,0,De,L[_].width,L[_].height,0,le,_e,L[_].data);for(let E=0;E<u.length;E++){let U=u[E].image[_].image;Re?Oe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_,E+1,0,0,U.width,U.height,le,_e,U.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_,E+1,De,U.width,U.height,0,le,_e,U.data)}}else{Re?Oe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_,0,0,0,le,_e,L[_]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_,0,De,le,_e,L[_]);for(let E=0;E<u.length;E++){let U=u[E];Re?Oe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_,E+1,0,0,le,_e,U.image[_]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_,E+1,De,le,_e,U.image[_])}}}A(y)&&y.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),be.__version=ee.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function yt(R,y,q,ce,ee,be){let Ee=n.convert(q.format,q.colorSpace),F=n.convert(q.type),de=C(q.internalFormat,Ee,F,q.normalized,q.colorSpace),Pe=i.get(y),Ye=i.get(q);if(Ye.__renderTarget=y,!Pe.__hasExternalTextures){let L=Math.max(1,y.width>>be),fe=Math.max(1,y.height>>be);ee===e.TEXTURE_3D||ee===e.TEXTURE_2D_ARRAY?r.texImage3D(ee,be,de,L,fe,y.depth,0,Ee,F,null):r.texImage2D(ee,be,de,L,fe,0,Ee,F,null)}r.bindFramebuffer(e.FRAMEBUFFER,R),wt(y)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,ee,Ye.__webglTexture,0,Te(y)):(ee===e.TEXTURE_2D||ee>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ce,ee,Ye.__webglTexture,be),r.bindFramebuffer(e.FRAMEBUFFER,null)}function pt(R,y,q){if(e.bindRenderbuffer(e.RENDERBUFFER,R),y.depthBuffer){let ce=y.depthTexture,ee=ce&&ce.isDepthTexture?ce.type:null,be=f(y.stencilBuffer,ee),Ee=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;wt(y)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(y),be,y.width,y.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(y),be,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,be,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ee,e.RENDERBUFFER,R)}else{let ce=y.textures;for(let ee=0;ee<ce.length;ee++){let be=ce[ee],Ee=n.convert(be.format,be.colorSpace),F=n.convert(be.type),de=C(be.internalFormat,Ee,F,be.normalized,be.colorSpace);wt(y)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(y),de,y.width,y.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(y),de,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,de,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Tt(R,y,q){let ce=y.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(y.depthTexture);ee.__renderTarget=y;let be=ce?y.depthTexture.image[0]:y.depthTexture.image;(!ee.__webglTexture||be.width!==y.width||be.height!==y.height)&&(be.width=y.width,be.height=y.height,y.depthTexture.needsUpdate=!0),ce?ye(y.depthTexture,0):Ne(y.depthTexture,0);let Ee=ee.__webglTexture,F=Te(y),de=ce?e.TEXTURE_CUBE_MAP_POSITIVE_X+q:e.TEXTURE_2D,Pe=y.depthTexture.format===Kr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===ri)wt(y)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Pe,de,Ee,0,F):e.framebufferTexture2D(e.FRAMEBUFFER,Pe,de,Ee,0);else if(y.depthTexture.format===Kr)wt(y)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Pe,de,Ee,0,F):e.framebufferTexture2D(e.FRAMEBUFFER,Pe,de,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(R){let y=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let ce=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ce){let ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ce.removeEventListener("dispose",ee)};ce.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=ce}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(q)for(let ce=0;ce<6;ce++)Tt(y.__webglFramebuffer[ce],R,ce);else R.texture.mipmaps.length>0?Tt(y.__webglFramebuffer[0],R,0):Tt(y.__webglFramebuffer,R,0);else if(q){y.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(r.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[ce]),y.__webglDepthbuffer[ce]===void 0)y.__webglDepthbuffer[ce]=e.createRenderbuffer(),pt(y.__webglDepthbuffer[ce],R,!1);else{let ee=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,be=y.__webglDepthbuffer[ce];e.bindRenderbuffer(e.RENDERBUFFER,be),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,be)}}else if(R.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),pt(y.__webglDepthbuffer,R,!1);else{let ce=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ee),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,ee)}r.bindFramebuffer(e.FRAMEBUFFER,null)}function qt(R,y,q){let ce=i.get(R);y!==void 0&&yt(ce.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),q!==void 0&&jt(R)}function V(R){let y=R.texture,q=i.get(R),ce=i.get(y);R.addEventListener("dispose",j),I(R);let ee=R.textures,be=R.isWebGLCubeRenderTarget===!0,Ee=ee.length>1;if(Ee||(ce.__webglTexture===void 0&&(ce.__webglTexture=e.createTexture()),ce.__version=y.version,s.memory.textures++),be){q.__webglFramebuffer=[];for(let F=0;F<6;F++)if(y.mipmaps.length>0){q.__webglFramebuffer[F]=[];for(let de=0;de<y.mipmaps.length;de++)q.__webglFramebuffer[F][de]=e.createFramebuffer()}else q.__webglFramebuffer[F]=e.createFramebuffer()}else{if(y.mipmaps.length>0){q.__webglFramebuffer=[];for(let F=0;F<y.mipmaps.length;F++)q.__webglFramebuffer[F]=e.createFramebuffer()}else q.__webglFramebuffer=e.createFramebuffer();if(Ee)for(let F=0,de=ee.length;F<de;F++){let Pe=i.get(ee[F]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=e.createTexture(),s.memory.textures++)}if(R.samples>0&&wt(R)===!1){q.__webglMultisampledFramebuffer=e.createFramebuffer(),q.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let F=0;F<ee.length;F++){let de=ee[F];q.__webglColorRenderbuffer[F]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,q.__webglColorRenderbuffer[F]);let Pe=n.convert(de.format,de.colorSpace),Ye=n.convert(de.type),L=C(de.internalFormat,Pe,Ye,de.normalized,de.colorSpace,R.isXRRenderTarget===!0),fe=Te(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,fe,L,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+F,e.RENDERBUFFER,q.__webglColorRenderbuffer[F])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=e.createRenderbuffer(),pt(q.__webglDepthRenderbuffer,R,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(be){r.bindTexture(e.TEXTURE_CUBE_MAP,ce.__webglTexture),Ut(e.TEXTURE_CUBE_MAP,y);for(let F=0;F<6;F++)if(y.mipmaps.length>0)for(let de=0;de<y.mipmaps.length;de++)yt(q.__webglFramebuffer[F][de],R,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+F,de);else yt(q.__webglFramebuffer[F],R,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);A(y)?T(e.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),r.unbindTexture()}else if(Ee){for(let F=0,de=ee.length;F<de;F++){let Pe=ee[F],Ye=i.get(Pe),L=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(L,Ye.__webglTexture),Ut(L,Pe),yt(q.__webglFramebuffer,R,Pe,e.COLOR_ATTACHMENT0+F,L,0),A(Pe)&&T(L)}r.unbindTexture()}else{let F=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(F=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(F,ce.__webglTexture),Ut(F,y),y.mipmaps.length>0)for(let de=0;de<y.mipmaps.length;de++)yt(q.__webglFramebuffer[de],R,y,e.COLOR_ATTACHMENT0,F,de);else yt(q.__webglFramebuffer,R,y,e.COLOR_ATTACHMENT0,F,0);A(y)?T(F):y.mipmaps.length>0&&e.texParameteri(F,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),r.unbindTexture()}R.depthBuffer&&jt(R)}function hr(R){let y=R.textures;for(let q=0,ce=y.length;q<ce;q++){let ee=y[q];if(A(ee)&&ee.mipmapsAutoUpdate===!0){let be=P(R),Ee=i.get(ee).__webglTexture;r.bindTexture(be,Ee),T(be),r.unbindTexture()}}}let Et=[];function Ot(R){if(R.samples>0){if(wt(R)===!1){let y=R.textures,q=R.width,ce=R.height,ee=e.COLOR_BUFFER_BIT,be=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=i.get(R),F=y.length>1;if(F)for(let de=0;de<y.length;de++)r.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let de=0;de<y.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=e.STENCIL_BUFFER_BIT)),F){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[de]);let Pe=i.get(y[de]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Pe,0)}e.blitFramebuffer(0,0,q,ce,0,0,q,ce,ee,e.NEAREST),o===!0&&(Et.length=0,Et.push(e.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Et.push(be),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Et))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),F)for(let de=0;de<y.length;de++){r.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[de]);let Pe=i.get(y[de]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,Pe,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&o){let y=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function Te(R){return Math.min(a.maxSamples,R.samples)}function wt(R){let y=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function $e(R){let y=s.render.frame;c.get(R)!==y&&(c.set(R,y),R.update())}function rt(R,y){let q=R.colorSpace,ce=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Ar&&q!==ui&&(mt.getTransfer(q)===bt?(ce!==Yt||ee!==dr)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",q)),y}function Vt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=ie,this.resetTextureUnits=$,this.getTextureUnits=ze,this.setTextureUnits=Ve,this.setTexture2D=Ne,this.setTexture2DArray=Ge,this.setTexture3D=qe,this.setTextureCube=ye,this.rebindTextures=qt,this.setupRenderTarget=V,this.updateRenderTargetMipmap=hr,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=wt,this.dispose=J}function z0(e,t){function r(i,a=ui){let n,s=mt.getTransfer(a);if(i===dr)return e.UNSIGNED_BYTE;if(i===xo)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Mo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===uh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ch)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===lh)return e.BYTE;if(i===hh)return e.SHORT;if(i===Ca)return e.UNSIGNED_SHORT;if(i===_o)return e.INT;if(i===kr)return e.UNSIGNED_INT;if(i===ir)return e.FLOAT;if(i===Wt)return e.HALF_FLOAT;if(i===dh)return e.ALPHA;if(i===ph)return e.RGB;if(i===Yt)return e.RGBA;if(i===ri)return e.DEPTH_COMPONENT;if(i===Kr)return e.DEPTH_STENCIL;if(i===Yi)return e.RED;if(i===So)return e.RED_INTEGER;if(i===vr)return e.RG;if(i===yo)return e.RG_INTEGER;if(i===To)return e.RGBA_INTEGER;if(i===Sn||i===yn||i===Tn||i===En)if(s===bt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===Sn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===En)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===Sn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===En)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Us||i===Is||i===Ns||i===Ds)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===Us)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Is)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ns)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ds)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Os||i===Fs||i===zs||i===Bs||i===Hs||i===Cn||i===ks)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(i===Os||i===Fs)return s===bt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===zs)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bs)return n.COMPRESSED_R11_EAC;if(i===Hs)return n.COMPRESSED_SIGNED_R11_EAC;if(i===Cn)return n.COMPRESSED_RG11_EAC;if(i===ks)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vs||i===Gs||i===Ws||i===Xs||i===js||i===qs||i===Ys||i===Zs||i===Js||i===Ks||i===$s||i===Qs||i===eo||i===to)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(i===Vs)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gs)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ws)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xs)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===js)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qs)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ys)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zs)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Js)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ks)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$s)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qs)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eo)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===to)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ro||i===io||i===ao)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(i===ro)return s===bt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===io)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ao)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===no||i===so||i===Pn||i===oo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(i===no)return n.COMPRESSED_RED_RGTC1_EXT;if(i===so)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pn)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qi?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:r}}var B0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H0=`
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

}`,k0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new Oh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new Nr({vertexShader:B0,fragmentShader:H0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sr(new kh(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},V0=class extends Ei{constructor(e,t){super();let r=this,i=null,a=1,n=null,s="local-floor",l=1,o=null,h=null,c=null,p=null,d=null,g=null,x=typeof XRWebGLBinding<"u",S=new k0,v={},m=t.getContextAttributes(),w=null,A=null,T=[],P=[],C=new Ue,f=null,b=null,I=new Rr;I.viewport=new Lt;let G=new Rr;G.viewport=new Lt;let O=[I,G],j=new Fd,H=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let me=T[ie];return me===void 0&&(me=new Kn,T[ie]=me),me.getTargetRaySpace()},this.getControllerGrip=function(ie){let me=T[ie];return me===void 0&&(me=new Kn,T[ie]=me),me.getGripSpace()},this.getHand=function(ie){let me=T[ie];return me===void 0&&(me=new Kn,T[ie]=me),me.getHandSpace()};function J(ie){let me=P.indexOf(ie.inputSource);if(me===-1)return;let Ne=T[me];Ne!==void 0&&(Ne.update(ie.inputSource,ie.frame,o||n),Ne.dispatchEvent({type:ie.type,data:ie.inputSource}))}function oe(){i.removeEventListener("select",J),i.removeEventListener("selectstart",J),i.removeEventListener("selectend",J),i.removeEventListener("squeeze",J),i.removeEventListener("squeezestart",J),i.removeEventListener("squeezeend",J),i.removeEventListener("end",oe),i.removeEventListener("inputsourceschange",X);for(let ie=0;ie<T.length;ie++){let me=P[ie];me!==null&&(P[ie]=null,T[ie].disconnect(me))}H=null,Z=null,S.reset();for(let ie in v)delete v[ie];if(e.setRenderTarget(w),d=null,p=null,c=null,i=null,A=null,Ve.stop(),r.isPresenting=!1,e.setPixelRatio(f),e.setSize(C.width,C.height,!1),b!==null){let ie=b.camera;ie.fov=b.fov,ie.zoom=b.zoom,ie.updateProjectionMatrix(),b=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){a=ie,r.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){s=ie,r.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||n},this.setReferenceSpace=function(ie){o=ie},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return c===null&&x&&(c=new XRWebGLBinding(i,t)),c},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ie){if(i=ie,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",J),i.addEventListener("selectstart",J),i.addEventListener("selectend",J),i.addEventListener("squeeze",J),i.addEventListener("squeezestart",J),i.addEventListener("squeezeend",J),i.addEventListener("end",oe),i.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),f=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ne=null,Ge=null;m.depth&&(Ge=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=m.stencil?Kr:ri,Ne=m.stencil?Qi:kr);let qe={colorFormat:t.RGBA8,depthFormat:Ge,scaleFactor:a};c=this.getBinding(),p=c.createProjectionLayer(qe),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),A=new pr(p.textureWidth,p.textureHeight,{format:Yt,type:dr,depthTexture:new ra(p.textureWidth,p.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new pr(d.framebufferWidth,d.framebufferHeight,{format:Yt,type:dr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),o=null,n=await i.requestReferenceSpace(s),Ve.setContext(i),Ve.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function X(ie){for(let me=0;me<ie.removed.length;me++){let Ne=ie.removed[me],Ge=P.indexOf(Ne);Ge>=0&&(P[Ge]=null,T[Ge].disconnect(Ne))}for(let me=0;me<ie.added.length;me++){let Ne=ie.added[me],Ge=P.indexOf(Ne);if(Ge===-1){for(let ye=0;ye<T.length;ye++)if(ye>=P.length){P.push(Ne),Ge=ye;break}else if(P[ye]===null){P[ye]=Ne,Ge=ye;break}if(Ge===-1)break}let qe=T[Ge];qe&&qe.connect(Ne)}}function pe(ie,me){me===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(me.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(i===null)return;let me=ie.near,Ne=ie.far;S.texture!==null&&(S.depthNear>0&&(me=S.depthNear),S.depthFar>0&&(Ne=S.depthFar)),j.near=G.near=I.near=me,j.far=G.far=I.far=Ne,(H!==j.near||Z!==j.far)&&(i.updateRenderState({depthNear:j.near,depthFar:j.far}),H=j.near,Z=j.far),j.layers.mask=ie.layers.mask|6,I.layers.mask=j.layers.mask&-5,G.layers.mask=j.layers.mask&-3;let Ge=ie.parent,qe=j.cameras;pe(j,Ge);for(let ye=0;ye<qe.length;ye++)pe(qe[ye],Ge);j.projectionMatrix.copy(I.projectionMatrix),j.projectionMatrixInverse.copy(I.projectionMatrixInverse),b===null&&ie.isPerspectiveCamera&&(b={camera:ie,fov:ie.fov,zoom:ie.zoom}),K(ie,j,Ge)};function K(ie,me,Ne){Ne===null?ie.matrix.copy(me.matrixWorld):(ie.matrix.copy(Ne.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(me.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(me.projectionMatrix),ie.projectionMatrixInverse.copy(me.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Ua*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(ie){l=ie,p!==null&&(p.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(j)},this.getCameraTexture=function(ie){return v[ie]};let $=null;function ze(ie,me){if(h=me.getViewerPose(o||n),g=me,h!==null){let Ne=h.views;d!==null&&(e.setRenderTargetFramebuffer(A,d.framebuffer),e.setRenderTarget(A));let Ge=!1;Ne.length!==j.cameras.length&&(j.cameras.length=0,Ge=!0);for(let ye=0;ye<Ne.length;ye++){let it=Ne[ye],ut=null;if(d!==null)ut=d.getViewport(it);else{let Ut=c.getViewSubImage(p,it);ut=Ut.viewport,ye===0&&(e.setRenderTargetTextures(A,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(A))}let je=O[ye];je===void 0&&(je=new Rr,je.layers.enable(ye),je.viewport=new Lt,O[ye]=je),je.matrix.fromArray(it.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(it.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(ut.x,ut.y,ut.width,ut.height),ye===0&&(j.matrix.copy(je.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),Ge===!0&&j.cameras.push(je)}let qe=i.enabledFeatures;if(qe&&qe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){c=r.getBinding();let ye=c.getDepthInformation(Ne[0]);ye&&ye.isValid&&ye.texture&&S.init(ye,i.renderState)}if(qe&&qe.includes("camera-access")&&x){e.state.unbindTexture(),c=r.getBinding();for(let ye=0;ye<Ne.length;ye++){let it=Ne[ye].camera;if(it){let ut=v[it];ut||(ut=new Oh,v[it]=ut);let je=c.getCameraImage(it);ut.sourceTexture=je}}}}for(let Ne=0;Ne<T.length;Ne++){let Ge=P[Ne],qe=T[Ne];Ge!==null&&qe!==void 0&&qe.update(Ge,me,o||n)}$&&$(ie,me),me.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:me}),g=null}let Ve=new Zh;Ve.setAnimationLoop(ze),this.setAnimationLoop=function(ie){$=ie},this.dispose=function(){}}},G0=new At,ou=new at;ou.set(-1,0,0,0,1,0,0,0,1);function W0(e,t){function r(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,Xh(e)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function a(v,m,w,A,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?n(v,m):m.isMeshLambertMaterial?(n(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(n(v,m),p(v,m)):m.isMeshPhongMaterial?(n(v,m),c(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(n(v,m),d(v,m),m.isMeshPhysicalMaterial&&g(v,m,T)):m.isMeshMatcapMaterial?(n(v,m),x(v,m)):m.isMeshDepthMaterial?n(v,m):m.isMeshDistanceMaterial?(n(v,m),S(v,m)):m.isMeshNormalMaterial?n(v,m):m.isLineBasicMaterial?(s(v,m),m.isLineDashedMaterial&&l(v,m)):m.isPointsMaterial?o(v,m,w,A):m.isSpriteMaterial?h(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,r(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,r(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,r(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===or&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,r(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===or&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,r(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,r(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,r(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let w=t.get(m),A=w.envMap,T=w.envMapRotation;A&&(v.envMap.value=A,v.envMapRotation.value.setFromMatrix4(G0.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(ou),v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,r(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,r(m.aoMap,v.aoMapTransform))}function s(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,r(m.map,v.mapTransform))}function l(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function o(v,m,w,A){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*w,v.scale.value=A*.5,m.map&&(v.map.value=m.map,r(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,r(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,r(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,r(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function p(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function d(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,r(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,r(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function g(v,m,w){v.ior.value=m.ior,m.diffuseRoughness>0&&(v.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=m.diffuseRoughnessMap,r(m.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,r(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,r(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,r(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,r(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,r(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===or&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.retroreflectivity>0&&(v.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,r(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,r(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=w.texture,v.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,r(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,r(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,r(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,r(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,r(m.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,m){m.matcap&&(v.matcap.value=m.matcap)}function S(v,m){let w=t.get(m).light;v.referencePosition.value.setFromMatrixPosition(w.matrixWorld),v.nearDistance.value=w.shadow.camera.near,v.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function X0(e,t,r,i){let a={},n={};function s(w,A){let T=A.program;i.uniformBlockBinding(w,T,a[w.id])}function l(w,A){let T=a[w.id];T===void 0&&(x(w),T=o(w),a[w.id]=T,w.addEventListener("dispose",v));let P=A.program;i.updateUBOMapping(w,P);let C=t.render.frame;n[w.id]!==C&&(h(w),n[w.id]=C)}function o(w){let A=e.createBuffer(),T=w.__size,P=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,T,P),e.bindBuffer(e.UNIFORM_BUFFER,null),A}function h(w){let A=a[w.id],T=w.uniforms,P=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let C=0,f=T.length;C<f;C++){let b=T[C];if(Array.isArray(b))for(let I=0,G=b.length;I<G;I++)c(b[I],C,I,P);else c(b,C,0,P)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(w,A,T,P){if(d(w,A,T,P)===!0){let C=w.__offset,f=w.value;if(Array.isArray(f)){let b=0;for(let I=0;I<f.length;I++){let G=f[I],O=S(G,!0);p(G,w.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else p(f,w.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,C,w.__data)}}function p(w,A,T){typeof w=="number"||typeof w=="boolean"?A[T]=w:w.isMatrix3?(A[T]=w.elements[0],A[T+1]=w.elements[1],A[T+2]=w.elements[2],A[T+3]=0,A[T+4]=w.elements[3],A[T+5]=w.elements[4],A[T+6]=w.elements[5],A[T+7]=0,A[T+8]=w.elements[6],A[T+9]=w.elements[7],A[T+10]=w.elements[8],A[T+11]=0):ArrayBuffer.isView(w)?A.set(w.subarray(0,A.length-T),T):w.toArray(A,T)}function d(w,A,T,P){let C=w.value,f=A+"_"+T;if(Array.isArray(C)){P[f]===void 0&&(P[f]=[]);let b=P[f],I=!1;for(let G=0;G<C.length;G++)g(C[G],b,G)===!0&&(I=!0);return I}return g(C,P,f)}function g(w,A,T){if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:ArrayBuffer.isView(w)?A[T]=w.slice():A[T]=w.clone(),!0;{let P=A[T];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return A[T]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(P.equals(w)===!1)return P.copy(w),!0}}return!1}function x(w){let A=w.uniforms,T=0,P=16;for(let f=0,b=A.length;f<b;f++){let I=Array.isArray(A[f])?A[f]:[A[f]];for(let G=0,O=I.length;G<O;G++){let j=I[G],H=Array.isArray(j.value)?j.value:[j.value],Z=Array.isArray(A[f])||Array.isArray(j.value),J=T;for(let X=0,pe=H.length;X<pe;X++){let K=H[X],$=S(K,Z),ze=T%P,Ve=ze%$.boundary,ie=ze+Ve;T+=Ve,ie!==0&&P-ie<$.storage&&(T+=P-ie),X===0&&(J=T),T+=$.storage}let oe=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new oe((T-J)/Float32Array.BYTES_PER_ELEMENT),j.__offset=J}}let C=T%P;return C>0&&(T+=P-C),w.__size=T,w.__cache={},this}function S(w,A){let T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=16,T.storage=48):w.isMatrix4?(T.boundary=16,T.storage=64):w.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(T.boundary=16,T.storage=w.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",w),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function v(w){let A=w.target;A.removeEventListener("dispose",v),e.deleteBuffer(a[A.id]),delete a[A.id],delete n[A.id]}function m(){for(let w in a)e.deleteBuffer(a[w]);a={},n={}}return{bind:s,update:l,dispose:m}}var j0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Br=null;function q0(){return Br===null&&(Br=new co(j0,16,16,vr,Wt),Br.name="DFG_LUT",Br.minFilter=Bt,Br.magFilter=Bt,Br.wrapS=Lr,Br.wrapT=Lr,Br.generateMipmaps=!1,Br.needsUpdate=!0),Br}var Y0=class{constructor(e={}){let{canvas:t=ec(),context:r=null,depth:i=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:p=!1,outputBufferType:d=dr}=e;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=r.getContextAttributes().alpha}else g=n;let x=d,S=new Set([To,yo,So]),v=new Set([dr,kr,Ca,Qi,xo,Mo]),m=new Uint32Array(4),w=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,P=null,C=[],f=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,G=!1,O=null,j=null,H=null,Z=null;this._outputColorSpace=nr;let J=0,oe=0,X=null,pe=-1,K=null,$=new Lt,ze=new Lt,Ve=null,ie=new nt(0),me=0,Ne=t.width,Ge=t.height,qe=1,ye=null,it=null,ut=new Lt(0,0,Ne,Ge),je=new Lt(0,0,Ne,Ge),Ut=!1,Xt=new Ia,zt=new Gc,ft=!1,xt=!1,ar=new At,yt=new B,pt=new Lt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function qt(){return X===null?qe:1}let V=r;function hr(M,N){return t.getContext(M,N)}let Et,Ot,Te,wt,$e,rt,Vt,R,y,q,ce,ee,be,Ee,F,de,Pe,Ye,L,fe,le,_e,De;try{let M={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",u,!1),V===null){let N="webgl2";if(V=hr(N,M),V===null)throw hr(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(M){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",u,!1),et("WebGLRenderer: "+M.message),M}function Re(){Et=new Km(V),Et.init(),le=new z0(V,Et),Ot=new Hm(V,Et,e,le),Te=new O0(V,Et),Ot.reversedDepthBuffer&&p&&Te.buffers.depth.setReversed(!0),j=V.createFramebuffer(),H=V.createFramebuffer(),Z=V.createFramebuffer(),wt=new eg(V),$e=new y0,rt=new F0(V,Et,Te,$e,Ot,le,wt),Vt=new Jm(I),R=new Kd(V),_e=new zm(V,R),y=new $m(V,R,wt,_e),q=new rg(V,y,R,_e,wt),Ye=new tg(V,Ot,rt),F=new km($e),ce=new S0(I,Vt,Et,Ot,_e,F),ee=new W0(I,$e),be=new E0,Ee=new P0(Et),Pe=new Fm(I,Vt,Te,q,g,l),de=new D0(I,q,Ot),De=new X0(V,wt,Ot,Te),L=new Bm(V,Et,wt),fe=new Qm(V,Et,wt),wt.programs=ce.programs,I.capabilities=Ot,I.extensions=Et,I.properties=$e,I.renderLists=be,I.shadowMap=de,I.state=Te,I.info=wt}x!==dr&&(b=new ag(x,t.width,t.height,s,i,a));let he=new V0(I,V);this.xr=he,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let M=Et.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Et.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return qe},this.setPixelRatio=function(M){M===void 0||M===qe||(qe=M,this.setSize(Ne,Ge,!1))},this.getSize=function(M){return M.set(Ne,Ge)},this.setSize=function(M,N,k=!0){if(he.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=M,Ge=N,t.width=Math.floor(M*qe),t.height=Math.floor(N*qe),k===!0&&(t.style.width=M+"px",t.style.height=N+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(Ne*qe,Ge*qe).floor()},this.setDrawingBufferSize=function(M,N,k){Ne=M,Ge=N,qe=k,t.width=Math.floor(M*k),t.height=Math.floor(N*k),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(x===dr){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy($)},this.getViewport=function(M){return M.copy(ut)},this.setViewport=function(M,N,k,z){M.isVector4?ut.set(M.x,M.y,M.z,M.w):ut.set(M,N,k,z),Te.viewport($.copy(ut).multiplyScalar(qt()).round())},this.getScissor=function(M){return M.copy(je)},this.setScissor=function(M,N,k,z){M.isVector4?je.set(M.x,M.y,M.z,M.w):je.set(M,N,k,z),Te.scissor(ze.copy(je).multiplyScalar(qt()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(M){Te.setScissorTest(Ut=M)},this.setOpaqueSort=function(M){ye=M},this.setTransparentSort=function(M){it=M},this.getClearColor=function(M){return M.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,k=!0){let z=0;if(M){let W=!1;if(X!==null){let ue=X.texture.format;W=S.has(ue)}if(W){let ue=X.texture.type,ge=v.has(ue),xe=Pe.getClearColor(),Le=Pe.getClearAlpha(),Xe=xe.r,Je=xe.g,ht=xe.b;ge?(m[0]=Xe,m[1]=Je,m[2]=ht,m[3]=Le,V.clearBufferuiv(V.COLOR,0,m)):(w[0]=Xe,w[1]=Je,w[2]=ht,w[3]=Le,V.clearBufferiv(V.COLOR,0,w))}else z|=V.COLOR_BUFFER_BIT}N&&(z|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&V.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",u,!1),b!==null&&b.dispose(),Pe.dispose(),be.dispose(),Ee.dispose(),rt.dispose(),$e.dispose(),Vt.dispose(),q.dispose(),y.dispose(),_e.dispose(),De.dispose(),ce.dispose(),he.dispose(),he.removeEventListener("sessionstart",ae),he.removeEventListener("sessionend",te),Q.stop()};function Oe(M){M.preventDefault(),In("WebGLRenderer: Context Lost."),G=!0}function Qe(){In("WebGLRenderer: Context Restored."),G=!1;let M=wt.autoReset,N=de.enabled,k=de.autoUpdate,z=de.needsUpdate,W=de.type;Re(),wt.autoReset=M,de.enabled=N,de.autoUpdate=k,de.needsUpdate=z,de.type=W}function u(M){et("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function _(M){let N=M.target;N.removeEventListener("dispose",_),E(N)}function E(M){U(M),$e.remove(M)}function U(M){let N=$e.get(M).programs;N!==void 0&&(N.forEach(function(k){ce.releaseProgram(k)}),(M.isShaderMaterial||M.isNodeMaterial)&&ce.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,k,z,W,ue){N===null&&(N=Tt);let ge=W.isMesh&&W.matrixWorld.determinantAffine()<0,xe=ct(M,N,k,z,W);Te.setMaterial(z,ge);let Le=k.index,Xe=1;if(z.wireframe===!0){if(Le=y.getWireframeAttribute(k),Le===void 0)return;Xe=2}let Je=k.drawRange,ht=k.attributes.position,Be=Je.start*Xe,dt=(Je.start+Je.count)*Xe;ue!==null&&(Be=Math.max(Be,ue.start*Xe),dt=Math.min(dt,(ue.start+ue.count)*Xe)),Le!==null?(Be=Math.max(Be,0),dt=Math.min(dt,Le.count)):ht!=null&&(Be=Math.max(Be,0),dt=Math.min(dt,ht.count));let Pt=dt-Be;if(Pt<0||Pt===1/0)return;_e.setup(W,z,xe,k,Le);let Mt,gt=L;if(Le!==null&&(Mt=R.get(Le),gt=fe,gt.setIndex(Mt)),W.isMesh)z.wireframe===!0?(Te.setLineWidth(z.wireframeLinewidth*qt()),gt.setMode(V.LINES)):gt.setMode(V.TRIANGLES);else if(W.isLine){let It=z.linewidth;It===void 0&&(It=1),Te.setLineWidth(It*qt()),W.isLineSegments?gt.setMode(V.LINES):W.isLineLoop?gt.setMode(V.LINE_LOOP):gt.setMode(V.LINE_STRIP)}else W.isPoints?gt.setMode(V.POINTS):W.isSprite&&gt.setMode(V.TRIANGLES);if(W.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))gt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let It=W._multiDrawStarts,Ze=W._multiDrawCounts,Qt=W._multiDrawCount,pi=Le?R.get(Le).bytesPerElement:1,fi=$e.get(z).currentProgram.getUniforms();for(let Zt=0;Zt<Qt;Zt++)fi.setValue(V,"_gl_DrawID",Zt),gt.render(It[Zt]/pi,Ze[Zt])}else if(W.isInstancedMesh)gt.renderInstances(Be,Pt,W.count);else if(k.isInstancedBufferGeometry){let It=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ze=Math.min(k.instanceCount,It);gt.renderInstances(Be,Pt,Ze)}else gt.render(Be,Pt)};function Y(M,N,k,z){O!==null&&M.isNodeMaterial&&O.setObject(z,M),ft===!0&&F.setState(M,k,!1),M.transparent===!0&&M.side===Pr&&M.forceSinglePass===!1?(M.side=or,M.needsUpdate=!0,we(M,N,z),M.side=Si,M.needsUpdate=!0,we(M,N,z),M.side=Pr):we(M,N,z)}this.compile=function(M,N,k=null){k===null&&(k=M),O!==null&&O.renderStart(M,N,k),P=Ee.get(k),P.init(N),f.push(P),k.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(P.pushLight(W),W.castShadow&&P.pushShadow(W))}),M!==k&&M.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(P.pushLight(W),W.castShadow&&P.pushShadow(W))}),P.setupLights(),O!==null&&O.updateLights(P.state.lightsArray),xt=this.localClippingEnabled,ft=F.init(this.clippingPlanes,xt),ft===!0&&F.setGlobalState(this.clippingPlanes,N),O!==null&&de.render(P.state.shadowsArray,k,N);let z=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ue=W.material;if(ue)if(Array.isArray(ue))for(let ge=0;ge<ue.length;ge++){let xe=ue[ge];Y(xe,k,N,W),z.add(xe)}else Y(ue,k,N,W),z.add(ue)}),P=f.pop(),O!==null&&O.renderEnd(),z},this.compileAsync=function(M,N,k=null){let z=this.compile(M,N,k);return new Promise(W=>{function ue(){if(z.forEach(function(ge){let xe=$e.get(ge).currentProgram;(xe===void 0||xe.isReady())&&z.delete(ge)}),z.size===0){W(M);return}setTimeout(ue,10)}Et.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let re=null;function D(M){re&&re(M)}function ae(){Q.stop()}function te(){Q.start()}let Q=new Zh;Q.setAnimationLoop(D),typeof self<"u"&&Q.setContext(self),this.setAnimationLoop=function(M){re=M,he.setAnimationLoop(M),M===null?Q.stop():Q.start()},he.addEventListener("sessionstart",ae),he.addEventListener("sessionend",te),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;O!==null&&O.renderStart(M,N);let k=he.enabled===!0&&he.isPresenting===!0,z=b!==null&&(X===null||k)&&b.begin(I,X);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(N),N=he.getCamera()),M.isScene===!0&&M.onBeforeRender(I,M,N,X),P=Ee.get(M,f.length),P.init(N),P.state.textureUnits=rt.getTextureUnits(),f.push(P),ar.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?zt.setFromArrayCamera(N):Xt.setFromProjectionMatrix(ar,Ur,N.reversedDepth),xt=this.localClippingEnabled,ft=F.init(this.clippingPlanes,xt),T=be.get(M,C.length),T.init(),C.push(T),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let ue=I.xr.getDepthSensingMesh();ue!==null&&ne(ue,N,-1/0,I.sortObjects)}ne(M,N,0,I.sortObjects),T.finish(),O!==null&&O.updateLights(P.state.lightsArray),I.sortObjects===!0&&T.sort(ye,it),jt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,jt&&Pe.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),ft===!0&&F.beginShadows();let W=P.state.shadowsArray;if(de.render(W,M,N),ft===!0&&F.endShadows(),(z&&b.hasRenderPass())===!1){let ue=T.opaque,ge=T.transmissive;if(P.setupLights(),N.isArrayCamera){let xe=N.cameras;if(ge.length>0)for(let Le=0,Xe=xe.length;Le<Xe;Le++){let Je=xe[Le];se(ue,ge,M,Je)}jt&&Pe.render(M);for(let Le=0,Xe=xe.length;Le<Xe;Le++){let Je=xe[Le];ve(T,M,Je,Je.viewport)}}else ge.length>0&&se(ue,ge,M,N),jt&&Pe.render(M),ve(T,M,N)}X!==null&&oe===0&&(rt.updateMultisampleRenderTarget(X),rt.updateRenderTargetMipmap(X)),z&&b.end(I),M.isScene===!0&&M.onAfterRender(I,M,N),_e.resetDefaultState(),pe=-1,K=null,f.pop(),f.length>0?(P=f[f.length-1],rt.setTextureUnits(P.state.textureUnits),ft===!0&&F.setGlobalState(I.clippingPlanes,P.state.camera)):P=null,C.pop(),C.length>0?T=C[C.length-1]:T=null,O!==null&&O.renderEnd()};function ne(M,N,k,z){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)k=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)P.pushLight(M),M.castShadow&&P.pushShadow(M);else if(M.isSprite){let ue=N.isArrayCamera?zt:Xt;if(!M.frustumCulled||M.intersectsFrustum(ue)){z&&pt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ar);let ge=q.update(M),xe=M.material;xe.visible&&T.push(M,ge,xe,k,pt.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let ue=N.isArrayCamera?zt:Xt;if(!M.frustumCulled||M.intersectsFrustum(ue)){let ge=q.update(M),xe=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),pt.copy(M.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),pt.copy(ge.boundingSphere.center)),pt.applyMatrix4(M.matrixWorld).applyMatrix4(ar)),Array.isArray(xe)){let Le=ge.groups;for(let Xe=0,Je=Le.length;Xe<Je;Xe++){let ht=Le[Xe],Be=xe[ht.materialIndex];Be&&Be.visible&&T.push(M,ge,Be,k,pt.z,ht,N)}}else xe.visible&&T.push(M,ge,xe,k,pt.z,null,N)}}}let W=M.children;for(let ue=0,ge=W.length;ue<ge;ue++)ne(W[ue],N,k,z)}function ve(M,N,k,z){let{opaque:W,transmissive:ue,transparent:ge}=M;P.setupLightsView(k),ft===!0&&F.setGlobalState(I.clippingPlanes,k),z&&Te.viewport($.copy(z)),W.length>0&&Se(W,N,k),ue.length>0&&Se(ue,N,k),ge.length>0&&Se(ge,N,k),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function se(M,N,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[z.id]===void 0){let ht=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[z.id]=new pr(1,1,{generateMipmaps:!0,type:ht?Wt:dr,minFilter:Ti,samples:Math.max(4,Ot.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let W=P.state.transmissionRenderTarget[z.id],ue=z.viewport||$;W.setSize(ue.z*I.transmissionResolutionScale,ue.w*I.transmissionResolutionScale);let ge=I.getRenderTarget(),xe=I.getActiveCubeFace(),Le=I.getActiveMipmapLevel();I.setRenderTarget(W),I.getClearColor(ie),me=I.getClearAlpha(),me<1&&I.setClearColor(16777215,.5),I.clear(),jt&&Pe.render(k);let Xe=I.toneMapping;I.toneMapping=Qr;let Je=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),P.setupLightsView(z),ft===!0&&F.setGlobalState(I.clippingPlanes,z),Se(M,k,z),rt.updateMultisampleRenderTarget(W),rt.updateRenderTargetMipmap(W),Et.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Be=0,dt=N.length;Be<dt;Be++){let Pt=N[Be],{object:Mt,geometry:gt,material:It,group:Ze}=Pt;if(It.side===Pr&&Mt.layers.test(z.layers)){let Qt=It.side;It.side=or,It.needsUpdate=!0,Fe(Mt,k,z,gt,It,Ze),It.side=Qt,It.needsUpdate=!0,ht=!0}}ht===!0&&(rt.updateMultisampleRenderTarget(W),rt.updateRenderTargetMipmap(W))}I.setRenderTarget(ge,xe,Le),I.setClearColor(ie,me),Je!==void 0&&(z.viewport=Je),I.toneMapping=Xe}function Se(M,N,k){let z=N.isScene===!0?N.overrideMaterial:null;for(let W=0,ue=M.length;W<ue;W++){let ge=M[W],{object:xe,geometry:Le,group:Xe}=ge,Je=ge.material;Je.allowOverride===!0&&z!==null&&(Je=z),xe.layers.test(k.layers)&&Fe(xe,N,k,Le,Je,Xe)}}function Fe(M,N,k,z,W,ue){O!==null&&W.isNodeMaterial&&O.setObject(M,W),M.onBeforeRender(I,N,k,z,W,ue),M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(I,N,k,z,M,ue),W.transparent===!0&&W.side===Pr&&W.forceSinglePass===!1?(W.side=or,W.needsUpdate=!0,I.renderBufferDirect(k,N,z,W,M,ue),W.side=Si,W.needsUpdate=!0,I.renderBufferDirect(k,N,z,W,M,ue),W.side=Pr):I.renderBufferDirect(k,N,z,W,M,ue),M.onAfterRender(I,N,k,z,W,ue)}function Me(M){let N=0;for(let k of M)k.texture!==null&&N++;return N}function we(M,N,k){N.isScene!==!0&&(N=Tt);let z=$e.get(M),W=P.state.lights,ue=P.state.shadowsArray,ge=W.state.version,xe=ce.getParameters(M,W.state,ue,N,k,P.state.lightProbeGridArray),Le=ce.getProgramCacheKey(xe),Xe=z.programs;z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Je=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;z.envMap=Vt.get(M.envMap||z.environment,Je),z.envMapRotation=z.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Xe===void 0&&(M.addEventListener("dispose",_),Xe=new Map,z.programs=Xe,z.programVariants=new Map);let ht=Xe.get(Le);if(ht!==void 0){if(z.currentProgram===ht&&z.lightsStateVersion===ge)return tt(M,xe),ht}else xe.uniforms=ce.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,k,xe),M.onBeforeCompile(xe,I),ht=ce.acquireProgram(xe,Le),Xe.set(Le,ht),z.uniforms=xe.uniforms;let Be=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Be.clippingPlanes=F.uniform),tt(M,xe),z.needsLights=Ie(M),z.lightsStateVersion=ge,z.needsLights&&(Be.ambientLightColor.value=W.state.ambient,Be.sunLights.value=W.state.sun,Be.sunLightShadows.value=W.state.sunShadow,Be.directionalLights.value=W.state.directional,Be.directionalLightShadows.value=W.state.directionalShadow,Be.spotLights.value=W.state.spot,Be.spotLightShadows.value=W.state.spotShadow,Be.rectAreaLights.value=W.state.rectArea,Be.ltc_1.value=W.state.rectAreaLTC1,Be.ltc_2.value=W.state.rectAreaLTC2,Be.pointLights.value=W.state.point,Be.pointLightShadows.value=W.state.pointShadow,Be.hemisphereLights.value=W.state.hemi,Be.sunShadowMatrix.value=W.state.sunShadowMatrix,Be.sunShadowCascade.value=W.state.sunShadowCascade,Be.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Be.spotLightMatrix.value=W.state.spotLightMatrix,Be.spotLightMap.value=W.state.spotLightMap,Be.pointShadowMatrix.value=W.state.pointShadowMatrix),z.numLightProbeGrids=Me(P.state.lightProbeGridArray),z.currentProgram=ht,z.uniformsList=null,ht}function We(M,N,k,z,W){let ue=$e.get(M),ge=ue.currentProgram.id+","+z+","+W,xe=ue.programVariants.get(ge);return xe===void 0?(xe=we(M,N,k),ue.programVariants.set(ge,xe)):(ue.currentProgram=xe,ue.uniformsList=null,ue.outputColorSpace=z,ue.toneMapping=W),xe}function lt(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=wn.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function tt(M,N){let k=$e.get(M);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function ct(M,N,k,z,W){N.isScene!==!0&&(N=Tt),rt.resetTextureUnits();let ue=N.fog,ge=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,xe=X===null?I.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:mt.workingColorSpace,Le=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Xe=Vt.get(z.envMap||ge,Le),Je=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,ht=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Be=!!k.morphAttributes.position,dt=!!k.morphAttributes.normal,Pt=!!k.morphAttributes.color,Mt=Qr;z.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Mt=I.toneMapping);let gt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,It=gt!==void 0?gt.length:0,Ze=$e.get(z),Qt=P.state.lights;if(ft===!0&&(xt===!0||M!==K)){let Rt=M===K&&z.id===pe;F.setState(z,M,Rt)}let pi=!1,fi=!1;z.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Qt.state.version||W.isBatchedMesh&&Ze.batching===!1||!W.isBatchedMesh&&Ze.batching===!0||W.isBatchedMesh&&Ze.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ze.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ze.instancing===!1||!W.isInstancedMesh&&Ze.instancing===!0||W.isSkinnedMesh&&Ze.skinning===!1||!W.isSkinnedMesh&&Ze.skinning===!0||W.isInstancedMesh&&Ze.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ze.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ze.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ze.instancingMorph===!1&&W.morphTexture!==null||Ze.envMap!==Xe||z.fog===!0&&Ze.fog!==ue||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==F.numPlanes||Ze.numIntersection!==F.numIntersection)||Ze.vertexAlphas!==Je||Ze.vertexTangents!==ht||Ze.morphTargets!==Be||Ze.morphNormals!==dt||Ze.morphColors!==Pt||Ze.morphTargetsCount!==It||Ze.numLightProbeGrids!==Me(P.state.lightProbeGridArray)?pi=!0:(Ze.outputColorSpace!==xe||Ze.toneMapping!==Mt)&&(fi=!0):(pi=!0,Ze.__version=z.version);let Zt=Ze.currentProgram;(pi===!0||fi===!0)&&(Zt=fi===!0?We(z,N,W,xe,Mt):we(z,N,W),O&&z.isNodeMaterial&&O.onUpdateProgram(z,Zt,Ze));let Ha=!1,ai=!1,mi=!1,vt=Zt.getUniforms(),Gt=Ze.uniforms;if(Te.useProgram(Zt.program)&&(Ha=!0,ai=!0,mi=!0),z.id!==pe&&(pe=z.id,ai=!0),Ha||K!==M){Te.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),vt.setValue(V,"projectionMatrix",M.projectionMatrix),vt.setValue(V,"viewMatrix",M.matrixWorldInverse);let Rt=vt.map.cameraPosition;Rt!==void 0&&Rt.setValue(V,yt.setFromMatrixPosition(M.matrixWorld)),Ot.logarithmicDepthBuffer&&vt.setValue(V,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&vt.setValue(V,"isOrthographic",M.isOrthographicCamera===!0),K!==M&&(K=M,ai=!0,mi=!0)}if(Ze.needsLights&&(Qt.state.sunShadowMap.length>0&&vt.setValue(V,"sunShadowMap",Qt.state.sunShadowMap,rt),Qt.state.directionalShadowMap.length>0&&vt.setValue(V,"directionalShadowMap",Qt.state.directionalShadowMap,rt),Qt.state.spotShadowMap.length>0&&vt.setValue(V,"spotShadowMap",Qt.state.spotShadowMap,rt),Qt.state.pointShadowMap.length>0&&vt.setValue(V,"pointShadowMap",Qt.state.pointShadowMap,rt)),W.isSkinnedMesh){vt.setOptional(V,W,"bindMatrix"),vt.setOptional(V,W,"bindMatrixInverse");let Rt=W.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),vt.setValue(V,"boneTexture",Rt.boneTexture,rt))}W.isBatchedMesh&&(vt.setOptional(V,W,"batchingTexture"),vt.setValue(V,"batchingTexture",W._matricesTexture,rt),vt.setOptional(V,W,"batchingIdTexture"),vt.setValue(V,"batchingIdTexture",W._indirectTexture,rt),vt.setOptional(V,W,"batchingColorTexture"),W._colorsTexture!==null&&vt.setValue(V,"batchingColorTexture",W._colorsTexture,rt));let xr=k.morphAttributes;if((xr.position!==void 0||xr.normal!==void 0||xr.color!==void 0)&&Ye.update(W,k,Zt),(ai||Ze.receiveShadow!==W.receiveShadow)&&(Ze.receiveShadow=W.receiveShadow,vt.setValue(V,"receiveShadow",W.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Gt.envMapIntensity.value=N.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=q0()),ai){if(vt.setValue(V,"toneMappingExposure",I.toneMappingExposure),Ze.needsLights&&He(Gt,mi),ue&&z.fog===!0&&ee.refreshFogUniforms(Gt,ue),ee.refreshMaterialUniforms(Gt,z,qe,Ge,P.state.transmissionRenderTarget[M.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Rt=A,Jt=0;for(let Or of P.state.lightProbeGridArray)Or.texture!==null&&(Rt.textures[Jt]=Or.texture,Rt.min[Jt]=Or.boundingBox.min,Rt.max[Jt]=Or.boundingBox.max,Rt.resolution[Jt]=Or.resolution,Rt.intensity[Jt]=Or.intensity,Jt++);for(let Or in Rt)Rt[Or].length=Jt;Gt.probesSH.value=Rt.textures,Gt.probesMin.value=Rt.min,Gt.probesMax.value=Rt.max,Gt.probesResolution.value=Rt.resolution,Gt.probesIntensity.value=Rt.intensity}wn.upload(V,lt(Ze),Gt,rt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(wn.upload(V,lt(Ze),Gt,rt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&vt.setValue(V,"center",W.center),vt.setValue(V,"modelViewMatrix",W.modelViewMatrix),vt.setValue(V,"normalMatrix",W.normalMatrix),vt.setValue(V,"modelMatrix",W.matrixWorld),z.uniformsGroups!==void 0){let Rt=z.uniformsGroups;for(let Jt=0,Or=Rt.length;Jt<Or;Jt++){let No=Rt[Jt];De.update(No,Zt),De.bind(No,Zt)}}return Zt}function He(M,N){M.ambientLightColor.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Ie(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(M,N,k){let z=$e.get(M);z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),$e.get(M.texture).__webglTexture=N,$e.get(M.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:k,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let k=$e.get(M);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,k=0){X=M,J=N,oe=k;let z=null,W=!1,ue=!1;if(M){let ge=$e.get(M);if(ge.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(V.FRAMEBUFFER,ge.__webglFramebuffer),$.copy(M.viewport),ze.copy(M.scissor),Ve=M.scissorTest,Te.viewport($),Te.scissor(ze),Te.setScissorTest(Ve),pe=-1;return}else if(ge.__webglFramebuffer===void 0)rt.setupRenderTarget(M);else if(ge.__hasExternalTextures)rt.rebindTextures(M,$e.get(M.texture).__webglTexture,$e.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Xe=M.depthTexture;if(ge.__boundDepthTexture!==Xe){if(Xe!==null&&$e.has(Xe)&&(M.width!==Xe.image.width||M.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(M)}}let xe=M.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ue=!0);let Le=$e.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Le[N])?z=Le[N][k]:z=Le[N],W=!0):M.samples>0&&rt.useMultisampledRTT(M)===!1?z=$e.get(M).__webglMultisampledFramebuffer:Array.isArray(Le)?z=Le[k]:z=Le,$.copy(M.viewport),ze.copy(M.scissor),Ve=M.scissorTest}else $.copy(ut).multiplyScalar(qe).round(),ze.copy(je).multiplyScalar(qe).round(),Ve=Ut;if(k!==0&&(z=j),Te.bindFramebuffer(V.FRAMEBUFFER,z)&&Te.drawBuffers(M,z),Te.viewport($),Te.scissor(ze),Te.setScissorTest(Ve),W){let ge=$e.get(M.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge.__webglTexture,k)}else if(ue){let ge=N;for(let xe=0;xe<M.textures.length;xe++){let Le=$e.get(M.textures[xe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+xe,Le.__webglTexture,k,ge)}}else if(M!==null&&k!==0){let ge=$e.get(M.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ge.__webglTexture,k)}pe=-1};function ke(M){let N=$e.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=Ot.textureFormatReadable(M.format),N.__typeReadable=Ot.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,k,z,W,ue,ge,xe=0){if(!(M&&M.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=$e.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ge!==void 0&&(Le=Le[ge]),Array.isArray(Le)&&(Le=Le[0]),Le){let Xe=Te.getBoundFramebuffer(V.READ_FRAMEBUFFER);Te.bindFramebuffer(V.READ_FRAMEBUFFER,Le);try{let Je=M.textures[xe],ht=Je.format,Be=Je.type;M.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+xe);let dt=ke(Je);if(dt.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-z&&k>=0&&k<=M.height-W&&V.readPixels(N,k,z,W,le.convert(ht),le.convert(Be),ue)}finally{Te.bindFramebuffer(V.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(M,N,k,z,W,ue,ge,xe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=$e.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ge!==void 0&&(Le=Le[ge]),Array.isArray(Le)&&(Le=Le[0]),Le)if(N>=0&&N<=M.width-z&&k>=0&&k<=M.height-W){let Xe=Te.getBoundFramebuffer(V.READ_FRAMEBUFFER);Te.bindFramebuffer(V.READ_FRAMEBUFFER,Le);let Je=M.textures[xe],ht=Je.format,Be=Je.type;M.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+xe);let dt=ke(Je);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Pt),V.bufferData(V.PIXEL_PACK_BUFFER,ue.byteLength,V.STREAM_READ),V.readPixels(N,k,z,W,le.convert(ht),le.convert(Be),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(V.READ_FRAMEBUFFER,Xe);let Mt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await tc(V,Mt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Pt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ue),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Pt),V.deleteSync(Mt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,k=0){let z=Math.pow(2,-k),W=Math.floor(M.image.width*z),ue=Math.floor(M.image.height*z),ge=N!==null?N.x:0,xe=N!==null?N.y:0;rt.setTexture2D(M,0),Te.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,k,0,0,ge,xe,W,ue),Te.unbindTexture()},this.copyTextureToTexture=function(M,N,k=null,z=null,W=0,ue=0){let ge,xe,Le,Xe,Je,ht,Be,dt,Pt,Mt=M.isCompressedTexture?M.mipmaps[ue]:M.image;if(k!==null)ge=k.max.x-k.min.x,xe=k.max.y-k.min.y,Le=k.isBox3?k.max.z-k.min.z:1,Xe=k.min.x,Je=k.min.y,ht=k.isBox3?k.min.z:0;else{let vt=Math.pow(2,-W);ge=Math.floor(M.width*vt),xe=Math.floor(M.height*vt),M.isDataArrayTexture?Le=Mt.depth:M.isData3DTexture?Le=Math.floor(Mt.depth*vt):Le=1,Xe=0,Je=0,ht=0}z!==null?(Be=z.x,dt=z.y,Pt=z.z):(Be=0,dt=0,Pt=0);let gt=le.convert(N.format),It=le.convert(N.type),Ze;N.isData3DTexture?(rt.setTexture3D(N,0),Ze=V.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(rt.setTexture2DArray(N,0),Ze=V.TEXTURE_2D_ARRAY):(rt.setTexture2D(N,0),Ze=V.TEXTURE_2D),Te.activeTexture(V.TEXTURE0),Te.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,N.flipY),Te.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Te.pixelStorei(V.UNPACK_ALIGNMENT,N.unpackAlignment);let Qt=Te.getParameter(V.UNPACK_ROW_LENGTH),pi=Te.getParameter(V.UNPACK_IMAGE_HEIGHT),fi=Te.getParameter(V.UNPACK_SKIP_PIXELS),Zt=Te.getParameter(V.UNPACK_SKIP_ROWS),Ha=Te.getParameter(V.UNPACK_SKIP_IMAGES);Te.pixelStorei(V.UNPACK_ROW_LENGTH,Mt.width),Te.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Mt.height),Te.pixelStorei(V.UNPACK_SKIP_PIXELS,Xe),Te.pixelStorei(V.UNPACK_SKIP_ROWS,Je),Te.pixelStorei(V.UNPACK_SKIP_IMAGES,ht);let ai=M.isDataArrayTexture||M.isData3DTexture,mi=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let vt=$e.get(M),Gt=$e.get(N),xr=$e.get(vt.__renderTarget),Rt=$e.get(Gt.__renderTarget);Te.bindFramebuffer(V.READ_FRAMEBUFFER,xr.__webglFramebuffer),Te.bindFramebuffer(V.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Jt=0;Jt<Le;Jt++)ai&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,$e.get(M).__webglTexture,W,ht+Jt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,$e.get(N).__webglTexture,ue,Pt+Jt)),V.blitFramebuffer(Xe,Je,Xe+ge,Je+xe,Be,dt,Be+ge,dt+xe,V.DEPTH_BUFFER_BIT,V.NEAREST);Te.bindFramebuffer(V.READ_FRAMEBUFFER,null),Te.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||$e.has(M)){let vt=$e.get(M),Gt=$e.get(N);Te.bindFramebuffer(V.READ_FRAMEBUFFER,H),Te.bindFramebuffer(V.DRAW_FRAMEBUFFER,Z);for(let xr=0;xr<Le;xr++)ai?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,vt.__webglTexture,W,ht+xr):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,vt.__webglTexture,W),mi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Gt.__webglTexture,ue,Pt+xr):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Gt.__webglTexture,ue),W!==0?V.blitFramebuffer(Xe,Je,Xe+ge,Je+xe,Be,dt,Be+ge,dt+xe,V.COLOR_BUFFER_BIT,V.NEAREST):mi?V.copyTexSubImage3D(Ze,ue,Be,dt,Pt+xr,Xe,Je,ge,xe):V.copyTexSubImage2D(Ze,ue,Be,dt,Xe,Je,ge,xe);Te.bindFramebuffer(V.READ_FRAMEBUFFER,null),Te.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else mi?M.isDataTexture||M.isData3DTexture?V.texSubImage3D(Ze,ue,Be,dt,Pt,ge,xe,Le,gt,It,Mt.data):N.isCompressedArrayTexture?V.compressedTexSubImage3D(Ze,ue,Be,dt,Pt,Mt.width,Mt.height,Le,gt,Mt.data):V.texSubImage3D(Ze,ue,Be,dt,Pt,ge,xe,Le,gt,It,Mt):M.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ue,Be,dt,ge,xe,gt,It,Mt.data):M.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ue,Be,dt,Mt.width,Mt.height,gt,Mt.data):V.texSubImage2D(V.TEXTURE_2D,ue,Be,dt,ge,xe,gt,It,Mt);Te.pixelStorei(V.UNPACK_ROW_LENGTH,Qt),Te.pixelStorei(V.UNPACK_IMAGE_HEIGHT,pi),Te.pixelStorei(V.UNPACK_SKIP_PIXELS,fi),Te.pixelStorei(V.UNPACK_SKIP_ROWS,Zt),Te.pixelStorei(V.UNPACK_SKIP_IMAGES,Ha),ue===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&V.generateMipmap(Ze),Te.unbindTexture()},this.initRenderTarget=function(M){$e.get(M).__webglFramebuffer===void 0&&rt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?rt.setTextureCube(M,0):M.isData3DTexture?rt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?rt.setTexture2DArray(M,0):rt.setTexture2D(M,0),Te.unbindTexture()},this.resetState=function(){J=0,oe=0,X=null,Te.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ur}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};function Z0(e,t=!1){let r=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),n={},s={},l=e[0].morphTargetsRelative,o=new lr;o.morphTargetsRelative=l;let h=0;for(let c=0;c<e.length;++c){let p=e[c],d=0,g=0;if(r!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in p.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;n[x]===void 0&&(n[x]=[]),n[x].push(p.attributes[x]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(l!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in p.morphAttributes){if(!a.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[x].length!==e[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;s[x]===void 0&&(s[x]=[]),s[x].push(p.morphAttributes[x]),g++}if(g!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(r)x=p.index.count;else if(p.attributes.position!==void 0)x=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;o.addGroup(h,x,c),h+=x}}if(r){let c=0,p=[];for(let d=0;d<e.length;++d){let g=e[d].index;for(let x=0;x<g.count;++x)p.push(g.getX(x)+c);c+=e[d].attributes.position.count}o.setIndex(p)}for(let c in n){let p=Yl(n[c]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;o.setAttribute(c,p)}for(let c in s){let p=s[c][0].length;if(p!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[c]=[];for(let d=0;d<p;++d){let g=[];for(let S=0;S<s[c].length;++S)g.push(s[c][S][d]);let x=Yl(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;o.morphAttributes[c].push(x)}}}return o}function Yl(e){let t,r,i,a=-1,n=0;for(let h=0;h<e.length;++h){let c=e[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(r===void 0&&(r=c.itemSize),r!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=c.isInterleavedBufferAttribute?ir:c.gpuType;if(a===-1&&(a=p),a!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=c.count*r}let s=new t(n),l=new ti(s,r,i),o=0;for(let h=0;h<e.length;++h){let c=e[h];if(c.isInterleavedBufferAttribute){let p=o/r;for(let d=0,g=c.count;d<g;d++)for(let x=0;x<r;x++){let S=c.getComponent(d,x);l.setComponent(d+p,x,S)}}else s.set(c.array,o);o+=c.count*r}return a!==void 0&&(l.gpuType=a),l}var J0=new Float64Array(1),Wv=new Int32Array(J0.buffer),ga=new B;function gr(e,t,r,i,a,n){let s=2*Math.PI*a/4,l=Math.max(n-2*a,0),o=Math.PI/4;ga.copy(t),ga[i]=0,ga.normalize();let h=.5*s/(s+l),c=1-ga.angleTo(e)/o;return Math.sign(ga[r])===1?c*h:l/(s+l)+h+h*(1-c)}var K0=class lu extends zn{constructor(t=1,r=1,i=1,a=2,n=.1){let s=a*2+1;if(n=Math.min(t/2,r/2,i/2,n),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:t,height:r,depth:i,segments:a,radius:n},s===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let o=new B,h=new B,c=new B(t,r,i).divideScalar(2).subScalar(n),p=this.attributes.position.array,d=this.attributes.normal.array,g=this.attributes.uv.array,x=p.length/6,S=new B,v=.5/s;for(let m=0,w=0;m<p.length;m+=3,w+=2)switch(o.fromArray(p,m),h.copy(o),h.x-=Math.sign(h.x)*v,h.y-=Math.sign(h.y)*v,h.z-=Math.sign(h.z)*v,h.normalize(),p[m+0]=c.x*Math.sign(o.x)+h.x*n,p[m+1]=c.y*Math.sign(o.y)+h.y*n,p[m+2]=c.z*Math.sign(o.z)+h.z*n,d[m+0]=h.x,d[m+1]=h.y,d[m+2]=h.z,Math.floor(m/x)){case 0:S.set(1,0,0),g[w+0]=gr(S,h,"z","y",n,i),g[w+1]=1-gr(S,h,"y","z",n,r);break;case 1:S.set(-1,0,0),g[w+0]=1-gr(S,h,"z","y",n,i),g[w+1]=1-gr(S,h,"y","z",n,r);break;case 2:S.set(0,1,0),g[w+0]=1-gr(S,h,"x","z",n,t),g[w+1]=gr(S,h,"z","x",n,i);break;case 3:S.set(0,-1,0),g[w+0]=1-gr(S,h,"x","z",n,t),g[w+1]=1-gr(S,h,"z","x",n,i);break;case 4:S.set(0,0,1),g[w+0]=1-gr(S,h,"x","y",n,t),g[w+1]=1-gr(S,h,"y","x",n,r);break;case 5:S.set(0,0,-1),g[w+0]=gr(S,h,"x","y",n,t),g[w+1]=1-gr(S,h,"y","x",n,r);break}}static fromJSON(t){return new lu(t.width,t.height,t.depth,t.segments,t.radius)}},_r=Uint8Array,Ji=Uint16Array,$0=Int32Array,hu=new _r([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),uu=new _r([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Q0=new _r([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),cu=function(e,t){for(var r=new Ji(31),i=0;i<31;++i)r[i]=t+=1<<e[i-1];for(var a=new $0(r[30]),i=1;i<30;++i)for(var n=r[i];n<r[i+1];++n)a[n]=n-r[i]<<5|i;return{b:r,r:a}},du=cu(hu,2),pu=du.b,ev=du.r;pu[28]=258,ev[258]=28;var fu=cu(uu,0),tv=fu.b,Xv=fu.r,mo=new Ji(32768);for(St=0;St<32768;++St)Zr=(St&43690)>>1|(St&21845)<<1,Zr=(Zr&52428)>>2|(Zr&13107)<<2,Zr=(Zr&61680)>>4|(Zr&3855)<<4,mo[St]=((Zr&65280)>>8|(Zr&255)<<8)>>1;var Zr,St,Aa=(function(e,t,r){for(var i=e.length,a=0,n=new Ji(t);a<i;++a)e[a]&&++n[e[a]-1];var s=new Ji(t);for(a=1;a<t;++a)s[a]=s[a-1]+n[a-1]<<1;var l;if(r){l=new Ji(1<<t);var o=15-t;for(a=0;a<i;++a)if(e[a])for(var h=a<<4|e[a],c=t-e[a],p=s[e[a]-1]++<<c,d=p|(1<<c)-1;p<=d;++p)l[mo[p]>>o]=h}else for(l=new Ji(i),a=0;a<i;++a)e[a]&&(l[a]=mo[s[e[a]-1]++]>>15-e[a]);return l}),Ba=new _r(288);for(St=0;St<144;++St)Ba[St]=8;var St;for(St=144;St<256;++St)Ba[St]=9;var St;for(St=256;St<280;++St)Ba[St]=7;var St;for(St=280;St<288;++St)Ba[St]=8;var St,mu=new _r(32);for(St=0;St<32;++St)mu[St]=5;var St,rv=Aa(Ba,9,1),iv=Aa(mu,5,1),Ms=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},Er=function(e,t,r){var i=t/8|0;return(e[i]|e[i+1]<<8)>>(t&7)&r},Ss=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},av=function(e){return(e+7)/8|0},nv=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new _r(e.subarray(t,r))},sv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],wr=function(e,t,r){var i=new Error(t||sv[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,wr),!r)throw i;return i},ov=function(e,t,r,i){var a=e.length,n=i?i.length:0,s=a*8,l=!r,o=t.i,h=l||o!=2,c=t.f||0,p=t.p||0,d=t.b||0,g=t.l,x=t.d,S=t.m,v=t.n;if(!a||c&&!g)return l?new _r(0):r.subarray(0,t.b||0);l&&(r=new _r(a*3));var m=function(je){var Ut=r.length;if(je>Ut){var Xt=new _r(Math.max(Ut*2,je));Xt.set(r),r=Xt}};do{if(!g){c=Er(e,p,1);var w=Er(e,p+1,3);if(p+=3,w)if(w==1)g=rv,x=iv,S=9,v=5;else if(w==2){var A=Er(e,p,31)+257,T=Er(e,p+10,15)+4,P=A+Er(e,p+5,31)+1;p+=14;for(var C=new _r(P),f=new _r(19),b=0;b<T;++b)f[Q0[b]]=Er(e,p+b*3,7);p+=T*3;for(var I=Ms(f),G=(1<<I)-1,O=Aa(f,I,1),b=0;b<P;){var j=O[Er(e,p,G)];p+=j&15;var H=j>>4;if(H<16)C[b++]=H;else{var Z=0,J=0;for(H==16?(J=3+Er(e,p,3),p+=2,Z=C[b-1]):H==17?(J=3+Er(e,p,7),p+=3):H==18&&(J=11+Er(e,p,127),p+=7);J--;)C[b++]=Z}}var oe=C.subarray(0,A),X=C.subarray(A);S=Ms(oe),v=Ms(X),g=Aa(oe,S,1),x=Aa(X,v,1)}else wr(1);else{var H=av(p)+4,pe=e[H-4]|e[H-3]<<8,K=H+pe;if(K>a){o&&wr(0);break}h&&m(d+pe),r.set(e.subarray(H,Math.min(K,H+r.length-d)),d),t.b=d+=pe,t.p=p=K*8,t.f=c;continue}if(p>s){o&&wr(0);break}}h&&m(d+131072);for(var $=(1<<S)-1,ze=(1<<v)-1,Ve=p;;Ve=p){var Z=g[Ss(e,p)&$],ie=Z>>4;if(p+=Z&15,p>s){o&&wr(0);break}if(Z||wr(2),ie<256)r[d++]=ie;else if(ie==256){Ve=p,g=null;break}else{var me=ie-254;if(ie>264){var b=ie-257,Ne=hu[b];me=Er(e,p,(1<<Ne)-1)+pu[b],p+=Ne}var Ge=x[Ss(e,p)&ze],qe=Ge>>4;Ge||wr(3),p+=Ge&15;var X=tv[qe];if(qe>3){var Ne=uu[qe];X+=Ss(e,p)&(1<<Ne)-1,p+=Ne}if(p>s){o&&wr(0);break}h&&m(d+131072);var ye=d+me;if(d<X){var it=n-X,ut=Math.min(X,ye);for(it+d<0&&wr(3);d<ut;++d)r[d]=i[it+d]}for(;d<ye;++d)r[d]=r[d-X]}}t.l=g,t.p=Ve,t.b=d,t.f=c,g&&(c=1,t.m=S,t.d=x,t.n=v)}while(!c&&(h||d<r.length));return d!=r.length&&l?nv(r,0,d):r.subarray(0,d)},lv=new _r(0),hv=function(e,t){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&wr(6,"invalid zlib data"),(e[1]>>5&1)==+!t&&wr(6,"invalid zlib data: "+(e[1]&32?"need":"unexpected")+" dictionary"),(e[1]>>3&4)+2};function va(e,t){return ov(e.subarray(hv(e,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var uv=typeof TextDecoder<"u"&&new TextDecoder,cv=0;try{uv.decode(lv,{stream:!0}),cv=1}catch{}var dv=class extends Ld{constructor(e){super(e),this.type=Wt,this.outputFormat=Yt,this.part=0}parse(e){let t=Math.pow(2.7182818,2.2),r=null,i=null;function a(u,_){let E=0;for(let Y=0;Y<65536;++Y)(Y==0||u[Y>>3]&1<<(Y&7))&&(_[E++]=Y);let U=E-1;for(;E<65536;)_[E++]=0;return U}function n(u){for(let _=0;_<16384;_++)u[_]={},u[_].len=0,u[_].lit=0,u[_].p=null}let s={l:0,c:0,lc:0};function l(u,_,E,U,Y){for(;E<u;)_=_<<8|ar(U,Y),E+=8;E-=u,s.l=_>>E&(1<<u)-1,s.c=_,s.lc=E}let o=new Array(59);function h(u){for(let E=0;E<=58;++E)o[E]=0;for(let E=0;E<65537;++E)o[u[E]]+=1;let _=0;for(let E=58;E>0;--E){let U=_+o[E]>>1;o[E]=_,_=U}for(let E=0;E<65537;++E){let U=u[E];U>0&&(u[E]=U|o[U]++<<6)}}function c(u,_,E,U,Y,re){let D=_,ae=0,te=0;for(;U<=Y;U++){if(D.value-_.value>E)return!1;l(6,ae,te,u,D);let Q=s.l;if(ae=s.c,te=s.lc,re[U]=Q,Q==63){if(D.value-_.value>E)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");l(8,ae,te,u,D);let ne=s.l+6;if(ae=s.c,te=s.lc,U+ne>Y+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;ne--;)re[U++]=0;U--}else if(Q>=59){let ne=Q-59+2;if(U+ne>Y+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;ne--;)re[U++]=0;U--}}h(re)}function p(u){return u&63}function d(u){return u>>6}function g(u,_,E,U){for(;_<=E;_++){let Y=d(u[_]),re=p(u[_]);if(Y>>re)throw new Error("THREE.EXRLoader: Invalid table entry");if(re>14){let D=U[Y>>re-14];if(D.len)throw new Error("THREE.EXRLoader: Invalid table entry");if(D.lit++,D.p){let ae=D.p;D.p=new Array(D.lit);for(let te=0;te<D.lit-1;++te)D.p[te]=ae[te]}else D.p=new Array(1);D.p[D.lit-1]=_}else if(re){let D=0;for(let ae=1<<14-re;ae>0;ae--){let te=U[(Y<<14-re)+D];if(te.len||te.p)throw new Error("THREE.EXRLoader: Invalid table entry");te.len=re,te.lit=_,D++}}}return!0}let x={c:0,lc:0};function S(u,_,E,U){u=u<<8|ar(E,U),_+=8,x.c=u,x.lc=_}let v={c:0,lc:0};function m(u,_,E,U,Y,re,D,ae,te){if(u==_){U<8&&(S(E,U,Y,re),E=x.c,U=x.lc),U-=8;let Q=E>>U;if(Q=new Uint8Array([Q])[0],ae.value+Q>te)return!1;let ne=D[ae.value-1];for(;Q-- >0;)D[ae.value++]=ne}else if(ae.value<te)D[ae.value++]=u;else return!1;v.c=E,v.lc=U}function w(u){return u&65535}function A(u){let _=w(u);return _>32767?_-65536:_}let T={a:0,b:0};function P(u,_){let E=A(u),U=A(_),Y=E+(U&1)+(U>>1),re=Y,D=Y-U;T.a=re,T.b=D}function C(u,_){let E=w(u),U=w(_),Y=E-(U>>1)&65535,re=U+Y-32768&65535;T.a=re,T.b=Y}function f(u,_,E,U,Y,re,D){let ae=D<16384,te=E>Y?Y:E,Q=1,ne,ve;for(;Q<=te;)Q<<=1;for(Q>>=1,ne=Q,Q>>=1;Q>=1;){ve=0;let se=ve+re*(Y-ne),Se=re*Q,Fe=re*ne,Me=U*Q,we=U*ne,We,lt,tt,ct;for(;ve<=se;ve+=Fe){let He=ve,Ie=ve+U*(E-ne);for(;He<=Ie;He+=we){let ke=He+Me,M=He+Se,N=M+Me;ae?(P(u[He+_],u[M+_]),We=T.a,tt=T.b,P(u[ke+_],u[N+_]),lt=T.a,ct=T.b,P(We,lt),u[He+_]=T.a,u[ke+_]=T.b,P(tt,ct),u[M+_]=T.a,u[N+_]=T.b):(C(u[He+_],u[M+_]),We=T.a,tt=T.b,C(u[ke+_],u[N+_]),lt=T.a,ct=T.b,C(We,lt),u[He+_]=T.a,u[ke+_]=T.b,C(tt,ct),u[M+_]=T.a,u[N+_]=T.b)}if(E&Q){let ke=He+Se;ae?P(u[He+_],u[ke+_]):C(u[He+_],u[ke+_]),We=T.a,u[ke+_]=T.b,u[He+_]=We}}if(Y&Q){let He=ve,Ie=ve+U*(E-ne);for(;He<=Ie;He+=we){let ke=He+Me;ae?P(u[He+_],u[ke+_]):C(u[He+_],u[ke+_]),We=T.a,u[ke+_]=T.b,u[He+_]=We}}ne=Q,Q>>=1}return ve}function b(u,_,E,U,Y,re,D,ae,te){let Q=0,ne=0,ve=D,se=Math.trunc(U.value+(Y+7)/8);for(;U.value<se;)for(S(Q,ne,E,U),Q=x.c,ne=x.lc;ne>=14;){let Fe=Q>>ne-14&16383,Me=_[Fe];if(Me.len)ne-=Me.len,m(Me.lit,re,Q,ne,E,U,ae,te,ve),Q=v.c,ne=v.lc;else{if(!Me.p)throw new Error("THREE.EXRLoader: hufDecode issues");let we;for(we=0;we<Me.lit;we++){let We=p(u[Me.p[we]]);for(;ne<We&&U.value<se;)S(Q,ne,E,U),Q=x.c,ne=x.lc;if(ne>=We&&d(u[Me.p[we]])==(Q>>ne-We&(1<<We)-1)){ne-=We,m(Me.p[we],re,Q,ne,E,U,ae,te,ve),Q=v.c,ne=v.lc;break}}if(we==Me.lit)throw new Error("THREE.EXRLoader: hufDecode issues")}}let Se=8-Y&7;for(Q>>=Se,ne-=Se;ne>0;){let Fe=_[Q<<14-ne&16383];if(Fe.len)ne-=Fe.len,m(Fe.lit,re,Q,ne,E,U,ae,te,ve),Q=v.c,ne=v.lc;else throw new Error("THREE.EXRLoader: hufDecode issues")}return!0}function I(u,_,E,U,Y,re){let D={value:0},ae=E.value,te=xt(_,E),Q=xt(_,E);E.value+=4;let ne=xt(_,E);if(E.value+=4,te<0||te>=65537||Q<0||Q>=65537)throw new Error("THREE.EXRLoader: Something wrong with HUF_ENCSIZE");let ve=new Array(65537),se=new Array(16384);n(se);let Se=U-(E.value-ae);if(c(u,E,Se,te,Q,ve),ne>8*(U-(E.value-ae)))throw new Error("THREE.EXRLoader: Something wrong with hufUncompress");g(ve,te,Q,se),b(ve,se,u,E,ne,Q,re,Y,D)}function G(u,_,E){for(let U=0;U<E;++U)_[U]=u[_[U]]}function O(u){for(let _=1;_<u.length;_++){let E=u[_-1]+u[_]-128;u[_]=E}}function j(u,_){let E=0,U=Math.floor((u.length+1)/2),Y=0,re=u.length-1;for(;!(Y>re||(_[Y++]=u[E++],Y>re));)_[Y++]=u[U++]}function H(u){let _=u.byteLength,E=new Array,U=0,Y=new DataView(u);for(;_>0;){let re=Y.getInt8(U++);if(re<0){let D=-re;_-=D+1;for(let ae=0;ae<D;ae++)E.push(Y.getUint8(U++))}else{let D=re;_-=2;let ae=Y.getUint8(U++);for(let te=0;te<D+1;te++)E.push(ae)}}return E}function Z(u,_,E,U,Y,re){let D=new DataView(re.buffer),ae=E[u.idx[0]].width,te=E[u.idx[0]].height,Q=3,ne=Math.floor(ae/8),ve=Math.ceil(ae/8),se=Math.ceil(te/8),Se=ae-(ve-1)*8,Fe=te-(se-1)*8,Me={value:0},we=new Array(Q),We=new Array(Q),lt=new Array(Q),tt=new Array(Q),ct=new Array(Q);for(let Ie=0;Ie<Q;++Ie)ct[Ie]=_[u.idx[Ie]],we[Ie]=Ie<1?0:we[Ie-1]+ve*se,We[Ie]=new Float32Array(64),lt[Ie]=new Uint16Array(64),tt[Ie]=new Uint16Array(ve*64);for(let Ie=0;Ie<se;++Ie){let ke=8;Ie==se-1&&(ke=Fe);let M=8;for(let k=0;k<ve;++k){k==ve-1&&(M=Se);for(let z=0;z<Q;++z)lt[z].fill(0),lt[z][0]=Y[we[z]++],oe(Me,U,lt[z]),X(lt[z],We[z]),pe(We[z]);Q==3&&K(We);for(let z=0;z<Q;++z)ie(We[z],tt[z],k*64)}let N=0;for(let k=0;k<Q;++k){let z=E[u.idx[k]].type;for(let W=8*Ie;W<8*Ie+ke;++W){N=ct[k][W];for(let ue=0;ue<ne;++ue){let ge=ue*64+(W&7)*8;D.setUint16(N+0*z,tt[k][ge+0],!0),D.setUint16(N+2*z,tt[k][ge+1],!0),D.setUint16(N+4*z,tt[k][ge+2],!0),D.setUint16(N+6*z,tt[k][ge+3],!0),D.setUint16(N+8*z,tt[k][ge+4],!0),D.setUint16(N+10*z,tt[k][ge+5],!0),D.setUint16(N+12*z,tt[k][ge+6],!0),D.setUint16(N+14*z,tt[k][ge+7],!0),N+=16*z}}if(ne!=ve)for(let W=8*Ie;W<8*Ie+ke;++W){let ue=ct[k][W]+8*ne*2*z,ge=ne*64+(W&7)*8;for(let xe=0;xe<M;++xe)D.setUint16(ue+xe*2*z,tt[k][ge+xe],!0)}}}let He=new Uint16Array(ae);D=new DataView(re.buffer);for(let Ie=0;Ie<Q;++Ie){E[u.idx[Ie]].decoded=!0;let ke=E[u.idx[Ie]].type;if(E[Ie].type==2)for(let M=0;M<te;++M){let N=ct[Ie][M];for(let k=0;k<ae;++k)He[k]=D.getUint16(N+k*2*ke,!0);for(let k=0;k<ae;++k)D.setFloat32(N+k*2*ke,Ae.fromHalfFloat(He[k]),!0)}}}function J(u,_,E,U,Y,re){let D=new DataView(re.buffer),ae=E[u],te=ae.width,Q=ae.height,ne=Math.ceil(te/8),ve=Math.ceil(Q/8),se=Math.floor(te/8),Se=te-(ne-1)*8,Fe=Q-(ve-1)*8,Me={value:0},we=0,We=new Float32Array(64),lt=new Uint16Array(64),tt=new Uint16Array(ne*64);for(let ct=0;ct<ve;++ct){let He=8;ct==ve-1&&(He=Fe);for(let Ie=0;Ie<ne;++Ie)lt.fill(0),lt[0]=Y[we++],oe(Me,U,lt),X(lt,We),pe(We),ie(We,tt,Ie*64);for(let Ie=8*ct;Ie<8*ct+He;++Ie){let ke=_[u][Ie];for(let M=0;M<se;++M){let N=M*64+(Ie&7)*8;for(let k=0;k<8;++k)D.setUint16(ke+k*2*ae.type,tt[N+k],!0);ke+=16*ae.type}if(ne!=se){let M=se*64+(Ie&7)*8;for(let N=0;N<Se;++N)D.setUint16(ke+N*2*ae.type,tt[M+N],!0)}}}ae.decoded=!0}function oe(u,_,E){let U,Y=1;for(;Y<64;)U=_[u.value],U==65280?Y=64:U>>8==255?Y+=U&255:(E[Y]=U,Y++),u.value++}function X(u,_){_[0]=Ae.fromHalfFloat(u[0]),_[1]=Ae.fromHalfFloat(u[1]),_[2]=Ae.fromHalfFloat(u[5]),_[3]=Ae.fromHalfFloat(u[6]),_[4]=Ae.fromHalfFloat(u[14]),_[5]=Ae.fromHalfFloat(u[15]),_[6]=Ae.fromHalfFloat(u[27]),_[7]=Ae.fromHalfFloat(u[28]),_[8]=Ae.fromHalfFloat(u[2]),_[9]=Ae.fromHalfFloat(u[4]),_[10]=Ae.fromHalfFloat(u[7]),_[11]=Ae.fromHalfFloat(u[13]),_[12]=Ae.fromHalfFloat(u[16]),_[13]=Ae.fromHalfFloat(u[26]),_[14]=Ae.fromHalfFloat(u[29]),_[15]=Ae.fromHalfFloat(u[42]),_[16]=Ae.fromHalfFloat(u[3]),_[17]=Ae.fromHalfFloat(u[8]),_[18]=Ae.fromHalfFloat(u[12]),_[19]=Ae.fromHalfFloat(u[17]),_[20]=Ae.fromHalfFloat(u[25]),_[21]=Ae.fromHalfFloat(u[30]),_[22]=Ae.fromHalfFloat(u[41]),_[23]=Ae.fromHalfFloat(u[43]),_[24]=Ae.fromHalfFloat(u[9]),_[25]=Ae.fromHalfFloat(u[11]),_[26]=Ae.fromHalfFloat(u[18]),_[27]=Ae.fromHalfFloat(u[24]),_[28]=Ae.fromHalfFloat(u[31]),_[29]=Ae.fromHalfFloat(u[40]),_[30]=Ae.fromHalfFloat(u[44]),_[31]=Ae.fromHalfFloat(u[53]),_[32]=Ae.fromHalfFloat(u[10]),_[33]=Ae.fromHalfFloat(u[19]),_[34]=Ae.fromHalfFloat(u[23]),_[35]=Ae.fromHalfFloat(u[32]),_[36]=Ae.fromHalfFloat(u[39]),_[37]=Ae.fromHalfFloat(u[45]),_[38]=Ae.fromHalfFloat(u[52]),_[39]=Ae.fromHalfFloat(u[54]),_[40]=Ae.fromHalfFloat(u[20]),_[41]=Ae.fromHalfFloat(u[22]),_[42]=Ae.fromHalfFloat(u[33]),_[43]=Ae.fromHalfFloat(u[38]),_[44]=Ae.fromHalfFloat(u[46]),_[45]=Ae.fromHalfFloat(u[51]),_[46]=Ae.fromHalfFloat(u[55]),_[47]=Ae.fromHalfFloat(u[60]),_[48]=Ae.fromHalfFloat(u[21]),_[49]=Ae.fromHalfFloat(u[34]),_[50]=Ae.fromHalfFloat(u[37]),_[51]=Ae.fromHalfFloat(u[47]),_[52]=Ae.fromHalfFloat(u[50]),_[53]=Ae.fromHalfFloat(u[56]),_[54]=Ae.fromHalfFloat(u[59]),_[55]=Ae.fromHalfFloat(u[61]),_[56]=Ae.fromHalfFloat(u[35]),_[57]=Ae.fromHalfFloat(u[36]),_[58]=Ae.fromHalfFloat(u[48]),_[59]=Ae.fromHalfFloat(u[49]),_[60]=Ae.fromHalfFloat(u[57]),_[61]=Ae.fromHalfFloat(u[58]),_[62]=Ae.fromHalfFloat(u[62]),_[63]=Ae.fromHalfFloat(u[63])}function pe(u){let _=.5*Math.cos(.7853975),E=.5*Math.cos(3.14159/16),U=.5*Math.cos(3.14159/8),Y=.5*Math.cos(3*3.14159/16),re=.5*Math.cos(5*3.14159/16),D=.5*Math.cos(3*3.14159/8),ae=.5*Math.cos(7*3.14159/16),te=new Array(4),Q=new Array(4),ne=new Array(4),ve=new Array(4);for(let se=0;se<8;++se){let Se=se*8;te[0]=U*u[Se+2],te[1]=D*u[Se+2],te[2]=U*u[Se+6],te[3]=D*u[Se+6],Q[0]=E*u[Se+1]+Y*u[Se+3]+re*u[Se+5]+ae*u[Se+7],Q[1]=Y*u[Se+1]-ae*u[Se+3]-E*u[Se+5]-re*u[Se+7],Q[2]=re*u[Se+1]-E*u[Se+3]+ae*u[Se+5]+Y*u[Se+7],Q[3]=ae*u[Se+1]-re*u[Se+3]+Y*u[Se+5]-E*u[Se+7],ne[0]=_*(u[Se+0]+u[Se+4]),ne[3]=_*(u[Se+0]-u[Se+4]),ne[1]=te[0]+te[3],ne[2]=te[1]-te[2],ve[0]=ne[0]+ne[1],ve[1]=ne[3]+ne[2],ve[2]=ne[3]-ne[2],ve[3]=ne[0]-ne[1],u[Se+0]=ve[0]+Q[0],u[Se+1]=ve[1]+Q[1],u[Se+2]=ve[2]+Q[2],u[Se+3]=ve[3]+Q[3],u[Se+4]=ve[3]-Q[3],u[Se+5]=ve[2]-Q[2],u[Se+6]=ve[1]-Q[1],u[Se+7]=ve[0]-Q[0]}for(let se=0;se<8;++se)te[0]=U*u[16+se],te[1]=D*u[16+se],te[2]=U*u[48+se],te[3]=D*u[48+se],Q[0]=E*u[8+se]+Y*u[24+se]+re*u[40+se]+ae*u[56+se],Q[1]=Y*u[8+se]-ae*u[24+se]-E*u[40+se]-re*u[56+se],Q[2]=re*u[8+se]-E*u[24+se]+ae*u[40+se]+Y*u[56+se],Q[3]=ae*u[8+se]-re*u[24+se]+Y*u[40+se]-E*u[56+se],ne[0]=_*(u[se]+u[32+se]),ne[3]=_*(u[se]-u[32+se]),ne[1]=te[0]+te[3],ne[2]=te[1]-te[2],ve[0]=ne[0]+ne[1],ve[1]=ne[3]+ne[2],ve[2]=ne[3]-ne[2],ve[3]=ne[0]-ne[1],u[0+se]=ve[0]+Q[0],u[8+se]=ve[1]+Q[1],u[16+se]=ve[2]+Q[2],u[24+se]=ve[3]+Q[3],u[32+se]=ve[3]-Q[3],u[40+se]=ve[2]-Q[2],u[48+se]=ve[1]-Q[1],u[56+se]=ve[0]-Q[0]}function K(u){for(let _=0;_<64;++_){let E=u[0][_],U=u[1][_],Y=u[2][_];u[0][_]=E+1.5747*Y,u[1][_]=E-.1873*U-.4682*Y,u[2][_]=E+1.8556*U}}let $=new Float32Array(1),ze=new Uint32Array($.buffer);function Ve(u){$[0]=u;let _=ze[0],E=_>>>16&32768,U=_&2147483647;if(U>=1199570944)return E|(U>2139095040?32256:31744);if(U<947912704)return $[0]=Math.abs(u)+.5,E|ze[0]-1056964608;let Y=U+4095+(U>>>13&1);return E|Y-939524096>>>13}function ie(u,_,E){if(i===null){i=new Uint16Array(65536);for(let U=1;U<65536;++U){if((U&31744)===31744)continue;let Y=Ae.fromHalfFloat(U),re=Math.abs(Y),D=re<=1?Math.pow(re,2.2):Math.pow(t,re-1);i[U]=Ve(Y<0?-D:D)}}for(let U=0;U<64;++U)_[E+U]=i[Ve(u[U])]}function me(u){return new DataView(u.array.buffer,u.offset.value,u.size)}function Ne(u){let _=u.viewer.buffer.slice(u.offset.value,u.offset.value+u.size),E=new Uint8Array(H(_)),U=new Uint8Array(E.length);return O(E),j(E,U),new DataView(U.buffer)}function Ge(u){let _=u.array.slice(u.offset.value,u.offset.value+u.size),E=va(_),U=new Uint8Array(E.length);return O(E),j(E,U),new DataView(U.buffer)}function qe(u){let _=u.viewer,E={value:u.offset.value},U=new Uint16Array(u.columns*u.lines*(u.inputChannels.length*u.type)),Y=new Uint8Array(8192),re=0,D=new Array(u.inputChannels.length);for(let Fe=0,Me=u.inputChannels.length;Fe<Me;Fe++)D[Fe]={},D[Fe].start=re,D[Fe].end=D[Fe].start,D[Fe].nx=u.columns,D[Fe].ny=u.lines,D[Fe].size=u.type,re+=D[Fe].nx*D[Fe].ny*D[Fe].size;let ae=qt(_,E),te=qt(_,E);if(te>=8192)throw new Error("THREE.EXRLoader: Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(ae<=te)for(let Fe=0;Fe<te-ae+1;Fe++)Y[Fe+ae]=yt(_,E);let Q=new Uint16Array(65536),ne=a(Y,Q),ve=xt(_,E);I(u.array,_,E,ve,U,re);for(let Fe=0;Fe<u.inputChannels.length;++Fe){let Me=D[Fe];for(let we=0;we<D[Fe].size;++we)f(U,Me.start+we,Me.nx,Me.size,Me.ny,Me.nx*Me.size,ne)}G(Q,U,re);let se=0,Se=new Uint8Array(U.buffer.byteLength);for(let Fe=0;Fe<u.lines;Fe++)for(let Me=0;Me<u.inputChannels.length;Me++){let we=D[Me],We=we.nx*we.size,lt=new Uint8Array(U.buffer,we.end*2,We*2);Se.set(lt,se),se+=We*2,we.end+=We}return new DataView(Se.buffer)}function ye(u){let _=u.array.slice(u.offset.value,u.offset.value+u.size),E=va(_),U=u.inputChannels.length*u.lines*u.columns*u.totalBytes,Y=new ArrayBuffer(U),re=new DataView(Y),D=0,ae=0,te=new Array(4);for(let Q=0;Q<u.lines;Q++)for(let ne=0;ne<u.inputChannels.length;ne++){let ve=0;switch(u.inputChannels[ne].pixelType){case 1:te[0]=D,te[1]=te[0]+u.columns,D=te[1]+u.columns;for(let se=0;se<u.columns;++se){let Se=E[te[0]++]<<8|E[te[1]++];ve+=Se,re.setUint16(ae,ve,!0),ae+=2}break;case 2:te[0]=D,te[1]=te[0]+u.columns,te[2]=te[1]+u.columns,D=te[2]+u.columns;for(let se=0;se<u.columns;++se){let Se=E[te[0]++]<<24|E[te[1]++]<<16|E[te[2]++]<<8;ve+=Se,re.setUint32(ae,ve,!0),ae+=4}break}}return re}function it(u){let _=u.array,E=u.offset.value,U=u.columns,Y=u.lines,re=u.inputChannels,D=u.totalBytes,ae=Oe.compression==="B44A_COMPRESSION",te=new Uint8Array(Y*U*D),Q=new Uint16Array(16),ne=0;for(let ve=0;ve<re.length;ve++){let se=re[ve],Se=se.pixelType*2,Fe=Math.ceil(U/se.xSampling),Me=Math.ceil(Y/se.ySampling),we=se.xSampling===1&&se.ySampling===1;if(se.pixelType!==1){for(let tt=0;tt<Me;tt++)if(we){let ct=tt*U*D+ne*U;for(let He=0;He<Fe*Se;He++)te[ct+He]=_[E++]}else E+=Fe*Se;ne+=Se;continue}let We=Math.ceil(Fe/4),lt=Math.ceil(Me/4);for(let tt=0;tt<lt;tt++)for(let ct=0;ct<We;ct++){if(ae&&_[E+2]>=52){let He=_[E]<<8|_[E+1],Ie=He&32768?He&32767:~He&65535;Q.fill(Ie),E+=3}else{let He=_[E]<<8|_[E+1],Ie=_[E+2]>>2,ke=32<<Ie,M=He+((_[E+2]<<4|_[E+3]>>4)&63)*(1<<Ie)-ke&65535,N=M+((_[E+3]<<2|_[E+4]>>6)&63)*(1<<Ie)-ke&65535,k=N+(_[E+4]&63)*(1<<Ie)-ke&65535,z=He+(_[E+5]>>2&63)*(1<<Ie)-ke&65535,W=M+((_[E+5]<<4|_[E+6]>>4)&63)*(1<<Ie)-ke&65535,ue=N+((_[E+6]<<2|_[E+7]>>6)&63)*(1<<Ie)-ke&65535,ge=k+(_[E+7]&63)*(1<<Ie)-ke&65535,xe=z+(_[E+8]>>2&63)*(1<<Ie)-ke&65535,Le=W+((_[E+8]<<4|_[E+9]>>4)&63)*(1<<Ie)-ke&65535,Xe=ue+((_[E+9]<<2|_[E+10]>>6)&63)*(1<<Ie)-ke&65535,Je=ge+(_[E+10]&63)*(1<<Ie)-ke&65535,ht=xe+(_[E+11]>>2&63)*(1<<Ie)-ke&65535,Be=Le+((_[E+11]<<4|_[E+12]>>4)&63)*(1<<Ie)-ke&65535,dt=Xe+((_[E+12]<<2|_[E+13]>>6)&63)*(1<<Ie)-ke&65535,Pt=Je+(_[E+13]&63)*(1<<Ie)-ke&65535,Mt=[He,z,xe,ht,M,W,Le,Be,N,ue,Xe,dt,k,ge,Je,Pt];for(let gt=0;gt<16;gt++)Q[gt]=Mt[gt]&32768?Mt[gt]&32767:~Mt[gt]&65535;E+=14}if(se.pLinear){if(r===null){r=new Uint16Array(65536);for(let He=0;He<65536;He++)if((He&31744)===31744||He>32768)r[He]=0;else{let Ie=Ae.fromHalfFloat(He);r[He]=Ie<=0?0:Ae.toHalfFloat(8*Math.log(Ie))}}for(let He=0;He<16;He++)Q[He]=r[Q[He]]}for(let He=0;He<4;He++){let Ie=tt*4+He;if(!(Ie>=Me))for(let ke=0;ke<4;ke++){let M=ct*4+ke;if(M>=Fe)continue;let N=Q[He*4+ke];for(let k=0;k<se.ySampling;k++){let z=Ie*se.ySampling+k;if(!(z>=Y))for(let W=0;W<se.xSampling;W++){let ue=M*se.xSampling+W;if(ue>=U)continue;let ge=z*U*D+ne*U+ue*2;te[ge]=N&255,te[ge+1]=N>>8&255}}}}}ne+=2}return new DataView(te.buffer)}function ut(u){let _=u.viewer,E={value:u.offset.value},U=new Uint8Array(u.columns*u.lines*(u.inputChannels.length*u.type*2)),Y={version:pt(_,E),unknownUncompressedSize:pt(_,E),unknownCompressedSize:pt(_,E),acCompressedSize:pt(_,E),dcCompressedSize:pt(_,E),rleCompressedSize:pt(_,E),rleUncompressedSize:pt(_,E),rleRawSize:pt(_,E),totalAcUncompressedCount:pt(_,E),totalDcUncompressedCount:pt(_,E),acCompression:pt(_,E)};if(Y.version<2)throw new Error("THREE.EXRLoader: "+Oe.compression+" version "+Y.version+" is unsupported");let re=new Array,D=qt(_,E)-2;for(;D>0;){let Me=je(_.buffer,E),we=yt(_,E),We=we>>2&3,lt=(we>>4)-1,tt=new Int8Array([lt])[0],ct=yt(_,E);re.push({name:Me,index:tt,type:ct,compression:We}),D-=Me.length+3}let ae=Oe.channels,te=new Array(u.inputChannels.length);for(let Me=0;Me<u.inputChannels.length;++Me){let we=te[Me]={},We=ae[Me];we.name=We.name,we.compression=0,we.decoded=!1,we.type=We.pixelType,we.pLinear=We.pLinear,we.width=u.columns,we.height=u.lines}let Q={idx:new Array(3)};for(let Me=0;Me<u.inputChannels.length;++Me){let we=te[Me],We=we.name.lastIndexOf("."),lt=We>=0?we.name.substring(We+1):we.name;for(let tt=0;tt<re.length;++tt){let ct=re[tt];lt===ct.name&&we.type===ct.type&&(we.compression=ct.compression,ct.index>=0&&(Q.idx[ct.index]=Me),we.offset=Me)}}let ne,ve,se;if(Y.acCompressedSize>0)switch(Y.acCompression){case 0:ne=new Uint16Array(Y.totalAcUncompressedCount),I(u.array,_,E,Y.acCompressedSize,ne,Y.totalAcUncompressedCount);break;case 1:let Me=u.array.slice(E.value,E.value+Y.totalAcUncompressedCount),we=va(Me);ne=new Uint16Array(we.buffer),E.value+=Y.totalAcUncompressedCount;break}if(Y.dcCompressedSize>0){let Me={array:u.array,offset:E,size:Y.dcCompressedSize};ve=new Uint16Array(Ge(Me).buffer),E.value+=Y.dcCompressedSize}if(Y.rleRawSize>0){let Me=u.array.slice(E.value,E.value+Y.rleCompressedSize),we=va(Me);se=H(we.buffer),E.value+=Y.rleCompressedSize}let Se=0,Fe=new Array(te.length);for(let Me=0;Me<Fe.length;++Me)Fe[Me]=new Array;for(let Me=0;Me<u.lines;++Me)for(let we=0;we<te.length;++we)Fe[we].push(Se),Se+=te[we].width*u.type*2;Q.idx[0]!==void 0&&te[Q.idx[0]]&&Z(Q,Fe,te,ne,ve,U);for(let Me=0;Me<te.length;++Me){let we=te[Me];if(!we.decoded)switch(we.compression){case 2:let We=0,lt=0;for(let tt=0;tt<u.lines;++tt){let ct=Fe[Me][We];for(let He=0;He<we.width;++He){for(let Ie=0;Ie<2*we.type;++Ie)U[ct++]=se[lt+Ie*we.width*we.height];lt++}We++}break;case 1:J(Me,Fe,te,ne,ve,U);break;default:throw new Error("THREE.EXRLoader: unsupported channel compression")}}return new DataView(U.buffer)}function je(u,_){let E=new Uint8Array(u),U=0;for(;E[_.value+U]!=0;)U+=1;let Y=new TextDecoder().decode(E.slice(_.value,_.value+U));return _.value=_.value+U+1,Y}function Ut(u,_,E){let U=new TextDecoder().decode(new Uint8Array(u).slice(_.value,_.value+E));return _.value=_.value+E,U}function Xt(u,_){let E=ft(u,_),U=xt(u,_);return[E,U]}function zt(u,_){let E=xt(u,_),U=xt(u,_);return[E,U]}function ft(u,_){let E=u.getInt32(_.value,!0);return _.value=_.value+4,E}function xt(u,_){let E=u.getUint32(_.value,!0);return _.value=_.value+4,E}function ar(u,_){let E=u[_.value];return _.value=_.value+1,E}function yt(u,_){let E=u.getUint8(_.value);return _.value=_.value+1,E}let pt=function(u,_){let E=Number(u.getBigInt64(_.value,!0));return _.value+=8,E};function Tt(u,_){let E=u.getFloat32(_.value,!0);return _.value+=4,E}function jt(u,_){return Ae.toHalfFloat(Tt(u,_))}function qt(u,_){let E=u.getUint16(_.value,!0);return _.value+=2,E}function V(u,_){return Ae.fromHalfFloat(qt(u,_))}function hr(u,_,E,U){let Y=E.value,re=[];for(;E.value<Y+U-1;){let D=je(_,E),ae=ft(u,E),te=yt(u,E);E.value+=3;let Q=ft(u,E),ne=ft(u,E);re.push({name:D,pixelType:ae,pLinear:te,xSampling:Q,ySampling:ne})}return E.value+=1,re}function Et(u,_){let E=Tt(u,_),U=Tt(u,_),Y=Tt(u,_),re=Tt(u,_),D=Tt(u,_),ae=Tt(u,_),te=Tt(u,_),Q=Tt(u,_);return{redX:E,redY:U,greenX:Y,greenY:re,blueX:D,blueY:ae,whiteX:te,whiteY:Q}}function Ot(u,_){let E=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],U=yt(u,_);return E[U]}function Te(u,_){let E=ft(u,_),U=ft(u,_),Y=ft(u,_),re=ft(u,_);return{xMin:E,yMin:U,xMax:Y,yMax:re}}function wt(u,_){let E=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],U=yt(u,_);return E[U]}function $e(u,_){let E=["ENVMAP_LATLONG","ENVMAP_CUBE"],U=yt(u,_);return E[U]}function rt(u,_){let E=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],U=["ROUND_DOWN","ROUND_UP"],Y=xt(u,_),re=xt(u,_),D=yt(u,_);return{xSize:Y,ySize:re,levelMode:E[D&15],roundingMode:U[D>>4]}}function Vt(u,_){let E=Tt(u,_),U=Tt(u,_);return[E,U]}function R(u,_){let E=Tt(u,_),U=Tt(u,_),Y=Tt(u,_);return[E,U,Y]}function y(u,_,E,U,Y){if(U==="string"||U==="stringvector"||U==="iccProfile")return Ut(_,E,Y);if(U==="chlist")return hr(u,_,E,Y);if(U==="chromaticities")return Et(u,E);if(U==="compression")return Ot(u,E);if(U==="box2i")return Te(u,E);if(U==="envmap")return $e(u,E);if(U==="tiledesc")return rt(u,E);if(U==="lineOrder")return wt(u,E);if(U==="float")return Tt(u,E);if(U==="v2f")return Vt(u,E);if(U==="v3f")return R(u,E);if(U==="int")return ft(u,E);if(U==="rational")return Xt(u,E);if(U==="timecode")return zt(u,E);if(U==="preview"||U==="deepImageState"||U==="idmanifest")return E.value+=Y,"skipped";E.value+=Y}function q(u,_){let E=Math.log2(u);return _=="ROUND_DOWN"?Math.floor(E):Math.ceil(E)}function ce(u,_,E){let U=0;switch(u.levelMode){case"ONE_LEVEL":U=1;break;case"MIPMAP_LEVELS":U=q(Math.max(_,E),u.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return U}function ee(u,_,E,U){let Y=new Array(u);for(let re=0;re<u;re++){let D=1<<re,ae=_/D|0;U=="ROUND_UP"&&ae*D<_&&(ae+=1);let te=Math.max(ae,1);Y[re]=(te+E-1)/E|0}return Y}function be(){let u=this,_=u.offset,E={value:0};for(let U=0;U<u.tileCount;U++){let Y=ft(u.viewer,_),re=ft(u.viewer,_);_.value+=8,u.size=xt(u.viewer,_);let D=Y*u.blockWidth,ae=re*u.blockHeight;u.columns=D+u.blockWidth>u.width?u.width-D:u.blockWidth,u.lines=ae+u.blockHeight>u.height?u.height-ae:u.blockHeight;let te=u.columns*u.totalBytes,Q=u.size<u.lines*te?u.uncompress(u):me(u);_.value+=u.size;for(let ne=0;ne<u.lines;ne++){let ve=ne*u.columns*u.totalBytes;for(let se=0;se<u.inputChannels.length;se++){let Se=Oe.channels[se].name,Fe=u.channelByteOffsets[Se]*u.columns,Me=u.decodeChannels[Se];if(Me===void 0)continue;E.value=ve+Fe;let we=(u.height-(1+ae+ne))*u.outLineWidth;for(let We=0;We<u.columns;We++){let lt=we+(We+D)*u.outputChannels+Me;u.byteArray[lt]=u.getter(Q,E)}}}}}function Ee(){let u=this,_=u.offset,E={value:0};for(let U=0;U<u.height/u.blockHeight;U++){let Y=ft(u.viewer,_)-Oe.dataWindow.yMin;u.size=xt(u.viewer,_),u.lines=Y+u.blockHeight>u.height?u.height-Y:u.blockHeight;let re=u.columns*u.totalBytes,D=u.size<u.lines*re?u.uncompress(u):me(u);_.value+=u.size;for(let ae=0;ae<u.lines;ae++){let te=Y+ae,Q=ae*re,ne=(u.height-1-te)*u.outLineWidth;for(let ve=0;ve<u.inputChannels.length;ve++){let se=Oe.channels[ve].name,Se=u.channelByteOffsets[se]*u.columns,Fe=u.decodeChannels[se];if(Fe!==void 0){E.value=Q+Se;for(let Me=0;Me<u.columns;Me++){let we=ne+Me*u.outputChannels+Fe;u.byteArray[we]=u.getter(D,E)}}}}}}function F(){let u=this,_=u.chunkOffsets,E={value:0};for(let U=0;U<_.length;U++){let Y={value:_[U]};Y.value+=4;let re=ft(u.viewer,Y)-Oe.dataWindow.yMin;u.size=xt(u.viewer,Y),u.lines=re+u.blockHeight>u.height?u.height-re:u.blockHeight;let D=u.columns*u.totalBytes,ae=u.size<u.lines*D,te=u.offset;u.offset=Y;let Q=ae?u.uncompress(u):me(u);u.offset=te;for(let ne=0;ne<u.lines;ne++){let ve=re+ne,se=ne*D,Se=(u.height-1-ve)*u.outLineWidth;for(let Fe=0;Fe<u.inputChannels.length;Fe++){let Me=Oe.channels[Fe].name,we=u.channelByteOffsets[Me]*u.columns,We=u.decodeChannels[Me];if(We!==void 0){E.value=se+we;for(let lt=0;lt<u.columns;lt++){let tt=Se+lt*u.outputChannels+We;u.byteArray[tt]=u.getter(Q,E)}}}}}}function de(u,_,E,U){if(E===0)return null;let Y=u.slice(_,_+E);switch(U){case"NO_COMPRESSION":return new DataView(Y.buffer,Y.byteOffset,Y.byteLength);case"RLE_COMPRESSION":{let re=new Uint8Array(H(Y.buffer.slice(Y.byteOffset,Y.byteOffset+Y.byteLength))),D=new Uint8Array(re.length);return O(re),j(re,D),new DataView(D.buffer)}case"ZIPS_COMPRESSION":{let re=va(Y),D=new Uint8Array(re.length);return O(re),j(re,D),new DataView(D.buffer)}default:throw new Error("THREE.EXRLoader: "+U+" is unsupported for deep data")}}function Pe(){let u=this,_=u.chunkOffsets,E=u.width,U=u.height,Y=u.deepChannels,re=Oe.compression,D=u.multiPart,ae=u.decodeChannels,te=u.outputChannels,Q=u.byteArray instanceof Uint16Array,ne=-1;for(let ve=0;ve<Y.length;ve++)if(Y[ve].name==="A"){ne=ve;break}for(let ve=0;ve<_.length;ve++){let se={value:_[ve]};D&&(se.value+=4);let Se=ft(u.viewer,se)-Oe.dataWindow.yMin,Fe=pt(u.viewer,se),Me=pt(u.viewer,se);pt(u.viewer,se);let we=de(u.array,se.value,Fe,re);if(se.value+=Fe,we===null)continue;let We=new Uint32Array(E);for(let ke=0;ke<E;ke++)We[ke]=we.getUint32(ke*4,!0);let lt=We[E-1];if(lt===0){se.value+=Me;continue}let tt=de(u.array,se.value,Me,re),ct=[],He=0;for(let ke=0;ke<Y.length;ke++)ct.push(He),He+=lt*Y[ke].bytesPerSample;let Ie=(U-1-Se)*u.outLineWidth;for(let ke=0;ke<E;ke++){let M=ke===0?0:We[ke-1],N=We[ke]-M;if(N===0)continue;let k=new Float32Array(te),z=0;for(let ue=0;ue<N;ue++){let ge=M+ue,xe=1-z;if(xe<=0)break;let Le=1;if(ne>=0){let Xe=Y[ne].bytesPerSample,Je=ct[ne]+ge*Xe;Le=Xe===2?Ae.fromHalfFloat(tt.getUint16(Je,!0)):tt.getFloat32(Je,!0)}for(let Xe=0;Xe<Y.length;Xe++){let Je=Y[Xe],ht=ae[Je.name];if(ht===void 0)continue;let Be=Je.bytesPerSample,dt=ct[Xe]+ge*Be,Pt=Be===2?Ae.fromHalfFloat(tt.getUint16(dt,!0)):tt.getFloat32(dt,!0);k[ht]+=Pt*xe}z+=Le*xe}ae.A!==void 0&&(k[ae.A]=z);let W=Ie+ke*te;for(let ue=0;ue<te;ue++)u.byteArray[W+ue]=Q?Ae.toHalfFloat(k[ue]):k[ue]}}}function Ye(u,_,E){let U={},Y=!1;for(;;){let re=je(_,E);if(re==="")break;Y=!0;let D=je(_,E),ae=xt(u,E),te=y(u,_,E,D,ae);te===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${D}'.`):U[re]=te}return Y?U:null}function L(u,_,E){if(u.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");let U=u.getUint8(4),Y=u.getUint8(5),re={singleTile:!!(Y&2),longName:!!(Y&4),deepFormat:!!(Y&8),multiPart:!!(Y&16)};E.value=8;let D=[];if(re.multiPart){for(;;){let ae=Ye(u,_,E);if(ae===null)break;ae.version=U,ae.spec=re,D.push(ae)}if(D.length===0)throw new Error("THREE.EXRLoader: No valid part headers found.")}else{let ae=Ye(u,_,E);ae.version=U,ae.spec=re,D.push(ae)}return D}function fe(u,_,E,U,Y,re){let D={size:0,viewer:_,array:E,offset:U,width:u.dataWindow.xMax-u.dataWindow.xMin+1,height:u.dataWindow.yMax-u.dataWindow.yMin+1,inputChannels:u.channels,channelByteOffsets:{},shouldExpand:!1,yCbCr:!1,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:Ar};switch(u.compression){case"NO_COMPRESSION":D.blockHeight=1,D.uncompress=me;break;case"RLE_COMPRESSION":D.blockHeight=1,D.uncompress=Ne;break;case"ZIPS_COMPRESSION":D.blockHeight=1,D.uncompress=Ge;break;case"ZIP_COMPRESSION":D.blockHeight=16,D.uncompress=Ge;break;case"PIZ_COMPRESSION":D.blockHeight=32,D.uncompress=qe;break;case"PXR24_COMPRESSION":D.blockHeight=16,D.uncompress=ye;break;case"B44_COMPRESSION":case"B44A_COMPRESSION":D.blockHeight=32,D.uncompress=it;break;case"DWAA_COMPRESSION":D.blockHeight=32,D.uncompress=ut;break;case"DWAB_COMPRESSION":D.blockHeight=256,D.uncompress=ut;break;default:throw new Error("THREE.EXRLoader: "+u.compression+" is unsupported")}let ae={};for(let se of u.channels)switch(se.name){case"BY":case"RY":case"Y":case"R":case"G":case"B":case"A":ae[se.name]=!0,D.type=se.pixelType}let te=!1,Q=!1;if(ae.Y&&ae.RY&&ae.BY)D.outputChannels=4,D.yCbCr=!0;else if(ae.R&&ae.G&&ae.B)D.outputChannels=4;else if(ae.Y)D.outputChannels=1;else throw new Error("THREE.EXRLoader: file contains unsupported data channels.");switch(D.outputChannels){case 4:re==Yt?(te=!ae.A,D.format=Yt,D.colorSpace=Ar,D.outputChannels=4,D.decodeChannels={R:0,G:1,B:2,A:3}):re==vr?(D.format=vr,D.colorSpace=Ar,D.outputChannels=2,D.decodeChannels={R:0,G:1}):re==Yi?(D.format=Yi,D.colorSpace=Ar,D.outputChannels=1,D.decodeChannels={R:0}):Q=!0;break;case 1:re==Yt?(te=!0,D.format=Yt,D.colorSpace=Ar,D.outputChannels=4,D.shouldExpand=!0,D.decodeChannels={Y:0}):re==vr?(D.format=vr,D.colorSpace=Ar,D.outputChannels=2,D.shouldExpand=!0,D.decodeChannels={Y:0}):re==Yi?(D.format=Yi,D.colorSpace=Ar,D.outputChannels=1,D.decodeChannels={Y:0}):Q=!0;break;default:Q=!0}if(Q)throw new Error("THREE.EXRLoader: invalid output format for specified file.");if(D.yCbCr&&(D.format=Yt,D.outputChannels=4,D.decodeChannels={Y:0,RY:1,BY:2},te=!0),D.type==1)switch(Y){case ir:D.getter=V;break;case Wt:D.getter=qt;break}else if(D.type==2)switch(Y){case ir:D.getter=Tt;break;case Wt:D.getter=jt}else throw new Error("THREE.EXRLoader: unsupported pixelType "+D.type+" for "+u.compression+".");D.columns=D.width;let ne=D.width*D.height*D.outputChannels;switch(Y){case ir:D.byteArray=new Float32Array(ne),te&&D.byteArray.fill(1,0,ne);break;case Wt:D.byteArray=new Uint16Array(ne),te&&D.byteArray.fill(15360,0,ne);break;default:console.error("THREE.EXRLoader: unsupported type: ",Y);break}let ve=0;for(let se of u.channels)D.decodeChannels[se.name]!==void 0&&(D.channelByteOffsets[se.name]=ve),ve+=se.pixelType*2;if(D.totalBytes=ve,D.outLineWidth=D.width*D.outputChannels,u.spec.deepFormat){D.deepChannels=[];let se=0;for(let Se of u.channels){let Fe=Se.pixelType===0?4:Se.pixelType*2;D.deepChannels.push({name:Se.name,pixelType:Se.pixelType,bytesPerSample:Fe}),se+=Fe}D.deepBytesPerSample=se,D.chunkOffsets=u._chunkOffsets,D.multiPart=u.spec.multiPart,D.decode=Pe.bind(D)}else if(u.spec.singleTile){D.blockHeight=u.tiles.ySize,D.blockWidth=u.tiles.xSize;let se=ce(u.tiles,D.width,D.height),Se=ee(se,D.width,u.tiles.xSize,u.tiles.roundingMode),Fe=ee(se,D.height,u.tiles.ySize,u.tiles.roundingMode);D.tileCount=Se[0]*Fe[0];for(let Me=0;Me<se;Me++)for(let we=0;we<Fe[Me];we++)for(let We=0;We<Se[Me];We++)pt(_,U);D.decode=be.bind(D)}else if(u.spec.multiPart)D.blockWidth=D.width,D.chunkOffsets=u._chunkOffsets,D.decode=F.bind(D);else{D.blockWidth=D.width;let se=Math.ceil(D.height/D.blockHeight);for(let Se=0;Se<se;Se++)pt(_,U);D.decode=Ee.bind(D)}return D}let le={value:0},_e=new DataView(e),De=new Uint8Array(e),Re=L(_e,e,le),he=Math.max(0,Math.min(this.part,Re.length-1)),Oe=Re[he];if(Oe.spec.multiPart||Oe.spec.deepFormat)for(let u=0;u<Re.length;u++){let _=Re[u].chunkCount;if(u===he){Oe._chunkOffsets=[];for(let E=0;E<_;E++)Oe._chunkOffsets.push(pt(_e,le))}else for(let E=0;E<_;E++)pt(_e,le)}let Qe=fe(Oe,_e,De,le,this.type,this.outputFormat);if(Qe.decode(),Qe.shouldExpand){let u=Qe.byteArray;if(this.outputFormat==Yt)for(let _=0;_<u.length;_+=4)u[_+2]=u[_+1]=u[_];else if(this.outputFormat==vr)for(let _=0;_<u.length;_+=2)u[_+1]=u[_]}if(Qe.yCbCr){let u=Qe.byteArray,_=Qe.width*Qe.height;if(this.type===Wt)for(let E=0;E<_;E++){let U=E*4,Y=Ae.fromHalfFloat(u[U]),re=Ae.fromHalfFloat(u[U+1]),D=Ae.fromHalfFloat(u[U+2]),ae=(1+re)*Y,te=(1+D)*Y,Q=(Y-ae*.2126-te*.0722)/.7152;u[U]=Ae.toHalfFloat(Math.max(0,ae)),u[U+1]=Ae.toHalfFloat(Math.max(0,Q)),u[U+2]=Ae.toHalfFloat(Math.max(0,te))}else for(let E=0;E<_;E++){let U=E*4,Y=u[U],re=u[U+1],D=u[U+2],ae=(1+re)*Y,te=(1+D)*Y;u[U]=Math.max(0,ae),u[U+1]=Math.max(0,(Y-ae*.2126-te*.0722)/.7152),u[U+2]=Math.max(0,te)}}return{header:Oe,width:Qe.width,height:Qe.height,data:Qe.byteArray,format:Qe.format,colorSpace:Qe.colorSpace,type:this.type,minFilter:Bt,magFilter:Bt,generateMipmaps:!1,flipY:!1}}setDataType(e){return this.type=e,this}setOutputFormat(e){return this.outputFormat=e,this}setPart(e){return this.part=e,this}},pv=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},fv=new Co(-1,1,1,-1,0,1),mv=class extends lr{constructor(){super(),this.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ct([0,2,0,0,2,0],2))}},gv=new mv,vv=class{constructor(e){this._mesh=new sr(gv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ys={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},_v={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new nt(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},gu=class go extends pv{constructor(t,r=1,i,a){super(),this.strength=r,this.radius=i,this.threshold=a,this.resolution=t!==void 0?new Ue(t.x,t.y):new Ue(256,256),this.clearColor=new nt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new pr(n,s,{type:Wt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let p=new pr(n,s,{type:Wt,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+c,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let d=new pr(n,s,{type:Wt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),n=Math.round(n/2),s=Math.round(s/2)}let l=_v;this.highPassUniforms=po.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Nr({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ue(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=r,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=po.clone(ys.uniforms),this.blendMaterial=new Nr({uniforms:this.copyUniforms,vertexShader:ys.vertexShader,fragmentShader:ys.fragmentShader,premultipliedAlpha:!0,blending:An,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new nt,this._oldClearAlpha=1,this._basic=new Dn,this._fsQuad=new vv(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,r){let i=Math.round(t/2),a=Math.round(r/2);this.renderTargetBright.setSize(i,a);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(i,a),this.renderTargetsVertical[n].setSize(i,a),this.separableBlurMaterials[n].uniforms.invSize.value=new Ue(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(t,r,i,a,n){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let s=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),n&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let l=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[o].uniforms.direction.value=go.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[o]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=go.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[o]),t.clear(),this._fsQuad.render(t),l=this.renderTargetsVertical[o];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=s}_getSeparableBlurMaterial(t){let r=[],i=t/3;for(let s=0;s<t;s++)r.push(.39894*Math.exp(-.5*s*s/(i*i))/i);let a=[],n=[];for(let s=1;s<t;s+=2){let l=r[s],o=s+1<t?r[s+1]:0,h=l+o;a.push((s*l+(s+1)*o)/h),n.push(h)}return new Nr({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ue(.5,.5)},direction:{value:new Ue(.5,.5)},centerWeight:{value:r[0]},gaussianOffsets:{value:a},gaussianWeights:{value:n}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Nr({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};gu.BlurDirectionX=new Ue(1,0);gu.BlurDirectionY=new Ue(0,1);var Cr=5.6;var xv=new Ud;function Mv(e,t=1,r=1,i=8){let a=(s,l)=>{let o=xv.load(`assets/3d/${e}_${s}.webp`);return o.wrapS=o.wrapT=Rn,o.repeat.set(t,r),o.anisotropy=i,l&&(o.colorSpace=nr),o};return{normalMap:a("nor")}}var Sv=()=>new dv().loadAsync("assets/3d/sunset.exr").then(e=>(e.mapping=Sa,e));var Zl=e=>Z0(e.map(t=>t.index?t.toNonIndexed():t)),_t=(e,t,r,i,a=0,n=0,s=0)=>(a&&e.rotateX(a),n&&e.rotateY(n),s&&e.rotateZ(s),e.translate(t,r,i)),tr=(e,t,r,i=.02)=>new K0(e,t,r,4,Math.min(i,e*.49,t*.49,r*.49)),br=(e,t,r,i=32)=>new jc(e,t,r,i);function Jr(e,{n:t=3.4,seg:r=36,sub:i=7,side:a=new B(1,0,0)}={}){let n=(x,S)=>[x[0],x[1],x[2],x[3]*S,x[4]*S],s=[];for(let x=0;x<e.length-1;x++)for(let S=0;S<i;S++){let v=S/i,m=e[Math.max(0,x-1)],w=e[x],A=e[x+1],T=e[Math.min(e.length-1,x+2)];s.push(w.map((P,C)=>.5*(2*w[C]+(A[C]-m[C])*v+(2*m[C]-5*w[C]+4*A[C]-T[C])*v*v+(3*w[C]-m[C]-3*A[C]+T[C])*v*v*v)))}s.push(e.at(-1)),s.unshift(n(s[0],.01),n(s[0],.8)),s.push(n(s.at(-1),.8),n(s.at(-1),.01));let l=[],o=[],h=[],c=new B(0,1,0);s.forEach(([x,S,v,m,w],A)=>{for(let T=0;T<=r;T++){let P=T/r*Math.PI*2-Math.PI/2,C=Math.cos(P),f=Math.sin(P),b=Math.sign(C)*Math.abs(C)**(2/t)*m/2,I=Math.sign(f)*Math.abs(f)**(2/t)*w/2;l.push(x+a.x*b+c.x*I,S+I,v+a.z*b),o.push(T/r*2,A/s.length*2)}});for(let x=0;x<s.length-1;x++)for(let S=0;S<r;S++){let v=x*(r+1)+S,m=v+r+1;h.push(v,m,v+1,m,m+1,v+1)}let p=()=>{let x=new lr;return x.setAttribute("position",new Ct(l,3)),x.setAttribute("uv",new Ct(o,2)),x.setIndex(h),x.computeVertexNormals(),x},d=p(),g=Math.floor(s.length/2)*(r+1)+Math.floor(r/2);if(d.attributes.normal.getY(g)<0){for(let x=0;x<h.length;x+=3)[h[x],h[x+1]]=[h[x+1],h[x]];d=p()}return d}function yv(e,t,r,i,a,n){let s=new B(t[0]-e[0],0,t[2]-e[2]).normalize(),l=e.map((o,h)=>(o+t[h])/2);return Jr([[...e,r,i],[...l,(r+a)*.47,(i+n)*.48],[...t,a,n]],{side:new B(-s.z,0,s.x),seg:24,sub:5})}function Tv(){let e=[],t=[],r=[],i=new nt(921101),a=new nt(15759900);for(let l=0;l<=26;l++){let o=l/26,h=.045+o*(.6-.045),c=.034+.115*Math.sin(Math.min(1,o*1.9)*Math.PI/2)**1.6*(1-.6*o**2.2),p=o>.96?.55:1,d=.36-.24*o,g=o>.915?a:i;for(let x of[1,-1])for(let S=0;S<=5;S++){let v=S/5-.5,m=v*c*p-.012*o*o,w=x*.0045*(1-3.2*v*v)*(1-.5*o);e.push(h,w*Math.cos(d)+m*Math.sin(d)+o*o*.022,m*Math.cos(d)-w*Math.sin(d)),g.toArray(t,t.length)}}let n=12;for(let l=0;l<26;l++)for(let o=0;o<2;o++)for(let h=0;h<5;h++){let c=l*n+o*6+h,p=c+n;o?r.push(c,p,c+1,p,p+1,c+1):r.push(c,c+1,p,p,c+1,p+1)}let s=new lr;return s.setAttribute("position",new Ct(e,3)),s.setAttribute("color",new Ct(t,3)),s.setIndex(r),s.computeVertexNormals(),s}var Jl=(e,t)=>{let r=document.createElement("canvas");r.width=r.height=e,t(r.getContext("2d"),e);let i=new Wc(r);return i.colorSpace=nr,i.anisotropy=8,i};function Ev(){let e=new Zi,t=Mv("asphalt_02",2,2),r=new ji({color:8749691,roughness:.62,metalness:.12,normalMap:t.normalMap,normalScale:new Ue(.09,.09)}),i=new ji({color:8223347,roughness:.55,metalness:.15,normalMap:t.normalMap,normalScale:new Ue(.07,.07)}),a=new ji({color:1710358,roughness:.5,metalness:.25,normalMap:t.normalMap,normalScale:new Ue(.08,.08)}),n=new ji({color:3356474,roughness:.3,metalness:.85}),s=new pd({color:329226,roughness:.04,metalness:.2,clearcoat:1,iridescence:.9,iridescenceIOR:1.6,envMapIntensity:1.6}),l=[],o=[],h=[],c=[],p=[];l.push(Jr([[0,.08,-.6,.36,.14],[0,.085,-.52,.5,.2],[0,.085,-.34,.58,.24],[0,.075,-.12,.5,.25],[0,.075,.1,.56,.25],[0,.07,.3,.54,.23],[0,.06,.52,.4,.19],[0,.055,.6,.3,.13]],{n:3,seg:64,sub:9})),l.push(Jr([[0,.118,-.7,.3,.07],[0,.125,-.64,.36,.13],[0,.125,-.5,.42,.2],[0,.125,-.25,.4,.23],[0,.122,.05,.34,.235],[0,.115,.32,.3,.22],[0,.09,.56,.27,.15]],{n:2.9,seg:56,sub:9})),o.push(Jr([[0,-.07,-.5,.5,.15],[0,-.075,-.36,.6,.19],[0,-.065,-.1,.5,.17],[0,-.05,.3,.42,.16],[0,-.03,.55,.3,.12]],{n:3.4,seg:48})),h.push(_t(tr(.36,.24,.2,.04),0,0,-.55));for(let A=0;A<9;A++)h.push(_t(tr(.011,.17,.05,.004),-.1+A*.025,0,-.66));for(let A=0;A<9;A++)c.push(_t(tr(.004,.16,.004,.001),-.1+A*.025,0,-.687));for(let A of[-1,1]){l.push(Jr([[A*.235,.062,-.715,.19,.12],[A*.238,.066,-.68,.235,.165],[A*.24,.075,-.56,.25,.2],[A*.235,.085,-.36,.24,.2],[A*.2,.09,-.14,.18,.16]],{n:2.7,seg:44,sub:8})),h.push(_t(br(.058,.058,.03,40).scale(1,1,1.08),A*.296,.068,-.704,Math.PI/2,A*-.42),_t(tr(.088,.078,.03,.03),A*.188,.056,-.708)),c.push(_t(new gs(.05,.0045,10,40),A*.302,.068,-.722,0,A*-.42)),p.push(_t(new dn(.036,28,18).scale(1,1,.5),A*.302,.068,-.716,0,A*-.42),_t(tr(.07,.06,.012,.024),A*.188,.056,-.72)),h.push(_t(Jr([[0,0,-.09,.05,.05],[0,0,-.04,.11,.05],[0,0,.05,.12,.05],[0,0,.1,.08,.05]],{n:3,seg:28}),A*.2,.163,.25,0,0,A*-.32));for(let T=0;T<4;T++)c.push(_t(tr(.09,.006,.008,.002),A*.203,.187,.2+T*.03,0,A*.5,A*-.32));l.push(_t(new dn(.13,36,22).scale(1,.72,1.15),A*.265,.085,.3)),h.push(_t(tr(.12,.05,.16,.02),A*.27,.03,.12)),o.push(_t(tr(.045,.13,.05,.015),A*.25,-.2,-.42))}h.push(Jr([[0,-.1,-.62,.44,.12],[0,-.11,-.5,.5,.2],[0,-.1,-.38,.46,.16]],{n:3.5,seg:40}));for(let A of[-1,1])h.push(_t(br(.092,.092,.07,44),A*.235,-.165,-.7,0,0,Math.PI/2),_t(br(.07,.09,.03,44),A*.284,-.165,-.7,0,0,A*-Math.PI/2),_t(tr(.07,.17,.2,.03),A*.235,-.13,-.6),_t(br(.05,.05,.09,28),A*.18,-.165,-.7,0,0,Math.PI/2));h.push(Jr([[-.23,-.2,-.66,.08,.1],[-.12,-.275,-.65,.1,.07],[0,-.3,-.65,.12,.07],[.12,-.275,-.65,.1,.07],[.23,-.2,-.66,.08,.1]],{side:new B(0,0,1),seg:24}),_t(br(.075,.06,.09,40),0,-.325,-.67)),h.push(_t(tr(.31,.25,.2,.065),0,-.15,-.75),_t(tr(.225,.205,.05,.05),.022,-.15,-.85)),c.push(_t(tr(.19,.17,.012,.04),.022,-.15,-.871)),h.push(_t(tr(.18,.16,.014,.038),.022,-.15,-.874)),h.push(_t(br(.068,.074,.022,56),.022,-.143,-.882,Math.PI/2)),c.push(_t(new gs(.066,.0035,10,56),.022,-.143,-.893));for(let A=0;A<3;A++)c.push(_t(new gs(.057-A*.008,.002,8,48),.022,-.143,-.892));p.push(_t(new dn(.046,40,24).scale(1,1,.45),.022,-.143,-.884));let d=[],g=Tv(),x=Jl(256,(A,T)=>{for(let P=0;P<2;P++){let C=(f,b,I,G)=>{let O=A.createConicGradient(P*Math.PI,T/2,T/2);O.addColorStop(0,`rgba(${I},0)`),O.addColorStop(.3,`rgba(${I},${G*.18})`),O.addColorStop(.5,`rgba(${I},${G})`),O.addColorStop(.5001,`rgba(${I},0)`),A.fillStyle=O,A.beginPath(),A.arc(T/2,T/2,b,0,7),A.arc(T/2,T/2,f,0,7,!0),A.fill()};C(12,114,"26,28,31",.5),C(114,124,"240,122,28",.75)}}),S=new Xc(.62,56).rotateX(-Math.PI/2),v=new Dn({map:x,transparent:!0,opacity:.32,side:Pr,depthWrite:!1,forceSinglePass:!0}),m=new ji({vertexColors:!0,roughness:.42,metalness:.1,side:Pr}),w=Jl(64,A=>{let T=A.createRadialGradient(32,32,0,32,32,32);T.addColorStop(0,"rgba(255,255,255,1)"),T.addColorStop(.2,"rgba(255,255,255,.4)"),T.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=T,A.fillRect(0,0,64,64)});for(let A of[!0,!1])for(let T of[-1,1]){let P=A?[T*.24,-.045,-.36]:[T*.27,.075,.26],C=A?[T*1,-.045,-.6]:[T*.82,.12,.8],[f,b,I]=C;o.push(yv(P,C,.15,.135,.095,.09)),A&&h.push(_t(br(.012,.012,.02,16),T*.36,P[1]+.066,-.395)),o.push(_t(br(.082,.074,.1,36),f,b+.005,I)),h.push(_t(br(.078,.082,.075,40),f,b+.095,I),_t(br(.05,.074,.02,40),f,b+.142,I));for(let oe=0;oe<18;oe++){let X=oe/18*Math.PI*2;c.push(_t(tr(.007,.05,.012,.003),f+Math.cos(X)*.079,b+.095,I+Math.sin(X)*.079,0,-X))}A&&o.push(Jr([[f-T*.01,b-.02,I,.12,.1],[f+T*.1,b-.045,I,.1,.12],[f+T*.115,b-.14,I+.01,.06,.12],[f+T*.09,b-.29,I+.02,.045,.1]],{n:5,seg:24}));let G=new Zi;G.position.set(f,b+.165,I),G.rotation.y=A?T*.75:T*-.45,G.userData.dir=A?T:-T;for(let oe of[0,1]){let X=new sr(g,m);X.rotation.y=oe*Math.PI,X.castShadow=!0,G.add(X)}G.add(new sr(S,v),new sr(Zl([_t(tr(.2,.028,.06,.01),0,0,0),_t(br(.024,.028,.03,24),0,.008,0)]),a)),G.userData.dir<0&&(G.scale.z=-1),e.add(G),d.push(G);let O=new nt(A?16726566:5767066),j=f-T*.02,H=b-.055,Z=new sr(new dn(.014,12,8),new Dn({color:O.clone().multiplyScalar(4)}));Z.position.set(j,H,I+(A?-.05:.05));let J=new Hc(new Ph({map:w,color:O,blending:An,transparent:!0,depthWrite:!1}));J.scale.setScalar(.2),J.position.copy(Z.position).z+=A?-.03:.03,e.add(Z,J)}for(let[A,T]of[[l,r],[o,i],[h,a],[c,n],[p,s]]){let P=new sr(Zl(A),T);P.castShadow=P.receiveShadow=!0,e.add(P)}return e.userData.spin=A=>{for(let T of d)T.rotation.y+=T.userData.dir*A*19},e}var{lerp:Kl,clamp:jv,smoothstep:bv,damp:Ts}=xh,vu=matchMedia("(max-width:760px),(pointer:coarse)").matches,wv,Av=()=>wv??=Sv();function Rv(e,t,r,i,a,n){let s=Math.min(devicePixelRatio,a),l=0,o=0,h=()=>{let p=e.clientWidth,d=e.clientHeight;!p||!d||(t.setPixelRatio(s),t.setSize(p,d,!1),r.aspect=p/d,r.updateProjectionMatrix(),n?.(p*s,d*s))},c=p=>{let d=(p-l)/1e3,g=Math.min(d,.1);l=p,d>.027&&d<.4?o++:o=Math.max(0,o-1),o>(vu?12:30)&&s>.65&&(s=Math.max(.65,s*.82),o=0,h()),document.querySelector("dialog[open]")||i(g,p/1e3)};new ResizeObserver(h).observe(e),h(),new IntersectionObserver(([p])=>{l=performance.now(),t.setAnimationLoop(p.isIntersecting?c:null)}).observe(e)}function Cv(e){let t=new Y0({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"});t.toneMapping=vo;let r=new Lc,i=new Rr(32,1,.1,50);i.position.z=9,Av().then(p=>{r.environment=p,r.environmentIntensity=.95,r.environmentRotation.y=2.2}),t.shadowMap.enabled=!0;let a=new Od(16767400,3.6);a.position.set(4,6,4),a.castShadow=!0,a.shadow.mapSize.setScalar(1024),a.shadow.radius=4,a.shadow.normalBias=.02;let n=Ev();r.add(a,a.target,n),n.rotation.order="ZXY";let s={x:0,y:0},l=e.parentElement;l.addEventListener("pointermove",p=>{let d=l.getBoundingClientRect();s.x=(p.clientX-d.left)/d.width*2-1,s.y=(p.clientY-d.top)/d.height*2-1});let o=0,h=0,c=0;Rv(e,t,i,(p,d)=>{c=Ts(c,1,1.6,p),o=Ts(o,s.x,3,p),h=Ts(h,s.y,3,p);let g=Math.tan(xh.degToRad(16))*9,x=g*i.aspect,S=i.aspect>1.2,v=bv(scrollY,0,innerHeight*.42),m=S?1.4:.74;n.scale.setScalar(m);let w=e.getBoundingClientRect().top,A=2*g/e.clientHeight,T=g*(S?.34:.66),P=Kl(w+scrollY+(g-T)/A,innerHeight*.07,v);n.position.set(Kl(x*(S?.5:.2),-x-m*1.7,v)+o*.35+(1-c)*5,g-(P-w)*A-h*.2+Math.sin(d*1.4)*.07+(1-c)*2,0),a.target.position.copy(n.position),a.position.copy(n.position).add(new B(4,6,4));let C=Math.sin(Math.min(1,v*1.15)*Math.PI);n.rotation.set(.38+h*.12+Math.sin(d*1.1)*.02,Math.PI-.4-o*.45-v*.75,-o*.12+Math.sin(d*.9)*.03+(1-c)*.4+C*.32),n.userData.spin(p),t.render(r,i)},vu?1.4:2)}var _u=e=>e.map(t=>new B(...t)),qv=_u([[-1.4,1.9,108],[-.6,1.4,78],[.8,1.6,50],[2.5,3,29],[14,5.2,13],[20,7.5,-3],[13,9,12],[2.5,6.2,16],[0,Cr,7],[0,Cr,-.5],[0,Cr,-9],[.5,Cr+.1,-19],[0,Cr+.3,-34.5]]),Yv=_u([[0,4.4,80],[0,4.2,40],[0,4.8,0],[0,5.2,-6],[0,5.2,-6],[0,5.2,-8],[0,5.4,-6],[0,Cr,-5],[0,Cr,-12],[0,Cr,-20],[0,Cr+.2,-30],[0,Cr+.6,-40],[-2.6,Cr+.9,-50]]);function Zv(){Cv(document.getElementById("hero-drone"))}export{Zv as start};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.4
  *)
*/
