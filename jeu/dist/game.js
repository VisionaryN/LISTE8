(()=>{var Ep=Object.defineProperty;var Tp=(i,t)=>{for(var e in t)Ep(i,e,{get:t[e],enumerable:!0})};var as="170";var Ap=0,Du=1,Rp=2;var Ea=1,Ph=2,gi=3,Ln=0,Ge=1,ke=2,Xe=0,Us=1,jo=2,Uu=3,Nu=4,Ih=5,Fn=100,Cp=101,Pp=102,Ip=103,Lp=104,Js=200,Dp=201,Up=202,Np=203,oc=204,ac=205,Ta=206,Bp=207,Aa=208,Fp=209,Op=210,zp=211,Hp=212,Vp=213,kp=214,lc=0,cc=1,hc=2,Os=3,uc=4,fc=5,dc=6,pc=7,Zf=0,Gp=1,Wp=2,Pi=0,Lh=1,Dh=2,Uh=3,Wr=4,Xp=5,Nh=6,Bh=7;var Jf=300,zs=301,Hs=302,Cr=303,mc=304,Ra=306,Dn=1e3,ts=1001,gc=1002,Ye=1003,Yp=1004;var go=1005;var zn=1006,El=1007;var es=1008;var Kn=1009,jf=1010,Kf=1011,Pr=1012,Fh=1013,Ii=1014,Hn=1015,en=1016,Oh=1017,zh=1018,Li=1020,Qf=35902,$f=1021,td=1022,gn=1023,ed=1024,nd=1025,Ns=1026,Di=1027,Hh=1028,Ca=1029,id=1030,Vh=1031;var kh=1033,Xo=33776,Yo=33777,qo=33778,Zo=33779,xc=35840,vc=35841,yc=35842,_c=35843,Mc=36196,Sc=37492,bc=37496,wc=37808,Ec=37809,Tc=37810,Ac=37811,Rc=37812,Cc=37813,Pc=37814,Ic=37815,Lc=37816,Dc=37817,Uc=37818,Nc=37819,Bc=37820,Fc=37821,Jo=36492,Oc=36494,zc=36495,sd=36283,Hc=36284,Vc=36285,kc=36286;var Ko=2300,Gc=2301,Tl=2302,Bu=2400,Fu=2401,Ou=2402;var qp=3200,Zp=3201;var Gh=0,Jp=1,On="",je="srgb",js="srgb-linear",Pa="linear",me="srgb";var gs=7680;var zu=519,jp=512,Kp=513,Qp=514,rd=515,$p=516,tm=517,em=518,nm=519,Hu=35044;var Vu="300 es",xi=2e3,Qo=2001,Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ku=1234567,wr=Math.PI/180,Ir=180/Math.PI;function ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function Ve(i,t,e){return Math.max(t,Math.min(e,i))}function Wh(i,t){return(i%t+t)%t}function im(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function sm(i,t,e){return i!==t?(e-i)/(t-i):0}function Er(i,t,e){return(1-e)*i+e*t}function rm(i,t,e,n){return Er(i,t,1-Math.exp(-e*n))}function om(i,t=1){return t-Math.abs(Wh(i,t*2)-t)}function am(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function lm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function cm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function hm(i,t){return i+Math.random()*(t-i)}function um(i){return i*(.5-Math.random())}function fm(i){i!==void 0&&(ku=i);let t=ku+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dm(i){return i*wr}function pm(i){return i*Ir}function mm(i){return(i&i-1)===0&&i!==0}function gm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Is(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var od={DEG2RAD:wr,RAD2DEG:Ir,generateUUID:ls,clamp:Ve,euclideanModulo:Wh,mapLinear:im,inverseLerp:sm,lerp:Er,damp:rm,pingpong:om,smoothstep:am,smootherstep:lm,randInt:cm,randFloat:hm,randFloatSpread:um,seededRandom:fm,degToRad:dm,radToDeg:pm,isPowerOfTwo:mm,ceilPowerOfTwo:gm,floorPowerOfTwo:xm,setQuaternionFromProperEuler:vm,normalize:fn,denormalize:Is},lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],y=s[4],_=s[7],A=s[2],T=s[5],E=s[8];return r[0]=o*v+a*x+l*A,r[3]=o*m+a*y+l*T,r[6]=o*p+a*_+l*E,r[1]=c*v+u*x+h*A,r[4]=c*m+u*y+h*T,r[7]=c*p+u*_+h*E,r[2]=f*v+d*x+g*A,r[5]=f*m+d*y+g*T,r[8]=f*p+d*_+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=e*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Al.makeScale(t,e)),this}rotate(t){return this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Al=new Kt;function ad(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ym(){let i=Lr("canvas");return i.style.display="block",i}var Gu={};function Sr(i){i in Gu||(Gu[i]=!0,console.warn(i))}function _m(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Mm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Sm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var re={enabled:!0,workingColorSpace:js,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===me&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===me&&(i.r=Bs(i.r),i.g=Bs(i.g),i.b=Bs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===On?Pa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wu=[.64,.33,.3,.6,.15,.06],Xu=[.2126,.7152,.0722],Yu=[.3127,.329],qu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re.define({[js]:{primaries:Wu,whitePoint:Yu,transfer:Pa,toXYZ:qu,fromXYZ:Zu,luminanceCoefficients:Xu,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:Wu,whitePoint:Yu,transfer:me,toXYZ:qu,fromXYZ:Zu,luminanceCoefficients:Xu,outputColorSpaceConfig:{drawingBufferColorSpace:je}}});var xs,Wc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xs===void 0&&(xs=Lr("canvas")),xs.width=t.width,xs.height=t.height;let n=xs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=xs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bm=0,$o=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rl(s[o].image)):r.push(Rl(s[o]))}else r=Rl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wm=0,Ke=class i extends Ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ts,s=ts,r=zn,o=es,a=gn,l=Kn,c=i.DEFAULT_ANISOTROPY,u=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=ls(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dn:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dn:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Jf;Ke.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,A=(p+1)/2,T=(u+f)/4,E=(h+v)/4,P=(g+m)/4;return y>_&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=E/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=E/r,s=P/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-v)/x,this.z=(f-u)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends Ui{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new $o(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},De=class extends Xc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ta=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yc=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*v,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let A=Math.sqrt(y),T=Math.atan2(A,p*x);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}let _=a*x;if(l=l*m+f*_,c=c*m+d*_,u=u*m+g*_,h=h*m+v*_,m===1-a){let A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-a*d,t[e+2]=c*g+u*d+a*f-l*h,t[e+3]=u*g-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ju.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cl.copy(this).projectOnVector(t),this.sub(Cl)}reflect(t){return this.sub(Cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new L,Ju=new vn,ve=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mr),vo.subVectors(this.max,mr),vs.subVectors(t.a,mr),ys.subVectors(t.b,mr),_s.subVectors(t.c,mr),wi.subVectors(ys,vs),Ei.subVectors(_s,ys),Wi.subVectors(vs,_s);let e=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-Wi.z,Wi.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,Wi.z,0,-Wi.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-Wi.y,Wi.x,0];return!Pl(e,vs,ys,_s,vo)||(e=[1,0,0,0,1,0,0,0,1],!Pl(e,vs,ys,_s,vo))?!1:(yo.crossVectors(wi,Ei),e=[yo.x,yo.y,yo.z],Pl(e,vs,ys,_s,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ui=[new L,new L,new L,new L,new L,new L,new L,new L],Zn=new L,xo=new ve,vs=new L,ys=new L,_s=new L,wi=new L,Ei=new L,Wi=new L,mr=new L,vo=new L,yo=new L,Xi=new L;function Pl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xi.fromArray(i,r);let a=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),u=n.dot(Xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Em=new ve,gr=new L,Il=new L,xn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Em.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(Il)),this.expandByPoint(gr.copy(t.center).sub(Il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new L,Ll=new L,_o=new L,Ti=new L,Dl=new L,Mo=new L,Ul=new L,Vs=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ll.copy(t).add(e).multiplyScalar(.5),_o.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(Ll);let r=t.distanceTo(e)*.5,o=-this.direction.dot(_o),a=Ti.dot(this.direction),l=-Ti.dot(_o),c=Ti.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ll).addScaledVector(_o,f),d}intersectSphere(t,e){fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){Dl.subVectors(e,t),Mo.subVectors(n,t),Ul.crossVectors(Dl,Mo);let o=this.direction.dot(Ul),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,t);let l=a*this.direction.dot(Mo.crossVectors(Ti,Mo));if(l<0)return null;let c=a*this.direction.dot(Dl.cross(Ti));if(c<0||l+c>o)return null;let u=-a*Ti.dot(Ul);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,d,g,v,m)}set(t,e,n,s,r,o,a,l,c,u,h,f,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,g=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,g=c*u,v=c*h;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,g=c*u,v=c*h;e[0]=f-v*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,g=a*u,v=a*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=v-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-v*h}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tm,t,Am)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Ai.crossVectors(n,Pn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Ai.crossVectors(n,Pn)),Ai.normalize(),So.crossVectors(Pn,Ai),s[0]=Ai.x,s[4]=So.x,s[8]=Pn.x,s[1]=Ai.y,s[5]=So.y,s[9]=Pn.y,s[2]=Ai.z,s[6]=So.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],y=n[7],_=n[11],A=n[15],T=s[0],E=s[4],P=s[8],b=s[12],S=s[1],C=s[5],D=s[9],F=s[13],V=s[2],W=s[6],G=s[10],K=s[14],J=s[3],st=s[7],xt=s[11],St=s[15];return r[0]=o*T+a*S+l*V+c*J,r[4]=o*E+a*C+l*W+c*st,r[8]=o*P+a*D+l*G+c*xt,r[12]=o*b+a*F+l*K+c*St,r[1]=u*T+h*S+f*V+d*J,r[5]=u*E+h*C+f*W+d*st,r[9]=u*P+h*D+f*G+d*xt,r[13]=u*b+h*F+f*K+d*St,r[2]=g*T+v*S+m*V+p*J,r[6]=g*E+v*C+m*W+p*st,r[10]=g*P+v*D+m*G+p*xt,r[14]=g*b+v*F+m*K+p*St,r[3]=x*T+y*S+_*V+A*J,r[7]=x*E+y*C+_*W+A*st,r[11]=x*P+y*D+_*G+A*xt,r[15]=x*b+y*F+_*K+A*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*d-n*l*d)+v*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+m*(+e*c*h-e*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*f+s*o*h-n*o*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=h*m*c-v*f*c+v*l*d-a*m*d-h*l*p+a*f*p,y=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,_=u*v*c-g*h*c+g*a*d-o*v*d-u*a*p+o*h*p,A=g*h*l-u*v*l-g*a*f+o*v*f+u*a*m-o*h*m,T=e*x+n*y+s*_+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=x*E,t[1]=(v*f*r-h*m*r-v*s*d+n*m*d+h*s*p-n*f*p)*E,t[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*E,t[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*d-n*l*d)*E,t[4]=y*E,t[5]=(u*m*r-g*f*r+g*s*d-e*m*d-u*s*p+e*f*p)*E,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*E,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*d+e*l*d)*E,t[8]=_*E,t[9]=(g*h*r-u*v*r-g*n*d+e*v*d+u*n*p-e*h*p)*E,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*p+e*a*p)*E,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*d-e*a*d)*E,t[12]=A*E,t[13]=(u*v*s-g*h*s+g*n*f-e*v*f-u*n*m+e*h*m)*E,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*m-e*a*m)*E,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,v=o*u,m=o*h,p=a*h,x=l*c,y=l*u,_=l*h,A=n.x,T=n.y,E=n.z;return s[0]=(1-(v+p))*A,s[1]=(d+_)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+y)*E,s[9]=(m-x)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);let c=1/r,u=1/o,h=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,e.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=xi){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===xi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Qo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=xi){let l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(o-r),f=(e+t)*c,d=(n+s)*u,g,v;if(a===xi)g=(o+r)*h,v=-2*h;else if(a===Qo)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new L,Jn=new Wt,Tm=new L(0,0,0),Am=new L(1,1,1),Ai=new L,So=new L,Pn=new L,ju=new Wt,Ku=new vn,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ju,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rm=0,Qu=new L,Ss=new vn,di=new Wt,bo=new L,xr=new L,Cm=new L,Pm=new vn,$u=new L(1,0,0),tf=new L(0,1,0),ef=new L(0,0,1),nf={type:"added"},Im={type:"removed"},bs={type:"childadded",child:null},Nl={type:"childremoved",child:null},yn=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Un,n=new vn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Kt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis($u,t)}rotateY(t){return this.rotateOnAxis(tf,t)}rotateZ(t){return this.rotateOnAxis(ef,t)}translateOnAxis(t,e){return Qu.copy(t).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($u,t)}translateY(t){return this.translateOnAxis(tf,t)}translateZ(t){return this.translateOnAxis(ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bo.copy(t):bo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(xr,bo,this.up):di.lookAt(bo,xr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(di),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nf),bs.child=t,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Im),Nl.child=t,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nf),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,Cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Pm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};yn.DEFAULT_UP=new L(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new L,pi=new L,Bl=new L,mi=new L,ws=new L,Es=new L,sf=new L,Fl=new L,Ol=new L,zl=new L,Hl=new Re,Vl=new Re,kl=new Re,mn=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),pi.subVectors(n,e),Bl.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(pi),l=jn.dot(Bl),c=pi.dot(pi),u=pi.dot(Bl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Hl.setScalar(0),Vl.setScalar(0),kl.setScalar(0),Hl.fromBufferAttribute(t,e),Vl.fromBufferAttribute(t,n),kl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Hl,r.x),o.addScaledVector(Vl,r.y),o.addScaledVector(kl,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),pi.subVectors(t,e),jn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),jn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,n),Es.subVectors(r,n),Fl.subVectors(t,n);let l=ws.dot(Fl),c=Es.dot(Fl);if(l<=0&&c<=0)return e.copy(n);Ol.subVectors(t,s);let u=ws.dot(Ol),h=Es.dot(Ol);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(ws,o);zl.subVectors(t,r);let d=ws.dot(zl),g=Es.dot(zl);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Es,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return sf.subVectors(r,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(sf,a);let p=1/(m+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(ws,o).addScaledVector(Es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=Wh(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Gl(o,r,t+1/3),this.g=Gl(o,r,t),this.b=Gl(o,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=ld[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return re.fromWorkingColorSpace(cn.copy(this),t),Math.round(Ve(cn.r*255,0,255))*65536+Math.round(Ve(cn.g*255,0,255))*256+Math.round(Ve(cn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=je){re.fromWorkingColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(wo);let n=Er(Ri.h,wo.h,e),s=Er(Ri.s,wo.s,e),r=Er(Ri.l,wo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Bt;Bt.NAMES=ld;var Lm=0,Ni=class extends Ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=ls(),this.name="",this.blending=Us,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=ac,this.blendEquation=Fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==Ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oc&&(n.blendSrc=this.blendSrc),this.blendDst!==ac&&(n.blendDst=this.blendDst),this.blendEquation!==Fn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ri=class extends Ni{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new L,Eo=new lt,fe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hu,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Is(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Is(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Is(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Is(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hu&&(t.usage=this.usage),t}};var ea=class extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var na=class extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dm=0,Bn=new Wt,Wl=new yn,Ts=new L,In=new ve,vr=new ve,Je=new L,be=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?na:ea)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ve);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(In.min,vr.min),In.expandByPoint(Je),Je.addVectors(In.max,vr.max),In.expandByPoint(Je)):(In.expandByPoint(vr.min),In.expandByPoint(vr.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Je.fromBufferAttribute(a,c),l&&(Ts.fromBufferAttribute(t,c),Je.add(Ts)),s=Math.max(s,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new L,l[P]=new L;let c=new L,u=new L,h=new L,f=new lt,d=new lt,g=new lt,v=new L,m=new L;function p(P,b,S){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(C),a[P].add(v),a[b].add(v),a[S].add(v),l[P].add(m),l[b].add(m),l[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,b=x.length;P<b;++P){let S=x[P],C=S.start,D=S.count;for(let F=C,V=C+D;F<V;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new L,_=new L,A=new L,T=new L;function E(P){A.fromBufferAttribute(s,P),T.copy(A);let b=a[P];y.copy(b),y.sub(A.multiplyScalar(A.dot(b))).normalize(),_.crossVectors(T,b);let C=_.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,C)}for(let P=0,b=x.length;P<b;++P){let S=x[P],C=S.start,D=S.count;for(let F=C,V=C+D;F<V;F+=3)E(t.getX(F+0)),E(t.getX(F+1)),E(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new fe(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rf=new Wt,Yi=new Vs,To=new xn,of=new L,Ao=new L,Ro=new L,Co=new L,Xl=new L,Po=new L,af=new L,Io=new L,Pt=class extends yn{constructor(t=new be,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Xl.fromBufferAttribute(h,t),o?Po.addScaledVector(Xl,u):Po.addScaledVector(Xl.sub(e),u))}e.add(Po)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(To.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(To,of)===null||Yi.origin.distanceToSquared(of)>(t.far-t.near)**2))&&(rf.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(rf),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,A=y;_<A;_+=3){let T=a.getX(_),E=a.getX(_+1),P=a.getX(_+2);s=Lo(this,p,t,n,c,u,h,T,E,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=Lo(this,o,t,n,c,u,h,x,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,A=y;_<A;_+=3){let T=_,E=_+1,P=_+2;s=Lo(this,p,t,n,c,u,h,T,E,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=m,y=m+1,_=m+2;s=Lo(this,o,t,n,c,u,h,x,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Um(i,t,e,n,s,r,o,a){let l;if(t.side===Ge?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ln,a),l===null)return null;Io.copy(a),Io.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Io);return c<e.near||c>e.far?null:{distance:c,point:Io.clone(),object:i}}function Lo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ao),i.getVertexPosition(l,Ro),i.getVertexPosition(c,Co);let u=Um(i,t,e,n,Ao,Ro,Co,af);if(u){let h=new L;mn.getBarycoord(af,Ao,Ro,Co,h),s&&(u.uv=mn.getInterpolatedAttribute(s,a,l,c,h,new lt)),r&&(u.uv1=mn.getInterpolatedAttribute(r,a,l,c,h,new lt)),o&&(u.normal=mn.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};mn.getNormal(Ao,Ro,Co,f.normal),u.face=f,u.barycoord=h}return u}var Ue=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2));function g(v,m,p,x,y,_,A,T,E,P,b){let S=_/E,C=A/P,D=_/2,F=A/2,V=T/2,W=E+1,G=P+1,K=0,J=0,st=new L;for(let xt=0;xt<G;xt++){let St=xt*C-F;for(let Ut=0;Ut<W;Ut++){let Zt=Ut*S-D;st[v]=Zt*x,st[m]=St*y,st[p]=V,c.push(st.x,st.y,st.z),st[v]=0,st[m]=0,st[p]=T>0?1:-1,u.push(st.x,st.y,st.z),h.push(Ut/E),h.push(1-xt/P),K+=1}}for(let xt=0;xt<P;xt++)for(let St=0;St<E;St++){let Ut=f+St+W*xt,Zt=f+St+W*(xt+1),ct=f+(St+1)+W*(xt+1),vt=f+(St+1)+W*xt;l.push(Ut,Zt,vt),l.push(Zt,ct,vt),J+=6}a.addGroup(d,J,b),d+=J,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=ks(i[e]);for(let s in n)t[s]=n[s]}return t}function Nm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Ne={clone:ks,merge:dn},Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,le=class extends Ni{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=Fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=Nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ia=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new L,lf=new lt,cf=new lt,tn=class extends ia{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,lf,cf),e.subVectors(cf,lf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},As=-90,Rs=1,qc=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(As,Rs,t,e);s.layers=this.layers,this.add(s);let r=new tn(As,Rs,t,e);r.layers=this.layers,this.add(r);let o=new tn(As,Rs,t,e);o.layers=this.layers,this.add(o);let a=new tn(As,Rs,t,e);a.layers=this.layers,this.add(a);let l=new tn(As,Rs,t,e);l.layers=this.layers,this.add(l);let c=new tn(As,Rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},sa=class extends Ke{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zc=class extends De{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),r=new le({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Xe});r.uniforms.tEquirect.value=e;let o=new Pt(s,r),a=e.minFilter;return e.minFilter===es&&(e.minFilter=zn),new qc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Yl=new L,Om=new L,zm=new Kt,pn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yl.subVectors(n,e).cross(Om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Yl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zm.getNormalMatrix(t),s=this.coplanarPoint(Yl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new xn,Do=new L,Gs=class{constructor(t=new pn,e=new pn,n=new pn,s=new pn,r=new pn,o=new pn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],x=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,m-d,_-p).normalize(),n[1].setComponents(l+r,f+c,m+d,_+p).normalize(),n[2].setComponents(l+o,f+u,m+g,_+x).normalize(),n[3].setComponents(l-o,f-u,m-g,_-x).normalize(),n[4].setComponents(l-a,f-h,m-v,_-y).normalize(),e===xi)n[5].setComponents(l+a,f+h,m+v,_+y).normalize();else if(e===Qo)n[5].setComponents(a,h,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Do.x=s.normal.x>0?t.max.x:t.min.x,Do.y=s.normal.y>0?t.max.y:t.min.y,Do.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hm(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let v=h[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ie=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let x=p*f-o;for(let y=0;y<c;y++){let _=y*h-r;g.push(_,-x,0),v.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let y=x+c*p,_=x+c*(p+1),A=x+1+c*(p+1),T=x+1+c*p;d.push(y,_,T),d.push(_,A,T)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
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
#endif`,Gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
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
#endif`,jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t0=`#ifdef USE_IRIDESCENCE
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
#endif`,e0=`#ifdef USE_BUMPMAP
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,h0=`#define PI 3.141592653589793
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
} // validated`,u0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",v0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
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
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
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
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O0=`PhysicalMaterial material;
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
#endif`,z0=`struct PhysicalMaterial {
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
}`,H0=`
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j0=`#if defined( USE_POINTS_UV )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eg=`float getShadowMask() {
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`#define DISTANCE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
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
}`,$g=`uniform vec3 diffuse;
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
}`,t1=`#include <common>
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
}`,e1=`uniform vec3 diffuse;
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define LAMBERT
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
}`,s1=`#define MATCAP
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
}`,r1=`#define MATCAP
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
}`,o1=`#define NORMAL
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
}`,a1=`#define NORMAL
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
}`,l1=`#define PHONG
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
}`,c1=`#define PHONG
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
}`,h1=`#define STANDARD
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
}`,u1=`#define STANDARD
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
}`,f1=`#define TOON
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
}`,d1=`#define TOON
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
}`,p1=`uniform float size;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,x1=`uniform vec3 color;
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
}`,v1=`uniform float rotation;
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
}`,y1=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Vm,alphahash_pars_fragment:km,alphamap_fragment:Gm,alphamap_pars_fragment:Wm,alphatest_fragment:Xm,alphatest_pars_fragment:Ym,aomap_fragment:qm,aomap_pars_fragment:Zm,batching_pars_vertex:Jm,batching_vertex:jm,begin_vertex:Km,beginnormal_vertex:Qm,bsdfs:$m,iridescence_fragment:t0,bumpmap_pars_fragment:e0,clipping_planes_fragment:n0,clipping_planes_pars_fragment:i0,clipping_planes_pars_vertex:s0,clipping_planes_vertex:r0,color_fragment:o0,color_pars_fragment:a0,color_pars_vertex:l0,color_vertex:c0,common:h0,cube_uv_reflection_fragment:u0,defaultnormal_vertex:f0,displacementmap_pars_vertex:d0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:g0,colorspace_fragment:x0,colorspace_pars_fragment:v0,envmap_fragment:y0,envmap_common_pars_fragment:_0,envmap_pars_fragment:M0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:D0,envmap_vertex:b0,fog_vertex:w0,fog_pars_vertex:E0,fog_fragment:T0,fog_pars_fragment:A0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:C0,lights_lambert_fragment:P0,lights_lambert_pars_fragment:I0,lights_pars_begin:L0,lights_toon_fragment:U0,lights_toon_pars_fragment:N0,lights_phong_fragment:B0,lights_phong_pars_fragment:F0,lights_physical_fragment:O0,lights_physical_pars_fragment:z0,lights_fragment_begin:H0,lights_fragment_maps:V0,lights_fragment_end:k0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:Y0,map_fragment:q0,map_pars_fragment:Z0,map_particle_fragment:J0,map_particle_pars_fragment:j0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:$0,morphcolor_vertex:tg,morphnormal_vertex:eg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:og,normal_pars_vertex:ag,normal_vertex:lg,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:fg,iridescence_pars_fragment:dg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:xg,dithering_fragment:vg,dithering_pars_fragment:yg,roughnessmap_fragment:_g,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:bg,shadowmap_vertex:wg,shadowmask_pars_fragment:Eg,skinbase_vertex:Tg,skinning_pars_vertex:Ag,skinning_vertex:Rg,skinnormal_vertex:Cg,specularmap_fragment:Pg,specularmap_pars_fragment:Ig,tonemapping_fragment:Lg,tonemapping_pars_fragment:Dg,transmission_fragment:Ug,transmission_pars_fragment:Ng,uv_pars_fragment:Bg,uv_pars_vertex:Fg,uv_vertex:Og,worldpos_vertex:zg,background_vert:Hg,background_frag:Vg,backgroundCube_vert:kg,backgroundCube_frag:Gg,cube_vert:Wg,cube_frag:Xg,depth_vert:Yg,depth_frag:qg,distanceRGBA_vert:Zg,distanceRGBA_frag:Jg,equirect_vert:jg,equirect_frag:Kg,linedashed_vert:Qg,linedashed_frag:$g,meshbasic_vert:t1,meshbasic_frag:e1,meshlambert_vert:n1,meshlambert_frag:i1,meshmatcap_vert:s1,meshmatcap_frag:r1,meshnormal_vert:o1,meshnormal_frag:a1,meshphong_vert:l1,meshphong_frag:c1,meshphysical_vert:h1,meshphysical_frag:u1,meshtoon_vert:f1,meshtoon_frag:d1,points_vert:p1,points_frag:m1,shadow_vert:g1,shadow_frag:x1,sprite_vert:v1,sprite_frag:y1},Rt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ii={basic:{uniforms:dn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:dn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:dn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:dn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:dn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:dn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:dn([Rt.points,Rt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:dn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:dn([Rt.common,Rt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:dn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:dn([Rt.sprite,Rt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:dn([Rt.common,Rt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:dn([Rt.lights,Rt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ii.physical={uniforms:dn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Uo={r:0,b:0,g:0},Zi=new Un,_1=new Wt;function M1(i,t,e,n,s,r,o){let a=new Bt(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1,_=g(x);_===null?p(a,l):_&&_.isColor&&(p(_,1),y=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,y){let _=g(y);_&&(_.isCubeTexture||_.mapping===Ra)?(u===void 0&&(u=new Pt(new Ue(1,1,1),new le({name:"BackgroundCubeMaterial",uniforms:ks(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Zi.copy(y.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_1.makeRotationFromEuler(Zi)),u.material.toneMapped=re.getTransfer(_.colorSpace)!==me,(h!==_||f!==_.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Pt(new Ie(2,2),new le({name:"BackgroundMaterial",uniforms:ks(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=re.getTransfer(_.colorSpace)!==me,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(Uo,cd(i)),n.buffers.color.setClear(Uo.r,Uo.g,Uo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:v,addToRenderList:m}}function S1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,C,D,F,V){let W=!1,G=h(F,D,C);r!==G&&(r=G,c(r.object)),W=d(S,F,D,V),W&&g(S,F,D,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(S,C,D,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,C,D){let F=D.wireframe===!0,V=n[S.id];V===void 0&&(V={},n[S.id]=V);let W=V[C.id];W===void 0&&(W={},V[C.id]=W);let G=W[F];return G===void 0&&(G=f(l()),W[F]=G),G}function f(S){let C=[],D=[],F=[];for(let V=0;V<e;V++)C[V]=0,D[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:F,object:S,attributes:{},index:null}}function d(S,C,D,F){let V=r.attributes,W=C.attributes,G=0,K=D.getAttributes();for(let J in K)if(K[J].location>=0){let xt=V[J],St=W[J];if(St===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(St=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(St=S.instanceColor)),xt===void 0||xt.attribute!==St||St&&xt.data!==St.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(S,C,D,F){let V={},W=C.attributes,G=0,K=D.getAttributes();for(let J in K)if(K[J].location>=0){let xt=W[J];xt===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(xt=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(xt=S.instanceColor));let St={};St.attribute=xt,xt&&xt.data&&(St.data=xt.data),V[J]=St,G++}r.attributes=V,r.attributesNum=G,r.index=F}function v(){let S=r.newAttributes;for(let C=0,D=S.length;C<D;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){let D=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;D[S]=1,F[S]===0&&(i.enableVertexAttribArray(S),F[S]=1),V[S]!==C&&(i.vertexAttribDivisor(S,C),V[S]=C)}function x(){let S=r.newAttributes,C=r.enabledAttributes;for(let D=0,F=C.length;D<F;D++)C[D]!==S[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function y(S,C,D,F,V,W,G){G===!0?i.vertexAttribIPointer(S,C,D,V,W):i.vertexAttribPointer(S,C,D,F,V,W)}function _(S,C,D,F){v();let V=F.attributes,W=D.getAttributes(),G=C.defaultAttributeValues;for(let K in W){let J=W[K];if(J.location>=0){let st=V[K];if(st===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(st=S.instanceColor)),st!==void 0){let xt=st.normalized,St=st.itemSize,Ut=t.get(st);if(Ut===void 0)continue;let Zt=Ut.buffer,ct=Ut.type,vt=Ut.bytesPerElement,Ct=ct===i.INT||ct===i.UNSIGNED_INT||st.gpuType===Fh;if(st.isInterleavedBufferAttribute){let yt=st.data,At=yt.stride,Ft=st.offset;if(yt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<J.locationSize;Ot++)p(J.location+Ot,yt.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ot=0;Ot<J.locationSize;Ot++)m(J.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let Ot=0;Ot<J.locationSize;Ot++)y(J.location+Ot,St/J.locationSize,ct,xt,At*vt,(Ft+St/J.locationSize*Ot)*vt,Ct)}else{if(st.isInstancedBufferAttribute){for(let yt=0;yt<J.locationSize;yt++)p(J.location+yt,st.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let yt=0;yt<J.locationSize;yt++)m(J.location+yt);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let yt=0;yt<J.locationSize;yt++)y(J.location+yt,St/J.locationSize,ct,xt,St*vt,St/J.locationSize*yt*vt,Ct)}}else if(G!==void 0){let xt=G[K];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(J.location,xt);break;case 3:i.vertexAttrib3fv(J.location,xt);break;case 4:i.vertexAttrib4fv(J.location,xt);break;default:i.vertexAttrib1fv(J.location,xt)}}}}x()}function A(){P();for(let S in n){let C=n[S];for(let D in C){let F=C[D];for(let V in F)u(F[V].object),delete F[V];delete C[D]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;let C=n[S.id];for(let D in C){let F=C[D];for(let V in F)u(F[V].object),delete F[V];delete C[D]}delete n[S.id]}function E(S){for(let C in n){let D=n[C];if(D[S.id]===void 0)continue;let F=D[S.id];for(let V in F)u(F[V].object),delete F[V];delete D[S.id]}}function P(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function b1(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function w1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==gn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let P=E===en&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Kn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Hn&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:A,maxSamples:T}}function E1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new pn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let x=r?0:n,y=x*4,_=p.clippingState||null;l.value=_,_=u(g,f,y,d);for(let A=0;A!==y;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==v;++y,_+=4)o.copy(h[y]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function T1(i){let t=new WeakMap;function e(o,a){return a===Cr?o.mapping=zs:a===mc&&(o.mapping=Hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cr||a===mc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Zc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ws=class extends ia{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ls=4,hf=[.125,.215,.35,.446,.526,.582],$i=20,ql=new Ws,uf=new Bt,Zl=null,Jl=0,jl=0,Kl=!1,Qi=(1+Math.sqrt(5))/2,Cs=1/Qi,ff=[new L(-Qi,Cs,0),new L(Qi,Cs,0),new L(-Cs,0,Qi),new L(Cs,0,Qi),new L(0,Qi,-Cs),new L(0,Qi,Cs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],is=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Zl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zl,Jl,jl),this._renderer.xr.enabled=Kl,t.scissorTest=!1,No(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===Hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:en,format:gn,colorSpace:js,depthBuffer:!1},s=df(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A1(r)),this._blurMaterial=R1(r,t,e)}return s}_compileMaterial(t){let e=new Pt(this._lodPlanes[0],t);this._renderer.compile(e,ql)}_sceneToCubeUV(t,e,n,s){let a=new tn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(uf),u.toneMapping=Pi,u.autoClear=!1;let d=new ri({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new Pt(new Ue,d),v=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(uf),v=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let y=this._cubeSize;No(s,x*y,p>2?y:0,y,y),u.setRenderTarget(s),v&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===zs||t.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;No(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ql)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ff[(s-r-1)%ff.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Pt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*$i-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):$i;m>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$i}`);let p=[],x=0;for(let E=0;E<$i;++E){let P=E/v,b=Math.exp(-P*P/2);p.push(b),E===0?x+=b:E<m&&(x+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[s],A=3*_*(s>y-Ls?s-y+Ls:0),T=4*(this._cubeSize-_);No(e,A,T,3*_,2*_),l.setRenderTarget(e),l.render(h,ql)}};function A1(i){let t=[],e=[],n=[],s=i,r=i-Ls+1+hf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ls?l=hf[o-i+Ls-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){let E=T%3*2/3-1,P=T>2?0:-1,b=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];x.set(b,v*g*T),y.set(f,m*g*T);let S=[T,T,T,T,T,T];_.set(S,p*g*T)}let A=new be;A.setAttribute("position",new fe(x,v)),A.setAttribute("uv",new fe(y,m)),A.setAttribute("faceIndex",new fe(_,p)),t.push(A),s>Ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function df(i,t,e){let n=new De(i,t,e);return n.texture.mapping=Ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function R1(i,t,e){let n=new Float32Array($i),s=new L(0,1,0);return new le({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Xe,depthTest:!1,depthWrite:!1})}function pf(){return new le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Xe,depthTest:!1,depthWrite:!1})}function mf(){return new le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xe,depthTest:!1,depthWrite:!1})}function Xh(){return`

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
	`}function C1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Cr||l===mc,u=l===zs||l===Hs;if(c||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new is(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new is(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function P1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function I1(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,g=h.attributes.position,v=0;if(d!==null){let x=d.array;v=d.version;for(let y=0,_=x.length;y<_;y+=3){let A=x[y+0],T=x[y+1],E=x[y+2];f.push(A,T,T,E,E,A)}}else if(g!==void 0){let x=g.array;v=g.version;for(let y=0,_=x.length/3-1;y<_;y+=3){let A=y+0,T=y+1,E=y+2;f.push(A,T,T,E,E,A)}}else return;let m=new(ad(f)?na:ea)(f,1);m.version=v;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function L1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function h(f,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*v[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function D1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U1(i,t,e){let n=new WeakMap,s=new Re;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let b=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*A*4*h),E=new ta(T,_,A,h);E.type=Hn,E.needsUpdate=!0;let P=y*4;for(let S=0;S<h;S++){let C=m[S],D=p[S],F=x[S],V=_*A*4*S;for(let W=0;W<C.count;W++){let G=W*P;d===!0&&(s.fromBufferAttribute(C,W),T[V+G+0]=s.x,T[V+G+1]=s.y,T[V+G+2]=s.z,T[V+G+3]=0),g===!0&&(s.fromBufferAttribute(D,W),T[V+G+4]=s.x,T[V+G+5]=s.y,T[V+G+6]=s.z,T[V+G+7]=0),v===!0&&(s.fromBufferAttribute(F,W),T[V+G+8]=s.x,T[V+G+9]=s.y,T[V+G+10]=s.z,T[V+G+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:E,size:new lt(_,A)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function N1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Xs=class extends Ke{constructor(t,e,n,s,r,o,a,l,c,u=Ns){if(u!==Ns&&u!==Di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ns&&(n=Ii),n===void 0&&u===Di&&(n=Li),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ye,this.minFilter=l!==void 0?l:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ud=new Ke,gf=new Xs(1,1),fd=new ta,dd=new Yc,pd=new sa,xf=[],vf=[],yf=new Float32Array(16),_f=new Float32Array(9),Mf=new Float32Array(4);function Ks(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ia(i,t){let e=vf[t];e===void 0&&(e=new Int32Array(t),vf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function H1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(qe(e,n))return;Mf.set(n),i.uniformMatrix2fv(this.addr,!1,Mf),Ze(e,n)}}function V1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(qe(e,n))return;_f.set(n),i.uniformMatrix3fv(this.addr,!1,_f),Ze(e,n)}}function k1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(qe(e,n))return;yf.set(n),i.uniformMatrix4fv(this.addr,!1,yf),Ze(e,n)}}function G1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function q1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function K1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gf.compareFunction=rd,r=gf):r=ud,e.setTexture2D(t||r,s)}function Q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dd,s)}function $1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||pd,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fd,s)}function ex(i){switch(i){case 5126:return B1;case 35664:return F1;case 35665:return O1;case 35666:return z1;case 35674:return H1;case 35675:return V1;case 35676:return k1;case 5124:case 35670:return G1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return Y1;case 5125:return q1;case 36294:return Z1;case 36295:return J1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return K1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return tx}}function nx(i,t){i.uniform1fv(this.addr,t)}function ix(i,t){let e=Ks(t,this.size,2);i.uniform2fv(this.addr,e)}function sx(i,t){let e=Ks(t,this.size,3);i.uniform3fv(this.addr,e)}function rx(i,t){let e=Ks(t,this.size,4);i.uniform4fv(this.addr,e)}function ox(i,t){let e=Ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ax(i,t){let e=Ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lx(i,t){let e=Ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cx(i,t){i.uniform1iv(this.addr,t)}function hx(i,t){i.uniform2iv(this.addr,t)}function ux(i,t){i.uniform3iv(this.addr,t)}function fx(i,t){i.uniform4iv(this.addr,t)}function dx(i,t){i.uniform1uiv(this.addr,t)}function px(i,t){i.uniform2uiv(this.addr,t)}function mx(i,t){i.uniform3uiv(this.addr,t)}function gx(i,t){i.uniform4uiv(this.addr,t)}function xx(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ud,r[o])}function vx(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||dd,r[o])}function yx(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||pd,r[o])}function _x(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||fd,r[o])}function Mx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return fx;case 5125:return dx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return _x}}var Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ex(e.type)}},jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mx(e.type)}},Kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ql=/(\w+)(\])?(\[|\.)?/g;function Sf(i,t){i.seq.push(t),i.map[t.id]=t}function Sx(i,t,e){let n=i.name,s=n.length;for(Ql.lastIndex=0;;){let r=Ql.exec(n),o=Ql.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sf(e,c===void 0?new Jc(a,i,t):new jc(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Kc(a),Sf(e,h)),e=h}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Sx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function bf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var bx=37297,wx=0;function Ex(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var wf=new Kt;function Tx(i){re._getMatrix(wf,re.workingColorSpace,i);let t=`mat3( ${wf.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Pa:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ef(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ex(i.getShaderSource(t),o)}else return s}function Ax(i,t){let e=Tx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Rx(i,t){let e;switch(t){case Lh:e="Linear";break;case Dh:e="Reinhard";break;case Uh:e="Cineon";break;case Wr:e="ACESFilmic";break;case Nh:e="AgX";break;case Bh:e="Neutral";break;case Xp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bo=new L;function Cx(){re.getLuminanceCoefficients(Bo);let i=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function Ix(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function br(i){return i!==""}function Tf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(Dx,Nx)}var Ux=new Map;function Nx(i,t){let e=te[t];if(e===void 0){let n=Ux.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qc(e)}var Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace(Bx,Fx)}function Fx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ox(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ea?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function zx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case Hs:t="ENVMAP_TYPE_CUBE";break;case Ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Hs:t="ENVMAP_MODE_REFRACTION";break}return t}function Vx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zf:t="ENVMAP_BLENDING_MULTIPLY";break;case Gp:t="ENVMAP_BLENDING_MIX";break;case Wp:t="ENVMAP_BLENDING_ADD";break}return t}function kx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Gx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ox(e),c=zx(e),u=Hx(e),h=Vx(e),f=kx(e),d=Px(e),g=Ix(r),v=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(br).join(`
`),p.length>0&&(p+=`
`)):(m=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),p=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?te.tonemapping_pars_fragment:"",e.toneMapping!==Pi?Rx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Ax("linearToOutputTexel",e.outputColorSpace),Cx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),o=Qc(o),o=Tf(o,e),o=Af(o,e),a=Qc(a),a=Tf(a,e),a=Af(a,e),o=Rf(o),a=Rf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+m+o,_=x+p+a,A=bf(s,s.VERTEX_SHADER,y),T=bf(s,s.FRAGMENT_SHADER,_);s.attachShader(v,A),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v).trim(),F=s.getShaderInfoLog(A).trim(),V=s.getShaderInfoLog(T).trim(),W=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,T);else{let K=Ef(s,A,"vertex"),J=Ef(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+K+`
`+J)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||V==="")&&(G=!1);G&&(C.diagnostics={runnable:W,programLog:D,vertexShader:{log:F,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(A),s.deleteShader(T),P=new Fs(s,v),b=Lx(s,v)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,bx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=T,this}var Wx=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new th(t),e.set(t,n)),n}},th=class{constructor(t){this.id=Wx++,this.code=t,this.usedTimes=0}};function Xx(i,t,e,n,s,r,o){let a=new Dr,l=new $c,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,C,D,F){let V=D.fog,W=F.geometry,G=b.isMeshStandardMaterial?D.environment:null,K=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),J=K&&K.mapping===Ra?K.image.height:null,st=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let xt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,St=xt!==void 0?xt.length:0,Ut=0;W.morphAttributes.position!==void 0&&(Ut=1),W.morphAttributes.normal!==void 0&&(Ut=2),W.morphAttributes.color!==void 0&&(Ut=3);let Zt,ct,vt,Ct;if(st){let Gt=ii[st];Zt=Gt.vertexShader,ct=Gt.fragmentShader}else Zt=b.vertexShader,ct=b.fragmentShader,l.update(b),vt=l.getVertexShaderID(b),Ct=l.getFragmentShaderID(b);let yt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Ft=F.isInstancedMesh===!0,Ot=F.isBatchedMesh===!0,$t=!!b.map,pt=!!b.matcap,Mt=!!K,k=!!b.aoMap,Nt=!!b.lightMap,gt=!!b.bumpMap,Lt=!!b.normalMap,wt=!!b.displacementMap,Yt=!!b.emissiveMap,It=!!b.metalnessMap,N=!!b.roughnessMap,R=b.anisotropy>0,$=b.clearcoat>0,ut=b.dispersion>0,M=b.iridescence>0,w=b.sheen>0,B=b.transmission>0,O=R&&!!b.anisotropyMap,U=$&&!!b.clearcoatMap,Y=$&&!!b.clearcoatNormalMap,H=$&&!!b.clearcoatRoughnessMap,q=M&&!!b.iridescenceMap,nt=M&&!!b.iridescenceThicknessMap,at=w&&!!b.sheenColorMap,tt=w&&!!b.sheenRoughnessMap,ft=!!b.specularMap,mt=!!b.specularColorMap,et=!!b.specularIntensityMap,z=B&&!!b.transmissionMap,it=B&&!!b.thicknessMap,X=!!b.gradientMap,Q=!!b.alphaMap,dt=b.alphaTest>0,ht=!!b.alphaHash,Tt=!!b.extensions,zt=Pi;b.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(zt=i.toneMapping);let qt={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:Zt,fragmentShader:ct,defines:b.defines,customVertexShaderID:vt,customFragmentShaderID:Ct,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ot,batchingColor:Ot&&F._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&F.instanceColor!==null,instancingMorph:Ft&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:js,alphaToCoverage:!!b.alphaToCoverage,map:$t,matcap:pt,envMap:Mt,envMapMode:Mt&&K.mapping,envMapCubeUVHeight:J,aoMap:k,lightMap:Nt,bumpMap:gt,normalMap:Lt,displacementMap:f&&wt,emissiveMap:Yt,normalMapObjectSpace:Lt&&b.normalMapType===Jp,normalMapTangentSpace:Lt&&b.normalMapType===Gh,metalnessMap:It,roughnessMap:N,anisotropy:R,anisotropyMap:O,clearcoat:$,clearcoatMap:U,clearcoatNormalMap:Y,clearcoatRoughnessMap:H,dispersion:ut,iridescence:M,iridescenceMap:q,iridescenceThicknessMap:nt,sheen:w,sheenColorMap:at,sheenRoughnessMap:tt,specularMap:ft,specularColorMap:mt,specularIntensityMap:et,transmission:B,transmissionMap:z,thicknessMap:it,gradientMap:X,opaque:b.transparent===!1&&b.blending===Us&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:dt,alphaHash:ht,combine:b.combine,mapUv:$t&&v(b.map.channel),aoMapUv:k&&v(b.aoMap.channel),lightMapUv:Nt&&v(b.lightMap.channel),bumpMapUv:gt&&v(b.bumpMap.channel),normalMapUv:Lt&&v(b.normalMap.channel),displacementMapUv:wt&&v(b.displacementMap.channel),emissiveMapUv:Yt&&v(b.emissiveMap.channel),metalnessMapUv:It&&v(b.metalnessMap.channel),roughnessMapUv:N&&v(b.roughnessMap.channel),anisotropyMapUv:O&&v(b.anisotropyMap.channel),clearcoatMapUv:U&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Y&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:at&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:tt&&v(b.sheenRoughnessMap.channel),specularMapUv:ft&&v(b.specularMap.channel),specularColorMapUv:mt&&v(b.specularColorMap.channel),specularIntensityMapUv:et&&v(b.specularIntensityMap.channel),transmissionMapUv:z&&v(b.transmissionMap.channel),thicknessMapUv:it&&v(b.thicknessMap.channel),alphaMapUv:Q&&v(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Lt||R),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&($t||Q),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:At,skinning:F.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Ut,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:$t&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===me,decodeVideoTextureEmissive:Yt&&b.emissiveMap.isVideoTexture===!0&&re.getTransfer(b.emissiveMap.colorSpace)===me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ke,flipSided:b.side===Ge,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Tt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&b.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)S.push(C),S.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(x(S,b),y(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function x(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let S=g[b.type],C;if(S){let D=ii[S];C=Ne.clone(D.uniforms)}else C=b.uniforms;return C}function A(b,S){let C;for(let D=0,F=u.length;D<F;D++){let V=u[D];if(V.cacheKey===S){C=V,++C.usedTimes;break}}return C===void 0&&(C=new Gx(i,S,b,r),u.push(C)),C}function T(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function E(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:P}}function Yx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Pf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function If(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function a(h,f,d,g,v,m){let p=o(h,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,f,d,g,v,m){let p=o(h,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||qx),n.length>1&&n.sort(f||Pf),s.length>1&&s.sort(f||Pf)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Zx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new If,i.set(n,[o])):s>=r.length?(o=new If,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Bt};break;case"SpotLight":e={position:new L,direction:new L,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Kx=0;function Qx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $x(i){let t=new Jx,e=jx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Wt,o=new Wt;function a(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,x=0,y=0,_=0,A=0,T=0,E=0;c.sort(Qx);for(let b=0,S=c.length;b<S;b++){let C=c[b],D=C.color,F=C.intensity,V=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=D.r*F,h+=D.g*F,f+=D.b*F;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],F);E++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,J=e.get(C);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=C.shadow.matrix,x++}n.directional[d]=G,d++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(D).multiplyScalar(F),G.distance=V,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[v]=G;let K=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,K.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[v]=K.matrix,C.castShadow){let J=e.get(C);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=W,_++}v++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(D).multiplyScalar(F),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=G,m++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let K=C.shadow,J=e.get(C);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,J.shadowCameraNear=K.camera.near,J.shadowCameraFar=K.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=G,g++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(F),G.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==y||P.numSpotShadows!==_||P.numSpotMaps!==A||P.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,P.directionalLength=d,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=y,P.numSpotShadows=_,P.numSpotMaps=A,P.numLightProbes=E,n.version=Kx++)}function l(c,u){let h=0,f=0,d=0,g=0,v=0,m=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Lf(i){let t=new $x(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function t2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Lf(i),t.set(s,[a])):r>=o.length?(a=new Lf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var eh=class extends Ni{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nh=class extends Ni{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},e2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n2=`uniform sampler2D shadow_pass;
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
}`;function i2(i,t,e){let n=new Gs,s=new lt,r=new lt,o=new Re,a=new eh({depthPacking:Zp}),l=new nh,c={},u=e.maxTextureSize,h={[Ln]:Ge,[Ge]:Ln,[ke]:ke},f=new le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:e2,fragmentShader:n2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Pt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ea;let p=this.type;this.render=function(T,E,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Xe),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==gi&&this.type===gi,V=p===gi&&this.type!==gi;for(let W=0,G=T.length;W<G;W++){let K=T[W],J=K.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let st=J.getFrameExtents();if(s.multiply(st),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/st.x),s.x=r.x*st.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/st.y),s.y=r.y*st.y,J.mapSize.y=r.y)),J.map===null||F===!0||V===!0){let St=this.type!==gi?{minFilter:Ye,magFilter:Ye}:{};J.map!==null&&J.map.dispose(),J.map=new De(s.x,s.y,St),J.map.texture.name=K.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let xt=J.getViewportCount();for(let St=0;St<xt;St++){let Ut=J.getViewport(St);o.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),D.viewport(o),J.updateMatrices(K,St),n=J.getFrustum(),_(E,P,J.camera,K,this.type)}J.isPointLightShadow!==!0&&this.type===gi&&x(J,P),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,C)};function x(T,E){let P=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new De(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,P,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,P,d,v,null)}function y(T,E,P,b){let S=null,C=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)S=C;else if(S=P.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let D=S.uuid,F=E.uuid,V=c[D];V===void 0&&(V={},c[D]=V);let W=V[F];W===void 0&&(W=S.clone(),V[F]=W,E.addEventListener("dispose",A)),S=W}if(S.visible=E.visible,S.wireframe=E.wireframe,b===gi?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:h[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=i.properties.get(S);D.light=P}return S}function _(T,E,P,b,S){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===gi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let F=t.update(T),V=T.material;if(Array.isArray(V)){let W=F.groups;for(let G=0,K=W.length;G<K;G++){let J=W[G],st=V[J.materialIndex];if(st&&st.visible){let xt=y(T,st,b,S);T.onBeforeShadow(i,T,E,P,F,xt,J),i.renderBufferDirect(P,null,F,xt,T,J),T.onAfterShadow(i,T,E,P,F,xt,J)}}}else if(V.visible){let W=y(T,V,b,S);T.onBeforeShadow(i,T,E,P,F,W,null),i.renderBufferDirect(P,null,F,W,T,null),T.onAfterShadow(i,T,E,P,F,W,null)}}let D=T.children;for(let F=0,V=D.length;F<V;F++)_(D[F],E,P,b,S)}function A(T){T.target.removeEventListener("dispose",A);for(let P in c){let b=c[P],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var s2={[lc]:cc,[hc]:dc,[uc]:pc,[Os]:fc,[cc]:lc,[dc]:hc,[pc]:uc,[fc]:Os};function r2(i,t){function e(){let z=!1,it=new Re,X=null,Q=new Re(0,0,0,0);return{setMask:function(dt){X!==dt&&!z&&(i.colorMask(dt,dt,dt,dt),X=dt)},setLocked:function(dt){z=dt},setClear:function(dt,ht,Tt,zt,qt){qt===!0&&(dt*=zt,ht*=zt,Tt*=zt),it.set(dt,ht,Tt,zt),Q.equals(it)===!1&&(i.clearColor(dt,ht,Tt,zt),Q.copy(it))},reset:function(){z=!1,X=null,Q.set(-1,0,0,0)}}}function n(){let z=!1,it=!1,X=null,Q=null,dt=null;return{setReversed:function(ht){if(it!==ht){let Tt=t.get("EXT_clip_control");it?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT);let zt=dt;dt=null,this.setClear(zt)}it=ht},getReversed:function(){return it},setTest:function(ht){ht?yt(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(ht){X!==ht&&!z&&(i.depthMask(ht),X=ht)},setFunc:function(ht){if(it&&(ht=s2[ht]),Q!==ht){switch(ht){case lc:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case hc:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=ht}},setLocked:function(ht){z=ht},setClear:function(ht){dt!==ht&&(it&&(ht=1-ht),i.clearDepth(ht),dt=ht)},reset:function(){z=!1,X=null,Q=null,dt=null,it=!1}}}function s(){let z=!1,it=null,X=null,Q=null,dt=null,ht=null,Tt=null,zt=null,qt=null;return{setTest:function(Gt){z||(Gt?yt(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Gt){it!==Gt&&!z&&(i.stencilMask(Gt),it=Gt)},setFunc:function(Gt,oe,ge){(X!==Gt||Q!==oe||dt!==ge)&&(i.stencilFunc(Gt,oe,ge),X=Gt,Q=oe,dt=ge)},setOp:function(Gt,oe,ge){(ht!==Gt||Tt!==oe||zt!==ge)&&(i.stencilOp(Gt,oe,ge),ht=Gt,Tt=oe,zt=ge)},setLocked:function(Gt){z=Gt},setClear:function(Gt){qt!==Gt&&(i.clearStencil(Gt),qt=Gt)},reset:function(){z=!1,it=null,X=null,Q=null,dt=null,ht=null,Tt=null,zt=null,qt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,y=null,_=null,A=null,T=null,E=new Bt(0,0,0),P=0,b=!1,S=null,C=null,D=null,F=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(J)[1]),G=K>=1):J.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),G=K>=2);let st=null,xt={},St=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),Zt=new Re().fromArray(St),ct=new Re().fromArray(Ut);function vt(z,it,X,Q){let dt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(z,ht),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<X;Tt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(it+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ht}let Ct={};Ct[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(Os),gt(!1),Lt(Du),yt(i.CULL_FACE),k(Xe);function yt(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function At(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function Ft(z,it){return h[z]!==it?(i.bindFramebuffer(z,it),h[z]=it,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=it),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=it),!0):!1}function Ot(z,it){let X=d,Q=!1;if(z){X=f.get(it),X===void 0&&(X=[],f.set(it,X));let dt=z.textures;if(X.length!==dt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Tt=dt.length;ht<Tt;ht++)X[ht]=i.COLOR_ATTACHMENT0+ht;X.length=dt.length,Q=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,Q=!0);Q&&i.drawBuffers(X)}function $t(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let pt={[Fn]:i.FUNC_ADD,[Cp]:i.FUNC_SUBTRACT,[Pp]:i.FUNC_REVERSE_SUBTRACT};pt[Ip]=i.MIN,pt[Lp]=i.MAX;let Mt={[Js]:i.ZERO,[Dp]:i.ONE,[Up]:i.SRC_COLOR,[oc]:i.SRC_ALPHA,[Op]:i.SRC_ALPHA_SATURATE,[Aa]:i.DST_COLOR,[Ta]:i.DST_ALPHA,[Np]:i.ONE_MINUS_SRC_COLOR,[ac]:i.ONE_MINUS_SRC_ALPHA,[Fp]:i.ONE_MINUS_DST_COLOR,[Bp]:i.ONE_MINUS_DST_ALPHA,[zp]:i.CONSTANT_COLOR,[Hp]:i.ONE_MINUS_CONSTANT_COLOR,[Vp]:i.CONSTANT_ALPHA,[kp]:i.ONE_MINUS_CONSTANT_ALPHA};function k(z,it,X,Q,dt,ht,Tt,zt,qt,Gt){if(z===Xe){v===!0&&(At(i.BLEND),v=!1);return}if(v===!1&&(yt(i.BLEND),v=!0),z!==Ih){if(z!==m||Gt!==b){if((p!==Fn||_!==Fn)&&(i.blendEquation(i.FUNC_ADD),p=Fn,_=Fn),Gt)switch(z){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jo:i.blendFunc(i.ONE,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,y=null,A=null,T=null,E.set(0,0,0),P=0,m=z,b=Gt}return}dt=dt||it,ht=ht||X,Tt=Tt||Q,(it!==p||dt!==_)&&(i.blendEquationSeparate(pt[it],pt[dt]),p=it,_=dt),(X!==x||Q!==y||ht!==A||Tt!==T)&&(i.blendFuncSeparate(Mt[X],Mt[Q],Mt[ht],Mt[Tt]),x=X,y=Q,A=ht,T=Tt),(zt.equals(E)===!1||qt!==P)&&(i.blendColor(zt.r,zt.g,zt.b,qt),E.copy(zt),P=qt),m=z,b=!1}function Nt(z,it){z.side===ke?At(i.CULL_FACE):yt(i.CULL_FACE);let X=z.side===Ge;it&&(X=!X),gt(X),z.blending===Us&&z.transparent===!1?k(Xe):k(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Q=z.stencilWrite;a.setTest(Q),Q&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Yt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(z){S!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),S=z)}function Lt(z){z!==Ap?(yt(i.CULL_FACE),z!==C&&(z===Du?i.cullFace(i.BACK):z===Rp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),C=z}function wt(z){z!==D&&(G&&i.lineWidth(z),D=z)}function Yt(z,it,X){z?(yt(i.POLYGON_OFFSET_FILL),(F!==it||V!==X)&&(i.polygonOffset(it,X),F=it,V=X)):At(i.POLYGON_OFFSET_FILL)}function It(z){z?yt(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function N(z){z===void 0&&(z=i.TEXTURE0+W-1),st!==z&&(i.activeTexture(z),st=z)}function R(z,it,X){X===void 0&&(st===null?X=i.TEXTURE0+W-1:X=st);let Q=xt[X];Q===void 0&&(Q={type:void 0,texture:void 0},xt[X]=Q),(Q.type!==z||Q.texture!==it)&&(st!==X&&(i.activeTexture(X),st=X),i.bindTexture(z,it||Ct[z]),Q.type=z,Q.texture=it)}function $(){let z=xt[st];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function M(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function w(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function B(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function O(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function U(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function H(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(z){Zt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Zt.copy(z))}function tt(z){ct.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ct.copy(z))}function ft(z,it){let X=c.get(it);X===void 0&&(X=new WeakMap,c.set(it,X));let Q=X.get(z);Q===void 0&&(Q=i.getUniformBlockIndex(it,z.name),X.set(z,Q))}function mt(z,it){let Q=c.get(it).get(z);l.get(it)!==Q&&(i.uniformBlockBinding(it,Q,z.__bindingPointIndex),l.set(it,Q))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},st=null,xt={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,y=null,_=null,A=null,T=null,E=new Bt(0,0,0),P=0,b=!1,S=null,C=null,D=null,F=null,V=null,Zt.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:At,bindFramebuffer:Ft,drawBuffers:Ot,useProgram:$t,setBlending:k,setMaterial:Nt,setFlipSided:gt,setCullFace:Lt,setLineWidth:wt,setPolygonOffset:Yt,setScissorTest:It,activeTexture:N,bindTexture:R,unbindTexture:$,compressedTexImage2D:ut,compressedTexImage3D:M,texImage2D:q,texImage3D:nt,updateUBOMapping:ft,uniformBlockBinding:mt,texStorage2D:Y,texStorage3D:H,texSubImage2D:w,texSubImage3D:B,compressedTexSubImage2D:O,compressedTexSubImage3D:U,scissor:at,viewport:tt,reset:et}}function Df(i,t,e,n){let s=o2(n);switch(e){case $f:return i*t;case ed:return i*t;case nd:return i*t*2;case Hh:return i*t/s.components*s.byteLength;case Ca:return i*t/s.components*s.byteLength;case id:return i*t*2/s.components*s.byteLength;case Vh:return i*t*2/s.components*s.byteLength;case td:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case kh:return i*t*4/s.components*s.byteLength;case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:case _c:return Math.max(i,16)*Math.max(t,8)/4;case xc:case yc:return Math.max(i,8)*Math.max(t,8)/2;case Mc:case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jo:case Oc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sd:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o2(i){switch(i){case Kn:case jf:return{byteLength:1,components:1};case Pr:case Kf:case en:return{byteLength:2,components:1};case Oh:case zh:return{byteLength:2,components:4};case Ii:case Fh:case Hn:return{byteLength:4,components:1};case Qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function a2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,R){return d?new OffscreenCanvas(N,R):Lr("canvas")}function v(N,R,$){let ut=1,M=It(N);if((M.width>$||M.height>$)&&(ut=$/Math.max(M.width,M.height)),ut<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let w=Math.floor(ut*M.width),B=Math.floor(ut*M.height);h===void 0&&(h=g(w,B));let O=R?g(w,B):h;return O.width=w,O.height=B,O.getContext("2d").drawImage(N,0,0,w,B),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+w+"x"+B+")."),O}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),N;return N}function m(N){return N.generateMipmaps}function p(N){i.generateMipmap(N)}function x(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(N,R,$,ut,M=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let w=R;if(R===i.RED&&($===i.FLOAT&&(w=i.R32F),$===i.HALF_FLOAT&&(w=i.R16F),$===i.UNSIGNED_BYTE&&(w=i.R8)),R===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(w=i.R8UI),$===i.UNSIGNED_SHORT&&(w=i.R16UI),$===i.UNSIGNED_INT&&(w=i.R32UI),$===i.BYTE&&(w=i.R8I),$===i.SHORT&&(w=i.R16I),$===i.INT&&(w=i.R32I)),R===i.RG&&($===i.FLOAT&&(w=i.RG32F),$===i.HALF_FLOAT&&(w=i.RG16F),$===i.UNSIGNED_BYTE&&(w=i.RG8)),R===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(w=i.RG8UI),$===i.UNSIGNED_SHORT&&(w=i.RG16UI),$===i.UNSIGNED_INT&&(w=i.RG32UI),$===i.BYTE&&(w=i.RG8I),$===i.SHORT&&(w=i.RG16I),$===i.INT&&(w=i.RG32I)),R===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(w=i.RGB8UI),$===i.UNSIGNED_SHORT&&(w=i.RGB16UI),$===i.UNSIGNED_INT&&(w=i.RGB32UI),$===i.BYTE&&(w=i.RGB8I),$===i.SHORT&&(w=i.RGB16I),$===i.INT&&(w=i.RGB32I)),R===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(w=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(w=i.RGBA16UI),$===i.UNSIGNED_INT&&(w=i.RGBA32UI),$===i.BYTE&&(w=i.RGBA8I),$===i.SHORT&&(w=i.RGBA16I),$===i.INT&&(w=i.RGBA32I)),R===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(w=i.RGB9_E5),R===i.RGBA){let B=M?Pa:re.getTransfer(ut);$===i.FLOAT&&(w=i.RGBA32F),$===i.HALF_FLOAT&&(w=i.RGBA16F),$===i.UNSIGNED_BYTE&&(w=B===me?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(w=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(w=i.RGB5_A1)}return(w===i.R16F||w===i.R32F||w===i.RG16F||w===i.RG32F||w===i.RGBA16F||w===i.RGBA32F)&&t.get("EXT_color_buffer_float"),w}function _(N,R){let $;return N?R===null||R===Ii||R===Li?$=i.DEPTH24_STENCIL8:R===Hn?$=i.DEPTH32F_STENCIL8:R===Pr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ii||R===Li?$=i.DEPTH_COMPONENT24:R===Hn?$=i.DEPTH_COMPONENT32F:R===Pr&&($=i.DEPTH_COMPONENT16),$}function A(N,R){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ye&&N.minFilter!==zn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function T(N){let R=N.target;R.removeEventListener("dispose",T),P(R),R.isVideoTexture&&u.delete(R)}function E(N){let R=N.target;R.removeEventListener("dispose",E),S(R)}function P(N){let R=n.get(N);if(R.__webglInit===void 0)return;let $=N.source,ut=f.get($);if(ut){let M=ut[R.__cacheKey];M.usedTimes--,M.usedTimes===0&&b(N),Object.keys(ut).length===0&&f.delete($)}n.remove(N)}function b(N){let R=n.get(N);i.deleteTexture(R.__webglTexture);let $=N.source,ut=f.get($);delete ut[R.__cacheKey],o.memory.textures--}function S(N){let R=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(R.__webglFramebuffer[ut]))for(let M=0;M<R.__webglFramebuffer[ut].length;M++)i.deleteFramebuffer(R.__webglFramebuffer[ut][M]);else i.deleteFramebuffer(R.__webglFramebuffer[ut]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ut])}else{if(Array.isArray(R.__webglFramebuffer))for(let ut=0;ut<R.__webglFramebuffer.length;ut++)i.deleteFramebuffer(R.__webglFramebuffer[ut]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ut=0;ut<R.__webglColorRenderbuffer.length;ut++)R.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ut]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let $=N.textures;for(let ut=0,M=$.length;ut<M;ut++){let w=n.get($[ut]);w.__webglTexture&&(i.deleteTexture(w.__webglTexture),o.memory.textures--),n.remove($[ut])}n.remove(N)}let C=0;function D(){C=0}function F(){let N=C;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),C+=1,N}function V(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function W(N,R){let $=n.get(N);if(N.isVideoTexture&&wt(N),N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){let ut=N.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct($,N,R);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+R)}function G(N,R){let $=n.get(N);if(N.version>0&&$.__version!==N.version){ct($,N,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+R)}function K(N,R){let $=n.get(N);if(N.version>0&&$.__version!==N.version){ct($,N,R);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+R)}function J(N,R){let $=n.get(N);if(N.version>0&&$.__version!==N.version){vt($,N,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+R)}let st={[Dn]:i.REPEAT,[ts]:i.CLAMP_TO_EDGE,[gc]:i.MIRRORED_REPEAT},xt={[Ye]:i.NEAREST,[Yp]:i.NEAREST_MIPMAP_NEAREST,[go]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[El]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},St={[jp]:i.NEVER,[nm]:i.ALWAYS,[Kp]:i.LESS,[rd]:i.LEQUAL,[Qp]:i.EQUAL,[em]:i.GEQUAL,[$p]:i.GREATER,[tm]:i.NOTEQUAL};function Ut(N,R){if(R.type===Hn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===zn||R.magFilter===El||R.magFilter===go||R.magFilter===es||R.minFilter===zn||R.minFilter===El||R.minFilter===go||R.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,st[R.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,st[R.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,st[R.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,xt[R.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,xt[R.minFilter]),R.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,St[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ye||R.minFilter!==go&&R.minFilter!==es||R.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Zt(N,R){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",T));let ut=R.source,M=f.get(ut);M===void 0&&(M={},f.set(ut,M));let w=V(R);if(w!==N.__cacheKey){M[w]===void 0&&(M[w]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),M[w].usedTimes++;let B=M[N.__cacheKey];B!==void 0&&(M[N.__cacheKey].usedTimes--,B.usedTimes===0&&b(R)),N.__cacheKey=w,N.__webglTexture=M[w].texture}return $}function ct(N,R,$){let ut=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ut=i.TEXTURE_3D);let M=Zt(N,R),w=R.source;e.bindTexture(ut,N.__webglTexture,i.TEXTURE0+$);let B=n.get(w);if(w.version!==B.__version||M===!0){e.activeTexture(i.TEXTURE0+$);let O=re.getPrimaries(re.workingColorSpace),U=R.colorSpace===On?null:re.getPrimaries(R.colorSpace),Y=R.colorSpace===On||O===U?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let H=v(R.image,!1,s.maxTextureSize);H=Yt(R,H);let q=r.convert(R.format,R.colorSpace),nt=r.convert(R.type),at=y(R.internalFormat,q,nt,R.colorSpace,R.isVideoTexture);Ut(ut,R);let tt,ft=R.mipmaps,mt=R.isVideoTexture!==!0,et=B.__version===void 0||M===!0,z=w.dataReady,it=A(R,H);if(R.isDepthTexture)at=_(R.format===Di,R.type),et&&(mt?e.texStorage2D(i.TEXTURE_2D,1,at,H.width,H.height):e.texImage2D(i.TEXTURE_2D,0,at,H.width,H.height,0,q,nt,null));else if(R.isDataTexture)if(ft.length>0){mt&&et&&e.texStorage2D(i.TEXTURE_2D,it,at,ft[0].width,ft[0].height);for(let X=0,Q=ft.length;X<Q;X++)tt=ft[X],mt?z&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,tt.width,tt.height,q,nt,tt.data):e.texImage2D(i.TEXTURE_2D,X,at,tt.width,tt.height,0,q,nt,tt.data);R.generateMipmaps=!1}else mt?(et&&e.texStorage2D(i.TEXTURE_2D,it,at,H.width,H.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,H.width,H.height,q,nt,H.data)):e.texImage2D(i.TEXTURE_2D,0,at,H.width,H.height,0,q,nt,H.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){mt&&et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,it,at,ft[0].width,ft[0].height,H.depth);for(let X=0,Q=ft.length;X<Q;X++)if(tt=ft[X],R.format!==gn)if(q!==null)if(mt){if(z)if(R.layerUpdates.size>0){let dt=Df(tt.width,tt.height,R.format,R.type);for(let ht of R.layerUpdates){let Tt=tt.data.subarray(ht*dt/tt.data.BYTES_PER_ELEMENT,(ht+1)*dt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,ht,tt.width,tt.height,1,q,Tt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,tt.width,tt.height,H.depth,q,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,at,tt.width,tt.height,H.depth,0,tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,tt.width,tt.height,H.depth,q,nt,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,at,tt.width,tt.height,H.depth,0,q,nt,tt.data)}else{mt&&et&&e.texStorage2D(i.TEXTURE_2D,it,at,ft[0].width,ft[0].height);for(let X=0,Q=ft.length;X<Q;X++)tt=ft[X],R.format!==gn?q!==null?mt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,tt.width,tt.height,q,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,at,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?z&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,tt.width,tt.height,q,nt,tt.data):e.texImage2D(i.TEXTURE_2D,X,at,tt.width,tt.height,0,q,nt,tt.data)}else if(R.isDataArrayTexture)if(mt){if(et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,it,at,H.width,H.height,H.depth),z)if(R.layerUpdates.size>0){let X=Df(H.width,H.height,R.format,R.type);for(let Q of R.layerUpdates){let dt=H.data.subarray(Q*X/H.data.BYTES_PER_ELEMENT,(Q+1)*X/H.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,H.width,H.height,1,q,nt,dt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,q,nt,H.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,at,H.width,H.height,H.depth,0,q,nt,H.data);else if(R.isData3DTexture)mt?(et&&e.texStorage3D(i.TEXTURE_3D,it,at,H.width,H.height,H.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,q,nt,H.data)):e.texImage3D(i.TEXTURE_3D,0,at,H.width,H.height,H.depth,0,q,nt,H.data);else if(R.isFramebufferTexture){if(et)if(mt)e.texStorage2D(i.TEXTURE_2D,it,at,H.width,H.height);else{let X=H.width,Q=H.height;for(let dt=0;dt<it;dt++)e.texImage2D(i.TEXTURE_2D,dt,at,X,Q,0,q,nt,null),X>>=1,Q>>=1}}else if(ft.length>0){if(mt&&et){let X=It(ft[0]);e.texStorage2D(i.TEXTURE_2D,it,at,X.width,X.height)}for(let X=0,Q=ft.length;X<Q;X++)tt=ft[X],mt?z&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,q,nt,tt):e.texImage2D(i.TEXTURE_2D,X,at,q,nt,tt);R.generateMipmaps=!1}else if(mt){if(et){let X=It(H);e.texStorage2D(i.TEXTURE_2D,it,at,X.width,X.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,q,nt,H)}else e.texImage2D(i.TEXTURE_2D,0,at,q,nt,H);m(R)&&p(ut),B.__version=w.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function vt(N,R,$){if(R.image.length!==6)return;let ut=Zt(N,R),M=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+$);let w=n.get(M);if(M.version!==w.__version||ut===!0){e.activeTexture(i.TEXTURE0+$);let B=re.getPrimaries(re.workingColorSpace),O=R.colorSpace===On?null:re.getPrimaries(R.colorSpace),U=R.colorSpace===On||B===O?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);let Y=R.isCompressedTexture||R.image[0].isCompressedTexture,H=R.image[0]&&R.image[0].isDataTexture,q=[];for(let Q=0;Q<6;Q++)!Y&&!H?q[Q]=v(R.image[Q],!0,s.maxCubemapSize):q[Q]=H?R.image[Q].image:R.image[Q],q[Q]=Yt(R,q[Q]);let nt=q[0],at=r.convert(R.format,R.colorSpace),tt=r.convert(R.type),ft=y(R.internalFormat,at,tt,R.colorSpace),mt=R.isVideoTexture!==!0,et=w.__version===void 0||ut===!0,z=M.dataReady,it=A(R,nt);Ut(i.TEXTURE_CUBE_MAP,R);let X;if(Y){mt&&et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,it,ft,nt.width,nt.height);for(let Q=0;Q<6;Q++){X=q[Q].mipmaps;for(let dt=0;dt<X.length;dt++){let ht=X[dt];R.format!==gn?at!==null?mt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,0,0,ht.width,ht.height,at,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,ft,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,0,0,ht.width,ht.height,at,tt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,ft,ht.width,ht.height,0,at,tt,ht.data)}}}else{if(X=R.mipmaps,mt&&et){X.length>0&&it++;let Q=It(q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,it,ft,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(H){mt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,q[Q].width,q[Q].height,at,tt,q[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ft,q[Q].width,q[Q].height,0,at,tt,q[Q].data);for(let dt=0;dt<X.length;dt++){let Tt=X[dt].image[Q].image;mt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,0,0,Tt.width,Tt.height,at,tt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,ft,Tt.width,Tt.height,0,at,tt,Tt.data)}}else{mt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,at,tt,q[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ft,at,tt,q[Q]);for(let dt=0;dt<X.length;dt++){let ht=X[dt];mt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,0,0,at,tt,ht.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,ft,at,tt,ht.image[Q])}}}m(R)&&p(i.TEXTURE_CUBE_MAP),w.__version=M.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Ct(N,R,$,ut,M,w){let B=r.convert($.format,$.colorSpace),O=r.convert($.type),U=y($.internalFormat,B,O,$.colorSpace),Y=n.get(R),H=n.get($);if(H.__renderTarget=R,!Y.__hasExternalTextures){let q=Math.max(1,R.width>>w),nt=Math.max(1,R.height>>w);M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?e.texImage3D(M,w,U,q,nt,R.depth,0,B,O,null):e.texImage2D(M,w,U,q,nt,0,B,O,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Lt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,M,H.__webglTexture,0,gt(R)):(M===i.TEXTURE_2D||M>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,M,H.__webglTexture,w),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(N,R,$){if(i.bindRenderbuffer(i.RENDERBUFFER,N),R.depthBuffer){let ut=R.depthTexture,M=ut&&ut.isDepthTexture?ut.type:null,w=_(R.stencilBuffer,M),B=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=gt(R);Lt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,w,R.width,R.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,O,w,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,w,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,N)}else{let ut=R.textures;for(let M=0;M<ut.length;M++){let w=ut[M],B=r.convert(w.format,w.colorSpace),O=r.convert(w.type),U=y(w.internalFormat,B,O,w.colorSpace),Y=gt(R);$&&Lt(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,U,R.width,R.height):Lt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y,U,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,U,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ut=n.get(R.depthTexture);ut.__renderTarget=R,(!ut.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),W(R.depthTexture,0);let M=ut.__webglTexture,w=gt(R);if(R.depthTexture.format===Ns)Lt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,M,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,M,0);else if(R.depthTexture.format===Di)Lt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,M,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,M,0);else throw new Error("Unknown depthTexture format")}function Ft(N){let R=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let ut=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ut){let M=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ut.removeEventListener("dispose",M)};ut.addEventListener("dispose",M),R.__depthDisposeCallback=M}R.__boundDepthTexture=ut}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");At(R.__webglFramebuffer,N)}else if($){R.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ut]),R.__webglDepthbuffer[ut]===void 0)R.__webglDepthbuffer[ut]=i.createRenderbuffer(),yt(R.__webglDepthbuffer[ut],N,!1);else{let M=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=R.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,w),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,w)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),yt(R.__webglDepthbuffer,N,!1);else{let ut=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,M=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,M),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,M)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(N,R,$){let ut=n.get(N);R!==void 0&&Ct(ut.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ft(N)}function $t(N){let R=N.texture,$=n.get(N),ut=n.get(R);N.addEventListener("dispose",E);let M=N.textures,w=N.isWebGLCubeRenderTarget===!0,B=M.length>1;if(B||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=R.version,o.memory.textures++),w){$.__webglFramebuffer=[];for(let O=0;O<6;O++)if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer[O]=[];for(let U=0;U<R.mipmaps.length;U++)$.__webglFramebuffer[O][U]=i.createFramebuffer()}else $.__webglFramebuffer[O]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer=[];for(let O=0;O<R.mipmaps.length;O++)$.__webglFramebuffer[O]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(B)for(let O=0,U=M.length;O<U;O++){let Y=n.get(M[O]);Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Lt(N)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let O=0;O<M.length;O++){let U=M[O];$.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[O]);let Y=r.convert(U.format,U.colorSpace),H=r.convert(U.type),q=y(U.internalFormat,Y,H,U.colorSpace,N.isXRRenderTarget===!0),nt=gt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,q,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,$.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),yt($.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(w){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,R);for(let O=0;O<6;O++)if(R.mipmaps&&R.mipmaps.length>0)for(let U=0;U<R.mipmaps.length;U++)Ct($.__webglFramebuffer[O][U],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,U);else Ct($.__webglFramebuffer[O],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);m(R)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(B){for(let O=0,U=M.length;O<U;O++){let Y=M[O],H=n.get(Y);e.bindTexture(i.TEXTURE_2D,H.__webglTexture),Ut(i.TEXTURE_2D,Y),Ct($.__webglFramebuffer,N,Y,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,0),m(Y)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let O=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(O=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,ut.__webglTexture),Ut(O,R),R.mipmaps&&R.mipmaps.length>0)for(let U=0;U<R.mipmaps.length;U++)Ct($.__webglFramebuffer[U],N,R,i.COLOR_ATTACHMENT0,O,U);else Ct($.__webglFramebuffer,N,R,i.COLOR_ATTACHMENT0,O,0);m(R)&&p(O),e.unbindTexture()}N.depthBuffer&&Ft(N)}function pt(N){let R=N.textures;for(let $=0,ut=R.length;$<ut;$++){let M=R[$];if(m(M)){let w=x(N),B=n.get(M).__webglTexture;e.bindTexture(w,B),p(w),e.unbindTexture()}}}let Mt=[],k=[];function Nt(N){if(N.samples>0){if(Lt(N)===!1){let R=N.textures,$=N.width,ut=N.height,M=i.COLOR_BUFFER_BIT,w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=n.get(N),O=R.length>1;if(O)for(let U=0;U<R.length;U++)e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let U=0;U<R.length;U++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(M|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(M|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,B.__webglColorRenderbuffer[U]);let Y=n.get(R[U]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,$,ut,0,0,$,ut,M,i.NEAREST),l===!0&&(Mt.length=0,k.length=0,Mt.push(i.COLOR_ATTACHMENT0+U),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Mt.push(w),k.push(w),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let U=0;U<R.length;U++){e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,B.__webglColorRenderbuffer[U]);let Y=n.get(R[U]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.TEXTURE_2D,Y,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let R=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function gt(N){return Math.min(s.maxSamples,N.samples)}function Lt(N){let R=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function wt(N){let R=o.render.frame;u.get(N)!==R&&(u.set(N,R),N.update())}function Yt(N,R){let $=N.colorSpace,ut=N.format,M=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==js&&$!==On&&(re.getTransfer($)===me?(ut!==gn||M!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),R}function It(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=J,this.rebindTextures=Ot,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Lt}function l2(i,t){function e(n,s=On){let r,o=re.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Oh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jf)return i.BYTE;if(n===Kf)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===Fh)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===en)return i.HALF_FLOAT;if(n===$f)return i.ALPHA;if(n===td)return i.RGB;if(n===gn)return i.RGBA;if(n===ed)return i.LUMINANCE;if(n===nd)return i.LUMINANCE_ALPHA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===Hh)return i.RED;if(n===Ca)return i.RED_INTEGER;if(n===id)return i.RG;if(n===Vh)return i.RG_INTEGER;if(n===kh)return i.RGBA_INTEGER;if(n===Xo||n===Yo||n===qo||n===Zo)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===vc||n===yc||n===_c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===Sc||n===bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mc||n===Sc)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Uc||n===Nc||n===Bc||n===Fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Oc||n===zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jo)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sd||n===Hc||n===Vc||n===kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ih=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},un=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},c2={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},h2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u2=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new le({vertexShader:h2,fragmentShader:u2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new Ie(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rh=class extends Ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,v=new sh,m=e.getContextAttributes(),p=null,x=null,y=[],_=[],A=new lt,T=null,E=new tn;E.viewport=new Re;let P=new tn;P.viewport=new Re;let b=[E,P],S=new ih,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let vt=y[ct];return vt===void 0&&(vt=new Tr,y[ct]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(ct){let vt=y[ct];return vt===void 0&&(vt=new Tr,y[ct]=vt),vt.getGripSpace()},this.getHand=function(ct){let vt=y[ct];return vt===void 0&&(vt=new Tr,y[ct]=vt),vt.getHandSpace()};function F(ct){let vt=_.indexOf(ct.inputSource);if(vt===-1)return;let Ct=y[vt];Ct!==void 0&&(Ct.update(ct.inputSource,ct.frame,c||o),Ct.dispatchEvent({type:ct.type,data:ct.inputSource}))}function V(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",W);for(let ct=0;ct<y.length;ct++){let vt=_[ct];vt!==null&&(_[ct]=null,y[ct].disconnect(vt))}C=null,D=null,v.reset(),t.setRenderTarget(p),d=null,f=null,h=null,s=null,x=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",V),s.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let vt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new De(d.framebufferWidth,d.framebufferHeight,{format:gn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let vt=null,Ct=null,yt=null;m.depth&&(yt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=m.stencil?Di:Ns,Ct=m.stencil?Li:Ii);let At={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(At),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new De(f.textureWidth,f.textureHeight,{format:gn,type:Kn,depthTexture:new Xs(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(ct){for(let vt=0;vt<ct.removed.length;vt++){let Ct=ct.removed[vt],yt=_.indexOf(Ct);yt>=0&&(_[yt]=null,y[yt].disconnect(Ct))}for(let vt=0;vt<ct.added.length;vt++){let Ct=ct.added[vt],yt=_.indexOf(Ct);if(yt===-1){for(let Ft=0;Ft<y.length;Ft++)if(Ft>=_.length){_.push(Ct),yt=Ft;break}else if(_[Ft]===null){_[Ft]=Ct,yt=Ft;break}if(yt===-1)break}let At=y[yt];At&&At.connect(Ct)}}let G=new L,K=new L;function J(ct,vt,Ct){G.setFromMatrixPosition(vt.matrixWorld),K.setFromMatrixPosition(Ct.matrixWorld);let yt=G.distanceTo(K),At=vt.projectionMatrix.elements,Ft=Ct.projectionMatrix.elements,Ot=At[14]/(At[10]-1),$t=At[14]/(At[10]+1),pt=(At[9]+1)/At[5],Mt=(At[9]-1)/At[5],k=(At[8]-1)/At[0],Nt=(Ft[8]+1)/Ft[0],gt=Ot*k,Lt=Ot*Nt,wt=yt/(-k+Nt),Yt=wt*-k;if(vt.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(Yt),ct.translateZ(wt),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),At[10]===-1)ct.projectionMatrix.copy(vt.projectionMatrix),ct.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{let It=Ot+wt,N=$t+wt,R=gt-Yt,$=Lt+(yt-Yt),ut=pt*$t/N*It,M=Mt*$t/N*It;ct.projectionMatrix.makePerspective(R,$,ut,M,It,N),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function st(ct,vt){vt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(vt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let vt=ct.near,Ct=ct.far;v.texture!==null&&(v.depthNear>0&&(vt=v.depthNear),v.depthFar>0&&(Ct=v.depthFar)),S.near=P.near=E.near=vt,S.far=P.far=E.far=Ct,(C!==S.near||D!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,D=S.far),E.layers.mask=ct.layers.mask|2,P.layers.mask=ct.layers.mask|4,S.layers.mask=E.layers.mask|P.layers.mask;let yt=ct.parent,At=S.cameras;st(S,yt);for(let Ft=0;Ft<At.length;Ft++)st(At[Ft],yt);At.length===2?J(S,E,P):S.projectionMatrix.copy(E.projectionMatrix),xt(ct,S,yt)};function xt(ct,vt,Ct){Ct===null?ct.matrix.copy(vt.matrixWorld):(ct.matrix.copy(Ct.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(vt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(vt.projectionMatrix),ct.projectionMatrixInverse.copy(vt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Ir*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ct){l=ct,f!==null&&(f.fixedFoveation=ct),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ct)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let St=null;function Ut(ct,vt){if(u=vt.getViewerPose(c||o),g=vt,u!==null){let Ct=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let yt=!1;Ct.length!==S.cameras.length&&(S.cameras.length=0,yt=!0);for(let Ft=0;Ft<Ct.length;Ft++){let Ot=Ct[Ft],$t=null;if(d!==null)$t=d.getViewport(Ot);else{let Mt=h.getViewSubImage(f,Ot);$t=Mt.viewport,Ft===0&&(t.setRenderTargetTextures(x,Mt.colorTexture,f.ignoreDepthValues?void 0:Mt.depthStencilTexture),t.setRenderTarget(x))}let pt=b[Ft];pt===void 0&&(pt=new tn,pt.layers.enable(Ft),pt.viewport=new Re,b[Ft]=pt),pt.matrix.fromArray(Ot.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(Ot.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set($t.x,$t.y,$t.width,$t.height),Ft===0&&(S.matrix.copy(pt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),yt===!0&&S.cameras.push(pt)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){let Ft=h.getDepthInformation(Ct[0]);Ft&&Ft.isValid&&Ft.texture&&v.init(t,Ft,s.renderState)}}for(let Ct=0;Ct<y.length;Ct++){let yt=_[Ct],At=y[Ct];yt!==null&&At!==void 0&&At.update(yt,vt,c||o)}St&&St(ct,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),g=null}let Zt=new hd;Zt.setAnimationLoop(Ut),this.setAnimationLoop=function(ct){St=ct},this.dispose=function(){}}},Ji=new Un,f2=new Wt;function d2(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,cd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ge&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ge&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,Ji.copy(_),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),m.envMapRotation.value.setFromMatrix4(f2.makeRotationFromEuler(Ji)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p2(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){let _=y.program;n.uniformBlockBinding(x,_)}function c(x,y){let _=s[x.id];_===void 0&&(g(x),_=u(x),s[x.id]=_,x.addEventListener("dispose",m));let A=y.program;n.updateUBOMapping(x,A);let T=t.render.frame;r[x.id]!==T&&(f(x),r[x.id]=T)}function u(x){let y=h();x.__bindingPointIndex=y;let _=i.createBuffer(),A=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let y=s[x.id],_=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,E=_.length;T<E;T++){let P=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,S=P.length;b<S;b++){let C=P[b];if(d(C,T,b,A)===!0){let D=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],V=0;for(let W=0;W<F.length;W++){let G=F[W],K=v(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,D+V,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,V),V+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,y,_,A){let T=x.value,E=y+"_"+_;if(A[E]===void 0)return typeof T=="number"||typeof T=="boolean"?A[E]=T:A[E]=T.clone(),!0;{let P=A[E];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return A[E]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(x){let y=x.uniforms,_=0,A=16;for(let E=0,P=y.length;E<P;E++){let b=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,C=b.length;S<C;S++){let D=b[S],F=Array.isArray(D.value)?D.value:[D.value];for(let V=0,W=F.length;V<W;V++){let G=F[V],K=v(G),J=_%A,st=J%K.boundary,xt=J+st;_+=st,xt!==0&&A-xt<K.storage&&(_+=A-xt),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=K.storage}}}let T=_%A;return T>0&&(_+=A-T),x.__size=_,x.__cache={},this}function v(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){let y=x.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ra=class{constructor(t={}){let{canvas:e=ym(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this.toneMapping=Pi,this.toneMappingExposure=1;let _=this,A=!1,T=0,E=0,P=null,b=-1,S=null,C=new Re,D=new Re,F=null,V=new Bt(0),W=0,G=e.width,K=e.height,J=1,st=null,xt=null,St=new Re(0,0,G,K),Ut=new Re(0,0,G,K),Zt=!1,ct=new Gs,vt=!1,Ct=!1,yt=new Wt,At=new Wt,Ft=new L,Ot=new Re,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function Mt(){return P===null?J:1}let k=n;function Nt(I,Z){return e.getContext(I,Z)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${as}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),k===null){let Z="webgl2";if(k=Nt(Z,I),k===null)throw Nt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let gt,Lt,wt,Yt,It,N,R,$,ut,M,w,B,O,U,Y,H,q,nt,at,tt,ft,mt,et,z;function it(){gt=new P1(k),gt.init(),mt=new l2(k,gt),Lt=new w1(k,gt,t,mt),wt=new r2(k,gt),Lt.reverseDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),Yt=new D1(k),It=new Yx,N=new a2(k,gt,wt,It,Lt,mt,Yt),R=new T1(_),$=new C1(_),ut=new Hm(k),et=new S1(k,ut),M=new I1(k,ut,Yt,et),w=new N1(k,M,ut,Yt),at=new U1(k,Lt,N),H=new E1(It),B=new Xx(_,R,$,gt,Lt,et,H),O=new d2(_,It),U=new Zx,Y=new t2(gt),nt=new M1(_,R,$,wt,w,d,l),q=new i2(_,w,Lt),z=new p2(k,Yt,Lt,wt),tt=new b1(k,gt,Yt),ft=new L1(k,gt,Yt),Yt.programs=B.programs,_.capabilities=Lt,_.extensions=gt,_.properties=It,_.renderLists=U,_.shadowMap=q,_.state=wt,_.info=Yt}it();let X=new rh(_,k);this.xr=X,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=gt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=gt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(I){I!==void 0&&(J=I,this.setSize(G,K,!1))},this.getSize=function(I){return I.set(G,K)},this.setSize=function(I,Z,rt=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=I,K=Z,e.width=Math.floor(I*J),e.height=Math.floor(Z*J),rt===!0&&(e.style.width=I+"px",e.style.height=Z+"px"),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(G*J,K*J).floor()},this.setDrawingBufferSize=function(I,Z,rt){G=I,K=Z,J=rt,e.width=Math.floor(I*rt),e.height=Math.floor(Z*rt),this.setViewport(0,0,I,Z)},this.getCurrentViewport=function(I){return I.copy(C)},this.getViewport=function(I){return I.copy(St)},this.setViewport=function(I,Z,rt,ot){I.isVector4?St.set(I.x,I.y,I.z,I.w):St.set(I,Z,rt,ot),wt.viewport(C.copy(St).multiplyScalar(J).round())},this.getScissor=function(I){return I.copy(Ut)},this.setScissor=function(I,Z,rt,ot){I.isVector4?Ut.set(I.x,I.y,I.z,I.w):Ut.set(I,Z,rt,ot),wt.scissor(D.copy(Ut).multiplyScalar(J).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(I){wt.setScissorTest(Zt=I)},this.setOpaqueSort=function(I){st=I},this.setTransparentSort=function(I){xt=I},this.getClearColor=function(I){return I.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(I=!0,Z=!0,rt=!0){let ot=0;if(I){let j=!1;if(P!==null){let Et=P.texture.format;j=Et===kh||Et===Vh||Et===Ca}if(j){let Et=P.texture.type,Dt=Et===Kn||Et===Ii||Et===Pr||Et===Li||Et===Oh||Et===zh,Ht=nt.getClearColor(),Vt=nt.getClearAlpha(),Jt=Ht.r,jt=Ht.g,kt=Ht.b;Dt?(g[0]=Jt,g[1]=jt,g[2]=kt,g[3]=Vt,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=Jt,v[1]=jt,v[2]=kt,v[3]=Vt,k.clearBufferiv(k.COLOR,0,v))}else ot|=k.COLOR_BUFFER_BIT}Z&&(ot|=k.DEPTH_BUFFER_BIT),rt&&(ot|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),U.dispose(),Y.dispose(),It.dispose(),R.dispose(),$.dispose(),w.dispose(),et.dispose(),z.dispose(),B.dispose(),X.dispose(),X.removeEventListener("sessionstart",Ee),X.removeEventListener("sessionend",he),ne.stop()};function Q(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let I=Yt.autoReset,Z=q.enabled,rt=q.autoUpdate,ot=q.needsUpdate,j=q.type;it(),Yt.autoReset=I,q.enabled=Z,q.autoUpdate=rt,q.needsUpdate=ot,q.type=j}function ht(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Tt(I){let Z=I.target;Z.removeEventListener("dispose",Tt),zt(Z)}function zt(I){qt(I),It.remove(I)}function qt(I){let Z=It.get(I).programs;Z!==void 0&&(Z.forEach(function(rt){B.releaseProgram(rt)}),I.isShaderMaterial&&B.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,rt,ot,j,Et){Z===null&&(Z=$t);let Dt=j.isMesh&&j.matrixWorld.determinant()<0,Ht=Sp(I,Z,rt,ot,j);wt.setMaterial(ot,Dt);let Vt=rt.index,Jt=1;if(ot.wireframe===!0){if(Vt=M.getWireframeAttribute(rt),Vt===void 0)return;Jt=2}let jt=rt.drawRange,kt=rt.attributes.position,ue=jt.start*Jt,Se=(jt.start+jt.count)*Jt;Et!==null&&(ue=Math.max(ue,Et.start*Jt),Se=Math.min(Se,(Et.start+Et.count)*Jt)),Vt!==null?(ue=Math.max(ue,0),Se=Math.min(Se,Vt.count)):kt!=null&&(ue=Math.max(ue,0),Se=Math.min(Se,kt.count));let Te=Se-ue;if(Te<0||Te===1/0)return;et.setup(j,ot,Ht,rt,Vt);let wn,de=tt;if(Vt!==null&&(wn=ut.get(Vt),de=ft,de.setIndex(wn)),j.isMesh)ot.wireframe===!0?(wt.setLineWidth(ot.wireframeLinewidth*Mt()),de.setMode(k.LINES)):de.setMode(k.TRIANGLES);else if(j.isLine){let Xt=ot.linewidth;Xt===void 0&&(Xt=1),wt.setLineWidth(Xt*Mt()),j.isLineSegments?de.setMode(k.LINES):j.isLineLoop?de.setMode(k.LINE_LOOP):de.setMode(k.LINE_STRIP)}else j.isPoints?de.setMode(k.POINTS):j.isSprite&&de.setMode(k.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)de.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))de.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Xt=j._multiDrawStarts,hi=j._multiDrawCounts,pe=j._multiDrawCount,qn=Vt?ut.get(Vt).bytesPerElement:1,ms=It.get(ot).currentProgram.getUniforms();for(let Cn=0;Cn<pe;Cn++)ms.setValue(k,"_gl_DrawID",Cn),de.render(Xt[Cn]/qn,hi[Cn])}else if(j.isInstancedMesh)de.renderInstances(ue,Te,j.count);else if(rt.isInstancedBufferGeometry){let Xt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,hi=Math.min(rt.instanceCount,Xt);de.renderInstances(ue,Te,hi)}else de.render(ue,Te)};function Gt(I,Z,rt){I.transparent===!0&&I.side===ke&&I.forceSinglePass===!1?(I.side=Ge,I.needsUpdate=!0,an(I,Z,rt),I.side=Ln,I.needsUpdate=!0,an(I,Z,rt),I.side=ke):an(I,Z,rt)}this.compile=function(I,Z,rt=null){rt===null&&(rt=I),p=Y.get(rt),p.init(Z),y.push(p),rt.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),I!==rt&&I.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let ot=new Set;return I.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Et=j.material;if(Et)if(Array.isArray(Et))for(let Dt=0;Dt<Et.length;Dt++){let Ht=Et[Dt];Gt(Ht,rt,j),ot.add(Ht)}else Gt(Et,rt,j),ot.add(Et)}),y.pop(),p=null,ot},this.compileAsync=function(I,Z,rt=null){let ot=this.compile(I,Z,rt);return new Promise(j=>{function Et(){if(ot.forEach(function(Dt){It.get(Dt).currentProgram.isReady()&&ot.delete(Dt)}),ot.size===0){j(I);return}setTimeout(Et,10)}gt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let oe=null;function ge(I){oe&&oe(I)}function Ee(){ne.stop()}function he(){ne.start()}let ne=new hd;ne.setAnimationLoop(ge),typeof self<"u"&&ne.setContext(self),this.setAnimationLoop=function(I){oe=I,X.setAnimationLoop(I),I===null?ne.stop():ne.start()},X.addEventListener("sessionstart",Ee),X.addEventListener("sessionend",he),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(Z),Z=X.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,Z,P),p=Y.get(I,y.length),p.init(Z),y.push(p),At.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ct.setFromProjectionMatrix(At),Ct=this.localClippingEnabled,vt=H.init(this.clippingPlanes,Ct),m=U.get(I,x.length),m.init(),x.push(m),X.enabled===!0&&X.isPresenting===!0){let Et=_.xr.getDepthSensingMesh();Et!==null&&ae(Et,Z,-1/0,_.sortObjects)}ae(I,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(st,xt),pt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,pt&&nt.addToRenderList(m,I),this.info.render.frame++,vt===!0&&H.beginShadows();let rt=p.state.shadowsArray;q.render(rt,I,Z),vt===!0&&H.endShadows(),this.info.autoReset===!0&&this.info.reset();let ot=m.opaque,j=m.transmissive;if(p.setupLights(),Z.isArrayCamera){let Et=Z.cameras;if(j.length>0)for(let Dt=0,Ht=Et.length;Dt<Ht;Dt++){let Vt=Et[Dt];se(ot,j,I,Vt)}pt&&nt.render(I);for(let Dt=0,Ht=Et.length;Dt<Ht;Dt++){let Vt=Et[Dt];ie(m,I,Vt,Vt.viewport)}}else j.length>0&&se(ot,j,I,Z),pt&&nt.render(I),ie(m,I,Z);P!==null&&(N.updateMultisampleRenderTarget(P),N.updateRenderTargetMipmap(P)),I.isScene===!0&&I.onAfterRender(_,I,Z),et.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],vt===!0&&H.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function ae(I,Z,rt,ot){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)rt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ct.intersectsSprite(I)){ot&&Ot.setFromMatrixPosition(I.matrixWorld).applyMatrix4(At);let Dt=w.update(I),Ht=I.material;Ht.visible&&m.push(I,Dt,Ht,rt,Ot.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ct.intersectsObject(I))){let Dt=w.update(I),Ht=I.material;if(ot&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ot.copy(I.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Ot.copy(Dt.boundingSphere.center)),Ot.applyMatrix4(I.matrixWorld).applyMatrix4(At)),Array.isArray(Ht)){let Vt=Dt.groups;for(let Jt=0,jt=Vt.length;Jt<jt;Jt++){let kt=Vt[Jt],ue=Ht[kt.materialIndex];ue&&ue.visible&&m.push(I,Dt,ue,rt,Ot.z,kt)}}else Ht.visible&&m.push(I,Dt,Ht,rt,Ot.z,null)}}let Et=I.children;for(let Dt=0,Ht=Et.length;Dt<Ht;Dt++)ae(Et[Dt],Z,rt,ot)}function ie(I,Z,rt,ot){let j=I.opaque,Et=I.transmissive,Dt=I.transparent;p.setupLightsView(rt),vt===!0&&H.setGlobalState(_.clippingPlanes,rt),ot&&wt.viewport(C.copy(ot)),j.length>0&&xe(j,Z,rt),Et.length>0&&xe(Et,Z,rt),Dt.length>0&&xe(Dt,Z,rt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function se(I,Z,rt,ot){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ot.id]===void 0&&(p.state.transmissionRenderTarget[ot.id]=new De(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?en:Kn,minFilter:es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let Et=p.state.transmissionRenderTarget[ot.id],Dt=ot.viewport||C;Et.setSize(Dt.z,Dt.w);let Ht=_.getRenderTarget();_.setRenderTarget(Et),_.getClearColor(V),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),pt&&nt.render(rt);let Vt=_.toneMapping;_.toneMapping=Pi;let Jt=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),p.setupLightsView(ot),vt===!0&&H.setGlobalState(_.clippingPlanes,ot),xe(I,rt,ot),N.updateMultisampleRenderTarget(Et),N.updateRenderTargetMipmap(Et),gt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let kt=0,ue=Z.length;kt<ue;kt++){let Se=Z[kt],Te=Se.object,wn=Se.geometry,de=Se.material,Xt=Se.group;if(de.side===ke&&Te.layers.test(ot.layers)){let hi=de.side;de.side=Ge,de.needsUpdate=!0,Rn(Te,rt,ot,wn,de,Xt),de.side=hi,de.needsUpdate=!0,jt=!0}}jt===!0&&(N.updateMultisampleRenderTarget(Et),N.updateRenderTargetMipmap(Et))}_.setRenderTarget(Ht),_.setClearColor(V,W),Jt!==void 0&&(ot.viewport=Jt),_.toneMapping=Vt}function xe(I,Z,rt){let ot=Z.isScene===!0?Z.overrideMaterial:null;for(let j=0,Et=I.length;j<Et;j++){let Dt=I[j],Ht=Dt.object,Vt=Dt.geometry,Jt=ot===null?Dt.material:ot,jt=Dt.group;Ht.layers.test(rt.layers)&&Rn(Ht,Z,rt,Vt,Jt,jt)}}function Rn(I,Z,rt,ot,j,Et){I.onBeforeRender(_,Z,rt,ot,j,Et),I.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),j.onBeforeRender(_,Z,rt,ot,I,Et),j.transparent===!0&&j.side===ke&&j.forceSinglePass===!1?(j.side=Ge,j.needsUpdate=!0,_.renderBufferDirect(rt,Z,ot,j,I,Et),j.side=Ln,j.needsUpdate=!0,_.renderBufferDirect(rt,Z,ot,j,I,Et),j.side=ke):_.renderBufferDirect(rt,Z,ot,j,I,Et),I.onAfterRender(_,Z,rt,ot,j,Et)}function an(I,Z,rt){Z.isScene!==!0&&(Z=$t);let ot=It.get(I),j=p.state.lights,Et=p.state.shadowsArray,Dt=j.state.version,Ht=B.getParameters(I,j.state,Et,Z,rt),Vt=B.getProgramCacheKey(Ht),Jt=ot.programs;ot.environment=I.isMeshStandardMaterial?Z.environment:null,ot.fog=Z.fog,ot.envMap=(I.isMeshStandardMaterial?$:R).get(I.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,Jt===void 0&&(I.addEventListener("dispose",Tt),Jt=new Map,ot.programs=Jt);let jt=Jt.get(Vt);if(jt!==void 0){if(ot.currentProgram===jt&&ot.lightsStateVersion===Dt)return fr(I,Ht),jt}else Ht.uniforms=B.getUniforms(I),I.onBeforeCompile(Ht,_),jt=B.acquireProgram(Ht,Vt),Jt.set(Vt,jt),ot.uniforms=Ht.uniforms;let kt=ot.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(kt.clippingPlanes=H.uniform),fr(I,Ht),ot.needsLights=wp(I),ot.lightsStateVersion=Dt,ot.needsLights&&(kt.ambientLightColor.value=j.state.ambient,kt.lightProbe.value=j.state.probe,kt.directionalLights.value=j.state.directional,kt.directionalLightShadows.value=j.state.directionalShadow,kt.spotLights.value=j.state.spot,kt.spotLightShadows.value=j.state.spotShadow,kt.rectAreaLights.value=j.state.rectArea,kt.ltc_1.value=j.state.rectAreaLTC1,kt.ltc_2.value=j.state.rectAreaLTC2,kt.pointLights.value=j.state.point,kt.pointLightShadows.value=j.state.pointShadow,kt.hemisphereLights.value=j.state.hemi,kt.directionalShadowMap.value=j.state.directionalShadowMap,kt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,kt.spotShadowMap.value=j.state.spotShadowMap,kt.spotLightMatrix.value=j.state.spotLightMatrix,kt.spotLightMap.value=j.state.spotLightMap,kt.pointShadowMap.value=j.state.pointShadowMap,kt.pointShadowMatrix.value=j.state.pointShadowMatrix),ot.currentProgram=jt,ot.uniformsList=null,jt}function bn(I){if(I.uniformsList===null){let Z=I.currentProgram.getUniforms();I.uniformsList=Fs.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function fr(I,Z){let rt=It.get(I);rt.outputColorSpace=Z.outputColorSpace,rt.batching=Z.batching,rt.batchingColor=Z.batchingColor,rt.instancing=Z.instancing,rt.instancingColor=Z.instancingColor,rt.instancingMorph=Z.instancingMorph,rt.skinning=Z.skinning,rt.morphTargets=Z.morphTargets,rt.morphNormals=Z.morphNormals,rt.morphColors=Z.morphColors,rt.morphTargetsCount=Z.morphTargetsCount,rt.numClippingPlanes=Z.numClippingPlanes,rt.numIntersection=Z.numClipIntersection,rt.vertexAlphas=Z.vertexAlphas,rt.vertexTangents=Z.vertexTangents,rt.toneMapping=Z.toneMapping}function Sp(I,Z,rt,ot,j){Z.isScene!==!0&&(Z=$t),N.resetTextureUnits();let Et=Z.fog,Dt=ot.isMeshStandardMaterial?Z.environment:null,Ht=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:js,Vt=(ot.isMeshStandardMaterial?$:R).get(ot.envMap||Dt),Jt=ot.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,jt=!!rt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),kt=!!rt.morphAttributes.position,ue=!!rt.morphAttributes.normal,Se=!!rt.morphAttributes.color,Te=Pi;ot.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Te=_.toneMapping);let wn=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,de=wn!==void 0?wn.length:0,Xt=It.get(ot),hi=p.state.lights;if(vt===!0&&(Ct===!0||I!==S)){let Nn=I===S&&ot.id===b;H.setState(ot,I,Nn)}let pe=!1;ot.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==hi.state.version||Xt.outputColorSpace!==Ht||j.isBatchedMesh&&Xt.batching===!1||!j.isBatchedMesh&&Xt.batching===!0||j.isBatchedMesh&&Xt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Xt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Xt.instancing===!1||!j.isInstancedMesh&&Xt.instancing===!0||j.isSkinnedMesh&&Xt.skinning===!1||!j.isSkinnedMesh&&Xt.skinning===!0||j.isInstancedMesh&&Xt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Xt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Xt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Xt.instancingMorph===!1&&j.morphTexture!==null||Xt.envMap!==Vt||ot.fog===!0&&Xt.fog!==Et||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==H.numPlanes||Xt.numIntersection!==H.numIntersection)||Xt.vertexAlphas!==Jt||Xt.vertexTangents!==jt||Xt.morphTargets!==kt||Xt.morphNormals!==ue||Xt.morphColors!==Se||Xt.toneMapping!==Te||Xt.morphTargetsCount!==de)&&(pe=!0):(pe=!0,Xt.__version=ot.version);let qn=Xt.currentProgram;pe===!0&&(qn=an(ot,Z,j));let ms=!1,Cn=!1,dr=!1,Ae=qn.getUniforms(),ni=Xt.uniforms;if(wt.useProgram(qn.program)&&(ms=!0,Cn=!0,dr=!0),ot.id!==b&&(b=ot.id,Cn=!0),ms||S!==I){wt.buffers.depth.getReversed()?(yt.copy(I.projectionMatrix),Mm(yt),Sm(yt),Ae.setValue(k,"projectionMatrix",yt)):Ae.setValue(k,"projectionMatrix",I.projectionMatrix),Ae.setValue(k,"viewMatrix",I.matrixWorldInverse);let Si=Ae.map.cameraPosition;Si!==void 0&&Si.setValue(k,Ft.setFromMatrixPosition(I.matrixWorld)),Lt.logarithmicDepthBuffer&&Ae.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Ae.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),S!==I&&(S=I,Cn=!0,dr=!0)}if(j.isSkinnedMesh){Ae.setOptional(k,j,"bindMatrix"),Ae.setOptional(k,j,"bindMatrixInverse");let Nn=j.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Ae.setValue(k,"boneTexture",Nn.boneTexture,N))}j.isBatchedMesh&&(Ae.setOptional(k,j,"batchingTexture"),Ae.setValue(k,"batchingTexture",j._matricesTexture,N),Ae.setOptional(k,j,"batchingIdTexture"),Ae.setValue(k,"batchingIdTexture",j._indirectTexture,N),Ae.setOptional(k,j,"batchingColorTexture"),j._colorsTexture!==null&&Ae.setValue(k,"batchingColorTexture",j._colorsTexture,N));let pr=rt.morphAttributes;if((pr.position!==void 0||pr.normal!==void 0||pr.color!==void 0)&&at.update(j,rt,qn),(Cn||Xt.receiveShadow!==j.receiveShadow)&&(Xt.receiveShadow=j.receiveShadow,Ae.setValue(k,"receiveShadow",j.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(ni.envMap.value=Vt,ni.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&Z.environment!==null&&(ni.envMapIntensity.value=Z.environmentIntensity),Cn&&(Ae.setValue(k,"toneMappingExposure",_.toneMappingExposure),Xt.needsLights&&bp(ni,dr),Et&&ot.fog===!0&&O.refreshFogUniforms(ni,Et),O.refreshMaterialUniforms(ni,ot,J,K,p.state.transmissionRenderTarget[I.id]),Fs.upload(k,bn(Xt),ni,N)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Fs.upload(k,bn(Xt),ni,N),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Ae.setValue(k,"center",j.center),Ae.setValue(k,"modelViewMatrix",j.modelViewMatrix),Ae.setValue(k,"normalMatrix",j.normalMatrix),Ae.setValue(k,"modelMatrix",j.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let Nn=ot.uniformsGroups;for(let Si=0,bi=Nn.length;Si<bi;Si++){let Lu=Nn[Si];z.update(Lu,qn),z.bind(Lu,qn)}}return qn}function bp(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function wp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(I,Z,rt){It.get(I.texture).__webglTexture=Z,It.get(I.depthTexture).__webglTexture=rt;let ot=It.get(I);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=rt===void 0,ot.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Z){let rt=It.get(I);rt.__webglFramebuffer=Z,rt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(I,Z=0,rt=0){P=I,T=Z,E=rt;let ot=!0,j=null,Et=!1,Dt=!1;if(I){let Vt=It.get(I);if(Vt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(k.FRAMEBUFFER,null),ot=!1;else if(Vt.__webglFramebuffer===void 0)N.setupRenderTarget(I);else if(Vt.__hasExternalTextures)N.rebindTextures(I,It.get(I.texture).__webglTexture,It.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let kt=I.depthTexture;if(Vt.__boundDepthTexture!==kt){if(kt!==null&&It.has(kt)&&(I.width!==kt.image.width||I.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(I)}}let Jt=I.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Dt=!0);let jt=It.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(jt[Z])?j=jt[Z][rt]:j=jt[Z],Et=!0):I.samples>0&&N.useMultisampledRTT(I)===!1?j=It.get(I).__webglMultisampledFramebuffer:Array.isArray(jt)?j=jt[rt]:j=jt,C.copy(I.viewport),D.copy(I.scissor),F=I.scissorTest}else C.copy(St).multiplyScalar(J).floor(),D.copy(Ut).multiplyScalar(J).floor(),F=Zt;if(wt.bindFramebuffer(k.FRAMEBUFFER,j)&&ot&&wt.drawBuffers(I,j),wt.viewport(C),wt.scissor(D),wt.setScissorTest(F),Et){let Vt=It.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Vt.__webglTexture,rt)}else if(Dt){let Vt=It.get(I.texture),Jt=Z||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Vt.__webglTexture,rt||0,Jt)}b=-1},this.readRenderTargetPixels=function(I,Z,rt,ot,j,Et,Dt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=It.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ht=Ht[Dt]),Ht){wt.bindFramebuffer(k.FRAMEBUFFER,Ht);try{let Vt=I.texture,Jt=Vt.format,jt=Vt.type;if(!Lt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-ot&&rt>=0&&rt<=I.height-j&&k.readPixels(Z,rt,ot,j,mt.convert(Jt),mt.convert(jt),Et)}finally{let Vt=P!==null?It.get(P).__webglFramebuffer:null;wt.bindFramebuffer(k.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(I,Z,rt,ot,j,Et,Dt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=It.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ht=Ht[Dt]),Ht){let Vt=I.texture,Jt=Vt.format,jt=Vt.type;if(!Lt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=I.width-ot&&rt>=0&&rt<=I.height-j){wt.bindFramebuffer(k.FRAMEBUFFER,Ht);let kt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,kt),k.bufferData(k.PIXEL_PACK_BUFFER,Et.byteLength,k.STREAM_READ),k.readPixels(Z,rt,ot,j,mt.convert(Jt),mt.convert(jt),0);let ue=P!==null?It.get(P).__webglFramebuffer:null;wt.bindFramebuffer(k.FRAMEBUFFER,ue);let Se=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await _m(k,Se,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,kt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Et),k.deleteBuffer(kt),k.deleteSync(Se),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Z=null,rt=0){I.isTexture!==!0&&(Sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,I=arguments[1]);let ot=Math.pow(2,-rt),j=Math.floor(I.image.width*ot),Et=Math.floor(I.image.height*ot),Dt=Z!==null?Z.x:0,Ht=Z!==null?Z.y:0;N.setTexture2D(I,0),k.copyTexSubImage2D(k.TEXTURE_2D,rt,0,0,Dt,Ht,j,Et),wt.unbindTexture()},this.copyTextureToTexture=function(I,Z,rt=null,ot=null,j=0){I.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,I=arguments[1],Z=arguments[2],j=arguments[3]||0,rt=null);let Et,Dt,Ht,Vt,Jt,jt,kt,ue,Se,Te=I.isCompressedTexture?I.mipmaps[j]:I.image;rt!==null?(Et=rt.max.x-rt.min.x,Dt=rt.max.y-rt.min.y,Ht=rt.isBox3?rt.max.z-rt.min.z:1,Vt=rt.min.x,Jt=rt.min.y,jt=rt.isBox3?rt.min.z:0):(Et=Te.width,Dt=Te.height,Ht=Te.depth||1,Vt=0,Jt=0,jt=0),ot!==null?(kt=ot.x,ue=ot.y,Se=ot.z):(kt=0,ue=0,Se=0);let wn=mt.convert(Z.format),de=mt.convert(Z.type),Xt;Z.isData3DTexture?(N.setTexture3D(Z,0),Xt=k.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(N.setTexture2DArray(Z,0),Xt=k.TEXTURE_2D_ARRAY):(N.setTexture2D(Z,0),Xt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Z.unpackAlignment);let hi=k.getParameter(k.UNPACK_ROW_LENGTH),pe=k.getParameter(k.UNPACK_IMAGE_HEIGHT),qn=k.getParameter(k.UNPACK_SKIP_PIXELS),ms=k.getParameter(k.UNPACK_SKIP_ROWS),Cn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Te.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Te.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Vt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Jt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,jt);let dr=I.isDataArrayTexture||I.isData3DTexture,Ae=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let ni=It.get(I),pr=It.get(Z),Nn=It.get(ni.__renderTarget),Si=It.get(pr.__renderTarget);wt.bindFramebuffer(k.READ_FRAMEBUFFER,Nn.__webglFramebuffer),wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Si.__webglFramebuffer);for(let bi=0;bi<Ht;bi++)dr&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.get(I).__webglTexture,j,jt+bi),I.isDepthTexture?(Ae&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.get(Z).__webglTexture,j,Se+bi),k.blitFramebuffer(Vt,Jt,Et,Dt,kt,ue,Et,Dt,k.DEPTH_BUFFER_BIT,k.NEAREST)):Ae?k.copyTexSubImage3D(Xt,j,kt,ue,Se+bi,Vt,Jt,Et,Dt):k.copyTexSubImage2D(Xt,j,kt,ue,Se+bi,Vt,Jt,Et,Dt);wt.bindFramebuffer(k.READ_FRAMEBUFFER,null),wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ae?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(Xt,j,kt,ue,Se,Et,Dt,Ht,wn,de,Te.data):Z.isCompressedArrayTexture?k.compressedTexSubImage3D(Xt,j,kt,ue,Se,Et,Dt,Ht,wn,Te.data):k.texSubImage3D(Xt,j,kt,ue,Se,Et,Dt,Ht,wn,de,Te):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,j,kt,ue,Et,Dt,wn,de,Te.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,j,kt,ue,Te.width,Te.height,wn,Te.data):k.texSubImage2D(k.TEXTURE_2D,j,kt,ue,Et,Dt,wn,de,Te);k.pixelStorei(k.UNPACK_ROW_LENGTH,hi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pe),k.pixelStorei(k.UNPACK_SKIP_PIXELS,qn),k.pixelStorei(k.UNPACK_SKIP_ROWS,ms),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Cn),j===0&&Z.generateMipmaps&&k.generateMipmap(Xt),wt.unbindTexture()},this.copyTextureToTexture3D=function(I,Z,rt=null,ot=null,j=0){return I.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,ot=arguments[1]||null,I=arguments[2],Z=arguments[3],j=arguments[4]||0),Sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Z,rt,ot,j)},this.initRenderTarget=function(I){It.get(I).__webglFramebuffer===void 0&&N.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?N.setTextureCube(I,0):I.isData3DTexture?N.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?N.setTexture2DArray(I,0):N.setTexture2D(I,0),wt.unbindTexture()},this.resetState=function(){T=0,E=0,P=null,wt.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}},oa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ur=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var si=class extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ye,u=Ye,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nr=class extends fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ps=new Wt,Uf=new Wt,Fo=[],Nf=new ve,m2=new Wt,yr=new Pt,_r=new xn,_n=class extends Pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,m2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ve),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),Nf.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Nf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),_r.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),t.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),Uf.multiplyMatrices(n,Ps),yr.matrixWorld=Uf,yr.raycast(t,Fo);for(let o=0,a=Fo.length;o<a;o++){let l=Fo[o];l.instanceId=r,l.object=this,e.push(l)}Fo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new si(new Float32Array(s*this.count),s,this.count,Hh,Hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function $l(i,t){return i-t}function g2(i,t){return i.z-t.z}function x2(i,t){return t.z-i.z}var oh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=s}reset(){this.list.length=0,this.index=0}},En=new Wt,v2=new Bt(1,1,1),tc=new Gs,Oo=new ve,ji=new xn,Mr=new L,Bf=new L,y2=new L,ec=new oh,hn=new Pt,zo=[];function _2(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,i.getComponent(r,o))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function Ki(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var aa=class extends Pt{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(t,e,n=e*2,s){super(new be,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new si(e,t,t,gn,Hn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new si(e,t,t,Ca,Ii);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new si(e,t,t,gn,Hn);n.colorSpace=re.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,u=new a.constructor(n*l),h=new fe(u,l,c);e.setAttribute(r,h)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new fe(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ve);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,En),this.getBoundingBoxAt(r,Oo).applyMatrix4(En),t.union(Oo)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,En),this.getBoundingSphereAt(r,ji).applyMatrix4(En),t.union(ji)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort($l),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;En.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(v2.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?o.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort($l),l=this._availableGeometryIds.shift(),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(s&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let u in n.attributes){let h=e.getAttribute(u),f=n.getAttribute(u);_2(h,f,l);let d=h.itemSize;for(let g=h.count,v=c;g<v;g++){let m=l+g;for(let p=0;p<d;p++)f.setComponent(m,p,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(s){let u=a.indexStart,h=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let f=0;f<o.count;f++)r.setX(u+f,l+o.getX(f));for(let f=o.count,d=h;f<d;f++)r.setX(u+f,l);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?this:(e[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this)}optimize(){let t=0,e=0,n=this._geometryInfo,s=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=s[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:u,vertexStart:h,reservedIndexCount:f}=c,d=r.index,g=d.array,v=t-h;for(let m=u;m<u+f;m++)g[m]=g[m]+v;d.array.copyWithin(e,u,u+f),d.addUpdateRange(e,f),c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:u,reservedVertexCount:h}=c,f=r.attributes;for(let d in f){let g=f[d],{array:v,itemSize:m}=g;v.copyWithin(t*m,u*m,(u+h)*m),g.addUpdateRange(t*m,h*m)}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new ve,o=n.index,a=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let u=l;o&&(u=o.getX(u)),r.expandByPoint(Mr.fromBufferAttribute(a,u))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new xn;this.getBoundingBoxAt(t,Oo),Oo.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=s.start,u=s.start+s.count;c<u;c++){let h=c;o&&(h=o.getX(h)),Mr.fromBufferAttribute(a,h),l=Math.max(l,r.center.distanceToSquared(Mr))}r.radius=Math.sqrt(l),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){let n=this._instanceInfo,s=this._matricesTexture,r=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?this:(e.toArray(r,t*16),s.needsUpdate=!0,this)}getMatrixAt(t,e){let n=this._instanceInfo,s=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?null:e.fromArray(s,t*16)}setColorAt(t,e){this._colorsTexture===null&&this._initColorsTexture();let n=this._colorsTexture,s=this._colorsTexture.image.data,r=this._instanceInfo;return t>=r.length||r[t].active===!1?this:(e.toArray(s,t*4),n.needsUpdate=!0,this)}getColorAt(t,e){let n=this._colorsTexture.image.data,s=this._instanceInfo;return t>=s.length||s[t].active===!1?null:e.fromArray(n,t*4)}setVisibleAt(t,e){let n=this._instanceInfo;return t>=n.length||n[t].active===!1||n[t].visible===e?this:(n[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?!1:e[t].visible}setGeometryIdAt(t,e){let n=this._instanceInfo,s=this._geometryInfo;return t>=n.length||n[t].active===!1||e>=s.length||s[e].active===!1?null:(n[t].geometryIndex=e,this)}getGeometryIdAt(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?-1:e[t].geometryIndex}getGeometryRangeAt(t,e={}){if(t<0||t>=this._geometryCount)return null;let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort($l);e[e.length-1]===n.length;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);Ki(this._multiDrawCounts,s),Ki(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Ki(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Ki(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Ki(l.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new be,this._initializeGeometry(r));let o=this.geometry;r.index&&Ki(r.index.array,o.index.array);for(let a in r.attributes)Ki(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;hn.material=this.material,hn.geometry.index=o.index,hn.geometry.attributes=o.attributes,hn.geometry.boundingBox===null&&(hn.geometry.boundingBox=new ve),hn.geometry.boundingSphere===null&&(hn.geometry.boundingSphere=new xn);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,u=s[c];hn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,hn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,hn.geometry.boundingBox),this.getBoundingSphereAt(c,hn.geometry.boundingSphere),hn.raycast(t,zo);for(let h=0,f=zo.length;h<f;h++){let d=zo[h];d.object=this,d.batchId=a,e.push(d)}zo.length=0}hn.material=null,hn.geometry.index=null,hn.geometry.attributes={},hn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(t,e,n,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=s.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,h=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,g=d.image.data;f&&(En.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),tc.setFromProjectionMatrix(En,t.coordinateSystem));let v=0;if(this.sortObjects){En.copy(this.matrixWorld).invert(),Mr.setFromMatrixPosition(n.matrixWorld).applyMatrix4(En),Bf.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(En);for(let x=0,y=l.length;x<y;x++)if(l[x].visible&&l[x].active){let _=l[x].geometryIndex;this.getMatrixAt(x,En),this.getBoundingSphereAt(_,ji).applyMatrix4(En);let A=!1;if(f&&(A=!tc.intersectsSphere(ji)),!A){let T=h[_],E=y2.subVectors(ji.center,Mr).dot(Bf);ec.push(T.start,T.count,E,x)}}let m=ec.list,p=this.customSort;p===null?m.sort(r.transparent?x2:g2):p.call(this,m,n);for(let x=0,y=m.length;x<y;x++){let _=m[x];c[v]=_.start*a,u[v]=_.count,g[v]=_.index,v++}ec.reset()}else for(let m=0,p=l.length;m<p;m++)if(l[m].visible&&l[m].active){let x=l[m].geometryIndex,y=!1;if(f&&(this.getMatrixAt(m,En),this.getBoundingSphereAt(x,ji).applyMatrix4(En),y=!tc.intersectsSphere(ji)),!y){let _=h[x];c[v]=_.start*a,u[v]=_.count,g[v]=m,v++}}d.needsUpdate=!0,this._multiDrawCount=v,this._visibilityChanged=!1}onBeforeShadow(t,e,n,s,r,o){this.onBeforeRender(t,null,s,r,o)}};var la=class extends Ke{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new lt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],o=[],a=new L,l=new Wt;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ve(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Br=class extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ah=class extends Br{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ho=new L,nc=new Yh,ic=new Yh,sc=new Yh,lh=class extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Ho.subVectors(s[0],s[1]).add(s[0]),c=Ho);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ho.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ho),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),nc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,v,m),ic.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,v,m),sc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),ic.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),sc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(nc.calc(l),ic.calc(l),sc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ff(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function M2(i,t){let e=1-i;return e*e*t}function S2(i,t){return 2*(1-i)*i*t}function b2(i,t){return i*i*t}function Ar(i,t,e,n){return M2(i,t)+S2(i,e)+b2(i,n)}function w2(i,t){let e=1-i;return e*e*e*t}function E2(i,t){let e=1-i;return 3*e*e*i*t}function T2(i,t){return 3*(1-i)*i*i*t}function A2(i,t){return i*i*i*t}function Rr(i,t,e,n,s){return w2(i,t)+E2(i,e)+T2(i,n)+A2(i,s)}var ca=class extends Vn{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,s.x,r.x,o.x,a.x),Rr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ch=class extends Vn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,s.x,r.x,o.x,a.x),Rr(t,s.y,r.y,o.y,a.y),Rr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends Vn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hh=class extends Vn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends Vn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,s.x,r.x,o.x),Ar(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uh=class extends Vn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,s.x,r.x,o.x),Ar(t,s.y,r.y,o.y),Ar(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Ff(a,l.x,c.x,u.x,h.x),Ff(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},fh=Object.freeze({__proto__:null,ArcCurve:ah,CatmullRomCurve3:lh,CubicBezierCurve:ca,CubicBezierCurve3:ch,EllipseCurve:Br,LineCurve:ha,LineCurve3:hh,QuadraticBezierCurve:ua,QuadraticBezierCurve3:uh,SplineCurve:fa}),dh=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new fh[s.type]().fromJSON(s))}return this}},Fr=class extends dh{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ha(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ua(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ca(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Br(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ph=class i extends be{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ve(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new L,f=new lt,d=new L,g=new L,v=new L,m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let x=0;x<=e;x++){let y=n+x*u*s,_=Math.sin(y),A=Math.cos(y);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*_,h.y=t[T].y,h.z=t[T].x*A,o.push(h.x,h.y,h.z),f.x=x/e,f.y=T/(t.length-1),a.push(f.x,f.y);let E=l[3*T+0]*_,P=l[3*T+1],b=l[3*T+0]*A;c.push(E,P,b)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let _=y+x*t.length,A=_,T=_+t.length,E=_+t.length+1,P=_+1;r.push(A,T,P),r.push(E,P,T)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Bi=class i extends ph{constructor(t=1,e=1,n=4,s=8){let r=new Fr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Or=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,u=new lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ce=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,v=[],m=n/2,p=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function x(){let _=new L,A=new L,T=0,E=(e-t)/n;for(let P=0;P<=r;P++){let b=[],S=P/r,C=S*(e-t)+t;for(let D=0;D<=s;D++){let F=D/s,V=F*l+a,W=Math.sin(V),G=Math.cos(V);A.x=C*W,A.y=-S*n+m,A.z=C*G,h.push(A.x,A.y,A.z),_.set(W,E,G).normalize(),f.push(_.x,_.y,_.z),d.push(F,1-S),b.push(g++)}v.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let S=v[b][P],C=v[b+1][P],D=v[b+1][P+1],F=v[b][P+1];(t>0||b!==0)&&(u.push(S,C,F),T+=3),(e>0||b!==r-1)&&(u.push(C,D,F),T+=3)}c.addGroup(p,T,0),p+=T}function y(_){let A=g,T=new lt,E=new L,P=0,b=_===!0?t:e,S=_===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let C=g;for(let D=0;D<=s;D++){let V=D/s*l+a,W=Math.cos(V),G=Math.sin(V);E.x=b*G,E.y=m*S,E.z=b*W,h.push(E.x,E.y,E.z),f.push(0,S,0),T.x=W*.5+.5,T.y=G*.5*S+.5,d.push(T.x,T.y),g++}for(let D=0;D<s;D++){let F=A+D,V=C+D;_===!0?u.push(V,V+1,F):u.push(V+1,V,F),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yi=class i extends Ce{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},da=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new L,_=new L,A=new L;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],_),d(e[T+2],A),l(y,_,A,x)}function l(x,y,_,A){let T=A+1,E=[];for(let P=0;P<=T;P++){E[P]=[];let b=x.clone().lerp(_,P/T),S=y.clone().lerp(_,P/T),C=T-P;for(let D=0;D<=C;D++)D===0&&P===T?E[P][D]=b:E[P][D]=b.clone().lerp(S,D/C)}for(let P=0;P<T;P++)for(let b=0;b<2*(T-P)-1;b++){let S=Math.floor(b/2);b%2===0?(f(E[P][S+1]),f(E[P+1][S]),f(E[P][S])):(f(E[P][S+1]),f(E[P+1][S+1]),f(E[P+1][S]))}}function c(x){let y=new L;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(x),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let x=new L;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let _=m(x)/2/Math.PI+.5,A=p(x)/Math.PI+.5;o.push(_,1-A)}g(),h()}function h(){for(let x=0;x<o.length;x+=6){let y=o[x+0],_=o[x+2],A=o[x+4],T=Math.max(y,_,A),E=Math.min(y,_,A);T>.9&&E<.1&&(y<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,y){let _=x*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){let x=new L,y=new L,_=new L,A=new L,T=new lt,E=new lt,P=new lt;for(let b=0,S=0;b<r.length;b+=9,S+=6){x.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),T.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),P.set(o[S+4],o[S+5]),A.copy(x).add(y).add(_).divideScalar(3);let C=m(A);v(T,S+0,x,C),v(E,S+2,y,C),v(P,S+4,_,C)}}function v(x,y,_,A){A<0&&x.x===1&&(o[y]=x.x-1),_.x===0&&_.z===0&&(o[y]=A/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Ys=class i extends da{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Qn=class extends Fr{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fr().fromJSON(s))}return this}},R2={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=md(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,f,d;if(n&&(r=D2(i,t,r,e)),i.length>80*e){a=c=i[0],l=u=i[1];for(let g=e;g<s;g+=e)h=i[g],f=i[g+1],h<a&&(a=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);d=Math.max(c-a,u-l),d=d!==0?32767/d:0}return zr(r,o,e,a,l,d,0),o}};function md(i,t,e,n,s){let r,o;if(s===W2(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Of(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Of(r,i[r],i[r+1],o);return o&&La(o,o.next)&&(Vr(o),o=o.next),o}function ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(La(e,e.next)||Le(e.prev,e,e.next)===0)){if(Vr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&O2(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?P2(i,n,s,r):C2(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Vr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=I2(ss(i),t,e),zr(i,t,e,n,s,r,2)):o===2&&L2(i,t,e,n,s,r):zr(ss(i),t,e,n,s,r,1);break}}}function C2(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Ds(s,a,r,l,o,c,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function P2(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Le(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,v=a>l?a>c?a:c:l>c?l:c,m=u>h?u>f?u:f:h>f?h:f,p=mh(d,g,t,e,n),x=mh(v,m,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ds(a,u,l,h,c,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ds(a,u,l,h,c,f,_.x,_.y)&&Le(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ds(a,u,l,h,c,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ds(a,u,l,h,c,f,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function I2(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!La(s,r)&&gd(s,n,n.next,r)&&Hr(s,r)&&Hr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Vr(n),Vr(n.next),n=i=r),n=n.next}while(n!==i);return ss(n)}function L2(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&V2(o,a)){let l=xd(o,a);o=ss(o,o.next),l=ss(l,l.next),zr(o,t,e,n,s,r,0),zr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function D2(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=md(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(H2(c));for(s.sort(U2),r=0;r<s.length;r++)e=N2(s[r],e);return e}function U2(i,t){return i.x-t.x}function N2(i,t){let e=B2(i,t);if(!e)return t;let n=xd(e,i);return ss(n,n.next),ss(e,e.next)}function B2(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ds(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),Hr(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&F2(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function F2(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function O2(i,t,e,n){let s=i;do s.z===0&&(s.z=mh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,z2(s)}function z2(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function mh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function H2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ds(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function V2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!k2(i,t)&&(Hr(i,t)&&Hr(t,i)&&G2(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||La(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function La(i,t){return i.x===t.x&&i.y===t.y}function gd(i,t,e,n){let s=ko(Le(i,t,e)),r=ko(Le(i,t,n)),o=ko(Le(e,n,i)),a=ko(Le(e,n,t));return!!(s!==r&&o!==a||s===0&&Vo(i,e,t)||r===0&&Vo(i,n,t)||o===0&&Vo(e,i,n)||a===0&&Vo(e,t,n))}function Vo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ko(i){return i>0?1:i<0?-1:0}function k2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&gd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hr(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function G2(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xd(i,t){let e=new gh(i.i,i.x,i.y),n=new gh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Of(i,t,e,n){let s=new gh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function W2(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ns=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];zf(t),Hf(n,t);let o=t.length;e.forEach(zf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Hf(n,e[l]);let a=R2.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function zf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var oi=class i extends be{constructor(t=new Qn([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:X2,y,_=!1,A,T,E,P;p&&(y=p.getSpacedPoints(u),_=!0,f=!1,A=p.computeFrenetFrames(u,!1),T=new L,E=new L,P=new L),f||(m=0,d=0,g=0,v=0);let b=a.extractPoints(c),S=b.shape,C=b.holes;if(!ns.isClockWise(S)){S=S.reverse();for(let pt=0,Mt=C.length;pt<Mt;pt++){let k=C[pt];ns.isClockWise(k)&&(C[pt]=k.reverse())}}let F=ns.triangulateShape(S,C),V=S;for(let pt=0,Mt=C.length;pt<Mt;pt++){let k=C[pt];S=S.concat(k)}function W(pt,Mt,k){return Mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),pt.clone().addScaledVector(Mt,k)}let G=S.length,K=F.length;function J(pt,Mt,k){let Nt,gt,Lt,wt=pt.x-Mt.x,Yt=pt.y-Mt.y,It=k.x-pt.x,N=k.y-pt.y,R=wt*wt+Yt*Yt,$=wt*N-Yt*It;if(Math.abs($)>Number.EPSILON){let ut=Math.sqrt(R),M=Math.sqrt(It*It+N*N),w=Mt.x-Yt/ut,B=Mt.y+wt/ut,O=k.x-N/M,U=k.y+It/M,Y=((O-w)*N-(U-B)*It)/(wt*N-Yt*It);Nt=w+wt*Y-pt.x,gt=B+Yt*Y-pt.y;let H=Nt*Nt+gt*gt;if(H<=2)return new lt(Nt,gt);Lt=Math.sqrt(H/2)}else{let ut=!1;wt>Number.EPSILON?It>Number.EPSILON&&(ut=!0):wt<-Number.EPSILON?It<-Number.EPSILON&&(ut=!0):Math.sign(Yt)===Math.sign(N)&&(ut=!0),ut?(Nt=-Yt,gt=wt,Lt=Math.sqrt(R)):(Nt=wt,gt=Yt,Lt=Math.sqrt(R/2))}return new lt(Nt/Lt,gt/Lt)}let st=[];for(let pt=0,Mt=V.length,k=Mt-1,Nt=pt+1;pt<Mt;pt++,k++,Nt++)k===Mt&&(k=0),Nt===Mt&&(Nt=0),st[pt]=J(V[pt],V[k],V[Nt]);let xt=[],St,Ut=st.concat();for(let pt=0,Mt=C.length;pt<Mt;pt++){let k=C[pt];St=[];for(let Nt=0,gt=k.length,Lt=gt-1,wt=Nt+1;Nt<gt;Nt++,Lt++,wt++)Lt===gt&&(Lt=0),wt===gt&&(wt=0),St[Nt]=J(k[Nt],k[Lt],k[wt]);xt.push(St),Ut=Ut.concat(St)}for(let pt=0;pt<m;pt++){let Mt=pt/m,k=d*Math.cos(Mt*Math.PI/2),Nt=g*Math.sin(Mt*Math.PI/2)+v;for(let gt=0,Lt=V.length;gt<Lt;gt++){let wt=W(V[gt],st[gt],Nt);yt(wt.x,wt.y,-k)}for(let gt=0,Lt=C.length;gt<Lt;gt++){let wt=C[gt];St=xt[gt];for(let Yt=0,It=wt.length;Yt<It;Yt++){let N=W(wt[Yt],St[Yt],Nt);yt(N.x,N.y,-k)}}}let Zt=g+v;for(let pt=0;pt<G;pt++){let Mt=f?W(S[pt],Ut[pt],Zt):S[pt];_?(E.copy(A.normals[0]).multiplyScalar(Mt.x),T.copy(A.binormals[0]).multiplyScalar(Mt.y),P.copy(y[0]).add(E).add(T),yt(P.x,P.y,P.z)):yt(Mt.x,Mt.y,0)}for(let pt=1;pt<=u;pt++)for(let Mt=0;Mt<G;Mt++){let k=f?W(S[Mt],Ut[Mt],Zt):S[Mt];_?(E.copy(A.normals[pt]).multiplyScalar(k.x),T.copy(A.binormals[pt]).multiplyScalar(k.y),P.copy(y[pt]).add(E).add(T),yt(P.x,P.y,P.z)):yt(k.x,k.y,h/u*pt)}for(let pt=m-1;pt>=0;pt--){let Mt=pt/m,k=d*Math.cos(Mt*Math.PI/2),Nt=g*Math.sin(Mt*Math.PI/2)+v;for(let gt=0,Lt=V.length;gt<Lt;gt++){let wt=W(V[gt],st[gt],Nt);yt(wt.x,wt.y,h+k)}for(let gt=0,Lt=C.length;gt<Lt;gt++){let wt=C[gt];St=xt[gt];for(let Yt=0,It=wt.length;Yt<It;Yt++){let N=W(wt[Yt],St[Yt],Nt);_?yt(N.x,N.y+y[u-1].y,y[u-1].x+k):yt(N.x,N.y,h+k)}}}ct(),vt();function ct(){let pt=s.length/3;if(f){let Mt=0,k=G*Mt;for(let Nt=0;Nt<K;Nt++){let gt=F[Nt];At(gt[2]+k,gt[1]+k,gt[0]+k)}Mt=u+m*2,k=G*Mt;for(let Nt=0;Nt<K;Nt++){let gt=F[Nt];At(gt[0]+k,gt[1]+k,gt[2]+k)}}else{for(let Mt=0;Mt<K;Mt++){let k=F[Mt];At(k[2],k[1],k[0])}for(let Mt=0;Mt<K;Mt++){let k=F[Mt];At(k[0]+G*u,k[1]+G*u,k[2]+G*u)}}n.addGroup(pt,s.length/3-pt,0)}function vt(){let pt=s.length/3,Mt=0;Ct(V,Mt),Mt+=V.length;for(let k=0,Nt=C.length;k<Nt;k++){let gt=C[k];Ct(gt,Mt),Mt+=gt.length}n.addGroup(pt,s.length/3-pt,1)}function Ct(pt,Mt){let k=pt.length;for(;--k>=0;){let Nt=k,gt=k-1;gt<0&&(gt=pt.length-1);for(let Lt=0,wt=u+m*2;Lt<wt;Lt++){let Yt=G*Lt,It=G*(Lt+1),N=Mt+Nt+Yt,R=Mt+gt+Yt,$=Mt+gt+It,ut=Mt+Nt+It;Ft(N,R,$,ut)}}}function yt(pt,Mt,k){l.push(pt),l.push(Mt),l.push(k)}function At(pt,Mt,k){Ot(pt),Ot(Mt),Ot(k);let Nt=s.length/3,gt=x.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);$t(gt[0]),$t(gt[1]),$t(gt[2])}function Ft(pt,Mt,k,Nt){Ot(pt),Ot(Mt),Ot(Nt),Ot(Mt),Ot(k),Ot(Nt);let gt=s.length/3,Lt=x.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);$t(Lt[0]),$t(Lt[1]),$t(Lt[3]),$t(Lt[1]),$t(Lt[2]),$t(Lt[3])}function Ot(pt){s.push(l[pt*3+0]),s.push(l[pt*3+1]),s.push(l[pt*3+2])}function $t(pt){r.push(pt.x),r.push(pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Y2(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fh[s.type]().fromJSON(s)),new i(n,t.options)}},X2={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new lt(r,o),new lt(a,l),new lt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new lt(o,1-l),new lt(c,1-h),new lt(f,1-g),new lt(v,1-p)]:[new lt(a,1-l),new lt(u,1-h),new lt(d,1-g),new lt(m,1-p)]}};function Y2(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var pa=class i extends da{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ai=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,f=new L,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],y=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let T=A/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(T+_,1-y),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let y=u[p][x+1],_=u[p][x],A=u[p+1][x],T=u[p+1][x+1];(p!==0||o>0)&&d.push(y,_,T),(p!==n-1||l<Math.PI)&&d.push(_,A,T)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kr=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new L,h=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let v=g/s*r,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,x=(s+1)*d+g;o.push(v,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},ma=class i extends be{constructor(t=1,e=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);let a=[],l=[],c=[],u=[],h=new L,f=new L,d=new L,g=new L,v=new L,m=new L,p=new L;for(let y=0;y<=n;++y){let _=y/n*r*Math.PI*2;x(_,r,o,t,d),x(_+.01,r,o,t,g),m.subVectors(g,d),p.addVectors(g,d),v.crossVectors(m,p),p.crossVectors(v,m),v.normalize(),p.normalize();for(let A=0;A<=s;++A){let T=A/s*Math.PI*2,E=-e*Math.cos(T),P=e*Math.sin(T);h.x=d.x+(E*p.x+P*v.x),h.y=d.y+(E*p.y+P*v.y),h.z=d.z+(E*p.z+P*v.z),l.push(h.x,h.y,h.z),f.subVectors(h,d).normalize(),c.push(f.x,f.y,f.z),u.push(y/n),u.push(A/s)}}for(let y=1;y<=n;y++)for(let _=1;_<=s;_++){let A=(s+1)*(y-1)+(_-1),T=(s+1)*y+(_-1),E=(s+1)*y+_,P=(s+1)*(y-1)+_;a.push(A,T,P),a.push(T,E,P)}this.setIndex(a),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(u,2));function x(y,_,A,T,E){let P=Math.cos(y),b=Math.sin(y),S=A/_*y,C=Math.cos(S);E.x=T*(2+C)*.5*P,E.y=T*(2+C)*b*.5,E.z=T*Math.sin(S)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};var ga=class extends le{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},li=class extends Ni{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xa=class extends li{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var va=class extends Ni{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};function Go(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function q2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xh=class extends qs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fu:r=t,a=2*e-n;break;case Ou:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fu:o=t,l=2*n-e;break;case Ou:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*v+.5*g,_=d*m-d*v;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+x*o[c+A]+y*o[l+A]+_*o[h+A];return r}},vh=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},yh=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Go(e,this.TimeBufferType),this.values=Go(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Go(t.times,Array),values:Go(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case Gc:e=this.InterpolantFactoryMethodLinear;break;case Tl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Gc;case this.InterpolantFactoryMethodSmooth:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&q2(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let v=e[h+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Gc;var rs=class extends $n{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Ko;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var _h=class extends $n{};_h.prototype.ValueTypeName="color";var Mh=class extends $n{};Mh.prototype.ValueTypeName="number";var Sh=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ya=class extends $n{InterpolantFactoryMethodLinear(t){return new Sh(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends $n{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Ko;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var bh=class extends $n{};bh.prototype.ValueTypeName="vector";var Vf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},wh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},Z2=new wh,Gr=class{constructor(t){this.manager=t!==void 0?t:Z2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Eh=class extends Gr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Vf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Lr("img");function l(){u(),Vf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Zs=class extends Gr{constructor(t){super(t)}load(t,e,n,s){let r=new Ke,o=new Eh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},_a=class extends yn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ma=class extends _a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},rc=new Wt,kf=new L,Gf=new L,Th=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;kf.setFromMatrixPosition(t.matrixWorld),e.position.copy(kf),Gf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gf),e.updateMatrixWorld(),rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ah=class extends Th{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sa=class extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Ah}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ba=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Wf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Wf(){return performance.now()}var qh="\\[\\]\\.:\\/",J2=new RegExp("["+qh+"]","g"),Zh="[^"+qh+"]",j2="[^"+qh.replace("\\.","")+"]",K2=/((?:WC+[\/:])*)/.source.replace("WC",Zh),Q2=/(WCOD+)?/.source.replace("WCOD",j2),$2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),tv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),ev=new RegExp("^"+K2+Q2+$2+tv+"$"),nv=["material","materials","bones","map"],Rh=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(J2,"")}static parseTrackName(t){let e=ev.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Rh;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kv=new Float32Array(1);var Xf=new Wt,wa=class{constructor(t,e,n=0,s=1/0){this.ray=new Vs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xf),this}intersectObject(t,e=!0,n=[]){return Ch(t,this,n,e),n.sort(Yf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ch(t[s],this,n,e);return n.sort(Yf),n}};function Yf(i,t){return i.distance-t.distance}function Ch(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ch(r[o],t,e,!0)}}var qf=new L,Wo=new L,Tn=class{constructor(t=new L,e=new L){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){qf.subVectors(t,this.start),Wo.subVectors(this.end,this.start);let n=Wo.dot(Wo),r=Wo.dot(qf)/n;return e&&(r=Ve(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:as}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=as);var Xr=class i extends Pt{constructor(){let t=i.SkyShader,e=new le({name:t.name,uniforms:Ne.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Ge,depthWrite:!1});super(new Ue(1,1,1),e),this.isSky=!0}};Xr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new L},up:{value:new L(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Ua=class extends Pt{constructor(t,e={}){super(t),this.isWater=!0;let n=this,s=e.textureWidth!==void 0?e.textureWidth:512,r=e.textureHeight!==void 0?e.textureHeight:512,o=e.clipBias!==void 0?e.clipBias:0,a=e.alpha!==void 0?e.alpha:1,l=e.time!==void 0?e.time:0,c=e.waterNormals!==void 0?e.waterNormals:null,u=e.sunDirection!==void 0?e.sunDirection:new L(.70707,.70707,0),h=new Bt(e.sunColor!==void 0?e.sunColor:16777215),f=new Bt(e.waterColor!==void 0?e.waterColor:8355711),d=e.eye!==void 0?e.eye:new L(0,0,0),g=e.distortionScale!==void 0?e.distortionScale:20,v=e.side!==void 0?e.side:Ln,m=e.fog!==void 0?e.fog:!1,p=new pn,x=new L,y=new L,_=new L,A=new Wt,T=new L(0,0,-1),E=new Re,P=new L,b=new L,S=new Re,C=new Wt,D=new tn,F=new De(s,r),V={name:"MirrorShader",uniforms:Ne.merge([Rt.fog,Rt.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new Wt},sunColor:{value:new Bt(8355711)},sunDirection:{value:new L(.70707,.70707,0)},eye:{value:new L},waterColor:{value:new Bt(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.3;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), ( vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight ), reflectance);
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},W=new le({name:V.name,uniforms:Ne.clone(V.uniforms),vertexShader:V.vertexShader,fragmentShader:V.fragmentShader,lights:!0,side:v,fog:m});W.uniforms.mirrorSampler.value=F.texture,W.uniforms.textureMatrix.value=C,W.uniforms.alpha.value=a,W.uniforms.time.value=l,W.uniforms.normalSampler.value=c,W.uniforms.sunColor.value=h,W.uniforms.waterColor.value=f,W.uniforms.sunDirection.value=u,W.uniforms.distortionScale.value=g,W.uniforms.eye.value=d,n.material=W,n.onBeforeRender=function(G,K,J){if(y.setFromMatrixPosition(n.matrixWorld),_.setFromMatrixPosition(J.matrixWorld),A.extractRotation(n.matrixWorld),x.set(0,0,1),x.applyMatrix4(A),P.subVectors(y,_),P.dot(x)>0)return;P.reflect(x).negate(),P.add(y),A.extractRotation(J.matrixWorld),T.set(0,0,-1),T.applyMatrix4(A),T.add(_),b.subVectors(y,T),b.reflect(x).negate(),b.add(y),D.position.copy(P),D.up.set(0,1,0),D.up.applyMatrix4(A),D.up.reflect(x),D.lookAt(b),D.far=J.far,D.updateMatrixWorld(),D.projectionMatrix.copy(J.projectionMatrix),C.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C.multiply(D.projectionMatrix),C.multiply(D.matrixWorldInverse),p.setFromNormalAndCoplanarPoint(x,y),p.applyMatrix4(D.matrixWorldInverse),E.set(p.normal.x,p.normal.y,p.normal.z,p.constant);let st=D.projectionMatrix;S.x=(Math.sign(E.x)+st.elements[8])/st.elements[0],S.y=(Math.sign(E.y)+st.elements[9])/st.elements[5],S.z=-1,S.w=(1+st.elements[10])/st.elements[14],E.multiplyScalar(2/E.dot(S)),st.elements[2]=E.x,st.elements[6]=E.y,st.elements[10]=E.z+1-o,st.elements[14]=E.w,d.setFromMatrixPosition(J.matrixWorld);let xt=G.getRenderTarget(),St=G.xr.enabled,Ut=G.shadowMap.autoUpdate;n.visible=!1,G.xr.enabled=!1,G.shadowMap.autoUpdate=!1,G.setRenderTarget(F),G.state.buffers.depth.setMask(!0),G.autoClear===!1&&G.clear(),G.render(K,D),n.visible=!0,G.xr.enabled=St,G.shadowMap.autoUpdate=Ut,G.setRenderTarget(xt);let Zt=J.viewport;Zt!==void 0&&G.state.viewport(Zt)}}};var Fi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var nn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iv=new Ws(-1,1,1,-1,0,1),Jh=class extends be{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}},sv=new Jh,kn=class{constructor(t){this._mesh=new Pt(sv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,iv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Qs=class extends nn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ne.clone(t.uniforms),this.material=new le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new kn(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Yr=class extends nn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Na=class extends nn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ba=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new lt);this._width=n.width,this._height=n.height,e=new De(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:en}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Qs(Fi),this.copyPass.material.blending=Xe,this.clock=new ba}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Yr!==void 0&&(o instanceof Yr?n=!0:o instanceof Na&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Fa=class extends nn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Bt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var vd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var $s=class i extends nn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new lt(t.x,t.y):new lt(256,256),this.clearColor=new Bt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new De(r,o,{type:en}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new De(r,o,{type:en});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new De(r,o,{type:en});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=vd;this.highPassUniforms=Ne.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new le({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new lt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Fi;this.copyUniforms=Ne.clone(u.uniforms),this.blendMaterial=new le({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:jo,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Bt,this.oldClearAlpha=1,this.basic=new ri,this.fsQuad=new kn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new lt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};$s.BlurDirectionX=new lt(1,0);$s.BlurDirectionY=new lt(0,1);var yd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Oa=class extends nn{constructor(){super();let t=yd;this.uniforms=Ne.clone(t.uniforms),this.material=new ga({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new kn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},re.getTransfer(this._outputColorSpace)===me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Dh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Uh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var qr={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new lt(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},Zr={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new lt(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},za={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new lt(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};var Ha=class extends nn{constructor(t,e){super(),this.edgesRT=new De(t,e,{depthBuffer:!1,type:en}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new De(t,e,{depthBuffer:!1,type:en}),this.weightsRT.texture.name="SMAAPass.weights";let n=this,s=new Image;s.src=this.getAreaTexture(),s.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new Ke,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=s,this.areaTexture.minFilter=zn,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let r=new Image;r.src=this.getSearchTexture(),r.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new Ke,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=r,this.searchTexture.magFilter=Ye,this.searchTexture.minFilter=Ye,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=Ne.clone(qr.uniforms),this.uniformsEdges.resolution.value.set(1/t,1/e),this.materialEdges=new le({defines:Object.assign({},qr.defines),uniforms:this.uniformsEdges,vertexShader:qr.vertexShader,fragmentShader:qr.fragmentShader}),this.uniformsWeights=Ne.clone(Zr.uniforms),this.uniformsWeights.resolution.value.set(1/t,1/e),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new le({defines:Object.assign({},Zr.defines),uniforms:this.uniformsWeights,vertexShader:Zr.vertexShader,fragmentShader:Zr.fragmentShader}),this.uniformsBlend=Ne.clone(za.uniforms),this.uniformsBlend.resolution.value.set(1/t,1/e),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new le({uniforms:this.uniformsBlend,vertexShader:za.vertexShader,fragmentShader:za.fragmentShader}),this.fsQuad=new kn(null)}render(t,e,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,t.setRenderTarget(this.edgesRT),this.clear&&t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.materialWeights,t.setRenderTarget(this.weightsRT),this.clear&&t.clear(),this.fsQuad.render(t),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(),this.fsQuad.render(t))}setSize(t,e){this.edgesRT.setSize(t,e),this.weightsRT.setSize(t,e),this.materialEdges.uniforms.resolution.value.set(1/t,1/e),this.materialWeights.uniforms.resolution.value.set(1/t,1/e),this.materialBlend.uniforms.resolution.value.set(1/t,1/e)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}};var Jr={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new lt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Wt},cameraProjectionMatrixInverse:{value:new Wt},cameraWorldMatrix:{value:new Wt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new L(-1,-1,-1)},sceneBoxMax:{value:new L(1,1,1)}},vertexShader:`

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
		}`},jr={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Va={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function _d(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=rv(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],l=2*Math.PI*a/n,c=new L(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new si(s,t,t);return r.wrapS=Dn,r.wrapT=Dn,r.needsUpdate=!0,r}function rv(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var Kr={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:jh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new lt},cameraProjectionMatrixInverse:{value:new Wt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function jh(i,t,e){let n=ov(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function ov(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new L(Math.cos(r),Math.sin(r),o))}return n}var ka=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),u=(3-Math.sqrt(3))/6,h=(l+c)*u,f=l-h,d=c-h,g=t-f,v=e-d,m,p;g>v?(m=1,p=0):(m=0,p=1);let x=g-m+u,y=v-p+u,_=g-1+2*u,A=v-1+2*u,T=l&255,E=c&255,P=this.perm[T+this.perm[E]]%12,b=this.perm[T+m+this.perm[E+p]]%12,S=this.perm[T+1+this.perm[E+1]]%12,C=.5-g*g-v*v;C<0?n=0:(C*=C,n=C*C*this.dot(this.grad3[P],g,v));let D=.5-x*x-y*y;D<0?s=0:(D*=D,s=D*D*this.dot(this.grad3[b],x,y));let F=.5-_*_-A*A;return F<0?r=0:(F*=F,r=F*F*this.dot(this.grad3[S],_,A)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,c=(t+e+n)*.3333333333333333,u=Math.floor(t+c),h=Math.floor(e+c),f=Math.floor(n+c),d=1/6,g=(u+h+f)*d,v=u-g,m=h-g,p=f-g,x=t-v,y=e-m,_=n-p,A,T,E,P,b,S;x>=y?y>=_?(A=1,T=0,E=0,P=1,b=1,S=0):x>=_?(A=1,T=0,E=0,P=1,b=0,S=1):(A=0,T=0,E=1,P=1,b=0,S=1):y<_?(A=0,T=0,E=1,P=0,b=1,S=1):x<_?(A=0,T=1,E=0,P=0,b=1,S=1):(A=0,T=1,E=0,P=1,b=1,S=0);let C=x-A+d,D=y-T+d,F=_-E+d,V=x-P+2*d,W=y-b+2*d,G=_-S+2*d,K=x-1+3*d,J=y-1+3*d,st=_-1+3*d,xt=u&255,St=h&255,Ut=f&255,Zt=this.perm[xt+this.perm[St+this.perm[Ut]]]%12,ct=this.perm[xt+A+this.perm[St+T+this.perm[Ut+E]]]%12,vt=this.perm[xt+P+this.perm[St+b+this.perm[Ut+S]]]%12,Ct=this.perm[xt+1+this.perm[St+1+this.perm[Ut+1]]]%12,yt=.6-x*x-y*y-_*_;yt<0?s=0:(yt*=yt,s=yt*yt*this.dot3(this.grad3[Zt],x,y,_));let At=.6-C*C-D*D-F*F;At<0?r=0:(At*=At,r=At*At*this.dot3(this.grad3[ct],C,D,F));let Ft=.6-V*V-W*W-G*G;Ft<0?o=0:(Ft*=Ft,o=Ft*Ft*this.dot3(this.grad3[vt],V,W,G));let Ot=.6-K*K-J*J-st*st;return Ot<0?a=0:(Ot*=Ot,a=Ot*Ot*this.dot3(this.grad3[Ct],K,J,st)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,h,f,d,g,v=(t+e+n+s)*l,m=Math.floor(t+v),p=Math.floor(e+v),x=Math.floor(n+v),y=Math.floor(s+v),_=(m+p+x+y)*c,A=m-_,T=p-_,E=x-_,P=y-_,b=t-A,S=e-T,C=n-E,D=s-P,F=b>S?32:0,V=b>C?16:0,W=S>C?8:0,G=b>D?4:0,K=S>D?2:0,J=C>D?1:0,st=F+V+W+G+K+J,xt=o[st][0]>=3?1:0,St=o[st][1]>=3?1:0,Ut=o[st][2]>=3?1:0,Zt=o[st][3]>=3?1:0,ct=o[st][0]>=2?1:0,vt=o[st][1]>=2?1:0,Ct=o[st][2]>=2?1:0,yt=o[st][3]>=2?1:0,At=o[st][0]>=1?1:0,Ft=o[st][1]>=1?1:0,Ot=o[st][2]>=1?1:0,$t=o[st][3]>=1?1:0,pt=b-xt+c,Mt=S-St+c,k=C-Ut+c,Nt=D-Zt+c,gt=b-ct+2*c,Lt=S-vt+2*c,wt=C-Ct+2*c,Yt=D-yt+2*c,It=b-At+3*c,N=S-Ft+3*c,R=C-Ot+3*c,$=D-$t+3*c,ut=b-1+4*c,M=S-1+4*c,w=C-1+4*c,B=D-1+4*c,O=m&255,U=p&255,Y=x&255,H=y&255,q=a[O+a[U+a[Y+a[H]]]]%32,nt=a[O+xt+a[U+St+a[Y+Ut+a[H+Zt]]]]%32,at=a[O+ct+a[U+vt+a[Y+Ct+a[H+yt]]]]%32,tt=a[O+At+a[U+Ft+a[Y+Ot+a[H+$t]]]]%32,ft=a[O+1+a[U+1+a[Y+1+a[H+1]]]]%32,mt=.6-b*b-S*S-C*C-D*D;mt<0?u=0:(mt*=mt,u=mt*mt*this.dot4(r[q],b,S,C,D));let et=.6-pt*pt-Mt*Mt-k*k-Nt*Nt;et<0?h=0:(et*=et,h=et*et*this.dot4(r[nt],pt,Mt,k,Nt));let z=.6-gt*gt-Lt*Lt-wt*wt-Yt*Yt;z<0?f=0:(z*=z,f=z*z*this.dot4(r[at],gt,Lt,wt,Yt));let it=.6-It*It-N*N-R*R-$*$;it<0?d=0:(it*=it,d=it*it*this.dot4(r[tt],It,N,R,$));let X=.6-ut*ut-M*M-w*w-B*B;return X<0?g=0:(X*=X,g=X*X*this.dot4(r[ft],ut,M,w,B)),27*(u+h+f+d+g)}};var Qr=class i extends nn{constructor(t,e,n,s,r,o,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=_d(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new De(this.width,this.height,{type:en}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new le({defines:Object.assign({},Jr.defines),uniforms:Ne.clone(Jr.uniforms),vertexShader:Jr.vertexShader,fragmentShader:Jr.fragmentShader,blending:Xe,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new va,this.normalMaterial.blending=Xe,this.pdMaterial=new le({defines:Object.assign({},Kr.defines),uniforms:Ne.clone(Kr.uniforms),vertexShader:Kr.vertexShader,fragmentShader:Kr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new le({defines:Object.assign({},jr.defines),uniforms:Ne.clone(jr.uniforms),vertexShader:jr.vertexShader,fragmentShader:jr.fragmentShader,blending:Xe}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new le({uniforms:Ne.clone(Fi.uniforms),vertexShader:Fi.vertexShader,fragmentShader:Fi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Aa,blendDst:Js,blendEquation:Fn,blendSrcAlpha:Ta,blendDstAlpha:Js,blendEquationAlpha:Fn}),this.blendMaterial=new le({uniforms:Ne.clone(Va.uniforms),vertexShader:Va.vertexShader,fragmentShader:Va.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ih,blendSrc:Aa,blendDst:Js,blendEquation:Fn,blendSrcAlpha:Ta,blendDstAlpha:Js,blendEquationAlpha:Fn}),this.fsQuad=new kn(null),this.originalClearColor=new Bt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Xs,this.depthTexture.format=Di,this.depthTexture.type=Li,this.normalRenderTarget=new De(this.width,this.height,{minFilter:Ye,magFilter:Ye,type:en,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=jh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Xe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Xe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Xe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Xe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Xe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,n,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}renderOverride(t,e,n,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){let s=e.get(n);n.visible=s}),e.clear()}generateNoise(t=64){let e=new ka,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new si(s,t,t,gn,Kn);return r.wrapS=Dn,r.wrapT=Dn,r.needsUpdate=!0,r}};Qr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var cs=1337;function _t(){return cs=cs*16807%2147483647,(cs-1)/2147483646}function av(i){let t=new Float32Array(i*i);for(let e=0;e<t.length;e++)t[e]=_t();return(e,n)=>{let s=Math.floor(e),r=Math.floor(n),o=e-s,a=n-r,l=f=>f*f*(3-2*f),c=(f,d)=>t[(d%i+i)%i*i+(f%i+i)%i],u=l(o),h=l(a);return(c(s,r)*(1-u)+c(s+1,r)*u)*(1-h)+(c(s,r+1)*(1-u)+c(s+1,r+1)*u)*h}}function Gn(i,t,e=5){let n=new Float32Array(i*i),s=[];for(let r=0;r<e;r++)s.push(av(t<<r));for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=0,l=.5,c=0;for(let u=0;u<e;u++){let h=(t<<u)/i;a+=s[u](o*h,r*h)*l,c+=l,l*=.5}n[r*i+o]=a/c}return n}function Mn(i){let t=document.createElement("canvas");return t.width=t.height=i,[t,t.getContext("2d")]}function Be(i,t=!0,e=!0){let n=new la(i);return e&&(n.wrapS=n.wrapT=Dn),n.colorSpace=t?je:On,n.anisotropy=8,n}function ti(i,t,e){let[n,s]=Mn(t),r=s.createImageData(t,t);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=i[o*t+(a-1+t)%t],c=i[o*t+(a+1)%t],u=i[(o-1+t)%t*t+a],h=i[(o+1)%t*t+a],f=(l-c)*e,d=(u-h)*e,g=1,v=Math.hypot(f,d,g);f/=v,d/=v,g/=v;let m=(o*t+a)*4;r.data[m]=(f*.5+.5)*255,r.data[m+1]=(d*.5+.5)*255,r.data[m+2]=(g*.5+.5)*255,r.data[m+3]=255}return s.putImageData(r,0,0),Be(n,!1)}function _i(i,t,e){let[n,s]=Mn(i),r=s.createImageData(i,i);for(let o=0;o<i;o++)for(let a=0;a<i;a++){let l=o*i+a,[c,u,h]=e(t[l],a,o);r.data[l*4]=c,r.data[l*4+1]=u,r.data[l*4+2]=h,r.data[l*4+3]=255}return s.putImageData(r,0,0),[n,s]}function Md(i){let t=i.texSize,e={};{let n=Gn(t,8,6),[s]=_i(t,n,r=>{let o=r+(_t()-.5)*.18;return[222+o*30,200+o*28,158+o*26]});e.sand={map:Be(s),normalMap:ti(n.map(r=>r+_t()*.08),t,6)}}{let n=Gn(t,4,5),r=t/4,o=new Float32Array(t*t),[a]=_i(t,n,(l,c,u)=>{let h=Math.floor(c/r),f=Math.floor(u/r),d=c%r<2||u%r<2;o[u*t+c]=d?0:.6+l*.2;let g=(h*7+f*13)%5*4;return d?[150,138,128]:[214+l*22-g,196+l*20-g,178+l*18-g]});e.pavers={map:Be(a),normalMap:ti(o,t,4)}}{let n=Gn(t,4,6),s=Gn(t,2,4),r=t/2,o=new Float32Array(t*t),[a]=_i(t,n,(l,c,u)=>{let h=c%r<1||u%r<1;if(o[u*t+c]=h?0:1,h)return[170,168,165];let f=1-Math.abs(2*s[u*t+c]-1),d=1-Math.abs(2*n[u*7%t*t+c*3%t]-1),g=Math.pow(d,24)*.55+Math.pow(f,60)*.25,v=(Math.floor(c/r)+Math.floor(u/r))%2?6:0,m=238-l*14-g*70-v;return[m,m-1,m-3]});e.marble={map:Be(a),normalMap:ti(o,t,1.5)}}{let n=Gn(t,6,6),[s]=_i(t,n,(r,o,a)=>{let l=o%(t/2)<2?-25:0,c=188+r*40+l+(_t()-.5)*10;return[c,c-2,c-6]});e.concrete={map:Be(s),normalMap:ti(n,t,2.5)}}{let[n,s]=Mn(t),r=Gn(t,16,4),o=s.createImageData(t,t);for(let l=0;l<t*t;l++){let c=52+r[l]*26+(_t()-.5)*18;o.data[l*4]=c,o.data[l*4+1]=c,o.data[l*4+2]=c+2,o.data[l*4+3]=255}s.putImageData(o,0,0),s.fillStyle="#e8e6da";let a=(l,c)=>{for(let u=0;u<t;u+=c?t/4:t)s.fillRect(u,l*t-2,c?t/8:t,4)};a(.04,!1),a(.96,!1),a(.27,!0),a(.73,!0),s.fillStyle="#d9b43a",s.fillRect(0,t/2-5,t,3),s.fillRect(0,t/2+2,t,3),e.asphalt={map:Be(n),normalMap:ti(r.map(l=>l+_t()*.2),t,3)}}{let n=Gn(t,4,4),[s]=_i(t,n,(r,o,a)=>{let l=Math.floor(a/(t/8)),c=a%(t/8)<2,u=Math.sin(o*.15+r*12+l*3)*.5+.5;return c?[60,45,35]:[150+u*30+l*2,105+u*22,70+u*14]});e.wood={map:Be(s),normalMap:ti(n,t,2)}}{let n=Gn(t,6,6),[s]=_i(t,n,r=>{let o=120+r*90;return[o,o-6,o-14]});e.rock={map:Be(s),normalMap:ti(n,t,10)}}{let n=Gn(t,6,5),s=new Float32Array(t*t),r=t/8,o=t/2,a=Math.max(1.5,t/260),l=(u,h)=>{let f=Math.sin(u*91.7+h*37.3)*43758.5;return f-Math.floor(f)},[c]=_i(t,n,(u,h,f)=>{let d=Math.floor(f/r),g=d%2*o/2,v=(h+g)%t,m=Math.floor(v/o),p=f%r<a||v%o<a;if(s[f*t+h]=p?0:.7+u*.3,p)return[232,224,212];let x=l(d,m)-.5,y=Math.min(f%r,r-f%r,v%o,o-v%o)<a*3?-8:0;return[222+u*20+x*18+y,188+u*18+x*14+y,170+u*16+x*10+y]});e.wallstone={map:Be(c),normalMap:ti(s,t,3)}}{let n=Gn(t,8,5),s=new Float32Array(t*t),r=10,o=t/r,a=[];cs=4242;for(let c=0;c<r;c++){let u=[],h=_t()*t*.5;for(;h<t;)u.push(h),h+=t*(.25+_t()*.45);a.push(u)}let[l]=_i(t,n,(c,u,h)=>{let f=Math.floor(h/o),d=a[f],g=0;for(let x of d)u>=x&&g++;let v=h%o<1.5||d.some(x=>Math.abs(u-x)<1.2);if(s[h*t+u]=v?0:1,v)return[150,146,140];let m=Math.sin((f*13+g*7)*12.9898)*43758.5%1,p=172+c*22+m*16;return[p+8,p+2,p-8]});e.esplanade={map:Be(l),normalMap:ti(s,t,1.2)}}e.arcade=()=>{let[s,r]=Mn(128);r.fillStyle="#efe2c6",r.fillRect(0,0,128,128);for(let f=0;f<300;f++)r.fillStyle=`rgba(90,60,30,${_t()*.04})`,r.fillRect(_t()*128,_t()*128,5,5);let o=128*.24,a=128*.76,l=(a-o)/2,c=128*.18+l,u=128*.86,h=f=>{r.beginPath(),r.moveTo(o-f,u),r.lineTo(o-f,c),r.arc(128/2,c,l+f,Math.PI,0),r.lineTo(a+f,u),r.closePath()};return r.fillStyle="#e4d3b0",h(6),r.fill(),r.fillStyle="#2f5a3e",h(0),r.fill(),r.fillStyle="#1c2a2a",r.save(),r.translate(128/2,(c+u)/2),r.scale(.86,.9),r.translate(-128/2,-(c+u)/2),h(0),r.fill(),r.restore(),r.fillStyle="#2f5a3e",r.fillRect(128/2-1.5,c-l,3,u-c+l),r.fillRect(o,c+6,a-o,3),r.fillStyle="#d9c7a2",r.fillRect(0,128*.9,128,128*.05),Be(s)},e.facade=(n,s,r)=>{cs=r;let o=128,[a,l]=Mn(o);l.fillStyle=n,l.fillRect(0,0,o,o);for(let h=0;h<400;h++)l.fillStyle=`rgba(0,0,0,${_t()*.04})`,l.fillRect(_t()*o,_t()*o,4,4);l.fillStyle="#2a3440",l.fillRect(o*.22,o*.2,o*.56,o*.58);let c=l.createLinearGradient(0,o*.2,0,o*.78);c.addColorStop(0,"rgba(160,190,210,0.55)"),c.addColorStop(1,"rgba(30,40,55,0.2)"),l.fillStyle=c,l.fillRect(o*.22,o*.2,o*.56,o*.58),l.fillStyle=s,l.fillRect(o*.12,o*.2,o*.08,o*.58),l.fillRect(o*.8,o*.2,o*.08,o*.58),l.fillStyle="rgba(255,255,255,0.9)",l.fillRect(0,o*.8,o,o*.06),l.fillStyle="rgba(40,40,40,0.5)";for(let h=0;h<o;h+=8)l.fillRect(h,o*.68,2,o*.12);return l.fillRect(0,o*.68,o,2),Be(a)},e.tower=(n,s,r,o)=>{cs=o;let a=t,l=a/4,c=a/4,[u,h]=Mn(a),[f,d]=Mn(a),[g,v]=Mn(a),m=(S,C,D,F,V,W)=>{S.fillStyle=C,S.fillRect(D,F,V,W)},p=(S,C,D,F,V)=>m(d,`rgb(${S},${S},${S})`,C,D,F,V),x=(S,C,D,F,V)=>m(v,`rgb(0,${S},0)`,C,D,F,V),y=new Bt(s),_=S=>"#"+y.clone().multiplyScalar(S).getHexString();m(h,s,0,0,a,a),p(150,0,0,a,a),x(225,0,0,a,a);for(let S=0;S<a*2;S++)h.fillStyle=`rgba(${_t()<.5?"0,0,0":"255,255,255"},${_t()*.05})`,h.fillRect(_t()*a,_t()*a,2+_t()*6,2+_t()*6);let A=[r,r,"#d9692a","#3e6e8f","#f1ede2","#6f8a4a"],T=(S,C,D,F)=>{let V=h.createLinearGradient(0,C,0,C+F),W=_t();V.addColorStop(0,W<.5?"#9fb8c8":"#7d98ab"),V.addColorStop(.45,"#3d4f5e"),V.addColorStop(1,"#1b232b"),h.fillStyle=V,h.fillRect(S,C,D,F),p(40,S,C,D,F),x(25,S,C,D,F),_t()<.35&&(h.fillStyle=_t()<.5?"rgba(232,222,200,0.75)":"rgba(200,205,210,0.6)",h.fillRect(S+(_t()<.5?0:D*.55),C,D*.45,F))},E=(S,C,D,F,V)=>{for(let W=0;W<D;W+=6)h.fillStyle=W/6%2?V:"#f2efe6",h.fillRect(S+W,C,Math.min(6,D-W),F);h.fillStyle="rgba(0,0,0,0.25)",h.fillRect(S,C+F-3,D,3),p(235,S,C,D,F),x(230,S,C,D,F)};for(let S=0;S<4;S++){let C=S*c;for(let D=0;D<4;D++){let F=D*l;if(n==="balcony"){let V=c*.1,W=c*.34;if(m(h,_(.78),F,C,l,c-V-W),p(60,F,C,l,c-V-W),T(F+l*.08,C+c*.06,l*.84,c-V-c*.06),h.fillStyle=_(.9),h.fillRect(F+l*.49,C+c*.06,l*.02,c-V-c*.06),_t()<.45){let J=c*(.18+_t()*.3);E(F+l*.04,C,l*.92,J,A[Math.floor(_t()*A.length)])}let G=(o+S)%3,K=C+c-V-W;if(G===0)m(h,_(1.04),F,K,l,W),p(210,F,K,l,W),x(210,F,K,l,W);else if(G===1)h.fillStyle="rgba(120,150,150,0.55)",h.fillRect(F,K,l,W),p(170,F,K,l,W),x(30,F,K,l,W),m(h,"#e9e7e0",F,K,l,3);else{for(let J=0;J<l;J+=5)m(h,"#2b2f31",F+J,K,1.5,W),p(200,F+J,K,1.5,W);m(h,"#2b2f31",F,K,l,3)}_t()<.3&&m(h,"#4c6b33",F+l*(.1+_t()*.6),K-c*.12,l*.18,c*.14),m(h,"#f4f2ec",F,C+c-V,l,V),p(255,F,C+c-V,l,V),x(200,F,C+c-V,l,V),m(h,"rgba(0,0,0,0.35)",F,C,l,c*.035)}else if(n==="classic"){let V=F+l*.3,W=l*.4,G=C+c*.18,K=c*.62;m(h,_(1.08),V-3,G-5,W+6,K+8),p(190,V-3,G-5,W+6,K+8),T(V,G,W,K),h.fillStyle=_(1.1),h.fillRect(V+W/2-1,G,2,K),h.fillRect(V,G+K*.4,W,2);let J=_t();for(let st of J<.75?[V-W*.5-3,V+W+3]:[]){m(h,r,st,G,W*.5,K);for(let xt=3;xt<K;xt+=4)m(h,"rgba(0,0,0,0.22)",st,G+xt,W*.5,1.2);p(185,st,G,W*.5,K)}if(J>.85){m(h,r,V,G,W,K);for(let st=3;st<K;st+=4)m(h,"rgba(0,0,0,0.22)",V,G+st,W,1.2);p(185,V,G,W,K),x(200,V,G,W,K)}if(S%2===0){let st=G+K*.72;m(h,"#2a2c2c",V-6,st,W+12,2);for(let xt=0;xt<W+12;xt+=4)m(h,"#2a2c2c",V-6+xt,st,1.2,G+K-st);m(h,_(1.1),V-8,G+K,W+16,4),p(230,V-8,G+K,W+16,4)}m(h,_(1.12),F,C+c-4,l,4),p(220,F,C+c-4,l,4),m(h,"rgba(0,0,0,0.12)",F,C+c,l,2)}else{let V=F+l*.1,W=l*.8,G=C+c*.08,K=c*.78;m(h,_(.42),V,G,W,K),p(30,V,G,W,K),T(V+W*.1,G+K*.12,W*.8,K*.88),m(h,"rgba(0,0,0,0.45)",V,G,W,K*.16),m(h,"rgba(0,0,0,0.3)",V,G,W*.08,K),_t()<.35&&E(V,G,W,K*(.25+_t()*.3),A[Math.floor(_t()*A.length)]),m(h,_(1.05),V,G+K*.62,W,K*.38),p(200,V,G+K*.62,W,K*.38)}}}let P=d.getImageData(0,0,a,a).data,b=new Float32Array(a*a);for(let S=0;S<a*a;S++)b[S]=P[S*4]/255;return{map:Be(u),normalMap:ti(b,a,3),roughnessMap:Be(g,!1)}},e.shops=n=>{cs=n;let s=t,r=t/4,o=s/4,a=document.createElement("canvas");a.width=s,a.height=r;let l=a.getContext("2d");l.fillStyle="#e6dccb",l.fillRect(0,0,s,r);let c=["#1d2b36","#6b1f24","#2e4a35","#f1ede2","#2a2a2a","#7a5a2a"];for(let u=0;u<4;u++){let h=u*o+o*.06,f=o*.88;l.fillStyle=c[Math.floor(_t()*c.length)],l.fillRect(h,r*.08,f,r*.16),l.fillStyle="rgba(255,255,255,0.75)";for(let g=0;g<6;g++)l.fillRect(h+f*(.2+g*.1),r*.13,f*.06,r*.06);let d=l.createLinearGradient(0,r*.28,0,r);d.addColorStop(0,"#5d7383"),d.addColorStop(.5,"#27323b"),d.addColorStop(1,"#1a2026"),l.fillStyle=d,l.fillRect(h,r*.28,f,r*.72),l.fillStyle="rgba(240,220,170,0.35)";for(let g=0;g<5;g++)l.fillRect(h+_t()*f*.8,r*(.55+_t()*.3),f*.12,r*.12);if(l.fillStyle="#cfcac0",l.fillRect(h+f*.48,r*.28,3,r*.72),l.fillRect(h,r*.28,f,3),_t()<.55){let g=["#1e4d6b","#8a2a2a","#2f5a3e","#d9692a"][Math.floor(_t()*4)];l.fillStyle=g,l.fillRect(h-2,r*.26,f+4,r*.1),l.fillStyle="rgba(0,0,0,0.3)",l.fillRect(h-2,r*.36,f+4,r*.05)}}return Be(a)};{let[n,s]=Mn(128);s.fillStyle="#6f8ea3",s.fillRect(0,0,128,128),s.fillStyle="#d7e2e8",s.fillRect(0,0,128,3),s.fillRect(0,0,3,128);let r=s.createLinearGradient(0,0,128,128);r.addColorStop(0,"rgba(255,255,255,0.15)"),r.addColorStop(1,"rgba(0,0,0,0.1)"),s.fillStyle=r,s.fillRect(0,0,128,128),e.glass=Be(n)}{let[n,s]=Mn(256);s.clearRect(0,0,256,256),s.strokeStyle="#4c5d24",s.lineWidth=4,s.beginPath(),s.moveTo(128,0),s.lineTo(128,256),s.stroke();for(let r=6;r<250;r+=5){let o=Math.sin(r/256*Math.PI)*120+8,a=70+_t()*50;s.strokeStyle=`rgb(${50+_t()*30},${a+40},${30+_t()*20})`,s.lineWidth=3,s.beginPath(),s.moveTo(128,r),s.lineTo(128-o,r+30),s.stroke(),s.beginPath(),s.moveTo(128,r),s.lineTo(128+o,r+30),s.stroke()}e.frond=Be(n,!0,!1)}{let n=Gn(128,16,3),[s]=_i(128,n,r=>{let a=150+(r+(_t()-.5)*.5)*140;return[a*.92,a,a*.8]});e.needles=Be(s)}{let[n,s]=Mn(128);for(let r=0;r<128;r+=8)s.fillStyle=`rgb(${110+_t()*20},${88+_t()*15},${62+_t()*10})`,s.fillRect(0,r,128,8),s.fillStyle="rgba(40,30,20,0.6)",s.fillRect(0,r,128,2);e.trunk=Be(n)}{let n=i.texSize,s=Gn(n,8,5);e.waterNormals=ti(s,n,9)}e.awning=n=>{let[s,r]=Mn(64);for(let o=0;o<64;o+=16)r.fillStyle=n,r.fillRect(o,0,8,64),r.fillStyle="#f4f1ea",r.fillRect(o+8,0,8,64);return Be(s)},e.sign=(n,s,r)=>{let[o,a]=Mn(512);o.height=128;let l=o.getContext("2d");return l.fillStyle=s,l.fillRect(0,0,512,128),l.fillStyle=r,l.font="bold 64px Georgia, serif",l.textAlign="center",l.textBaseline="middle",l.fillText(n,256,68,480),Be(o,!0,!1)},e.flagMC=()=>{let[n,s]=Mn(64);return s.fillStyle="#ce1126",s.fillRect(0,0,64,32),s.fillStyle="#ffffff",s.fillRect(0,32,64,32),Be(n,!0,!1)};{let[n,s]=Mn(256),r=s.createLinearGradient(0,0,256,0);r.addColorStop(0,"#e2412f"),r.addColorStop(.5,"#f2b632"),r.addColorStop(1,"#1f7fb8"),s.fillStyle=r,s.fillRect(0,0,256,256),s.fillStyle="#fff",s.font="bold 44px sans-serif",s.textAlign="center",s.fillText("LARVOTTO",128,140),e.deck=Be(n,!0,!1)}return e}function Ga(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new be,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Sd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let g=Sd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Sd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new fe(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){let v=u.getComponent(f,g);a.setComponent(f+h,g,v)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var bd=Math.pow(2,-24),Wa=Symbol("SKIP_GENERATION");function lv(i){return i.index?i.index.count:i.attributes.position.count}function ci(i){return lv(i)/3}function cv(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function wd(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=cv(e,n);i.setIndex(new fe(s,1));for(let r=0;r<e;r++)s[r]=r}}function Kh(i,t){let e=ci(i),n=t||i.drawRange,s=n.start/3,r=(n.start+n.count)/3,o=Math.max(0,s),a=Math.min(e,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function Qh(i,t){if(!i.groups||!i.groups.length)return Kh(i,t);let e=[],n=new Set,s=t||i.drawRange,r=s.start/3,o=(s.start+s.count)/3;for(let l of i.groups){let c=l.start/3,u=(l.start+l.count)/3;n.add(Math.max(r,c)),n.add(Math.min(o,u))}let a=Array.from(n.values()).sort((l,c)=>l-c);for(let l=0;l<a.length-1;l++){let c=a[l],u=a[l+1];e.push({offset:Math.floor(c),count:Math.floor(u-c)})}return e}function Ed(i,t){let e=ci(i),n=Qh(i,t).sort((o,a)=>o.offset-a.offset),s=n[n.length-1];s.count=Math.min(e-s.offset,s.count);let r=0;return n.forEach(({count:o})=>r+=o),e!==r}function Xa(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,h=1/0,f=1/0,d=1/0,g=-1/0,v=-1/0,m=-1/0;for(let p=t*6,x=(t+e)*6;p<x;p+=6){let y=i[p+0],_=i[p+1],A=y-_,T=y+_;A<r&&(r=A),T>l&&(l=T),y<h&&(h=y),y>g&&(g=y);let E=i[p+2],P=i[p+3],b=E-P,S=E+P;b<o&&(o=b),S>c&&(c=S),E<f&&(f=E),E>v&&(v=E);let C=i[p+4],D=i[p+5],F=C-D,V=C+D;F<a&&(a=F),V>u&&(u=V),C<d&&(d=C),C>m&&(m=C)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=u,s[0]=h,s[1]=f,s[2]=d,s[3]=g,s[4]=v,s[5]=m}function Td(i,t=null,e=null,n=null){let s=i.attributes.position,r=i.index?i.index.array:null,o=ci(i),a=s.normalized,l;t===null?(l=new Float32Array(o*6),e=0,n=o):(l=t,e=e||0,n=n||o);let c=s.array,u=s.offset||0,h=3;s.isInterleavedBufferAttribute&&(h=s.data.stride);let f=["getX","getY","getZ"];for(let d=e;d<e+n;d++){let g=d*3,v=d*6,m=g+0,p=g+1,x=g+2;r&&(m=r[m],p=r[p],x=r[x]),a||(m=m*h+u,p=p*h+u,x=x*h+u);for(let y=0;y<3;y++){let _,A,T;a?(_=s[f[y]](m),A=s[f[y]](p),T=s[f[y]](x)):(_=c[m+y],A=c[p+y],T=c[x+y]);let E=_;A<E&&(E=A),T<E&&(E=T);let P=_;A>P&&(P=A),T>P&&(P=T);let b=(P-E)/2,S=y*2;l[v+S+0]=E+b,l[v+S+1]=b+(Math.abs(E)+b)*bd}}return l}function _e(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function $h(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function tu(i,t){t.set(i)}function eu(i,t,e){let n,s;for(let r=0;r<3;r++){let o=r+3;n=i[r],s=t[r],e[r]=n<s?n:s,n=i[o],s=t[o],e[o]=n>s?n:s}}function $r(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function tr(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}var Mi=32,uv=(i,t)=>i.candidate-t.candidate,Oi=new Array(Mi).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),Ya=new Float32Array(6);function Cd(i,t,e,n,s,r){let o=-1,a=0;if(r===0)o=$h(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=$h(i),o!==-1&&(a=fv(e,n,s,o));else if(r===2){let l=tr(i),c=1.25*s,u=n*6,h=(n+s)*6;for(let f=0;f<3;f++){let d=t[f],m=(t[f+3]-d)/Mi;if(s<Mi/4){let p=[...Oi];p.length=s;let x=0;for(let _=u;_<h;_+=6,x++){let A=p[x];A.candidate=e[_+2*f],A.count=0;let{bounds:T,leftCacheBounds:E,rightCacheBounds:P}=A;for(let b=0;b<3;b++)P[b]=1/0,P[b+3]=-1/0,E[b]=1/0,E[b+3]=-1/0,T[b]=1/0,T[b+3]=-1/0;$r(_,e,T)}p.sort(uv);let y=s;for(let _=0;_<y;_++){let A=p[_];for(;_+1<y&&p[_+1].candidate===A.candidate;)p.splice(_+1,1),y--}for(let _=u;_<h;_+=6){let A=e[_+2*f];for(let T=0;T<y;T++){let E=p[T];A>=E.candidate?$r(_,e,E.rightCacheBounds):($r(_,e,E.leftCacheBounds),E.count++)}}for(let _=0;_<y;_++){let A=p[_],T=A.count,E=s-A.count,P=A.leftCacheBounds,b=A.rightCacheBounds,S=0;T!==0&&(S=tr(P)/l);let C=0;E!==0&&(C=tr(b)/l);let D=1+1.25*(S*T+C*E);D<c&&(o=f,c=D,a=A.candidate)}}else{for(let y=0;y<Mi;y++){let _=Oi[y];_.count=0,_.candidate=d+m+y*m;let A=_.bounds;for(let T=0;T<3;T++)A[T]=1/0,A[T+3]=-1/0}for(let y=u;y<h;y+=6){let T=~~((e[y+2*f]-d)/m);T>=Mi&&(T=Mi-1);let E=Oi[T];E.count++,$r(y,e,E.bounds)}let p=Oi[Mi-1];tu(p.bounds,p.rightCacheBounds);for(let y=Mi-2;y>=0;y--){let _=Oi[y],A=Oi[y+1];eu(_.bounds,A.rightCacheBounds,_.rightCacheBounds)}let x=0;for(let y=0;y<Mi-1;y++){let _=Oi[y],A=_.count,T=_.bounds,P=Oi[y+1].rightCacheBounds;A!==0&&(x===0?tu(T,Ya):eu(T,Ya,Ya)),x+=A;let b=0,S=0;x!==0&&(b=tr(Ya)/l);let C=s-x;C!==0&&(S=tr(P)/l);let D=1+1.25*(b*x+S*C);D<c&&(o=f,c=D,a=_.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function fv(i,t,e,n){let s=0;for(let r=t,o=t+e;r<o;r++)s+=i[r*6+n*2];return s/e}var er=class{constructor(){this.boundingData=new Float32Array(6)}};function Pd(i,t,e,n,s,r){let o=n,a=n+s-1,l=r.pos,c=r.axis*2;for(;;){for(;o<=a&&e[o*6+c]<l;)o++;for(;o<=a&&e[a*6+c]>=l;)a--;if(o<a){for(let u=0;u<3;u++){let h=t[o*3+u];t[o*3+u]=t[a*3+u],t[a*3+u]=h}for(let u=0;u<6;u++){let h=e[o*6+u];e[o*6+u]=e[a*6+u],e[a*6+u]=h}o++,a--}else return o}}function Id(i,t,e,n,s,r){let o=n,a=n+s-1,l=r.pos,c=r.axis*2;for(;;){for(;o<=a&&e[o*6+c]<l;)o++;for(;o<=a&&e[a*6+c]>=l;)a--;if(o<a){let u=i[o];i[o]=i[a],i[a]=u;for(let h=0;h<6;h++){let f=e[o*6+h];e[o*6+h]=e[a*6+h],e[a*6+h]=f}o++,a--}else return o}}function Fe(i,t){return t[i+15]===65535}function ze(i,t){return t[i+6]}function We(i,t){return t[i+14]}function Qe(i){return i+8}function $e(i,t){return t[i+6]}function qa(i,t){return t[i+7]}var Ld,to,Za,Dd,dv=Math.pow(2,32);function Ja(i){return"count"in i?1:1+Ja(i.left)+Ja(i.right)}function Ud(i,t,e){return Ld=new Float32Array(e),to=new Uint32Array(e),Za=new Uint16Array(e),Dd=new Uint8Array(e),nu(i,t)}function nu(i,t){let e=i/4,n=i/2,s="count"in t,r=t.boundingData;for(let o=0;o<6;o++)Ld[e+o]=r[o];if(s)if(t.buffer){let o=t.buffer;Dd.set(new Uint8Array(o),i);for(let a=i,l=i+o.byteLength;a<l;a+=32){let c=a/2;Fe(c,Za)||(to[a/4+6]+=e)}return i+o.byteLength}else{let o=t.offset,a=t.count;return to[e+6]=o,Za[n+14]=a,Za[n+15]=65535,i+32}else{let o=t.left,a=t.right,l=t.splitAxis,c;if(c=nu(i+32,o),c/4>dv)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return to[e+6]=c/4,c=nu(c,a),to[e+7]=l,c}}function pv(i,t){let e=(i.index?i.index.count:i.attributes.position.count)/3,n=e>2**16,s=n?4:2,r=t?new SharedArrayBuffer(e*s):new ArrayBuffer(e*s),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,l=o.length;a<l;a++)o[a]=a;return o}function mv(i,t,e,n,s){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:l,onProgress:c,indirect:u}=s,h=i._indirectBuffer,f=i.geometry,d=f.index?f.index.array:null,g=u?Id:Pd,v=ci(f),m=new Float32Array(6),p=!1,x=new er;return Xa(t,e,n,x.boundingData,m),_(x,e,n,m),x;function y(A){c&&c(A/v)}function _(A,T,E,P=null,b=0){if(!p&&b>=r&&(p=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),E<=a||b>=r)return y(T+E),A.offset=T,A.count=E,A;let S=Cd(A.boundingData,P,t,T,E,l);if(S.axis===-1)return y(T+E),A.offset=T,A.count=E,A;let C=g(h,d,t,T,E,S);if(C===T||C===T+E)y(T+E),A.offset=T,A.count=E;else{A.splitAxis=S.axis;let D=new er,F=T,V=C-T;A.left=D,Xa(t,F,V,D.boundingData,m),_(D,F,V,m,b+1);let W=new er,G=C,K=E-V;A.right=W,Xa(t,G,K,W.boundingData,m),_(W,G,K,m,b+1)}return A}}function Nd(i,t){let e=i.geometry;t.indirect&&(i._indirectBuffer=pv(e,t.useSharedArrayBuffer),Ed(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||wd(e,t);let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Td(e),r=t.indirect?Kh(e,t.range):Qh(e,t.range);i._roots=r.map(o=>{let a=mv(i,s,o.offset,o.count,t),l=Ja(a),c=new n(32*l);return Ud(0,a,c),c})}var An=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let l=t[r][e];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],l=t.dot(a);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};An.prototype.setFromBox=function(){let i=new L;return function(e,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*u+r.z*(1-u);let h=e.dot(i);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}}();var I3=function(){let i=new An;return function(e,n){let s=e.points,r=e.satAxes,o=e.satBounds,a=n.points,l=n.satAxes,c=n.satBounds;for(let u=0;u<3;u++){let h=o[u],f=r[u];if(i.setFromPoints(f,a),h.isSeparated(i))return!1}for(let u=0;u<3;u++){let h=c[u],f=l[u];if(i.setFromPoints(f,s),h.isSeparated(i))return!1}}}();var gv=function(){let i=new L,t=new L,e=new L;return function(s,r,o){let a=s.start,l=i,c=r.start,u=t;e.subVectors(a,c),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let h=e.dot(u),f=u.dot(l),d=u.dot(u),g=e.dot(l),m=l.dot(l)*d-f*f,p,x;m!==0?p=(h*f-g*d)/m:p=0,x=(h+p*f)/d,o.x=p,o.y=x}}(),no=function(){let i=new lt,t=new L,e=new L;return function(s,r,o,a){gv(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;l<0?u=s.start:u=s.end;let h;c<0?h=r.start:h=r.end;let f=t,d=e;if(s.closestPointToPoint(h,!0,t),r.closestPointToPoint(u,!0,e),f.distanceToSquared(h)<=d.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(d);return}}}}(),Bd=function(){let i=new L,t=new L,e=new pn,n=new Tn;return function(r,o){let{radius:a,center:l}=r,{a:c,b:u,c:h}=o;if(n.start=c,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a||(n.start=c,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a))return!0;let v=o.getPlane(e);if(Math.abs(v.distanceToPoint(l))<=a){let p=v.projectPoint(l,t);if(o.containsPoint(p))return!0}return!1}}();var xv=1e-15;function iu(i){return Math.abs(i)<xv}var sn=class extends mn{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new L),this.satBounds=new Array(4).fill().map(()=>new An),this.points=[this.a,this.b,this.c],this.sphere=new xn,this.plane=new pn,this.needsUpdate=!0}intersectsSphere(t){return Bd(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);let c=r[1],u=o[1];c.subVectors(t,e),u.setFromPoints(c,s);let h=r[2],f=o[2];h.subVectors(e,n),f.setFromPoints(h,s);let d=r[3],g=o[3];d.subVectors(n,t),g.setFromPoints(d,s),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};sn.prototype.closestPointToSegment=function(){let i=new L,t=new L,e=new Tn;return function(s,r=null,o=null){let{start:a,end:l}=s,c=this.points,u,h=1/0;for(let f=0;f<3;f++){let d=(f+1)%3;e.start.copy(c[f]),e.end.copy(c[d]),no(e,s,i,t),u=i.distanceToSquared(t),u<h&&(h=u,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(l,i),u=l.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(l)),Math.sqrt(h)}}();sn.prototype.intersectsTriangle=function(){let i=new sn,t=new Array(3),e=new Array(3),n=new An,s=new An,r=new L,o=new L,a=new L,l=new L,c=new L,u=new Tn,h=new Tn,f=new Tn,d=new L;function g(v,m,p){let x=v.points,y=0,_=-1;for(let A=0;A<3;A++){let{start:T,end:E}=u;T.copy(x[A]),E.copy(x[(A+1)%3]),u.delta(o);let P=iu(m.distanceToPoint(T));if(iu(m.normal.dot(o))&&P){p.copy(u),y=2;break}let b=m.intersectLine(u,d);if(!b&&P&&d.copy(T),(b||P)&&!iu(d.distanceTo(E))){if(y<=1)(y===1?p.start:p.end).copy(d),P&&(_=y);else if(y>=2){(_===1?p.start:p.end).copy(d),y=2;break}if(y++,y===2&&_===-1)break}}return y}return function(m,p=null,x=!1){this.needsUpdate&&this.update(),m.isExtendedTriangle?m.needsUpdate&&m.update():(i.copy(m),i.update(),m=i);let y=this.plane,_=m.plane;if(Math.abs(y.normal.dot(_.normal))>1-1e-10){let A=this.satBounds,T=this.satAxes;e[0]=m.a,e[1]=m.b,e[2]=m.c;for(let b=0;b<4;b++){let S=A[b],C=T[b];if(n.setFromPoints(C,e),S.isSeparated(n))return!1}let E=m.satBounds,P=m.satAxes;t[0]=this.a,t[1]=this.b,t[2]=this.c;for(let b=0;b<4;b++){let S=E[b],C=P[b];if(n.setFromPoints(C,t),S.isSeparated(n))return!1}for(let b=0;b<4;b++){let S=T[b];for(let C=0;C<4;C++){let D=P[C];if(r.crossVectors(S,D),n.setFromPoints(r,t),s.setFromPoints(r,e),n.isSeparated(s))return!1}}return p&&(x||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),p.start.set(0,0,0),p.end.set(0,0,0)),!0}else{let A=g(this,_,h);if(A===1&&m.containsPoint(h.end))return p&&(p.start.copy(h.end),p.end.copy(h.end)),!0;if(A!==2)return!1;let T=g(m,y,f);if(T===1&&this.containsPoint(f.end))return p&&(p.start.copy(f.end),p.end.copy(f.end)),!0;if(T!==2)return!1;if(h.delta(a),f.delta(l),a.dot(l)<0){let F=f.start;f.start=f.end,f.end=F}let E=h.start.dot(a),P=h.end.dot(a),b=f.start.dot(a),S=f.end.dot(a),C=P<b,D=E<S;return E!==S&&b!==P&&C===D?!1:(p&&(c.subVectors(h.start,f.start),c.dot(a)>0?p.start.copy(h.start):p.start.copy(f.start),c.subVectors(h.end,f.end),c.dot(a)<0?p.end.copy(h.end):p.end.copy(f.end)),!0)}}}();sn.prototype.distanceToPoint=function(){let i=new L;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}}();sn.prototype.distanceToTriangle=function(){let i=new L,t=new L,e=["a","b","c"],n=new Tn,s=new Tn;return function(o,a=null,l=null){let c=a||l?n:null;if(this.intersectsTriangle(o,c))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let h=0;h<3;h++){let f,d=e[h],g=o[d];this.closestPointToPoint(g,i),f=g.distanceToSquared(i),f<u&&(u=f,a&&a.copy(i),l&&l.copy(g));let v=this[d];o.closestPointToPoint(v,i),f=v.distanceToSquared(i),f<u&&(u=f,a&&a.copy(v),l&&l.copy(i))}for(let h=0;h<3;h++){let f=e[h],d=e[(h+1)%3];n.set(this[f],this[d]);for(let g=0;g<3;g++){let v=e[g],m=e[(g+1)%3];s.set(o[v],o[m]),no(n,s,i,t);let p=i.distanceToSquared(t);p<u&&(u=p,a&&a.copy(i),l&&l.copy(t))}}return Math.sqrt(u)}}();var Oe=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new L,this.max=new L,this.matrix=new Wt,this.invMatrix=new Wt,this.points=new Array(8).fill().map(()=>new L),this.satAxes=new Array(3).fill().map(()=>new L),this.satBounds=new Array(3).fill().map(()=>new An),this.alignedSatBounds=new Array(3).fill().map(()=>new An),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Oe.prototype.update=function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let f=1*c|2*u|4*h,d=s[f];d.x=c?n.x:e.x,d.y=u?n.y:e.y,d.z=h?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){let u=o[c],h=r[c],f=1<<c,d=s[f];u.subVectors(a,d),h.setFromPoints(u,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}}();Oe.prototype.intersectsBox=function(){let i=new An;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){let c=o[l],u=r[l];if(i.setFromBox(c,e),u.isSeparated(i))return!1}return!0}}();Oe.prototype.intersectsTriangle=function(){let i=new sn,t=new Array(3),e=new An,n=new An,s=new L;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,l=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let f=0;f<3;f++){let d=a[f],g=l[f];if(e.setFromPoints(g,t),d.isSeparated(e))return!1}let c=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){let d=c[f],g=u[f];if(e.setFromPoints(g,h),d.isSeparated(e))return!1}for(let f=0;f<3;f++){let d=l[f];for(let g=0;g<4;g++){let v=u[g];if(s.crossVectors(d,v),e.setFromPoints(s,t),n.setFromPoints(s,h),e.isSeparated(n))return!1}}return!0}}();Oe.prototype.closestPointToPoint=function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}}();Oe.prototype.distanceToPoint=function(){let i=new L;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}}();Oe.prototype.distanceToBox=function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new Tn),e=new Array(12).fill().map(()=>new Tn),n=new L,s=new L;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.closestPointToPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;let u=a*a,h=o.min,f=o.max,d=this.points,g=1/0;for(let m=0;m<8;m++){let p=d[m];s.copy(p).clamp(h,f);let x=p.distanceToSquared(s);if(x<g&&(g=x,l&&l.copy(p),c&&c.copy(s),x<u))return Math.sqrt(x)}let v=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let x=0;x<=1;x++){let y=(m+1)%3,_=(m+2)%3,A=p<<y|x<<_,T=1<<m|p<<y|x<<_,E=d[A],P=d[T];t[v].set(E,P);let S=i[m],C=i[y],D=i[_],F=e[v],V=F.start,W=F.end;V[S]=h[S],V[C]=p?h[C]:f[C],V[D]=x?h[D]:f[C],W[S]=f[S],W[C]=p?h[C]:f[C],W[D]=x?h[D]:f[C],v++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let x=0;x<=1;x++){s.x=m?f.x:h.x,s.y=p?f.y:h.y,s.z=x?f.z:h.z,this.closestPointToPoint(s,n);let y=s.distanceToSquared(n);if(y<g&&(g=y,l&&l.copy(n),c&&c.copy(s),y<u))return Math.sqrt(y)}for(let m=0;m<12;m++){let p=t[m];for(let x=0;x<12;x++){let y=e[x];no(p,y,n,s);let _=n.distanceToSquared(s);if(_<g&&(g=_,l&&l.copy(n),c&&c.copy(s),_<u))return Math.sqrt(_)}}return Math.sqrt(g)}}();var zi=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var su=class extends zi{constructor(){super(()=>new sn)}},Sn=new su;var ru=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},ce=new ru;var Hi,ir,nr=[],Ka=new zi(()=>new ve);function Fd(i,t,e,n,s,r){Hi=Ka.getPrimitive(),ir=Ka.getPrimitive(),nr.push(Hi,ir),ce.setBuffer(i._roots[t]);let o=ou(0,i.geometry,e,n,s,r);ce.clearBuffer(),Ka.releasePrimitive(Hi),Ka.releasePrimitive(ir),nr.pop(),nr.pop();let a=nr.length;return a>0&&(ir=nr[a-1],Hi=nr[a-2]),o}function ou(i,t,e,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=ce,u=i*2;if(Fe(u,l)){let f=ze(i,c),d=We(u,l);return _e(i,a,Hi),n(f,d,!1,o,r+i,Hi)}else{let S=function(D){let{uint16Array:F,uint32Array:V}=ce,W=D*2;for(;!Fe(W,F);)D=Qe(D),W=D*2;return ze(D,V)},C=function(D){let{uint16Array:F,uint32Array:V}=ce,W=D*2;for(;!Fe(W,F);)D=$e(D,V),W=D*2;return ze(D,V)+We(W,F)},f=Qe(i),d=$e(i,c),g=f,v=d,m,p,x,y;if(s&&(x=Hi,y=ir,_e(g,a,x),_e(v,a,y),m=s(x),p=s(y),p<m)){g=d,v=f;let D=m;m=p,p=D,x=y}x||(x=Hi,_e(g,a,x));let _=Fe(g*2,l),A=e(x,_,m,o+1,r+g),T;if(A===2){let D=S(g),V=C(g)-D;T=n(D,V,!0,o+1,r+g,x)}else T=A&&ou(g,t,e,n,s,r,o+1);if(T)return!0;y=ir,_e(v,a,y);let E=Fe(v*2,l),P=e(y,E,p,o+1,r+v),b;if(P===2){let D=S(v),V=C(v)-D;b=n(D,V,!0,o+1,r+v,y)}else b=P&&ou(v,t,e,n,s,r,o+1);return!!b}}var io=new L,lu=new L;function Od(i,t,e={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,l=null;if(i.shapecast({boundsTraverseOrder:u=>(io.copy(t).clamp(u.min,u.max),io.distanceToSquared(t)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(t,io);let f=t.distanceToSquared(io);return f<a&&(lu.copy(io),a=f,l=h),f<r}}),a===1/0)return null;let c=Math.sqrt(a);return e.point?e.point.copy(lu):e.point=lu.clone(),e.distance=c,e.faceIndex=l,e}var yv=parseInt(as)>=169,hs=new L,us=new L,fs=new L,Qa=new lt,$a=new lt,tl=new lt,zd=new L,Hd=new L,Vd=new L,so=new L;function _v(i,t,e,n,s,r,o,a){let l;if(r===Ge?l=i.intersectTriangle(n,e,t,!0,s):l=i.intersectTriangle(t,e,n,r!==ke,s),l===null)return null;let c=i.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function Mv(i,t,e,n,s,r,o,a,l,c,u){hs.fromBufferAttribute(t,r),us.fromBufferAttribute(t,o),fs.fromBufferAttribute(t,a);let h=_v(i,hs,us,fs,so,l,c,u);if(h){let f=new L;mn.getBarycoord(so,hs,us,fs,f),n&&(Qa.fromBufferAttribute(n,r),$a.fromBufferAttribute(n,o),tl.fromBufferAttribute(n,a),h.uv=mn.getInterpolation(so,hs,us,fs,Qa,$a,tl,new lt)),s&&(Qa.fromBufferAttribute(s,r),$a.fromBufferAttribute(s,o),tl.fromBufferAttribute(s,a),h.uv1=mn.getInterpolation(so,hs,us,fs,Qa,$a,tl,new lt)),e&&(zd.fromBufferAttribute(e,r),Hd.fromBufferAttribute(e,o),Vd.fromBufferAttribute(e,a),h.normal=mn.getInterpolation(so,hs,us,fs,zd,Hd,Vd,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:r,b:o,c:a,normal:new L,materialIndex:0};mn.getNormal(hs,us,fs,d.normal),h.face=d,h.faceIndex=r,yv&&(h.barycoord=f)}return h}function sr(i,t,e,n,s,r,o){let a=n*3,l=a+0,c=a+1,u=a+2,h=i.index;i.index&&(l=h.getX(l),c=h.getX(c),u=h.getX(u));let{position:f,normal:d,uv:g,uv1:v}=i.attributes,m=Mv(e,f,d,g,v,l,c,u,t,r,o);return m?(m.faceIndex=n,s&&s.push(m),m):null}function Me(i,t,e,n){let s=i.a,r=i.b,o=i.c,a=t,l=t+1,c=t+2;e&&(a=e.getX(a),l=e.getX(l),c=e.getX(c)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function kd(i,t,e,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let u=n,h=n+s;u<h;u++)sr(l,t,e,u,r,o,a)}function Gd(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=sr(a,t,e,h,null,r,o),d&&d.distance<c&&(u=d,c=d.distance)}return u}function Wd(i,t,e,n,s,r,o){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let f;if(f=u,Me(o,f*3,l,c),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function Xd(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,l,c=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),h(0,c),c+=r.byteLength;function h(f,d,g=!1){let v=f*2;if(a[v+15]===65535){let p=o[f+6],x=a[v+14],y=1/0,_=1/0,A=1/0,T=-1/0,E=-1/0,P=-1/0;for(let b=3*p,S=3*(p+x);b<S;b++){let C=n[b],D=s.getX(C),F=s.getY(C),V=s.getZ(C);D<y&&(y=D),D>T&&(T=D),F<_&&(_=F),F>E&&(E=F),V<A&&(A=V),V>P&&(P=V)}return l[f+0]!==y||l[f+1]!==_||l[f+2]!==A||l[f+3]!==T||l[f+4]!==E||l[f+5]!==P?(l[f+0]=y,l[f+1]=_,l[f+2]=A,l[f+3]=T,l[f+4]=E,l[f+5]=P,!0):!1}else{let p=f+8,x=o[f+6],y=p+d,_=x+d,A=g,T=!1,E=!1;t?A||(T=t.has(y),E=t.has(_),A=!T&&!E):(T=!0,E=!0);let P=A||T,b=A||E,S=!1;P&&(S=h(p,d,A));let C=!1;b&&(C=h(x,d,A));let D=S||C;if(D)for(let F=0;F<3;F++){let V=p+F,W=x+F,G=l[V],K=l[V+3],J=l[W],st=l[W+3];l[f+F]=G<J?G:J,l[f+F+3]=K>st?K:st}return D}}}function Wn(i,t,e,n,s){let r,o,a,l,c,u,h=1/e.direction.x,f=1/e.direction.y,d=1/e.direction.z,g=e.origin.x,v=e.origin.y,m=e.origin.z,p=t[i],x=t[i+3],y=t[i+1],_=t[i+3+1],A=t[i+2],T=t[i+3+2];return h>=0?(r=(p-g)*h,o=(x-g)*h):(r=(x-g)*h,o=(p-g)*h),f>=0?(a=(y-v)*f,l=(_-v)*f):(a=(_-v)*f,l=(y-v)*f),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),d>=0?(c=(A-m)*d,u=(T-m)*d):(c=(T-m)*d,u=(A-m)*d),r>u||c>o)?!1:((c>r||r!==r)&&(r=c),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}function Yd(i,t,e,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let u=n,h=n+s;u<h;u++){let f=c?c[u]:u;sr(l,t,e,f,r,o,a)}}function qd(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=sr(a,t,e,l?l[h]:h,null,r,o),d&&d.distance<c&&(u=d,c=d.distance)}return u}function Zd(i,t,e,n,s,r,o){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let f;if(f=e.resolveTriangleIndex(u),Me(o,f*3,l,c),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function Jd(i,t,e,n,s,r,o){ce.setBuffer(i._roots[t]),cu(0,i,e,n,s,r,o),ce.clearBuffer()}function cu(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=ce,u=i*2;if(Fe(u,l)){let f=ze(i,c),d=We(u,l);kd(t,e,n,f,d,s,r,o)}else{let f=Qe(i);Wn(f,a,n,r,o)&&cu(f,t,e,n,s,r,o);let d=$e(i,c);Wn(d,a,n,r,o)&&cu(d,t,e,n,s,r,o)}}var Sv=["x","y","z"];function jd(i,t,e,n,s,r){ce.setBuffer(i._roots[t]);let o=hu(0,i,e,n,s,r);return ce.clearBuffer(),o}function hu(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=ce,c=i*2;if(Fe(c,a)){let h=ze(i,l),f=We(c,a);return Gd(t,e,n,h,f,s,r)}else{let h=qa(i,l),f=Sv[h],g=n.direction[f]>=0,v,m;g?(v=Qe(i),m=$e(i,l)):(v=$e(i,l),m=Qe(i));let x=Wn(v,o,n,s,r)?hu(v,t,e,n,s,r):null;if(x){let A=x.point[f];if(g?A<=o[m+h]:A>=o[m+h+3])return x}let _=Wn(m,o,n,s,r)?hu(m,t,e,n,s,r):null;return x&&_?x.distance<=_.distance?x:_:x||_||null}}var el=new ve,rr=new sn,or=new sn,ro=new Wt,Kd=new Oe,nl=new Oe;function Qd(i,t,e,n){ce.setBuffer(i._roots[t]);let s=uu(0,i,e,n);return ce.clearBuffer(),s}function uu(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=ce,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Kd.set(e.boundingBox.min,e.boundingBox.max,n),s=Kd),Fe(l,o)){let u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,g=e.attributes.position,v=ze(i,a),m=We(l,o);if(ro.copy(n).invert(),e.boundsTree)return _e(i,r,nl),nl.matrix.copy(ro),nl.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:x=>nl.intersectsBox(x),intersectsTriangle:x=>{x.a.applyMatrix4(n),x.b.applyMatrix4(n),x.c.applyMatrix4(n),x.needsUpdate=!0;for(let y=v*3,_=(m+v)*3;y<_;y+=3)if(Me(or,y,h,f),or.needsUpdate=!0,x.intersectsTriangle(or))return!0;return!1}});for(let p=v*3,x=(m+v)*3;p<x;p+=3){Me(rr,p,h,f),rr.a.applyMatrix4(ro),rr.b.applyMatrix4(ro),rr.c.applyMatrix4(ro),rr.needsUpdate=!0;for(let y=0,_=d.count;y<_;y+=3)if(Me(or,y,d,g),or.needsUpdate=!0,rr.intersectsTriangle(or))return!0}}else{let u=i+8,h=a[i+6];return _e(u,r,el),!!(s.intersectsBox(el)&&uu(u,t,e,n,s)||(_e(h,r,el),s.intersectsBox(el)&&uu(h,t,e,n,s)))}}var il=new Wt,fu=new Oe,oo=new Oe,bv=new L,wv=new L,Ev=new L,Tv=new L;function $d(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),fu.set(t.boundingBox.min,t.boundingBox.max,e),fu.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,u=t.attributes.position,h=t.index,f=Sn.getPrimitive(),d=Sn.getPrimitive(),g=bv,v=wv,m=null,p=null;s&&(m=Ev,p=Tv);let x=1/0,y=null,_=null;return il.copy(e).invert(),oo.matrix.copy(il),i.shapecast({boundsTraverseOrder:A=>fu.distanceToBox(A),intersectsBounds:(A,T,E)=>E<x&&E<o?(T&&(oo.min.copy(A.min),oo.max.copy(A.max),oo.needsUpdate=!0),!0):!1,intersectsRange:(A,T)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:P=>oo.distanceToBox(P),intersectsBounds:(P,b,S)=>S<x&&S<o,intersectsRange:(P,b)=>{for(let S=P,C=P+b;S<C;S++){Me(d,3*S,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let D=A,F=A+T;D<F;D++){Me(f,3*D,c,l),f.needsUpdate=!0;let V=f.distanceToTriangle(d,g,m);if(V<x&&(v.copy(g),p&&p.copy(m),x=V,y=D,_=S),V<r)return!0}}}});{let E=ci(t);for(let P=0,b=E;P<b;P++){Me(d,3*P,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let S=A,C=A+T;S<C;S++){Me(f,3*S,c,l),f.needsUpdate=!0;let D=f.distanceToTriangle(d,g,m);if(D<x&&(v.copy(g),p&&p.copy(m),x=D,y=S,_=P),D<r)return!0}}}}}),Sn.releasePrimitive(f),Sn.releasePrimitive(d),x===1/0?null:(n.point?n.point.copy(v):n.point=v.clone(),n.distance=x,n.faceIndex=y,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(il),v.applyMatrix4(il),s.distance=v.sub(s.point).length(),s.faceIndex=_),n)}function tp(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,l,c=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),h(0,c),c+=r.byteLength;function h(f,d,g=!1){let v=f*2;if(a[v+15]===65535){let p=o[f+6],x=a[v+14],y=1/0,_=1/0,A=1/0,T=-1/0,E=-1/0,P=-1/0;for(let b=p,S=p+x;b<S;b++){let C=3*i.resolveTriangleIndex(b);for(let D=0;D<3;D++){let F=C+D;F=n?n[F]:F;let V=s.getX(F),W=s.getY(F),G=s.getZ(F);V<y&&(y=V),V>T&&(T=V),W<_&&(_=W),W>E&&(E=W),G<A&&(A=G),G>P&&(P=G)}}return l[f+0]!==y||l[f+1]!==_||l[f+2]!==A||l[f+3]!==T||l[f+4]!==E||l[f+5]!==P?(l[f+0]=y,l[f+1]=_,l[f+2]=A,l[f+3]=T,l[f+4]=E,l[f+5]=P,!0):!1}else{let p=f+8,x=o[f+6],y=p+d,_=x+d,A=g,T=!1,E=!1;t?A||(T=t.has(y),E=t.has(_),A=!T&&!E):(T=!0,E=!0);let P=A||T,b=A||E,S=!1;P&&(S=h(p,d,A));let C=!1;b&&(C=h(x,d,A));let D=S||C;if(D)for(let F=0;F<3;F++){let V=p+F,W=x+F,G=l[V],K=l[V+3],J=l[W],st=l[W+3];l[f+F]=G<J?G:J,l[f+F+3]=K>st?K:st}return D}}}function ep(i,t,e,n,s,r,o){ce.setBuffer(i._roots[t]),du(0,i,e,n,s,r,o),ce.clearBuffer()}function du(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=ce,u=i*2;if(Fe(u,l)){let f=ze(i,c),d=We(u,l);Yd(t,e,n,f,d,s,r,o)}else{let f=Qe(i);Wn(f,a,n,r,o)&&du(f,t,e,n,s,r,o);let d=$e(i,c);Wn(d,a,n,r,o)&&du(d,t,e,n,s,r,o)}}var Av=["x","y","z"];function np(i,t,e,n,s,r){ce.setBuffer(i._roots[t]);let o=pu(0,i,e,n,s,r);return ce.clearBuffer(),o}function pu(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=ce,c=i*2;if(Fe(c,a)){let h=ze(i,l),f=We(c,a);return qd(t,e,n,h,f,s,r)}else{let h=qa(i,l),f=Av[h],g=n.direction[f]>=0,v,m;g?(v=Qe(i),m=$e(i,l)):(v=$e(i,l),m=Qe(i));let x=Wn(v,o,n,s,r)?pu(v,t,e,n,s,r):null;if(x){let A=x.point[f];if(g?A<=o[m+h]:A>=o[m+h+3])return x}let _=Wn(m,o,n,s,r)?pu(m,t,e,n,s,r):null;return x&&_?x.distance<=_.distance?x:_:x||_||null}}var sl=new ve,ar=new sn,lr=new sn,ao=new Wt,ip=new Oe,rl=new Oe;function sp(i,t,e,n){ce.setBuffer(i._roots[t]);let s=mu(0,i,e,n);return ce.clearBuffer(),s}function mu(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=ce,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),ip.set(e.boundingBox.min,e.boundingBox.max,n),s=ip),Fe(l,o)){let u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,g=e.attributes.position,v=ze(i,a),m=We(l,o);if(ao.copy(n).invert(),e.boundsTree)return _e(i,r,rl),rl.matrix.copy(ao),rl.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:x=>rl.intersectsBox(x),intersectsTriangle:x=>{x.a.applyMatrix4(n),x.b.applyMatrix4(n),x.c.applyMatrix4(n),x.needsUpdate=!0;for(let y=v,_=m+v;y<_;y++)if(Me(lr,3*t.resolveTriangleIndex(y),h,f),lr.needsUpdate=!0,x.intersectsTriangle(lr))return!0;return!1}});for(let p=v,x=m+v;p<x;p++){let y=t.resolveTriangleIndex(p);Me(ar,3*y,h,f),ar.a.applyMatrix4(ao),ar.b.applyMatrix4(ao),ar.c.applyMatrix4(ao),ar.needsUpdate=!0;for(let _=0,A=d.count;_<A;_+=3)if(Me(lr,_,d,g),lr.needsUpdate=!0,ar.intersectsTriangle(lr))return!0}}else{let u=i+8,h=a[i+6];return _e(u,r,sl),!!(s.intersectsBox(sl)&&mu(u,t,e,n,s)||(_e(h,r,sl),s.intersectsBox(sl)&&mu(h,t,e,n,s)))}}var ol=new Wt,gu=new Oe,lo=new Oe,Rv=new L,Cv=new L,Pv=new L,Iv=new L;function rp(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),gu.set(t.boundingBox.min,t.boundingBox.max,e),gu.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,u=t.attributes.position,h=t.index,f=Sn.getPrimitive(),d=Sn.getPrimitive(),g=Rv,v=Cv,m=null,p=null;s&&(m=Pv,p=Iv);let x=1/0,y=null,_=null;return ol.copy(e).invert(),lo.matrix.copy(ol),i.shapecast({boundsTraverseOrder:A=>gu.distanceToBox(A),intersectsBounds:(A,T,E)=>E<x&&E<o?(T&&(lo.min.copy(A.min),lo.max.copy(A.max),lo.needsUpdate=!0),!0):!1,intersectsRange:(A,T)=>{if(t.boundsTree){let E=t.boundsTree;return E.shapecast({boundsTraverseOrder:P=>lo.distanceToBox(P),intersectsBounds:(P,b,S)=>S<x&&S<o,intersectsRange:(P,b)=>{for(let S=P,C=P+b;S<C;S++){let D=E.resolveTriangleIndex(S);Me(d,3*D,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let F=A,V=A+T;F<V;F++){let W=i.resolveTriangleIndex(F);Me(f,3*W,c,l),f.needsUpdate=!0;let G=f.distanceToTriangle(d,g,m);if(G<x&&(v.copy(g),p&&p.copy(m),x=G,y=F,_=S),G<r)return!0}}}})}else{let E=ci(t);for(let P=0,b=E;P<b;P++){Me(d,3*P,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let S=A,C=A+T;S<C;S++){let D=i.resolveTriangleIndex(S);Me(f,3*D,c,l),f.needsUpdate=!0;let F=f.distanceToTriangle(d,g,m);if(F<x&&(v.copy(g),p&&p.copy(m),x=F,y=S,_=P),F<r)return!0}}}}}),Sn.releasePrimitive(f),Sn.releasePrimitive(d),x===1/0?null:(n.point?n.point.copy(v):n.point=v.clone(),n.distance=x,n.faceIndex=y,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(ol),v.applyMatrix4(ol),s.distance=v.sub(s.point).length(),s.faceIndex=_),n)}function op(){return typeof SharedArrayBuffer<"u"}var co=new ce.constructor,al=new ce.constructor,Vi=new zi(()=>new ve),cr=new ve,hr=new ve,xu=new ve,vu=new ve,yu=!1;function ap(i,t,e,n){if(yu)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");yu=!0;let s=i._roots,r=t._roots,o,a=0,l=0,c=new Wt().copy(e).invert();for(let u=0,h=s.length;u<h;u++){co.setBuffer(s[u]),l=0;let f=Vi.getPrimitive();_e(0,co.float32Array,f),f.applyMatrix4(c);for(let d=0,g=r.length;d<g&&(al.setBuffer(r[d]),o=ei(0,0,e,c,n,a,l,0,0,f),al.clearBuffer(),l+=r[d].length,!o);d++);if(Vi.releasePrimitive(f),co.clearBuffer(),a+=s[u].length,o)break}return yu=!1,o}function ei(i,t,e,n,s,r=0,o=0,a=0,l=0,c=null,u=!1){let h,f;u?(h=al,f=co):(h=co,f=al);let d=h.float32Array,g=h.uint32Array,v=h.uint16Array,m=f.float32Array,p=f.uint32Array,x=f.uint16Array,y=i*2,_=t*2,A=Fe(y,v),T=Fe(_,x),E=!1;if(T&&A)u?E=s(ze(t,p),We(t*2,x),ze(i,g),We(i*2,v),l,o+t,a,r+i):E=s(ze(i,g),We(i*2,v),ze(t,p),We(t*2,x),a,r+i,l,o+t);else if(T){let P=Vi.getPrimitive();_e(t,m,P),P.applyMatrix4(e);let b=Qe(i),S=$e(i,g);_e(b,d,cr),_e(S,d,hr);let C=P.intersectsBox(cr),D=P.intersectsBox(hr);E=C&&ei(t,b,n,e,s,o,r,l,a+1,P,!u)||D&&ei(t,S,n,e,s,o,r,l,a+1,P,!u),Vi.releasePrimitive(P)}else{let P=Qe(t),b=$e(t,p);_e(P,m,xu),_e(b,m,vu);let S=c.intersectsBox(xu),C=c.intersectsBox(vu);if(S&&C)E=ei(i,P,e,n,s,r,o,a,l+1,c,u)||ei(i,b,e,n,s,r,o,a,l+1,c,u);else if(S)if(A)E=ei(i,P,e,n,s,r,o,a,l+1,c,u);else{let D=Vi.getPrimitive();D.copy(xu).applyMatrix4(e);let F=Qe(i),V=$e(i,g);_e(F,d,cr),_e(V,d,hr);let W=D.intersectsBox(cr),G=D.intersectsBox(hr);E=W&&ei(P,F,n,e,s,o,r,l,a+1,D,!u)||G&&ei(P,V,n,e,s,o,r,l,a+1,D,!u),Vi.releasePrimitive(D)}else if(C)if(A)E=ei(i,b,e,n,s,r,o,a,l+1,c,u);else{let D=Vi.getPrimitive();D.copy(vu).applyMatrix4(e);let F=Qe(i),V=$e(i,g);_e(F,d,cr),_e(V,d,hr);let W=D.intersectsBox(cr),G=D.intersectsBox(hr);E=W&&ei(b,F,n,e,s,o,r,l,a+1,D,!u)||G&&ei(b,V,n,e,s,o,r,l,a+1,D,!u),Vi.releasePrimitive(D)}}return E}var ll=new Oe,lp=new ve,Lv={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},cl=class i{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a;return e.cloneBuffers?a={roots:s.map(l=>l.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:s,index:o?o.array:null,indirectBuffer:r},a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=t,a=new i(e,{...n,[Wa]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let l=e.getIndex();if(l===null){let c=new fe(t.index,1,!1);e.setIndex(c)}else l.array!==s&&(l.array.set(s),l.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...Lv,[Wa]:!1},e),e.useSharedArrayBuffer&&!op())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[Wa]||(Nd(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new ve))),this.resolveTriangleIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n}refit(t=null){return(this.indirect?tp:Xd)(this,t)}traverse(t,e=0){let n=this._roots[e],s=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,l=0){let c=a*2,u=r[c+15]===65535;if(u){let h=s[a+6],f=r[c+14];t(l,u,new Float32Array(n,a*4,6),h,f)}else{let h=a+32/4,f=s[a+6],d=s[a+7];t(l,u,new Float32Array(n,a*4,6),d)||(o(h,l+1),o(f,l+1))}}}raycast(t,e=Ln,n=0,s=1/0){let r=this._roots,o=this.geometry,a=[],l=e.isMaterial,c=Array.isArray(e),u=o.groups,h=l?e.side:e,f=this.indirect?ep:Jd;for(let d=0,g=r.length;d<g;d++){let v=c?e[u[d].materialIndex].side:h,m=a.length;if(f(this,d,v,t,a,n,s),c){let p=u[d].materialIndex;for(let x=m,y=a.length;x<y;x++)a[x].face.materialIndex=p}}return a}raycastFirst(t,e=Ln,n=0,s=1/0){let r=this._roots,o=this.geometry,a=e.isMaterial,l=Array.isArray(e),c=null,u=o.groups,h=a?e.side:e,f=this.indirect?np:jd;for(let d=0,g=r.length;d<g;d++){let v=l?e[u[d].materialIndex].side:h,m=f(this,d,v,t,n,s);m!=null&&(c==null||m.distance<c.distance)&&(c=m,l&&(m.face.materialIndex=u[d].materialIndex))}return c}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?sp:Qd;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){let e=Sn.getPrimitive(),n=this.indirect?Zd:Wd,{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let h=o;o=(f,d,g,v,m)=>h(f,d,g,v,m)?!0:n(f,d,this,a,g,v,e)}else o||(a?o=(h,f,d,g)=>n(h,f,this,a,d,g,e):o=(h,f,d)=>d);let l=!1,c=0,u=this._roots;for(let h=0,f=u.length;h<f;h++){let d=u[h];if(l=Fd(this,h,r,o,s,c),l)break;c+=d.byteLength}return Sn.releasePrimitive(e),l}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=Sn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?g=>{let v=this.resolveTriangleIndex(g);Me(o,v*3,a,l)}:g=>{Me(o,g*3,a,l)},u=Sn.getPrimitive(),h=t.geometry.index,f=t.geometry.attributes.position,d=t.indirect?g=>{let v=t.resolveTriangleIndex(g);Me(u,v*3,h,f)}:g=>{Me(u,g*3,h,f)};if(r){let g=(v,m,p,x,y,_,A,T)=>{for(let E=p,P=p+x;E<P;E++){d(E),u.a.applyMatrix4(e),u.b.applyMatrix4(e),u.c.applyMatrix4(e),u.needsUpdate=!0;for(let b=v,S=v+m;b<S;b++)if(c(b),o.needsUpdate=!0,r(o,u,b,E,y,_,A,T))return!0}return!1};if(s){let v=s;s=function(m,p,x,y,_,A,T,E){return v(m,p,x,y,_,A,T,E)?!0:g(m,p,x,y,_,A,T,E)}}else s=g}return ap(this,t,e,s)}intersectsBox(t,e){return ll.set(t.min,t.max,e),ll.needsUpdate=!0,this.shapecast({intersectsBounds:n=>ll.intersectsBox(n),intersectsTriangle:n=>ll.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?rp:$d)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return Od(this,t,e,n,s)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{_e(0,new Float32Array(n),lp),t.union(lp)}),t}};function _u(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var WM=parseInt(as)>=166,hl=new Vs,cp=new L,hp=new Wt,Dv=Pt.prototype.raycast,Uv=aa.prototype.raycast,up=new L,rn=new Pt,ul=[];function fp(i,t){this.isBatchedMesh?Nv.call(this,i,t):Bv.call(this,i,t)}function Nv(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;rn.material=this.material,rn.geometry=this.geometry;let o=rn.geometry.boundsTree,a=rn.geometry.drawRange;rn.geometry.boundingSphere===null&&(rn.geometry.boundingSphere=new xn);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let u=n[l].geometryIndex;if(rn.geometry.boundsTree=e[u],this.getMatrixAt(l,rn.matrixWorld).premultiply(r),!rn.geometry.boundsTree){this.getBoundingBoxAt(u,rn.geometry.boundingBox),this.getBoundingSphereAt(u,rn.geometry.boundingSphere);let h=s[u];rn.geometry.setDrawRange(h.start,h.count)}rn.raycast(i,ul);for(let h=0,f=ul.length;h<f;h++){let d=ul[h];d.object=this,d.batchId=l,t.push(d)}ul.length=0}rn.geometry.boundsTree=o,rn.geometry.drawRange=a,rn.material=null,rn.geometry=null}else Uv.call(this,i,t)}function Bv(i,t){if(this.geometry.boundsTree){if(this.material===void 0)return;hp.copy(this.matrixWorld).invert(),hl.copy(i.ray).applyMatrix4(hp),up.setFromMatrixScale(this.matrixWorld),cp.copy(hl.direction).multiply(up);let e=cp.length(),n=i.near/e,s=i.far/e,r=this.geometry.boundsTree;if(i.firstHitOnly===!0){let o=_u(r.raycastFirst(hl,this.material,n,s),this,i);o&&t.push(o)}else{let o=r.raycast(hl,this.material,n,s);for(let a=0,l=o.length;a<l;a++){let c=_u(o[a],this,i);c&&t.push(c)}}}else Dv.call(this,i,t)}function dp(i={}){return this.boundsTree=new cl(this,i),this.boundsTree}var xl={};Tp(xl,{ESP:()=>Ov,JETTY:()=>Su,SEA_Z:()=>on,WALL_Z:()=>Mu,WATER:()=>ds,Y_BEACH:()=>Xn,Y_LOW:()=>Fv,Y_UP:()=>ee,beachStairs:()=>dl,breakwaters:()=>Tu,carousel:()=>ml,coves:()=>bu,jettyHeads:()=>wu,jettyRocks:()=>Eu,kiosks:()=>pl,ramps:()=>Au,restaurants:()=>ur,sculptures:()=>gl,shops:()=>uo,slabs:()=>ho,spawns:()=>fo,stairs:()=>fl,wallFountain:()=>Ru,zoneName:()=>Cu});var ee=7.15,Fv=4.15,Xn=1.2,ds=.15,Ov={x0:110,x1:566,z0:8,z1:26},Mu=26,on=8,Su={x0:338,x1:346,z1:-82,gap:[-47,-43]},bu=[{x0:132,x1:338,shoreMid:-30,shoreEnd:-50,back:8},{x0:346,x1:578,shoreMid:-27,shoreEnd:-44,back:8},{x0:598,x1:700,shoreMid:-20,shoreEnd:-26,back:-8}],ho=[[-70,598,26,40,7.15,"pavers"],[-70,55,24,26,7.15,"pavers"],[55,110,-5,26,7.15,"pavers"],[-150,780,40,54,7.15-.15,"asphalt"],[-150,780,54,61,7.15,"concrete"],[598,780,26,40,7.15,"concrete"],[110,578,8,26,4.15,"esplanade"],[112,132,-55,8,1.2,"concrete"],[578,598,-55,2,1.2,"concrete"],[338,346,-82,-47,1.2+.3,"concrete"],[338,346,-43,0,1.2+.3,"concrete"],[598,700,-8,2,1.2,"wood"]],wu=[[122,-55,10],[588,-55,10]],Eu=[[342,-86,9]],Tu=[[150,330,-110],[370,560,-110],[610,690,-60]],fl=[{top:250,dir:-1},{top:318,dir:1},{top:430,dir:-1},{top:505,dir:1}],Au=[{top:113,dir:1,len:24},{top:560,dir:-1,len:22}],dl=[{x0:236,x1:240},{x0:332,x1:336},{x0:470,x1:474}],ur=[{name:"La Rose des Vents",x0:140,x1:192,color:"#c0392b",signBg:"#fff7ee",signFg:"#a02c20",steps:{x0:142,x1:178,n:4,rise:.17,tread:.32}},{name:null,x0:196,x1:232,color:"#f4f1ea"},{name:null,x0:244,x1:266,color:"#f4f1ea"},{name:"Miami Plage",x0:266,x1:298,color:"#1e88c8",signBg:"#ffffff",signFg:"#1e88c8"},{name:"La Note Bleue",x0:298,x1:330,color:"#1f4fa3",signBg:"#1f4fa3",signFg:"#ffffff"},{name:null,x0:350,x1:385,color:"#f4f1ea"},{name:"Le Neptune",x0:385,x1:415,color:"#0f9d8a",signBg:"#ffffff",signFg:"#0b7366"},{name:null,x0:415,x1:466,color:"#f4f1ea"},{name:null,x0:478,x1:513,color:"#f4f1ea"},{name:"La Spiaggia",x0:513,x1:545,color:"#f2c230",signBg:"#f2c230",signFg:"#1d3a5a",trampoline:!0}],uo=[{name:"Glacier Mullot",x:212,color:"#f3c6cf",fg:"#5a2a35"},{name:"La Licorne",x:272,color:"#ffffff",fg:"#7a3c8c"},{name:"Le Palais du Maillot",x:292,color:"#e9f3fb",fg:"#1f4fa3"},{name:"Larvotto Gym Center",x:352,color:"#222222",fg:"#f2c230"},{name:"\xC9cole Bleue",x:455,color:"#1e88c8",fg:"#ffffff"}],pl=[{name:"Presse",x:455,z:34.4,w:4,d:3,color:"#dfe8f0"}],Ru={x:572,z0:9.5,z1:25.5},ml={x:150,z:33},gl=[{kind:"car",x:200,z:31},{kind:"abstract",x:400,z:31},{kind:"abstract",x:15,z:33}],fo=[{name:"Les 4 marches (Rose des Vents)",p:[160,4.15,14],h:Math.PI},{name:"Le hubba du mur rose",p:[255.5,7.15,23.4],h:-Math.PI/2},{name:"L'esplanade (vue vers l'est)",p:[215,4.15,18],h:Math.PI/2},{name:"La fontaine de Lartigue",p:[530,4.15,17],h:Math.PI/2},{name:"Promenade haute",p:[270,7.15,31],h:Math.PI/2},{name:"Parvis du Grimaldi Forum",p:[0,7.15,33],h:Math.PI/2},{name:"Jardin japonais",p:[82,7.15,20],h:Math.PI/2},{name:"Plage du Larvotto",p:[300,1.2+.3,-14],h:Math.PI/2},{name:"Digue centrale (drapeaux)",p:[342,1.2+.3,-4],h:Math.PI},{name:"Terrasse du M\xE9ridien",p:[610,1.2,-3],h:Math.PI/2}];function Cu(i,t,e){return i<50?"Grimaldi Forum":i<112&&t>5?"Jardin japonais":i>598?"Le M\xE9ridien Beach Plaza":e>40&&t>5?"Avenue Princesse Grace":t>7.15-.6&&e>25.9?"Promenade haute":fl.some(n=>Math.abs(i-(n.top-n.dir*3))<9)&&e>21&&e<26.5?"Le hubba du mur rose":i>136&&i<194&&e<8.2&&e>-4?"Les 4 marches \xB7 La Rose des Vents":i>560&&i<580&&t>4.15-.5?"Fontaine de Lartigue":t>4.15-.8&&e>7.5?"Esplanade en marbre":i>338&&i<346&&e<0?"Digue centrale":i>112&&i<132||i>578&&i<598?"Digue":"Plage du Larvotto"}var pp=[{p:[[300,252.9],[313.4,261.2],[314,267.2],[310.5,271.4],[293.7,275.3],[292.5,278.1],[246.3,277.3],[245,293.8],[325,299.7],[325.3,295.9],[332.6,297.5],[332.9,293.4],[338.6,294.6],[338.4,297.8],[338.9,298],[338.2,318.1],[296.1,310.5],[295.9,313.3],[254.1,311.9],[254.8,302.2],[242.7,302.7],[242,312],[227.4,312.9],[230.1,278.8],[222.6,279.4],[224.8,251.8],[250.2,250.5],[295.2,252.3]],h:48,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[585.2,248.3],[569.6,237.6],[552.1,228.9],[534,228.2],[522.1,232.5],[517.3,242.6],[522.2,245.5],[516.2,260.6],[517.6,276],[523.9,292.3],[542.7,290.6],[538,273.9],[537.9,264.9],[543.5,256],[554.1,254.7],[562.5,255.6],[577.4,265.7]],h:94.5,n:"Ch\xE2teau P\xE9rigord",t:"apartments",c:"",g:!1,part:!1},{p:[[479.8,359.7],[495.9,360.4],[493.6,349.9],[495.2,343.4],[499.3,341.7],[491,321.4],[486.3,322.4],[481.9,323.5],[471.4,323.6],[460.9,321.7],[465,340.4],[471.5,343.7],[476.1,349.7]],h:111,n:"L'Annonciade",t:"residential",c:"",g:!1,part:!1},{p:[[-128.9,236.4],[-127.7,230.4],[-135.4,231],[-131.7,217],[-155.8,220.5],[-160.3,235.4],[-156.9,238.9],[-158.4,243.7]],h:31.7,n:"Victor Palace",t:"apartments",c:"",g:!0,part:!1},{p:[[-260.4,264.2],[-254.2,241.6],[-279,243.9],[-284.4,263.3]],h:30.9,n:"Casa Emma",t:"apartments",c:"",g:!0,part:!1},{p:[[-49.3,296.8],[-43.1,275.5],[15.7,274.6],[11.1,296]],h:75,n:"Europa R\xE9sidence",t:"apartments",c:"",g:!1,part:!1},{p:[[-231.9,324.9],[-246.3,336.3],[-248,324.3],[-233.6,313]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-161.4,243],[-187.9,248.5],[-185.6,238.3],[-163.8,234.7],[-164.2,237.9],[-160.6,237.1]],h:25.5,n:"Tender to Victor Palace",t:"apartments",c:"",g:!0,part:!1},{p:[[-168.8,283.6],[-191.8,289.4],[-194.2,269.2],[-186.4,261.6],[-164.3,257.5]],h:33.4,n:"Villa L'Union",t:"apartments",c:"",g:!0,part:!1},{p:[[138.8,181.4],[186.7,175.8],[187.6,179.8],[190.6,194.1],[139.4,198.7]],h:16,n:"Santa Monica",t:"yes",c:"",g:!1,part:!1},{p:[[-162.9,229.6],[-181.3,231.8],[-178.9,219.7],[-160.1,217.4]],h:9,n:"Villa Mimosa",t:"yes",c:"",g:!0,part:!1},{p:[[-150.1,279.5],[-164.2,283.8],[-161.8,270.1],[-147.8,265.4]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-171.7,303.9],[-192,307],[-190.9,297.1],[-170,287.5]],h:9,n:"",t:"yes",c:"white",g:!0,part:!1},{p:[[-195.3,293.2],[-211.4,298.5],[-212.1,287.6],[-204.7,281.8],[-198.7,275.7],[-195.8,275.6]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-233.2,290],[-218.2,280.3],[-205,269.4],[-200,262.7],[-229,267.2]],h:13.9,n:"",t:"apartments",c:"",g:!1,part:!1},{p:[[71.9,235.4],[75.2,217.7],[118,200.6],[122.8,198.7],[122.6,211.2],[108.4,219.6],[108.9,223.1],[80.2,234.1]],h:20,n:"Grand Palais",t:"apartments",c:"",g:!1,part:!1},{p:[[-154.9,203.2],[-148.5,181.1],[-169.8,184.8],[-176.2,205.9]],h:29.9,n:"Le Flor Palace",t:"yes",c:"",g:!0,part:!1},{p:[[-222.6,304.2],[-234.5,312.3],[-234,302],[-215.9,290.1],[-215.1,301.2]],h:9,n:"Villa de l'inserna",t:"yes",c:"",g:!0,part:!1},{p:[[-102.5,200.8],[-128.6,202.6],[-124.7,186],[-98.6,184.5]],h:29.4,n:"Palais Sijean",t:"yes",c:"",g:!0,part:!1},{p:[[-136.9,298.5],[-129.3,267.2],[-143.8,269.2],[-146,278.2],[-143.7,278.7],[-148.9,300.3]],h:28.8,n:"Villa Garcin",t:"yes",c:"",g:!0,part:!1},{p:[[-193.5,307.9],[-210.9,315.5],[-212.9,300.4],[-194.1,296.3]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-58.2,281.6],[-104.9,284.1],[-105.1,294.3],[-109,305.9],[-105.8,307.7],[-103.2,306.6],[-100,307.8],[-96.7,307.4],[-95.3,301.9],[-94.1,297.5],[-77,297.4],[-79.9,307.3],[-75,309.3],[-71.6,308.4],[-67.6,309.2],[-65,308]],h:30,n:"Palais Miramare",t:"yes",c:"",g:!1,part:!1},{p:[[166,214.6],[166.8,207.9],[173.1,206.1],[173.5,199],[182.2,197.7],[193.2,196],[192.4,206.3],[192.1,210.3]],h:27.5,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[-220.5,249.8],[-215,231.6],[-229.9,234.5],[-235.5,255.3]],h:26.4,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[-108.6,263.1],[-144.9,267.3],[-141.3,251.5],[-105,247.7]],h:23.2,n:"Monte Carlo House",t:"apartments",c:"",g:!1,part:!1},{p:[[-237.8,304.2],[-254.5,308.3],[-259.5,325.3],[-258.2,326.9],[-238.1,314.5]],h:9,n:"Villa Parana",t:"yes",c:"",g:!0,part:!1},{p:[[-150.9,296.2],[-148.1,282],[-165.2,287],[-168,301.1]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-237.2,293.6],[-231.1,266.9],[-248.3,273.5],[-254.4,298.6]],h:23.2,n:"Le Massena",t:"apartments",c:"",g:!1,part:!1},{p:[[-236.5,259.2],[-235.5,255.3],[-229.9,234.5],[-254.2,241.6],[-260.4,264.2]],h:31.3,n:"Villa San Carlo",t:"apartments",c:"",g:!0,part:!1},{p:[[-210.9,315.5],[-231.4,327],[-231.9,324.9],[-233.6,313],[-222.6,304.2],[-215.1,301.2],[-212.9,300.4]],h:27.6,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-191.5,247.5],[-185.6,223.9],[-208.8,223.6],[-214.7,247.2]],h:31.6,n:"Palais Albany",t:"apartments",c:"",g:!0,part:!1},{p:[[-10.3,201.7],[106,163.3],[107.2,176.7],[56.7,189],[56.7,192.1],[44.4,194.7],[43.4,191.3],[-8.2,213.7]],h:34,n:"Trocadero",t:"yes",c:"",g:!1,part:!1},{p:[[-246.3,336.3],[-261.3,348.8],[-261,331.3],[-248,324.3]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-133.3,202.7],[-152.3,204.8],[-145.9,181.7],[-126.9,180.2]],h:29.3,n:"Le Flor Palace 2",t:"yes",c:"",g:!0,part:!1},{p:[[-263.6,329.5],[-278.4,330.5],[-277.2,310.7],[-275.6,309.7],[-258,308.4]],h:28,n:"Villa Barbarin",t:"yes",c:"",g:!0,part:!1},{p:[[-256.7,297.6],[-251.2,273.6],[-268.3,276.3],[-273.8,300]],h:28.9,n:"Villa Saint-Laurent",t:"apartments",c:"",g:!0,part:!1},{p:[[-147.8,265.4],[-145.5,250.6],[-159.5,255.1],[-161.8,270.1]],h:23.2,n:"Villa Catherine",t:"apartments",c:"",g:!1,part:!1},{p:[[152.8,317],[143.1,304.7],[154.2,295.9],[164.1,308.5]],h:25.2,n:"Villa Josephine",t:"apartments",c:"",g:!0,part:!1},{p:[[148.2,293.3],[160.3,282.3],[155.5,272.4],[141.8,283.3]],h:9,n:"Villa Mathilde",t:"yes",c:"",g:!0,part:!1},{p:[[168.5,283.4],[179,278.3],[174.7,266.7],[163.5,272.2]],h:9,n:"Villa des Orchid\xE9es",t:"yes",c:"",g:!0,part:!1},{p:[[-76.1,233.9],[-92.2,233.4],[-87.5,213.8],[-71.7,214.5],[-74.3,222.4]],h:28,n:"Ambassador",t:"apartments",c:"",g:!1,part:!1},{p:[[-84.8,279.3],[-78.3,249.8],[-92,248.9],[-94.5,264],[-92.9,264.1],[-93.2,266.8],[-96.6,267.1],[-99.3,278.8]],h:15,n:"",t:"apartments",c:"",g:!1,part:!1},{p:[[252.3,236.8],[252.7,220.1],[296.3,220.1],[294,237.5]],h:34.3,n:"Les Abeilles",t:"apartments",c:"",g:!0,part:!1},{p:[[237.8,244.3],[233.8,237.9],[233.5,225.6],[205.1,236.9],[207,244.8],[213.9,244.2],[220,244.9],[225,246],[229.3,247],[233.8,247.6],[237.2,246.4]],h:29.5,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[87.5,328],[101.1,319],[89,308.4],[86.7,308.2],[82.4,322.9]],h:15,n:"Villa Manolea",t:"yes",c:"",g:!1,part:!1},{p:[[-42.2,271.3],[-37,250.5],[-74.9,249.8],[-80.9,270.9],[-69.9,272],[-68.3,264.3],[-55.6,264.2],[-56.7,271.2]],h:28,n:"Le Casabella",t:"apartments",c:"",g:!1,part:!1},{p:[[129.6,304.2],[141,294.9],[134.3,284.4],[119.4,294.6]],h:9,n:"Villa Ballestra",t:"yes",c:"",g:!0,part:!1},{p:[[179.7,325.1],[192.4,315.1],[191.7,298.7],[188.7,298.7],[186.2,303],[172,314.8]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[165.8,316.5],[154.1,326.9],[162.2,336.9],[173.7,329.6]],h:9,n:"Villa les Pens\xE9es",t:"yes",c:"",g:!0,part:!1},{p:[[95.6,338.9],[97.4,331.9],[130.7,306.9],[140.6,320],[114.6,340.4],[114.2,344.4]],h:34.4,n:"Les Orchid\xE9es",t:"apartments",c:"white",g:!0,part:!1},{p:[[-46,237],[-43.4,215],[-24.5,211.7],[-24.1,216.6],[-26.4,230.3],[-19.2,228.9],[-20,234.4],[-28.1,235.4],[-30.4,237.6]],h:38,n:"Le Palmier",t:"yes",c:"",g:!1,part:!1},{p:[[83.9,281.8],[105.3,258.7],[111.1,256.3],[123.7,250.7],[118,232],[92.2,241.9],[77.5,250.7],[69.3,261],[65.8,268.7],[62.4,286.2],[58.2,284.4],[56.3,294.2],[53.5,293.3],[50.4,306.9],[70.3,309.9],[73,297.5]],h:43,n:"Le Continental",t:"apartments",c:"",g:!1,part:!1},{p:[[130.8,284.3],[151.3,269.8],[147.1,259.5],[135,264.6],[122.8,272.9]],h:28.1,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-97.3,230.9],[-93.5,213.3],[-122.9,215.3],[-127.7,230.4],[-128.9,236.4]],h:32,n:"Palais de la Terrasse",t:"apartments",c:"",g:!0,part:!1},{p:[[113,292.6],[120.6,287],[122,283.7],[114.8,273.6],[106.2,285]],h:9,n:"Garage des Orchidees",t:"garage",c:"",g:!0,part:!1},{p:[[145.5,249.5],[176.4,235.6],[173.9,234.2],[144.5,230.8],[140.2,231.6]],h:28,n:"Sun's Palace",t:"yes",c:"",g:!0,part:!1},{p:[[-66.1,221],[-46.3,217.2],[-47.3,229.1],[-67.1,232.9]],h:32,n:"Villa Robinson",t:"apartments",c:"",g:!1,part:!1},{p:[[109.8,317.9],[123,306.6],[115.7,300.1],[111.9,302.7],[109.4,299.9],[111.9,295.9],[103,289],[93.3,303.4]],h:16,n:"Villa Appolonie",t:"yes",c:"",g:!1,part:!1},{p:[[313.9,245.9],[316.5,230.9],[348.6,243.8],[345.4,256.3]],h:30.3,n:"Villa Annonciade",t:"apartments",c:"",g:!0,part:!1},{p:[[455.8,242.4],[452,226.1],[457.6,226.9],[467.4,223.7],[468.9,226.5],[468.7,228.4],[465.5,232.7],[466.1,237.2],[464.4,237.9],[465.5,243.6]],h:13.9,n:"Villa Elise",t:"apartments",c:"",g:!1,part:!1},{p:[[779.3,227.9],[793.6,221.7],[786.1,208.4],[779,199.6],[765.2,206.6]],h:29.3,n:"Les Dauphins",t:"yes",c:"",g:!0,part:!1},{p:[[267.9,74.8],[268.8,97.9],[263.3,98.5],[263.7,111.3],[241.1,114.4],[240.5,97.9],[256,95.7],[255.7,89.6],[260.1,89],[259.6,75.9],[261.7,75.6],[266.1,75]],h:32.1,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[784.9,156.8],[781.3,144.6],[783.5,145.3],[782.9,143],[788.2,144.3],[788.8,146.4],[795.8,149.2],[800.6,152.8],[809.7,163],[808.6,166.1],[808.6,169.6],[806.8,171.9],[800,164],[794.1,160.5],[787.4,159],[786.7,156.8]],h:27.3,n:"Villa Saint Georges",t:"yes",c:"",g:!0,part:!1},{p:[[405.5,162.7],[399.4,151.8],[409.3,146.5],[413.3,151.2],[414.5,156]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[370.7,208],[376.9,194.4],[358.7,190.4],[359.6,201],[367.1,202.4],[366.6,206.7]],h:24.2,n:"Villa Juliette",t:"apartments",c:"",g:!0,part:!1},{p:[[895.6,164.9],[893.2,154.9],[894.3,142.6],[897.2,141.6],[902.6,143.3],[905.9,139.5],[909.8,142.9],[914.1,145.1],[922.1,151.1],[922.7,169.6],[923.4,183.3],[921.8,188.1],[906.7,176.6],[905,170.4]],h:36.7,n:"",t:"part",c:"",g:!0,part:!0},{p:[[284.9,133.5],[270.2,137.3],[257.6,140.5],[231.2,145.5],[231.4,148.7],[232.2,162.2],[257.2,157],[291,149.6],[288.3,141.2]],h:40,n:"Le Casabianca",t:"apartments",c:"",g:!1,part:!1},{p:[[370.9,139.2],[397,133.9],[403.5,145.6],[399.3,148.3],[385.5,151.8],[384.9,149.8],[377,151.5]],h:75,n:"Tour du Larvotto",t:"residential",c:"",g:!1,part:!1},{p:[[-72.6,132.3],[-73.5,125.4],[-91.4,129.7],[-90.9,135.3],[-86.4,136.8]],h:11,n:"Villa Anna",t:"apartments",c:"",g:!1,part:!1},{p:[[605.7,211.2],[632.4,208.1],[626.4,187.4],[624.3,186.4],[602.4,193.3]],h:32,n:"Le Margaret",t:"apartments",c:"",g:!1,part:!1},{p:[[836.5,170.3],[839.8,174.9],[903.4,213.3],[902.3,191.4],[888,180.8],[880.4,175.9],[872.6,172.8],[863.9,169.5],[856.1,167.8],[848.4,167],[841.4,166.8],[836,164.1]],h:40.7,n:"Les Villas Del Sole",t:"apartments",c:"",g:!0,part:!1},{p:[[436.2,155.9],[450.7,161.9],[448.6,176.4],[440.3,173.9],[431.7,160.1]],h:9,n:"Vallon Fleuri",t:"yes",c:"",g:!0,part:!1},{p:[[595.2,177.7],[588.4,147.9],[569.8,150.4],[564.4,126.3],[620.7,118.9],[626.2,142.5],[605.1,146.2],[611.7,175.4]],h:41.8,n:"Ch\xE2teau d'Azur",t:"apartments",c:"white",g:!1,part:!1},{p:[[322.6,209.7],[327,208.9],[332,209.9],[342.2,213.7],[338.3,229.1],[328.9,225.2],[324.3,221.4],[321.9,217.3],[321.5,214.5],[322.1,212.2]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-176.2,190.6],[-176.8,193.9],[-174.8,193.7],[-176.6,201],[-179.1,201.4],[-180.6,206.7],[-184.9,207.1],[-184.1,205.1],[-193.5,204.8],[-199.2,204.7],[-198.7,202.6],[-200,201.4],[-198.8,194.2],[-196.6,192.3],[-196.1,190.5]],h:27.4,n:"Saint Paul's Anglican Church",t:"church",c:"",g:!0,part:!1},{p:[[475.7,180.6],[486.6,171.5],[497.8,185.5],[487,193.8]],h:25.8,n:"Palais Saint-Pierre",t:"apartments",c:"",g:!0,part:!1},{p:[[761.5,177.6],[770.4,170],[760.7,158],[754.2,163.7],[758.4,168.2],[755.7,170.4]],h:9,n:"Villa La Mascotte",t:"yes",c:"",g:!0,part:!1},{p:[[704.6,190.4],[715,184],[703.4,167.8],[698.1,171],[699.3,172.6],[694.1,175.9]],h:25.4,n:"Villa Le R\xEAve",t:"apartments",c:"",g:!0,part:!1},{p:[[419.6,241.1],[415.8,220],[409.6,220],[412.4,240.8]],h:22.9,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[-185.1,73.5],[-216.9,64.7],[-227.5,88.4],[-195.3,95.3]],h:35,n:"La R\xE9serve",t:"apartments",c:"",g:!0,part:!1},{p:[[-195.3,171.3],[-196,173.2],[-209.4,170.5],[-206,161.3],[-204.8,158.4],[-202.6,153.4],[-189.2,157.8],[-189.9,159.3]],h:25.7,n:"Villa Henry",t:"apartments",c:"",g:!0,part:!1},{p:[[394.9,224.8],[405.1,214.4],[402.1,210.3],[391,199.3],[384,195.3],[383.4,201.4],[380.8,200.7],[377.1,212],[385.6,216.5]],h:13.9,n:"Villa La Rousse",t:"apartments",c:"",g:!1,part:!1},{p:[[-113.7,159],[-145.9,161.2],[-150.6,170.6],[-152.1,179],[-135,178.6],[-134.2,176.3],[-119.3,176.5],[-117.6,172.9],[-118.1,172],[-115.4,167.6],[-115,162.1],[-113.9,161.6]],h:32.1,n:"Villa Bianca",t:"apartments",c:"",g:!0,part:!1},{p:[[-69.5,134.1],[-50.9,128.4],[-51.5,109.5],[-70.1,115.1]],h:15,n:"Palais de la Mer",t:"apartments",c:"",g:!1,part:!1},{p:[[756.4,116.6],[764.1,115.2],[784.7,117.3],[788.1,124.7],[791.3,130.6],[785,132.5],[768.4,137.8]],h:30.6,n:"L'Armorial",t:"apartments",c:"",g:!0,part:!1},{p:[[770.7,236.1],[777.9,230.6],[769.6,220],[762.3,226.2]],h:9,n:"Villa Devant",t:"yes",c:"",g:!0,part:!1},{p:[[820.8,120.7],[815.4,107.7],[839,112.4],[842.1,136]],h:28.5,n:"La Florida",t:"apartments",c:"",g:!0,part:!1},{p:[[-180.5,175.6],[-195.3,171.3],[-189.9,159.3],[-182.9,161.3],[-175.4,163.3]],h:17,n:"Villa Pompeo",t:"apartments",c:"",g:!1,part:!1},{p:[[415.2,306.5],[409.3,292.4],[414.7,290.7],[413.3,288.4],[408.9,289.9],[395.7,270.5],[413.2,259.3],[420.6,274.5],[424.8,287.1],[419.8,288.9],[427,305.3]],h:33.7,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[879.1,237.3],[894.4,243.3],[899.9,243.3],[905.1,241.2],[908.5,238.7],[909.8,235.4],[909.5,232.2],[908.2,230.3],[906.6,228.3],[874.8,209.1]],h:33.5,n:"U Pavay\xF9n",t:"yes",c:"",g:!0,part:!1},{p:[[525.7,335.4],[532.3,327.5],[526.2,321.6],[532.2,313.1],[539.1,319.8],[545.7,310.8],[538.7,303.2],[533.6,298.3],[529.1,296.3],[525.8,299.5],[515.9,310.6],[512.7,315],[511.5,319.2],[513.8,324]],h:32.9,n:"R\xE9sidence Auteuil",t:"yes",c:"",g:!0,part:!1},{p:[[493.7,126.3],[521.1,127.9],[525.8,144.9],[498.4,144]],h:30,n:"Le Vallespir",t:"apartments",c:"white",g:!1,part:!1},{p:[[-225.3,169.1],[-239.2,172.2],[-238.6,169.7],[-236,159],[-222.1,155.8]],h:23.9,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[574.5,181.9],[567.7,129.1],[538.8,127.4],[541.4,147.9],[552.3,148.7],[556.5,181.4]],h:45,n:"Ch\xE2teau Amiral",t:"apartments",c:"",g:!1,part:!1},{p:[[-238.6,169.7],[-252.9,171.4],[-251.5,169],[-250.4,164.1],[-250.4,160],[-249,153.1],[-246,146.5],[-240.7,147.3],[-232.2,143.7],[-234.2,155],[-236,159]],h:28,n:"Palais Solemar",t:"apartments",c:"",g:!0,part:!1},{p:[[295.1,163.8],[303.7,162.1],[299.7,149.6],[297,141.2],[315.9,139.1],[326.5,178.4],[300,181.2]],h:36,n:"Palais Belv\xE9d\xE8re",t:"apartments",c:"",g:!1,part:!1},{p:[[419.2,205.5],[424.1,199.8],[420,188.8],[411.2,177.4],[402.4,168.8],[393.1,175.9],[395.8,182.4],[401.8,187.1]],h:30.2,n:"Villa Castel Paradou",t:"apartments",c:"",g:!0,part:!1},{p:[[-235.2,201.6],[-236.9,206.6],[-249.3,209.4],[-251.4,210.2],[-250.4,207.1],[-248.9,207.1],[-246.8,200.3],[-248.6,199.5],[-248.2,197.3],[-245.8,196.4],[-231.3,188.2]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-10,127.8],[-16.5,130],[-16.6,131.7],[-28.4,134.7],[-28.2,133.2],[-29.7,133.6],[-29.7,133.1],[-34.6,133.9],[-40,135.1],[-39.9,123.2],[-30.5,121.1],[-30.5,119.1],[-6,113.2],[-6.4,121.5],[-6.7,123.6],[-7.5,125.2],[-8.5,126.7]],h:11,n:"Villa Sauber",t:"public",c:"",g:!1,part:!1},{p:[[726.3,80.2],[732.3,80.4],[734,81.3],[753.4,81.3],[754,80],[766.5,81.3],[768.1,82.8],[782.5,83.7],[788.1,100.4],[738.8,99.1],[733.5,93.2]],h:20.1,n:"Le Testimonio",t:"apartments",c:"",g:!1,part:!1},{p:[[593.3,238.1],[626.1,233.7],[628.6,230.1],[629.7,224.6],[629.1,219],[626.4,217.6],[591.8,219.9]],h:32.6,n:"Villa Bariquand",t:"yes",c:"",g:!0,part:!1},{p:[[310.4,206.7],[312.8,207.3],[315.1,204.5],[318.4,201.9],[321.5,200.4],[325.9,200.1],[324.3,187],[307.2,188.8],[308,193.2]],h:26,n:"Villa Papillon",t:"apartments",c:"",g:!0,part:!1},{p:[[664.2,159.8],[677.8,154.1],[660.3,136.7],[651.7,141.2]],h:26.5,n:"Palais Marie Joseph",t:"apartments",c:"",g:!0,part:!1},{p:[[145.1,100.7],[150.2,78.1],[192.7,76.1],[190.8,85],[192.5,84.9],[189.3,99.2],[175,99.8],[155.5,100.8]],h:90,n:"Le Formentor",t:"yes",c:"",g:!1,part:!1},{p:[[352,205.7],[351,189.5],[333.1,189.7],[334.5,200.4]],h:25.5,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[-211.1,174.1],[-224.4,172.2],[-226.4,180.2],[-228.3,187.8],[-228.8,189.9],[-218,188.9],[-216.2,185.1]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-72.5,103.3],[-56.2,102.8],[-49.3,71.4],[-66.4,72],[-67.7,78.7]],h:94,n:"",t:"part",c:"",g:!1,part:!0},{p:[[-121.2,108.5],[-181.7,110.5],[-171.8,82.4],[-151.7,80],[-123.6,79.1],[-111.4,80.1]],h:45.6,n:"Houston",t:"apartments",c:"",g:!0,part:!1},{p:[[623.4,168.4],[647.4,163.1],[649.2,157.6],[634.5,133],[617.7,137.2],[622.5,155.6],[620,156.5]],h:30,n:"R\xE9sidence Puccini",t:"apartments",c:"",g:!1,part:!1},{p:[[741.8,216.7],[751.9,207.7],[749.6,203.3],[738.1,189.3],[726.7,199.1],[738.4,213.8]],h:28,n:"Villa Trotty",t:"yes",c:"",g:!0,part:!1},{p:[[761.8,205],[771.8,197.3],[767.8,191.6],[766.2,193.4],[763.2,189.5],[756.4,193.9]],h:9,n:"Villa Les Flots",t:"yes",c:"",g:!0,part:!1},{p:[[489.5,157.4],[512,154],[513.6,157.9],[517.9,157.3],[523.5,170.1],[517.5,171.5],[523,183.5],[507.8,186.7],[502,173.6],[495.1,174.4],[492,167.4],[490,167.9],[487.1,161.3],[490.8,160.4]],h:36,n:"Le Calypso",t:"apartments",c:"",g:!1,part:!1},{p:[[429.5,240.8],[441.9,237.8],[437.8,227.4],[435.8,224.4],[424,219.8],[424.4,223.9],[426.3,234.7]],h:25.3,n:"Villa Riberi",t:"apartments",c:"",g:!0,part:!1},{p:[[-203.1,200.2],[-208.9,206],[-214.8,208.3],[-225.4,206],[-223.2,200.4],[-218,188.9],[-216.2,185.1],[-212.1,186.2],[-202.9,188.6],[-205.4,194.6],[-202.6,195.4]],h:27.9,n:"Palais Okeania",t:"yes",c:"",g:!0,part:!1},{p:[[697.2,137.5],[703.4,130.8],[692,118.7],[686.4,126.3]],h:23.1,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[203.3,206.9],[225.3,195.8],[221.5,178.6],[219.6,170.2],[197.1,179.8],[200,194.1],[198.8,206.3]],h:33.6,n:"Palais Miami",t:"apartments",c:"",g:!0,part:!1},{p:[[477.1,75.7],[488.6,74.8],[498.9,77.2],[509.2,77.2],[511.4,77.9],[513.5,79.5],[514.6,82.4],[517.2,92.4],[516.4,94.5],[514.5,96.6],[502.9,94.6],[479.6,94.4],[475,79.4],[475.4,77]],h:30,n:"Palais de la Plage",t:"apartments",c:"white",g:!1,part:!1},{p:[[-223.2,200.4],[-235.2,201.6],[-231.3,188.2],[-228.3,187.8],[-228.8,189.9],[-218,188.9]],h:9,n:"Stella Mare",t:"yes",c:"",g:!0,part:!1},{p:[[-245,191.8],[-247.9,191.1],[-247.1,188.2],[-248.9,188.4],[-257.4,188.7],[-258.1,190.9],[-267.8,191.2],[-270.6,186.1],[-288.8,185.8],[-292.6,190.4],[-295.7,198.4],[-293,204.3],[-279.6,206],[-279.8,211.8],[-263.8,212],[-262.2,207],[-256.5,206.8],[-257.6,210.4],[-251.4,210.2],[-250.4,207.1],[-248.9,207.1],[-246.8,200.3],[-248.6,199.5],[-248.2,197.3],[-245.8,196.4]],h:37.3,n:"George V",t:"apartments",c:"",g:!0,part:!1},{p:[[-230.9,185.3],[-245,191.8],[-238.8,175.6],[-226.6,172.7],[-229.2,180.7],[-226.4,180.2],[-228.3,187.8],[-231.3,188.2]],h:24.3,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[841.5,215.3],[846.7,214.3],[868.8,228.1],[865.8,205.1],[850.7,195.2],[852.9,206.7],[850.9,205.3],[850.5,202.4],[848.5,199.7],[844.6,188.8],[840.6,188.1],[829.4,187.2]],h:33.9,n:"Les Villas Roma",t:"yes",c:"",g:!0,part:!1},{p:[[830.4,172.5],[830.5,159.9],[807.1,144.6],[807.4,148.7],[810.7,154],[817.2,161.3],[823.7,167.1]],h:25.4,n:"Villa Angelini",t:"apartments",c:"",g:!0,part:!1},{p:[[147.1,176.8],[147.1,163.2],[204,149.5],[214.4,148.7],[215.2,162.2],[200.4,165]],h:17,n:"Le San Juan",t:"apartments",c:"",g:!1,part:!1},{p:[[724.2,171.4],[733.4,163.1],[729.9,158.8],[732.6,157],[728,151.6],[729.9,149.8],[722.6,141.1],[709.4,154.7]],h:28.6,n:"Villa Marie",t:"apartments",c:"",g:!0,part:!1},{p:[[434.7,324.7],[430.9,313.7],[434.9,313.9],[433.5,308],[443.9,308.8],[448.7,326.4]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[615.3,44.1],[676.2,39.5],[667.9,14.6],[666.6,14.5],[664.1,6.7],[663.3,5],[662.1,3.6],[661,2.8],[659.8,2.1],[658.5,1.7],[657.3,1.6],[656.1,1.9],[655.1,2.5],[654.3,3.4],[653.9,4.4],[653.8,5.5],[654,6.8],[656.5,14.3],[619.1,17.8],[616.6,10.9],[616.1,9.7],[615.2,8.5],[614.1,7.9],[613,7.3],[611.8,6.9],[610.6,6.7],[609.3,6.9],[608.1,7.4],[607.1,8.5],[606.5,9.6],[606.1,10.6],[606,11.7],[609,20.5],[607.3,20.8]],h:45.5,n:"Le M\xE9ridien Beach Plaza",t:"hotel",c:"",g:!0,part:!1},{p:[[609.9,210.6],[606.5,193.6],[587,195.2],[588.1,207.2],[589.9,209.6],[592.6,211]],h:27.7,n:"Villa Loretta",t:"apartments",c:"",g:!0,part:!1},{p:[[744.2,144.4],[757.5,133.7],[746.7,120.6],[734,131.2]],h:26.6,n:"L'Atlantis",t:"apartments",c:"",g:!0,part:!1},{p:[[-75.5,119.8],[-94.6,120.1],[-87.1,79.4],[-67.7,78.7],[-72.5,103.3]],h:105,n:"",t:"part",c:"",g:!1,part:!0},{p:[[621.7,120.4],[657.9,113.4],[655.6,105.6],[657.2,105.5],[653.5,92.9],[615.7,101.8]],h:30,n:"Les Carmes",t:"yes",c:"",g:!1,part:!1},{p:[[545.1,179],[540.1,159],[529.7,159.6],[534.7,179.6]],h:24.9,n:"Villa Daiquiri",t:"apartments",c:"",g:!0,part:!1},{p:[[599.4,236.6],[597.5,220.4],[575.1,221.2],[577.1,237.3]],h:28.3,n:"Villa Rose",t:"yes",c:"",g:!0,part:!1},{p:[[449.1,124.9],[476.4,124.7],[479.8,136.6],[474.8,146.9],[463.6,149.9],[461.8,142.8],[456.9,135.6]],h:28,n:"Saint John's Court",t:"apartments",c:"white",g:!1,part:!1},{p:[[726.3,101.2],[711.9,85.1],[707.5,89.7],[704.5,86.5],[693.7,97.9],[698.1,102.6],[694.3,106.7],[709.2,123],[713.7,118.3],[716.3,121.1],[726,111.2],[721.5,106]],h:45.6,n:"Le Florestan",t:"apartments",c:"",g:!1,part:!1},{p:[[691.3,143.8],[680.9,132.8],[686.4,126.3],[697.2,137.5]],h:22.6,n:"Villa Antoinette",t:"apartments",c:"",g:!0,part:!1},{p:[[-154.9,175.6],[-172.6,180.5],[-171.1,172.8],[-170.3,168.7],[-166.3,167.6],[-152.7,163.6]],h:24.6,n:"Villa Jeanne",t:"apartments",c:"",g:!0,part:!1},{p:[[409.8,163.7],[416.3,168.9],[420.8,174.6],[424.7,179],[427.6,179.6],[429.5,177],[427.9,171.1],[425.2,166.6],[418.8,158.2]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[434.1,275.9],[427.1,262.1],[431.2,260.7],[433.5,265.2],[436.7,264.1],[435.8,262.3],[440,260.9],[445.1,271.1],[438.4,273.4],[439.6,275.7]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[355.8,234.8],[360.9,217.4],[347.5,213.7],[343.6,229.1]],h:25.4,n:"Villa Marcelle",t:"police",c:"",g:!0,part:!1},{p:[[528.8,76.5],[614.8,62.8],[616.8,62.3],[617.2,63.5],[622.4,81],[615,82.7],[614.1,79.5],[601.8,82.2],[602.8,85.5],[594.2,87.4],[593.3,84.5],[581.2,87.2],[582,89.9],[574,91.2],[573.2,88.4],[561.1,90.2],[562,93],[553.9,94.2],[553,91.3],[540.7,92.5],[542.2,97.6],[535.1,98.3]],h:40,n:"Le Bahia",t:"apartments",c:"",g:!1,part:!1},{p:[[299.5,103.8],[293.1,82.7],[301.6,80.2],[306.9,78.5],[327.6,74.2],[365.6,68.4],[372,67.9],[372.1,68.4],[378.4,90.4]],h:63.5,n:"L'Estoril",t:"apartments",c:"",g:!1,part:!1},{p:[[909.7,221],[911.6,224.3],[929.3,234.8],[930.6,233.2],[930.9,209.6],[928.8,207.3],[911.1,196.5],[909.8,197.4]],h:31.9,n:"Villa Carmelha",t:"apartments",c:"",g:!0,part:!1},{p:[[623.3,198.6],[691.7,194.1],[689.6,186.8],[680.5,172.1],[671.3,175.7],[665.4,177.3],[660.1,177.3],[651.2,178.1],[618.7,184.2]],h:26.3,n:"Le Rocazur",t:"apartments",c:"",g:!1,part:!1},{p:[[254.5,191.4],[276.4,183.5],[272.5,167.7],[249.5,173]],h:29.2,n:"Villa Ariane",t:"apartments",c:"",g:!0,part:!1},{p:[[632.6,261.5],[595.5,266.6],[591.4,245],[629.7,241.9],[629.3,233],[651,234],[653.5,256.3],[633,255]],h:60,n:"Ch\xE2teau P\xE9rigord 2",t:"yes",c:"",g:!1,part:!1},{p:[[659.8,158.3],[649.2,162.1],[637.2,144.3],[647.7,139.3]],h:25.8,n:"Villa Paul",t:"apartments",c:"",g:!0,part:!1},{p:[[411.3,125.8],[432.3,124.6],[439.5,138.3],[421.8,149.2]],h:30,n:"Floridian",t:"apartments",c:"",g:!1,part:!1},{p:[[666.6,242.5],[652.6,240.1],[653.9,258.6],[667.9,261]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-94.8,135.8],[-132.8,129.3],[-132.1,124.5],[-95.9,121.3],[-93.6,130.3]],h:28.4,n:"Villa St Jean",t:"apartments",c:"",g:!0,part:!1},{p:[[227.1,178.6],[243.9,173],[248.9,191.4],[232.2,197.9],[230.8,195.8]],h:28.1,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[950,245.8],[949.3,237.2],[962.4,237.6],[962.9,239.5],[970.5,240.4],[971,242.9],[976,243],[976.7,247],[982.2,247.4],[981.4,258.6],[952,259.5],[921,257.8],[917.6,243.7],[920.3,245.3],[919.4,242.4],[923.9,245.5],[922.9,239.9],[930.8,240.9],[930.6,239],[935.9,238.9],[937.1,241.7],[940.3,242.2],[941.8,245.9]],h:39,n:"Parc Saint Roman - Les Terrasses",t:"yes",c:"",g:!0,part:!1},{p:[[1037,310.4],[1039.7,307.8],[1039.2,307.3],[1043.9,302.7],[1043.9,297.8],[1039,292.7],[1050.1,281.7],[1050.3,275.8],[1048.5,274],[1050.4,272.2],[1047.7,269.5],[1047.2,270],[1046.7,269.5],[1046.9,269.2],[1045.2,267.6],[1043.6,269.2],[1043.1,268.7],[1043.5,268.3],[1041.4,266.2],[1039.3,268.3],[1038.4,267.4],[1032.7,267.4],[1031.2,268.9],[1029.8,267.5],[1028.3,269.1],[1028.5,269.4],[1028.1,269.8],[1027.1,268.8],[1024.5,271.4],[1025.3,272.2],[1024.8,272.7],[1024.5,272.5],[1022.8,274],[1024.3,275.7],[1022.3,277.5],[1022.4,283.5],[1024.4,285.7],[1017.4,292.2],[1017.5,298.1],[1024.2,305.3],[1022.1,307.4],[1026.5,312],[1032.4,312],[1035.5,308.9]],h:108,n:"Parc Saint Roman / La Tour",t:"residential",c:"",g:!1,part:!1},{p:[[360.3,288.6],[349,285.4],[349.3,287.6],[340.9,283.7],[341.9,274.4],[344.3,275.3],[345.4,272.4],[360.8,276.1]],h:25.5,n:"Le Point du Jour",t:"apartments",c:"",g:!0,part:!1},{p:[[466.2,180.6],[481.9,196],[467.6,209.9],[459.3,200.3],[463.2,194],[461.5,185.4]],h:27.9,n:"Azur Eden",t:"apartments",c:"",g:!0,part:!1},{p:[[1050.7,150.6],[1045.4,156.1],[1039.2,149.9],[1039.5,149.3],[1037.8,147.6],[1035.5,149.1],[1033.3,150],[1031.3,150.5],[1029.6,150.6],[1031.9,142.4],[1033,142.6],[1033.3,141.7],[1034.8,142],[1037.1,133.9],[1038.1,135.3],[1039.3,137.4],[1039.7,138.8],[1040,142.1],[1042.5,142.5]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[1095,127.9],[1088.7,130.8],[1086.8,126.5],[1083,128.3],[1084.1,130.7],[1081.4,131.9],[1081.1,131.2],[1079.5,131.9],[1078.8,130.3],[1074.8,132.1],[1076.7,136.2],[1070.5,139],[1066.1,129.1],[1068.7,125.4],[1069.4,125.9],[1074.7,123.5],[1074.3,122.7],[1080.2,119.9],[1080.5,120.7],[1085.8,118.3],[1085.8,117.6],[1090.3,117.8],[1092.4,122.3]],h:26.7,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[481.6,431],[466.3,418.6],[474.6,405.8],[486.2,415.2],[484.5,417.7],[485.9,419],[483.6,422.5],[480.4,419.9],[478,423.5],[483.4,428]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[916.2,379.2],[906.8,377.7],[900.1,361.5],[902.1,362.3],[904.8,363.4],[907.5,364.6],[908,366.2],[915.1,367.2],[918,374.2],[913.9,373.5]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[971.4,330.9],[967.3,322.6],[971.8,320.8],[971.3,319.8],[978,316.9],[978.5,317.8],[983,315.9],[985.6,321.3],[983.9,322.2],[985.3,324.9]],h:9,n:"Villa Caterina",t:"yes",c:"",g:!0,part:!1},{p:[[987.8,337.5],[999.6,335.2],[1006.4,333.5],[1011.4,351.4],[1007.2,358.9],[995.3,361.5],[987.3,356.8],[970.9,359.9],[966,343.3],[972.8,340.5]],h:36.3,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[824.9,275.1],[830.8,290],[829.8,290.5],[821.3,284.6],[807.6,282],[806.9,279.5],[803.9,278.6],[801.7,271.6],[804.7,272.3],[803.9,269.6]],h:9,n:"Tenao Palace",t:"yes",c:"",g:!0,part:!1},{p:[[862.5,282.2],[856.7,282.4],[847.4,273.2],[846.7,271.8],[871.2,270.4],[881,292],[876.5,292.6],[873.9,292.8],[869.5,293.2],[864,282.3]],h:28.7,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-110.3,472.4],[-104.1,468.1],[-103.3,470],[-102.9,469.8],[-102.5,470.8],[-103.7,471.6],[-100.1,481.4],[-108.5,486.5],[-112.3,477],[-109.3,475.1]],h:9,n:"La Janine",t:"yes",c:"",g:!0,part:!1},{p:[[-183.2,375.2],[-181.1,383.2],[-194.2,389.5],[-194.5,387.8],[-194.7,386],[-194.3,382.6],[-194.4,380.6],[-194.8,378.8],[-183.3,372.9],[-182.7,374.8]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[630.8,344.4],[632.2,347.7],[620.4,355.2],[616.8,349],[619.3,347.3],[617.8,344.8],[620.1,343.2],[619.3,342.1],[624.5,338.7],[628.8,345.8]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[709,285.8],[711.4,297.3],[708.5,296.9],[710.4,306.3],[694.9,303.8],[692.1,289.3],[690.1,289],[688.3,279.8],[690.1,280.1]],h:28.7,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[961.5,391.2],[966.6,402],[968.9,400.9],[971.1,405.2],[951.7,413.2],[950,409.7],[953.1,408.4],[953.9,408.1],[953.8,407.7],[956,406.8],[950.9,395.7]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-212.1,400.1],[-206.2,398],[-205.3,406.7],[-206.8,407.3],[-207.9,411.9],[-204.9,410.8],[-204.3,417],[-218.7,421.7],[-219.3,414.8],[-217.2,414.2],[-214.8,402.8]],h:25,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[586.5,418.2],[581.4,424],[573,420.3],[575.7,411.4],[580.6,413.4],[583.4,404.2],[585.8,405.1],[586.4,402.6],[590,404.1],[586.6,415.7],[587.3,416.1]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[624.1,323.6],[626.8,329.4],[618.7,333.5],[616.1,327.7],[606.8,330.1],[605,324.7],[613.7,322.7],[614.9,325],[618.1,323.3],[618.4,323.9],[619.5,326.2]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-159.4,333.3],[-156.3,333.7],[-156.5,334.2],[-153.9,333.8],[-161.3,360.9],[-170,363.1],[-164,341],[-166.4,341.3],[-164.9,337.9],[-163.6,334.4],[-163.2,332.9]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-163,380.7],[-163,377.1],[-162.5,366.8],[-153.7,364.5],[-154.3,366.9],[-153.5,366.7],[-154.8,372.6],[-155.2,374.8],[-156.1,379.2],[-161.3,383.3],[-163.2,384.7]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[229.4,449.9],[231.9,450.5],[230.9,453.1],[230.4,454.3],[228.8,453.8],[228.4,454.8],[228,454.6],[223.5,465.9],[215.5,463.6],[221.4,449.1],[228.8,451.4]],h:9,n:"Maison Le Ferie",t:"yes",c:"",g:!0,part:!1},{p:[[895.2,373.5],[911.6,387.8],[915.5,391.4],[917.7,396.8],[911.1,391.5],[910.5,395.7],[904.7,390.4],[904.7,390.8],[903.4,389.7],[903.6,389.4],[894.2,381.4]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-190.6,459.3],[-188.8,463],[-188.9,463.7],[-189.2,464.9],[-189.8,465.9],[-190.7,466.8],[-207.4,477.1],[-210.1,470.4],[-210.7,468.9],[-200.5,462.5],[-199.4,464.8]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[72.9,431],[73.6,435.4],[72.8,436],[73.2,439.4],[68.9,443.5],[67.6,442.3],[62.6,432.9],[60.2,428.4],[71.8,421.2],[79.8,416.1],[82.9,424.3],[72.7,428.7]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-222.3,326.1],[-221,336.4],[-226.1,339.8],[-225.8,341.5],[-220.7,338.2],[-220.1,343],[-229.5,349.4],[-232.6,343.4],[-233.6,339.9],[-234.4,340.5],[-234.9,336.1],[-234.8,335.7]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-248.2,453.5],[-247.4,463.1],[-249.2,463.9],[-248.9,467.2],[-246.9,466.1],[-246.4,473.1],[-249.6,474.9],[-249.8,475.7],[-258.3,479.8],[-259.2,468.5],[-260.6,469.2],[-261.3,459.8]],h:26.1,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[-250.3,428.5],[-250.7,426.3],[-251.9,420.7],[-254.1,412],[-223.6,386.3],[-220.4,399.2],[-219.5,402.9],[-220.5,403.4],[-234.3,414],[-234,415.7]],h:32.1,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[141.6,456.8],[142.2,459.7],[143.2,465],[144.1,464.7],[145.1,471.6],[142.7,472.6],[143.2,474.7],[140.2,475.8],[136.1,455.6],[137.7,450.1],[145.5,451.7],[143.9,457]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-104.1,468.1],[-97.4,463.4],[-96.2,467],[-93.2,465.6],[-89.9,474.4],[-92.8,476.1],[-92.1,478.3],[-97,481],[-101,469.8],[-102.5,470.8],[-102.9,469.8],[-103.3,470]],h:9,n:"La Paulette",t:"yes",c:"",g:!0,part:!1},{p:[[-205.3,406.7],[-206.2,398],[-198.1,395.3],[-194.4,404.6],[-192.8,407.1],[-191.4,408.5],[-188.8,409.9],[-189.5,412.1],[-204.3,417],[-204.9,410.8],[-202.2,409.9],[-204.1,406.3]],h:24.9,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[282.2,361],[277,360.2],[276.8,361.4],[262.5,360.1],[263.7,339.1],[290.3,342.3],[289.9,344.8],[297.5,345.9],[293.9,360],[290.4,359.3],[289.3,363.5],[282.1,362.2]],h:33,n:"Villa Florentine",t:"yes",c:"",g:!0,part:!1},{p:[[-37.8,457.9],[-36.7,458.1],[-36.4,458.6],[-35.1,459.3],[-33.4,459.9],[-39,473.6],[-54.8,470.4],[-55,468],[-55.9,452.8],[-53,453.2],[-48.6,454.4],[-37.6,457.5]],h:27.6,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-83.3,443.3],[-88.3,444.3],[-89.6,444.6],[-89,437],[-87.1,436.8],[-86.5,430.8],[-77.3,429.7],[-77,427.5],[-73.7,427.2],[-73.7,429.3],[-73.4,429.3],[-73.7,437],[-83.2,438.5]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-167.8,461.7],[-167.3,462.5],[-165.8,467.3],[-164.3,466.1],[-163.3,468.8],[-168.9,473.2],[-169.3,471.9],[-171.4,473.6],[-171,474.8],[-176.8,478.2],[-177.8,474.9],[-177.5,474.8],[-179.4,469.1]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[128.4,375.9],[124.5,375.5],[122.7,375.4],[123.5,371.8],[125.5,372],[127.4,362.3],[128.1,362.4],[128.8,359.3],[135.7,360.1],[134,368],[134.9,368.2],[133.8,374.2],[128.8,373.9]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-161.7,393.6],[-173.6,402.4],[-175.8,393.4],[-173.4,392.1],[-163.2,384.7],[-161.3,383.3],[-158.8,385.3],[-152.9,390.3],[-154.5,392.1],[-155.4,392.8],[-157.3,393.9],[-159.3,394.6],[-161.2,395]],h:9,n:"Palais Mary",t:"yes",c:"",g:!0,part:!1},{p:[[-28.5,425.9],[-18.1,414],[-10.8,420.2],[-10.5,419.9],[-5.9,423.9],[-6.3,424.4],[.5,430.4],[-6.9,439],[-14.1,434.4],[-12.7,432.3],[-19.1,428],[-21.1,430.8],[-25.7,428.6]],h:27.5,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[283.5,394.7],[284.1,397.6],[273.5,399.6],[273.6,400.3],[265,402.6],[262.5,390.5],[274.5,387.3],[274.3,386.4],[281.4,385.1],[281.9,387.9],[283.4,387.7],[283.9,390.6],[285.3,390.4],[286,394.2]],h:9,n:"Le Tukana",t:"yes",c:"",g:!0,part:!1},{p:[[-133.1,336.6],[-130.8,328.8],[-129.9,325.2],[-122.5,327.1],[-124.6,331.5],[-114.8,334.3],[-118.1,337.9],[-120.7,337.6],[-129.4,349.7],[-134.2,349.9],[-132.7,344.7],[-133.2,344.6],[-133,343.5],[-135.1,343.5]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-99.7,446.8],[-102.3,447.6],[-101.5,441.8],[-100.2,432.9],[-99.7,428.8],[-97.2,428.4],[-97.8,432.9],[-99.3,433.1],[-99.6,435.7],[-93.9,434.9],[-93.2,428],[-88.2,427.6],[-89,437],[-89.6,444.6]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-42.2,365],[-46.8,373.2],[-51.4,382.1],[-54.4,387.7],[-69.4,382.7],[-70.8,385.3],[-72.7,386.5],[-84.6,381.7],[-82,376.8],[-82.9,376.4],[-77.1,365.5],[-74.9,362.3],[-72,356.8],[-68.9,355.3]],h:30,n:"Palais de France",t:"yes",c:"",g:!1,part:!1},{p:[[731.8,326.6],[731.9,326.9],[727.6,325.9],[729.2,332.1],[730.4,332.5],[731.7,339.4],[726.3,336.7],[725.1,331.9],[717.7,331],[715.2,321.5],[726.6,322.9],[726,320.3],[731.2,321.6],[731.4,322.7]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[776.1,449],[787.3,461.7],[804.4,483.5],[802.1,485.8],[798.4,481.1],[792.9,486.8],[788,481],[786.7,480.8],[785.3,479.2],[785.3,477.9],[775.8,466.5],[774.2,466],[773,464.7],[772.9,463.2],[768,457.4]],h:30.4,n:"R\xE9sidence L'Aurore",t:"yes",c:"",g:!0,part:!1},{p:[[-121.2,355.2],[-121,354],[-121.1,353.9],[-121.6,353.9],[-122.1,353.6],[-122.4,353.1],[-122,351.1],[-121.9,351],[-121.7,350.5],[-121.2,350.1],[-120.7,349.9],[-120.3,349.7],[-120.1,348.5],[-78,346.4],[-79.3,353]],h:12,n:"",t:"yes",c:"",g:!1,part:!1},{p:[[-99.5,425.1],[-127.2,429.2],[-125.4,408],[-120.9,403.3],[-89.3,401.1],[-74.1,403.1],[-58.4,407],[-59,410.5],[-57.8,410.5],[-60.2,417.7],[-62.7,420.2],[-74.2,420.9],[-74.4,421.2],[-74.8,421.5],[-75.3,421.6]],h:42.2,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[941,448.3],[937.4,448.6],[932.9,449],[928.9,432.5],[945.5,431.1],[974.4,424],[991.8,421.1],[993.6,427.9],[996,427.5],[997.8,434.6],[996.7,434.8],[1002.7,459.2],[984.1,462.3],[978.4,439.7],[949.1,447.2],[949.1,447.5]],h:43.2,n:"Villa Medicis II",t:"yes",c:"",g:!0,part:!1},{p:[[-167.2,331],[-167.9,334.2],[-169,337.2],[-170.4,340.3],[-169.8,340.3],[-171.8,344.1],[-172.9,344.6],[-175.7,347.9],[-178.3,350.6],[-181.2,353],[-184.2,355.2],[-190.4,358.4],[-192.8,348.7],[-186.3,345.4],[-187,342],[-178.4,338.1],[-170,333.2]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[652.6,309.9],[651.5,312.5],[649.9,312.8],[650.8,315.8],[645,317.8],[643.6,314.8],[642.3,314.3],[640.9,314.7],[639.6,311.3],[639.4,311.4],[638.5,309],[639,308.8],[638.6,307.9],[648.1,305.4],[647.2,302.7],[652.3,301.6],[652.8,304.8]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-240.4,373],[-238.3,380.8],[-239.2,382.8],[-237.5,389.2],[-295.8,424.6],[-298.5,411.2],[-299.1,408.1],[-299.9,404.4],[-301.4,397.2],[-292.9,394.1],[-288.6,391.9],[-287.6,395.8],[-273,388.3],[-272.2,391.4],[-263.9,386.1],[-255.6,380.8],[-255.4,380.7],[-255.2,381.4],[-254.5,383.9]],h:41.8,n:"Palais Flora",t:"yes",c:"",g:!0,part:!1},{p:[[977.2,304.8],[975.6,312.2],[967.6,314.2],[967.5,312.6],[967.2,312.6],[967,310.1],[966.3,310.1],[965.9,304.8],[963.4,304.8],[963.3,304.5],[962.9,299.9],[962.7,297.5],[964.7,297.5],[964.5,296.2],[966.8,296.3],[966.2,286.7],[981,286.9],[979.5,294],[978.1,300.2]],h:27.8,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[859.8,259.6],[845.5,260.3],[843.9,260.3],[841.6,260.2],[839.2,259.8],[836.4,258.9],[832.8,257.6],[829.3,256.3],[815.4,250.8],[808.5,237.1],[831.7,235.5],[833.4,235.8],[835.3,237.4],[837.8,240.5],[846.4,240.7],[848,241.8],[849.4,243],[850.6,244.3],[851.5,244.4],[855.6,252.7],[856.4,252.7]],h:35.1,n:"Monte Carlo Terrace",t:"yes",c:"",g:!0,part:!1},{p:[[915.1,282],[923,286.1],[925.3,293.1],[924.9,293.2],[927.4,300.2],[929.2,299.8],[931.1,305],[928.4,306.2],[927.1,302.7],[921.8,302.1],[921.4,300.6],[920.1,300.1],[919.8,298.9],[918.7,298.5],[917.8,295.2],[918.9,295.6],[918.4,294.2],[919.8,294.6],[918.9,291.9],[921.3,292.8],[921,292],[917.4,290.6]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[625.9,339.3],[629.6,338],[629.1,336.8],[632.2,336.1],[632.6,337.3],[640.2,335.6],[642.5,342.9],[643,342.7],[643.6,344.6],[651.8,343.1],[653.5,348.7],[642.9,351],[638.8,353.8],[637.1,354],[636,350.7],[639.4,349.8],[638.6,347.2],[633.9,348.3],[633.1,345.9],[628.5,346.9]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[85.8,486.1],[81.1,488.1],[81.4,488.9],[81.6,489.7],[79.6,490.6],[79.1,489.1],[74.5,491.3],[72.1,483.3],[74,481.9],[71.6,478.5],[66.6,471.5],[67.7,470.6],[64.1,465.4],[62.8,466.5],[28.9,420.4],[13.1,405.8],[23.4,394.2],[24.3,395],[38.7,410],[42.2,414.3],[45.4,420],[48.6,428.7],[50.2,432.2],[54.4,438.8],[60.2,444.7],[71.5,454],[75.1,457.9],[77.1,460.8],[79.5,464.7],[81.6,469.7]],h:42,n:"Jardin d'\xC9lisa",t:"apartments",c:"",g:!0,part:!1},{p:[[-38,321.3],[-29.3,323.8],[-28.4,322],[-21,322.8],[10,328],[4.3,339.8],[21.6,346.1],[22.2,352],[23.3,352.3],[22.5,362],[18.3,360.8],[16.1,365.4],[-2.9,360.6],[-.6,355.4],[-74.6,337.1],[-71.3,321.4],[-65,321.3],[-55.1,323.6],[-51.1,324.6],[-49.8,324.9],[-46.8,325.6],[-46,325.8],[-43.8,321.3],[-43.1,319.7]],h:21,n:"",t:"apartments",c:"",g:!1,part:!1},{p:[[814,446.9],[815.1,448.3],[816.4,451],[817.3,450.9],[817.8,451.6],[816.2,453.5],[816.1,453.7],[815.1,455],[811.7,458.7],[810.6,460.3],[798.2,445.5],[801.1,441.9],[799.7,440.3],[801,438.8],[790.7,427.8],[791.3,426.8],[789.8,425.1],[793.1,420.9],[795.7,423.7],[796.3,422.9],[800.2,427.3],[804.7,432.6],[806.8,435.2],[805.5,436.7],[807.4,439],[811.9,444.4]],h:28.1,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-207.7,461.3],[-208.6,461.2],[-209.2,459.9],[-210,460.4],[-210.9,460.3],[-211.8,458.7],[-214.5,460.6],[-215.9,456.6],[-217.1,453.3],[-218.1,450.5],[-216.5,449.4],[-215.2,452.5],[-203.2,444.1],[-202.9,444.7],[-201.5,443.7],[-200.7,443.7],[-199.1,446.7],[-199.5,447.6],[-201,448.5],[-200,450.5],[-200.9,451.2],[-200.1,452.8],[-200.4,453.7],[-201.7,454.7],[-201.1,456.1],[-201.4,457]],h:24.3,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[725.7,435.7],[729.6,445.1],[724.6,445],[724.3,446.5],[722.5,446.7],[721.2,445.4],[716.4,446.1],[711.2,434.6],[712.2,432.3],[724.1,431],[725.3,432.4],[724.6,426.8],[720.1,425.6],[719.3,419.8],[723.5,420.9],[723.4,420],[753.4,432.2],[755.2,447.4],[749.8,445.6],[749.2,446.4],[747.2,445.6],[746.2,444.2],[735,439.5],[734.5,440.4],[732.4,439.4],[731.5,438.1]],h:33.3,n:"R\xE9sidence L'Aurore",t:"yes",c:"",g:!0,part:!1},{p:[[13.8,335.6],[12.7,338],[16.6,339.4],[17.9,336.9],[24.6,338.8],[26.1,336],[27.4,336.5],[30.2,362.8],[27.8,362],[28.6,352.3],[27.5,352],[26.9,346.1],[9.7,339.8],[15.3,328],[-15.7,322.8],[-23.1,322],[-21.4,318.4],[-16.9,319.8],[-16.2,318.5],[.9,321.4],[2.1,320.5],[3.1,320.7],[3.2,321.7],[11.7,324.2],[11,325.5],[17.6,327.9]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-50,427.6],[-46.8,428],[-47.8,433.7],[-46.7,433.7],[-47.1,435.8],[-59.7,437.6],[-60.9,437.5],[-62.1,437.4],[-63.2,437.1],[-64.3,436.6],[-65.2,435.9],[-65.4,435.4],[-65.6,434.7],[-65.7,434],[-65.4,433.2],[-65.1,432.5],[-64.3,431.2],[-63.5,430.3],[-62.7,429.6],[-61.8,429],[-60.8,428.5],[-60.3,428.4],[-58.2,427.9],[-56.2,427.5],[-54.1,427.3],[-52.1,427.4]],h:9,n:"Villa Chanterelle",t:"yes",c:"",g:!0,part:!1},{p:[[193.2,358.7],[191,359.9],[185.9,364.1],[183.9,367.4],[183.4,367.3],[181,371],[178.2,370],[175.5,368.6],[173.3,367.4],[174.6,365.1],[176.2,362.8],[177.8,360.5],[179,359.1],[178.9,358.5],[178.9,357.9],[179.1,357.2],[179.5,356.5],[179.9,355.9],[182.1,353.8],[183.3,353.2],[184.4,352.5],[185.5,351.5],[186,351.1],[189.6,349.1],[190.4,351.7],[191.2,354.3],[192.3,356.8]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-42.2,365],[-41,362.5],[-37.7,355.9],[13,371.7],[7.7,382.2],[3.9,389.8],[-1,388.3],[.2,386],[-2.9,385.1],[-3.2,385.7],[-10,383.9],[-9.4,382.6],[-11.6,382],[-11.1,380.9],[-16,379.7],[-16.6,380.7],[-19.6,380],[-19.9,380.5],[-24.5,379.2],[-25.6,381.4],[-30.3,380],[-31.3,381.7],[-35.8,380.2],[-36.1,380.8],[-40.9,379.1],[-38.6,374.8],[-41.4,373.8],[-42,375],[-46.8,373.2]],h:35,n:"Les Arcades",t:"yes",c:"",g:!1,part:!1},{p:[[694.3,470.8],[680.9,472.6],[666.6,487.5],[665.5,501.7],[652.2,497.5],[651.7,502],[643.9,499.8],[644.8,484.2],[645,481.3],[645.5,478.3],[646.1,475.5],[647,472.8],[647.8,470.6],[649.3,467.8],[651,465.2],[652.8,462.8],[654.8,460.6],[656.9,458.4],[659,456.4],[661.4,454.5],[663.9,452.8],[666.1,451.5],[668.7,450.4],[671.3,449.4],[674,448.6],[676.8,448.2],[679.6,448.1],[682.5,448.2],[684.7,448.3]],h:43,n:"Le Monteverdi",t:"yes",c:"",g:!0,part:!1},{p:[[-130.3,389.2],[-131.1,389.3],[-130.9,388.4],[-131.8,388.6],[-131.5,387.7],[-131.1,387.6],[-130.5,384.6],[-131.5,384.7],[-131.6,385.2],[-135,385.9],[-134.6,384.4],[-135.8,384.6],[-136.5,383.6],[-135.2,377.6],[-134.2,376.4],[-132.7,376],[-133.1,377.9],[-130.4,377.4],[-129.6,374.3],[-131,374.4],[-130.2,370.8],[-107.4,368.1],[-106,360.9],[-86.5,360.3],[-92.1,388.4],[-92.3,389.5],[-113.4,391],[-112.4,385.9],[-129.9,388.1],[-130.2,388.7]],h:37.7,n:"Sanctuaire Saint-Joseph",t:"church",c:"",g:!0,part:!1},{p:[[269.1,437],[264.2,434.7],[265.4,432.3],[250.8,427],[243.9,441.9],[263.4,449.4],[260.9,455],[258.3,454],[249.2,450.6],[246.5,449.6],[226,442.7],[227.3,440.3],[228.2,440.6],[231.8,432.9],[236.4,434.5],[237.1,432.9],[237.8,431.4],[239,428.7],[240.1,426.1],[242.3,426.8],[243.7,423.9],[245.8,419.1],[248.1,419.9],[249.2,417.4],[254.2,419.3],[256.9,420.3],[258,417.6],[260.3,418.5],[262.8,419.5],[264.9,420.3],[267.7,421.5],[269.8,422.5],[268.5,424.9],[271,426.2],[273.5,427.5]],h:33.7,n:"R\xE9sidence Les Serres",t:"yes",c:"",g:!0,part:!1},{p:[[916.2,432.2],[918.3,447.6],[899.6,430.1],[881,414.7],[873.5,408.5],[866.4,394.3],[871.4,385.4],[873.9,390.8],[875.5,390.7],[879,398.1],[879.8,398.1],[882.1,402.7],[884.7,402.7],[888.1,410],[886.3,410.1],[887.8,413.2],[889.1,413],[890.1,415.1],[891.4,415],[892.6,417.6],[894.3,417.6],[895.3,419.7],[897.6,419.7],[896.4,417.1],[901.5,417.2],[900.6,415.1],[903.2,415.3],[902.6,413.8],[907.9,414.3],[913.6,427.9],[915.7,428.2]],h:34.3,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[172.5,477.2],[172.4,479.2],[169.8,479.8],[169.9,465.4],[170.2,465.2],[170.8,465.1],[171.3,465.1],[171.9,465.3],[172.2,465.2],[172.3,464.9],[172.4,464.6],[173.9,464.2],[173.7,456.8],[172.8,457.1],[171.9,457.2],[170.9,457.1],[170.7,457.1],[170.2,456.8],[169.9,456.3],[169.7,455.8],[171,448],[174.3,438.6],[176.1,434.8],[177.9,431],[199.8,433.4],[196,445.1],[190,444.7],[187.7,452.2],[189.6,452.6],[189.9,453.3],[189.9,454],[189.8,454.7],[189.5,455.4],[190.9,455.6],[185.2,473.4]],h:35.6,n:"Bella Vista",t:"yes",c:"",g:!0,part:!1},{p:[[927.4,467.7],[927.1,470.1],[927,471.2],[932.1,475.1],[930.9,481.2],[929.8,486.6],[928.5,493.9],[919.8,488.2],[919.6,489.3],[916.5,486.4],[916.6,485.9],[911.1,480.7],[911.4,479.5],[905.9,474.5],[905.7,475.2],[893.8,464.6],[894.2,462.9],[891.7,460.7],[891.5,462.2],[888.9,460],[888.8,461.1],[885.4,458.3],[885.6,457.2],[882.8,454.8],[883.1,453.3],[877.7,448.7],[878.4,444.4],[875.8,442.1],[875.9,441.5],[872.9,438.9],[873.9,434.2],[875,429.1],[877.8,416.3],[878.2,413.9],[917.9,448.9],[916,458.8],[921.5,464]],h:46.3,n:"R\xE9sidence Monte Carlo Hill",t:"yes",c:"",g:!0,part:!1},{p:[[-220.6,324.5],[-188.4,312.3],[-185.7,333.5],[-217.9,345.7]],h:34.1,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[55.3,411.5],[47.5,416.2],[40.4,405.1],[49.8,397.5]],h:9,n:"La Falaise",t:"yes",c:"",g:!0,part:!1},{p:[[-220.9,374.6],[-237.5,389.2],[-239.2,382.8],[-223.3,367.6]],h:9,n:"La Rebaudo",t:"yes",c:"",g:!0,part:!1},{p:[[-198.5,428.1],[-223.1,446.8],[-224.3,435.4],[-198.9,425.9]],h:24.2,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[670.8,308.4],[661.2,309.6],[657,297.3],[666.7,296.1],[669.6,304.8],[670.6,307.7]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[702.1,258.8],[707,272.9],[689.3,269.5],[686,257.8]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[251.9,341.7],[230.3,340.7],[231.6,332.4],[252.2,333.9]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-5.7,452.9],[10.7,464.1],[5.7,470.3],[-10.6,459.3]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-263.4,361.6],[-251.3,352.5],[-245.7,364.8],[-258.1,374.6]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[533.4,389.3],[536,382.8],[538.9,381.2],[541.5,379.2],[544.2,377.3],[546.6,375.1],[549,372.9],[551.1,370.4],[553.3,368],[554,366.8],[569.8,378.6],[561.6,388.6],[559.9,392.3],[560.8,394.9],[561.1,396.6],[561.4,398.2],[561.4,399.9],[561.2,401.5],[560.9,403.1],[560.5,404.6],[559.9,406],[559.3,407.1],[558.3,408.2],[557.2,409.1],[556,409.9],[554.7,410.6],[553.2,411.1],[551.7,411.4],[550.2,411.5],[549.5,411.4],[547.7,410.9],[545.9,410.2],[544.2,409.4],[542.5,408.4],[541,407.3],[540.3,406.8],[537.8,403.8],[535.1,398.3],[535.5,397.4],[535.4,395.1]],h:37.2,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[823.6,457.8],[820.6,452.6],[819.5,450.4],[817,446],[815.4,443.4],[810.2,434.4],[809.4,432.9],[807.3,433.4],[801.4,423.1],[800.4,423.5],[796.2,416.5],[795.1,417],[792.4,412.7],[794.5,411.9],[793.1,409.7],[788.3,401.7],[792.3,400.3],[796.5,407.3],[804.9,404.5],[800.6,397.2],[805.2,396],[812.1,407.8],[814.3,407.2],[808,396.3],[812.4,395],[816.2,401.9],[820.5,400.7],[817.1,394.9],[821.7,393.6],[829.1,407.1],[829.3,407.2],[835.2,418],[854,452.6],[847.1,453.7],[846.5,452.6],[844.5,452.9],[842.2,448.5],[839.8,448.9],[842.1,453.3],[839.8,453.6],[838.9,451.7],[834.5,452.1],[835.6,454.1],[833.5,454.4],[831.3,450.4],[828.9,450.5],[831.2,454.8],[829.4,455.1],[830.1,456.5]],h:46.8,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[17.4,453.4],[1.7,441.6],[9.8,433.9],[24.6,454.3],[22,456.8]],h:13.9,n:"L'\xC9toile",t:"apartments",c:"",g:!1,part:!1},{p:[[-235.3,457.5],[-236.2,444.5],[-224.3,435.4],[-223.1,446.8],[-234.9,460.6]],h:24,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[-248.8,431.9],[-219.6,411.4],[-219.3,414.8],[-218.7,421.7],[-247.9,442]],h:27.2,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[-251.3,352.5],[-237.2,339.5],[-231.9,351],[-239.8,358.9],[-245.7,364.8]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[63.4,387.7],[61.9,386.8],[62.3,384.4],[59.3,384.2],[58.8,383.4],[60.3,375.2],[63.4,375.5],[63.7,374.5],[71.3,375.3],[74.4,372.2],[77.7,356.5],[76.1,353],[70.7,352.5],[70.3,353.8],[57.8,352.7],[58.3,350.4],[56.4,350.2],[58.2,340.5],[62.6,340.9],[62.8,339.9],[75.7,341.2],[75.5,342.1],[78.3,342.4],[78.6,341.4],[82.2,341.8],[84.5,342.3],[83.2,348.2],[84.5,348.4],[83.8,351.7],[89.3,352.2],[87.2,362.8],[88,362.9],[87.4,366.3],[86.4,366.3],[85.1,372.5],[82.3,372.3],[81.9,374.4],[79.2,374.1],[77,384],[76.1,384],[75.9,385],[79.9,385.5],[78.9,390],[74.7,389.7],[74.9,388.6],[71.6,388.4],[71.7,388],[72.9,381.7],[70.6,381.5],[69.2,387.6],[67.7,387.5],[67.4,388.1]],h:25,n:"Princess Palace",t:"apartments",c:"",g:!1,part:!1},{p:[[-161.6,429.1],[-161.6,431.1],[-171.2,438.9],[-175.4,423.3],[-166,416.5],[-161.7,416.2]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-75.7,340.7],[-113.7,342.1],[-109.1,336.5],[-108.1,336.5],[-107.8,335.2],[-74.6,334.3]],h:5,n:"",t:"yes",c:"",g:!1,part:!1},{p:[[-236.2,444.5],[-235.3,457.5],[-245.1,464.6],[-245.3,461.8],[-247.4,463.1],[-248.2,453.5]],h:23.3,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[842.1,279],[855.7,290.2],[854.5,300.7],[845.6,293.3],[845.6,293.7],[841.1,290.1]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[107.5,391.2],[100.6,390.9],[100.9,389.8],[92.7,389.2],[94.7,380],[109.4,381]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-250.3,428.5],[-248.8,431.9],[-247.9,442],[-278.9,456.6],[-280,440.7],[-250.7,426.3]],h:30.9,n:"",t:"apartments",c:"",g:!0,part:!1},{p:[[-178.8,368.7],[-174.3,369.3],[-170.3,369],[-169.4,371.9],[-162.5,366.8],[-163,377.1],[-174.9,385.3]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-263.9,376.2],[-276.3,385.9],[-276.4,384.6],[-278,373],[-263.4,361.6],[-258.1,374.6],[-263.1,378.2]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-169.8,319.3],[-168.3,328.7],[-183.2,337.6],[-183.6,334.6],[-185.4,320.7],[-170.6,314.5],[-170.5,315]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-137.8,439.7],[-138.4,437],[-133.9,435.6],[-123.8,432.9],[-125.4,447.1],[-124.4,454.1],[-134.6,458],[-136.6,445.9]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-152.9,355.7],[-150.9,349],[-147.7,337.7],[-133.1,336.6],[-135.1,343.5],[-138.6,354.7],[-152.6,355.7]],h:9,n:"Villa Juturne",t:"yes",c:"",g:!0,part:!1},{p:[[114.9,423.2],[111.5,425.8],[114.5,407.2],[122.2,407.4],[120.2,421.1],[117.2,421.2],[116.8,423.4]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[707.1,396.3],[707.5,397.8],[705.6,397.6],[707.6,404.1],[692.7,403.1],[689.9,393.3],[704.6,394],[705.3,396.2]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[774.8,254.1],[775.8,252.4],[777.9,248.8],[783.5,254.3],[786.1,259.7],[782.3,266.1],[780.7,264.6],[779.8,266.2],[772,259]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[771.7,313.6],[768.3,309.8],[770.5,307.3],[767.5,303.9],[774.9,295.4],[781.3,302.5],[773.5,312],[773.2,311.6]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-282.8,443.3],[-284.8,428.9],[-254.1,412],[-251.9,420.7],[-256.1,423.2],[-255.9,424.5],[-278.2,436.6],[-280,440.7]],h:28.2,n:"Le Rivi\xE9ra",t:"yes",c:"",g:!0,part:!1},{p:[[-101,456.3],[-114.3,465.7],[-119,455.6],[-112.2,450.8],[-111.4,452.4],[-107.5,449.8],[-106.6,451.6],[-104.1,449.8]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[936.2,333.3],[933,326.8],[955.8,318.7],[958.7,324.8],[960.1,324.2],[962.3,329.1],[937.2,338.5],[934.9,333.8]],h:27.2,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[94.4,405.3],[94.3,405.8],[81.5,405],[82,401.9],[81.1,401.9],[83,392],[96.5,392.9],[96.4,393.3]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-54.4,407.6],[-38,409.5],[-40.7,417],[-51.7,415.6],[-53,419],[-57.2,418.4],[-56.1,415.2],[-56.9,414.9]],h:9,n:"Etoli de Matin",t:"yes",c:"",g:!0,part:!1},{p:[[764.4,296],[761.1,300],[756.7,295],[755.4,296.5],[757.8,299.3],[754.8,301.9],[746.7,286.9],[749.8,285.4],[753,283.3]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[1003.3,309.7],[994.1,309.1],[988.5,308.7],[989.4,303.1],[992.1,303.8],[993.1,298],[999.3,299.4],[999.6,298.3],[1004.6,299.4]],h:9,n:"Villa Camilla",t:"yes",c:"",g:!0,part:!1},{p:[[914.9,417.3],[911.4,414.4],[872.3,383.8],[874.2,380.2],[924.5,420.2],[924.7,423.1],[923.2,422.7],[921.8,422.5],[921,422.5]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[262.2,484.6],[253.1,479.8],[258.4,470.9],[261.4,466.2],[265.1,468.2],[262.1,473.2],[265.6,475],[265.2,475.9],[266.9,476.8]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[994.1,309.1],[1003.3,309.7],[1005.1,309.8],[1005.3,314.4],[1003.1,316.9],[991.5,322.5],[990.7,321.2],[990.4,311],[994.2,311.2]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[642.9,441.4],[646.6,433.9],[653,438.2],[652.7,438.9],[654.4,440.2],[651.9,446.3],[648.6,451.1],[644,447.7],[643.9,447.6],[639.1,444.8]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[-202,364.1],[-204.7,354.5],[-205.5,351],[-202,349],[-201,352.7],[-192.8,348.7],[-190.4,358.4],[-190.2,359],[-201.8,364.9]],h:9,n:"Villa Clotilde",t:"yes",c:"",g:!0,part:!1},{p:[[107.5,406.4],[106.7,411.7],[100.7,411.4],[98,425.9],[94.8,426.1],[92.8,420.8],[94.8,406.9],[102.2,407.3],[102.5,406.1]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[627.3,231.4],[659.4,229],[681.4,229.9],[703.1,232.9],[698.3,211],[651.9,207.8],[622.5,211.2]],h:40,n:"R\xE9sidence Le Roc Fleuri",t:"yes",c:"",g:!1,part:!1},{p:[[463.4,319.7],[462.4,307.8],[473.2,308.7],[483.3,306.4],[492.3,300.6],[501.6,310.8],[492.8,318.1],[485,319.8],[485.7,322.4],[481.3,323.5],[470.7,323.6],[470.6,320.6]],h:31.2,n:"Rez de Chauss\xE9e",t:"yes",c:"",g:!0,part:!1},{p:[[678,149.5],[684.5,143.1],[672.4,129.8],[674.5,127.4],[666.2,119.4],[663.9,122],[662,120.1],[656.9,125.7],[659.9,128.5],[658.6,130]],h:27.7,n:"\xC9glise des Carmes",t:"church",c:"",g:!0,part:!1},{p:[[690.5,113.8],[683.7,122.4],[681.6,120.1],[679.8,122.7],[674.5,127.4],[666.2,119.4],[663.9,122],[662,120.1],[664.1,116.8],[660.4,113.3],[659.7,108.5],[672.7,93.5]],h:31.9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[423.3,259.7],[415.4,245.3],[424,243.1],[437.1,256.1]],h:9,n:"Picapeira",t:"yes",c:"",g:!0,part:!1},{p:[[-99.4,201],[-80.2,200.8],[-75.4,176.9],[-94.6,176.9]],h:46,n:"Le Grande Bretagne",t:"yes",c:"",g:!1,part:!1},{p:[[-73.7,195.6],[-40.6,193.7],[-37.1,176.8],[-70.3,178.7]],h:43,n:"Hersilia",t:"yes",c:"",g:!1,part:!1},{p:[[-109.1,178.9],[-90.1,174.1],[-89.9,163.5],[-101.6,166.1],[-101.6,169.8],[-109,171.9]],h:12,n:"",t:"yes",c:"",g:!1,part:!1},{p:[[788.1,188.8],[785.1,183.4],[783.7,183],[779.1,175.8],[771.8,180.2],[780.5,193.2]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[291.1,335.6],[292.5,327.7],[314.3,329.6],[313.3,343]],h:9,n:"Virginia Plaza",t:"yes",c:"",g:!0,part:!1},{p:[[183.6,279],[179.7,263.4],[189.9,257.5],[192.5,282.1]],h:9,n:"Villa Bleue",t:"yes",c:"",g:!0,part:!1},{p:[[175.1,259.5],[173.2,248],[189.9,237.7],[192,245.9],[188.3,249.6],[189.2,253.8]],h:9,n:"Villa L\xE9onie",t:"yes",c:"",g:!0,part:!1},{p:[[368.9,362.8],[353.6,355.9],[352.1,355],[350.6,353.7],[348.4,351.1],[346.8,348.1],[346.2,345.4],[346.1,342],[347.1,338.9],[359.8,319.3],[363.5,321.6],[369.6,317.8],[366.4,312.8],[366.5,301],[369.3,292.8],[372.6,280.9],[393,304.8],[394.9,307.5],[394.2,310.7],[394.1,314.1],[396,318.1],[398.4,320.7],[401.2,322.3],[404,323.5],[407.3,325.6],[412,332.6],[416.3,339.6]],h:23.2,n:"Tour Od\xE9on",t:"apartments",c:"",g:!1,part:!0},{p:[[368.8,356],[368,356.9],[367.2,357.6],[366,358.1],[364.3,358.5],[362.6,358.5],[361.5,358.2],[360.3,357.6],[358.7,356.4],[357.6,355.1],[356.5,352.9],[355.9,351.1],[355.6,349.3],[355.2,346.5],[355.1,342.8],[355.2,340.3],[355.5,337.6],[356,335.3],[356.7,332.8],[357.4,330.5],[358.5,327.7],[359.6,325.6],[360.9,323.7],[361.8,322.5],[365,323.4],[365.3,320.9],[369.4,318.4],[371.8,319.3],[372.3,316.2],[374.8,316.2],[378.6,316.1],[382.8,316.6],[386.1,317.4],[390.2,318.6],[393.7,320],[397.9,322.1],[401.1,324.3],[403.5,326.2],[405.3,328.5],[406.5,330.8],[406.8,332.9],[406.5,335],[405.6,336.4],[404.2,337.6],[402.5,338.2],[400.5,338.5],[398.4,338.5],[394.3,337.9],[390.9,337.1],[386.6,335.6],[383.4,334.3],[380.3,332.4],[377.5,330.8],[373.1,333.1],[373.6,337.4],[373.5,340.8],[373.2,344.4],[372.6,347.5],[371.8,350.7],[370.3,354]],h:170,n:"",t:"part",c:"",g:!1,part:!0},{p:[[100.1,98.3],[103.4,83.8],[100.8,83.4],[101.4,80.9],[98.2,80.5],[99,76.8],[82.7,74.7],[81.4,80],[78.1,79.7],[72.6,102.3],[69.6,102],[69.1,104.1],[59.9,103.3],[58.8,108.4],[49.8,107.4],[51,101.9],[44,101.4],[44.6,98.4],[41.1,98.4],[43,90.6],[37.2,90.5],[38.3,85.3],[23.3,85.3],[20.1,101.3],[21.9,101.1],[20,112.7],[22.9,112.4],[22.5,114.6],[26.1,114.6],[25.5,118.5],[31.2,118.4],[29.5,127],[47.4,126.9],[48.8,120],[58.5,121.3],[59,119.3],[64,120],[62.1,130.1],[70,131.1],[70.5,129.1],[80.7,130.6],[82.3,122.8],[88.9,123.5],[92.5,107.7],[90.8,105.4],[91,104.6],[92.3,104.7],[93.3,103.9],[94.3,101.8],[96.3,101.9],[97.3,98.1]],h:18,n:"Le 21",t:"yes",c:"",g:!1,part:!1},{p:[[-121.6,295.9],[-117.6,279.2],[-130.7,280.7],[-134.7,297.7]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[341.6,453.2],[348.8,452],[347.8,448.6],[349.3,448.3],[347.4,442],[345.9,442.3],[344.4,437.1],[345.9,436.8],[343.2,427.7],[341.6,428],[340.1,422.7],[341.6,422.5],[340.4,418.5],[336.3,419.2],[335.8,417.6],[333.4,418.1],[335.2,424.1],[336.7,436.6]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[297.4,448.5],[301.5,450.5],[302.2,449.1],[304.4,450.4],[305.6,448],[308.2,449.5],[308.7,448.6],[311.3,450.2],[312.5,447.9],[314.8,449.2],[316,446.8],[314.7,446],[316,443.5],[315.9,436.1],[314.2,430.9],[315.7,428.1],[313.1,426.5],[315,422.9],[309.8,419.8],[312.1,415.4],[302.1,409.6],[301.1,411.7],[293.9,408.2],[291.2,414],[295.3,416],[294.2,418.3],[297.3,419.7],[296.3,421.8],[300.9,424.1],[300,425.8],[300.5,427.4],[302,426.9],[303.3,427.6],[299.2,436],[299.1,436.6],[299.2,437.1],[299.5,437.6],[299.9,438],[300.5,438.3],[297.8,443.8],[299.4,444.6]],h:32.4,n:"Riviera",t:"yes",c:"",g:!0,part:!1},{p:[[-270.5,87.8],[-260.8,65.9],[-216.9,64.7],[-227.5,88.4]],h:38.1,n:"Emilie Palace",t:"apartments",c:"",g:!0,part:!1},{p:[[277.4,167.7],[290.9,163.8],[295.8,181.2],[281.3,183.5]],h:25.8,n:"Villa Beaulieu",t:"apartments",c:"",g:!0,part:!1},{p:[[-94.5,264],[-92,248.9],[-102.7,248.6],[-105,264.5]],h:23,n:"Palais des Fleurs",t:"apartments",c:"",g:!1,part:!1},{p:[[724.6,276.3],[723.2,277],[721,271.3],[716.1,262.4],[714.7,260.2],[727.6,260.4],[730.3,259.7],[731.3,261.7],[732.2,261.2],[731.6,259.4],[738.9,254.3],[740.2,254.4],[749.1,270.1],[745.4,273.3],[740.6,275.3],[734.5,276.8],[728.4,277.1]],h:30.3,n:"Elidia Palace",t:"yes",c:"",g:!0,part:!1},{p:[[404,252.9],[395.3,256.7],[381.4,235.4],[390.3,230.8]],h:9,n:"Villa De Calvignano",t:"yes",c:"",g:!0,part:!1},{p:[[-94.6,120.1],[-87.1,79.4],[-67.7,78.7],[-66.4,72],[-49.3,71.4],[-56.2,102.8],[-72.5,103.3],[-75.5,119.8]],h:41,n:"Columbia Palace",t:"residential",c:"",g:!0,part:!1},{p:[[791.9,189],[788.1,183.7],[786.9,180.9],[786.6,178.3],[787.1,175],[788.5,172.8],[790.7,171.7],[793,171.5],[795.6,171.8],[798.4,173.1],[801.1,176.1],[806.8,186.5],[812.3,189.6],[814.5,190.7],[816.2,192.2],[818.6,195.4],[819.9,198.2],[820.5,200.4],[820.3,202.5],[819.2,204.1],[817.1,204.4],[809.8,203.1],[806.8,206.8],[803,211.3],[801.1,212],[798.1,211.1],[796.1,209.7],[794.3,208],[791.2,204],[790.1,201.2],[790.2,198.4],[792.9,194.9],[793.1,192.1]],h:65,n:"Tour Girofl\xE9es",t:"apartments",c:"",g:!1,part:!1},{p:[[509.5,242.6],[514.3,245.5],[508.4,260.6],[509.8,276],[516.1,292.3],[515.9,298.9],[512.6,305.9],[507.6,310.8],[498.3,300.6],[501.5,294.6],[502.8,287.1],[500.4,273.2],[500.5,261.9],[503.1,252.7]],h:33.2,n:"Residence Saint Georges",t:"yes",c:"",g:!0,part:!1},{p:[[770.9,432.6],[785.5,448.1],[792.3,439.2],[775.2,420.9],[777.7,409.2],[772.2,405.4],[772.1,405.8],[767,402.4],[767.1,401.9],[761.7,398.1],[760.1,405.4],[752.4,400.2],[746.7,397.9],[745.5,387.5],[740.1,385.2],[740.2,386.1],[735,383.9],[734.9,383],[729.3,380.6],[733,413.2],[738.6,415.2],[752.6,420.9],[759.7,424.8]],h:42,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[846.8,117.1],[872.6,121.8],[878.6,138.1],[878.3,163.3],[846.9,142.4],[848.4,130.5]],h:37.5,n:"",t:"part",c:"",g:!0,part:!0},{p:[[914.5,117.4],[897.1,111],[900.3,121.5],[839.9,107.3],[840.1,111.8],[792.8,101.8],[784.1,75.2],[888.5,91.7],[892.1,92.3],[891.5,87.8],[905.4,91.8],[910.1,104.9]],h:48,n:"Bay House",t:"apartments",c:"",g:!0,part:!1},{p:[[466.6,76],[453.8,76.4],[458.7,92.9],[470.8,92.5]],h:9,n:"Police Larvotto",t:"yes",c:"",g:!0,part:!1},{p:[[914.5,117.4],[920.8,122.9],[926.9,130.2],[931.7,153.2],[923.3,194.3],[844.2,140.1],[840.1,111.8],[839.9,107.3],[900.3,121.5],[897.1,111]],h:48,n:"Testimonio II",t:"apartments",c:"",g:!0,part:!1},{p:[[289.4,278.1],[292.1,252.3],[247,250.5],[243.2,277.3]],h:40,n:"Gymnase L'annonciade",t:"yes",c:"",g:!0,part:!1},{p:[[791.3,130.6],[805.4,127.5],[804.1,124.6],[797.6,120.6],[784.7,117.3],[788.1,124.7]],h:9,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[136.9,118.4],[138.4,112.3],[135.3,112.2],[143.5,72.5],[200.4,69.5],[221.4,69.4],[220.7,72.6],[215.6,97.6],[199.9,96.3],[188.4,104.2],[174.5,104.9],[175.7,99.8],[190.1,99.2],[193.2,84.9],[191.5,85],[193.5,76.1],[151,78.1],[145.9,100.7],[156.3,100.8],[151.9,119.8]],h:44.1,n:"",t:"yes",c:"",g:!0,part:!1},{p:[[933.3,98.8],[903.5,75.4],[892.9,69.1],[883,69.6],[878.2,73],[865.6,84.1],[863.1,86.9],[861.9,89.5],[782.8,75.7],[791,100],[937.1,117.5]],h:13.9,n:"International School of Monaco",t:"school",c:"",g:!1,part:!1}];be.prototype.computeBoundsTree=dp;Pt.prototype.raycast=fp;var bt=(i,t,e)=>new L(i,t,e);function yl(i){let t=Math.min(i,720)-75;return 7.15+(t<=0?0:t<60?.22*t*t/120:.22*(t-30))}function vl(i,t){let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Hv(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return(vl(e,n)*(1-o)+vl(e+1,n)*o)*(1-a)+(vl(e,n+1)*(1-o)+vl(e+1,n+1)*o)*a}function _l(i,t,e=5){let n=0,s=.5,r=1,o=0;for(let a=0;a<e;a++)n+=Hv(i*r,t*r)*s,o+=s,s*=.5,r*=2.03;return n/o}function Vv(i,t){let e=Math.min(1,Math.max(0,(t-640)/850)),n=Math.min(1,Math.max(0,(t-1900)/900))*Math.min(1,Math.max(0,(i+200)/900)),s=640+Math.sin(i*.0035+1)*120+Math.sin(i*.009)*50+Math.sin(i*.027+2)*18+n*420,r=_l(i/260,t/260)-.5,o=Math.abs(_l(i/90+7,t/90)-.5),a=135+Math.pow(e,.7)*(s-135)+r*260*e+(.25-o)*70*e;return Math.max(yl(t),t>700?a:0)}var kv=new Zs,Pu={};function Yn(i,t){if(Pu[i])return Pu[i];let e=kv.load("assets/tex/"+i+".jpg");return e.wrapS=e.wrapT=Dn,e.colorSpace=t?je:On,e.anisotropy=8,Pu[i]=e}function mp(i,t){i=i.index?i.toNonIndexed():i,i.computeVertexNormals();let e=i.attributes.position,n=i.attributes.normal,s=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){let o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),l=Math.abs(n.getZ(r)),c,u;a>=o&&a>=l?(c=e.getX(r),u=e.getZ(r)):o>=l?(c=e.getZ(r),u=e.getY(r)):(c=e.getX(r),u=e.getY(r)),s[r*2]=c/t,s[r*2+1]=u/t}return i.setAttribute("uv",new fe(s,2)),i}function gp(i,t,e){let n=new un;i.add(n);let s=M=>new li(M),r={pavers:s({map:t.pavers.map,normalMap:t.pavers.normalMap,roughness:.85,normalScale:new lt(.6,.6)}),concrete:s({map:t.concrete.map,normalMap:t.concrete.normalMap,roughness:.9}),asphalt:s({map:t.asphalt.map,normalMap:t.asphalt.normalMap,roughness:.75}),wood:s({map:Yn("wood_diff",1),normalMap:Yn("wood_nor",0),color:14205096,roughness:.75}),rock:s({map:Yn("rock_diff",1),normalMap:Yn("rock_nor",0),color:15130064,roughness:.95,normalScale:new lt(1.5,1.5)}),marble:s({map:t.marble.map,normalMap:t.marble.normalMap,roughness:.18,metalness:0,envMapIntensity:1.2}),stucco:s({color:15920612,map:t.concrete.map,normalMap:Yn("plaster_nor",0),roughness:.92}),stone:s({color:14273460,map:t.concrete.map,normalMap:t.concrete.normalMap,roughness:.8}),metal:s({color:12173510,metalness:.9,roughness:.3}),darkmetal:s({color:2898483,metalness:.6,roughness:.45}),white:s({color:16250610,normalMap:Yn("plaster_nor",0),normalScale:new lt(.4,.4),roughness:.6}),pool:s({color:2733784,roughness:.05,metalness:.1}),glass:new xa({color:10470616,map:t.glass,metalness:.2,roughness:.05,transparent:!0,opacity:.82,envMapIntensity:1.6,clearcoat:1}),leaf:s({color:4156202,roughness:.9}),redwood:s({map:Yn("wood_diff",1),normalMap:Yn("wood_nor",0),color:8018504,roughness:.7}),roof:s({color:3815994,roughness:.8}),esplanade:s({map:t.esplanade.map,normalMap:t.esplanade.normalMap,roughness:.45,envMapIntensity:1,normalScale:new lt(.5,.5)}),wallstone:s({map:t.wallstone.map,normalMap:t.wallstone.normalMap,roughness:.85}),whitestone:s({color:15855076,map:t.concrete.map,normalMap:t.concrete.normalMap,roughness:.55}),bronze:s({color:4866608,metalness:.8,roughness:.45}),canvas:s({color:7307098,roughness:.95}),spray:s({color:15398651,transparent:!0,opacity:.35,roughness:.1,depthWrite:!1,side:ke}),gold:s({color:13938487,metalness:1,roughness:.25}),pine:s({color:3100451,roughness:.95})},o={marble:2,pavers:4,concrete:6,asphalt:28,wood:2.5,rock:4,stucco:6,stone:4,metal:1,darkmetal:1,white:2,pool:4,glass:4,leaf:2,redwood:2,roof:4,esplanade:3,wallstone:2.4,whitestone:3,bronze:1,spray:1,canvas:3,gold:1,pine:2},a={},l=[],c=[];function u(M,w,B={}){return B.uvDone!==!0&&(M=mp(M,o[w]||4)),(a[w]=a[w]||[]).push(M),B.collide!==!1&&(B.stairs?c:l).push(M),M}function h(M,w,B,O,U,Y,H,q){let nt=new Ue(w-M,O-B,Y-U);return nt.translate((M+w)/2,(B+O)/2,(U+Y)/2),u(nt,H,q)}function f(M,w,B,O,U,Y,H,q=24){let nt=new Ce(U,U,O-B,q);return nt.translate(M,(B+O)/2,w),u(nt,Y,H)}function d(M,w,B,O,U={}){let Y=new oi(new Qn(M.map(([H,q])=>new lt(H,q))),{depth:B-w,bevelEnabled:!1});return Y.translate(0,0,w),O?u(Y,O,U):((U.stairs?c:l).push(Y.index?Y.toNonIndexed():Y),Y)}function g(M,w,B,O,U,Y,H,q,nt){let at=new Qn([new lt(M,U),new lt(w,U),new lt(w,O),new lt(M,B)]),tt=new oi(at,{depth:H-Y,bevelEnabled:!1});return tt.translate(0,0,Y),u(tt,q,nt)}let v=[],m=(M,w,B="rail")=>v.push({a:M,b:w,kind:B});for(let[M,w,B,O,U,Y]of ho)if(Y==="asphalt"){let H=new Ue(w-M,3+U,O-B);H.translate((M+w)/2,(U-3)/2,(B+O)/2);let q=H.toNonIndexed();q.computeVertexNormals();let nt=q.attributes.position,at=new Float32Array(nt.count*2);for(let tt=0;tt<nt.count;tt++)at[tt*2]=nt.getX(tt)/28,at[tt*2+1]=(nt.getZ(tt)-B)/(O-B);q.setAttribute("uv",new fe(at,2)),u(q,"asphalt",{uvDone:!0})}else h(M,w,-3,U,B,O,Y);let{Y_UP:p,Y_LOW:x,Y_BEACH:y}=xl;m(bt(-150,p,40.02),bt(780,p,40.02),"ledge"),m(bt(-150,p,53.98),bt(780,p,53.98),"ledge");for(let[M,w,B]of wu)f(M,w,-3,y,B,"concrete",{},40);m(bt(112.05,y,-55),bt(112.05,y,8),"ledge"),m(bt(131.95,y,-55),bt(131.95,y,8),"ledge"),m(bt(578.05,y,-55),bt(578.05,y,2),"ledge"),m(bt(597.95,y,-55),bt(597.95,y,2),"ledge"),h(110,578,-1,x-.01,7.86,8,"wallstone",{collide:!1}),ki(7);for(let[M,w,B]of Tu)for(let O=M;O<w;O+=4){let U=new Ys(2.5+_t()*2,0);U.scale(1.3,.6+_t()*.4,1),U.rotateY(_t()*6),U.translate(O+_t()*2,.2+_t(),B+(_t()-.5)*6),u(U,"rock",{collide:!1})}for(let[M,w,B,O]of[[112,132,-55,8],[578,598,-55,2]])for(let U=B;U<O-14;U+=3.5)for(let Y of[M-1.5,w+1.5]){let H=new Ys(1.6+_t(),0);H.rotateY(_t()*6),H.translate(Y+(_t()-.5),0+_t()*.6,U),u(H,"rock",{collide:!1})}let _=23,A=Mu,T=22.55,E=23,P=22.78,b=.45,S=6,C=[],D=[],F=(M,w,B,O)=>{let U=M+w*B,Y=w>0?M-S:M,H=w>0?M:M+S;C.push([Y,H]),D.push([Math.min(Y,U),Math.max(H,U)]),h(Y,H,x,p,_,A,"stone");let q=Math.min(M,U),nt=Math.max(M,U),at=w>0?p:x,tt=w>0?x:p;if(O){let it=Math.ceil((p-x)/.17),X=B/it,Q=(p-x)/it;for(let dt=0;dt<it;dt++){let ht=M+w*dt*X,Tt=M+w*(dt+1)*X;h(Math.min(ht,Tt),Math.max(ht,Tt),x-.2,p-dt*Q,_,A,"stone",{collide:!1})}d([[q,x-.2],[nt,x-.2],[nt,tt],[q,at]],_,A,null,{stairs:!0})}else d([[q,x-.2],[nt,x-.2],[nt,tt],[q,at]],_,A,"concrete");let ft=.1;d([[q,x],[nt,x],[nt,tt+b-ft],[q,at+b-ft]],T,E,"wallstone"),d([[q,at+b-ft],[nt,tt+b-ft],[nt,tt+b],[q,at+b]],T-.05,E+.05,"whitestone"),h(Y,H,x,p+b-ft,T,E,"wallstone"),h(Y,H,p+b-ft,p+b,T-.05,E+.05,"whitestone");let mt=w>0?Y:H,et=w>0?mt:mt-.45,z=w>0?mt+.45:mt;h(et,z,x,p+b-ft,E,A,"wallstone"),h(et-.03,z+.03,p+b-ft,p+b,E,A,"whitestone"),m(bt(mt,p+b,P),bt(M,p+b,P),"ledge"),m(bt(M,p+b,P),bt(U,x+b,P),"ledge")};function V(M,w,B=.9,O="metal",U=.045){let Y=w.clone().sub(M),H=Y.length(),q=new Ce(U,U,H,10);q.rotateZ(Math.PI/2);let nt=new Wt().lookAt(bt(0,0,0),Y.clone().normalize(),bt(0,1,0));q.rotateY(Math.PI/2),q.applyMatrix4(nt),q.translate((M.x+w.x)/2,(M.y+w.y)/2,(M.z+w.z)/2),u(q,O,{collide:!1});let at=Math.max(2,Math.round(H/2.2));for(let tt=0;tt<=at;tt++){let ft=M.clone().lerp(w,tt/at),mt=new Ce(.035,.035,B,8);mt.translate(ft.x,ft.y-B/2,ft.z),u(mt,O,{collide:!1})}}for(let M of fl)F(M.top,M.dir,5.76,!0);for(let M of Au)F(M.top,M.dir,M.len,!1);let W=(M,w=2)=>D.some(([B,O])=>M>B-w&&M<O+w);{C.sort((B,O)=>B[0]-O[0]);let M=110,w=[];for(let[B,O]of C)B>M&&w.push([M,B]),M=Math.max(M,O);w.push([M,578]),h(110,578,x,p,A-.2,A,"wallstone");for(let[B,O]of w){h(B,O,p-.24,p+.02,A-.36,A-.2,"whitestone",{collide:!1}),h(B,O,p,p+.95,26.1,26.3,"darkmetal",{collide:!0}),a.darkmetal.pop(),V(bt(B,p+.95,26.2),bt(O,p+.95,26.2),.9,"darkmetal");for(let U=B;U<O;U+=.25){let Y=new Ue(.03,.9,.03);Y.translate(U,p+.45,26.2),u(Y,"darkmetal",{collide:!1})}for(let U=B+4;U<O-3;U+=9){if(W(U,.5)||uo.some(H=>Math.abs(H.x-U)<4))continue;let Y=Math.round(U)%5===0;h(U-.6,U+.6,x+(Y?0:.7),x+(Y?2.1:1.3),A-.24,A-.19,Y?"bronze":"darkmetal",{collide:!1})}}}for(let M of uo){let w=M.x,B=A-.2;h(w-3.2,w+3.2,x,x+2.9,B-.12,B,"whitestone",{collide:!1}),h(w-2.8,w+2.8,x+.05,x+2.5,B-.16,B-.12,"glass",{collide:!1});for(let Y of[-2.8,-.9,.9,2.8])h(w+Y-.05,w+Y+.05,x,x+2.5,B-.2,B-.12,"darkmetal",{collide:!1});let O=new Pt(new Ie(5.6,.75),s({map:t.sign(M.name,M.color,M.fg),roughness:.5,emissive:16777215,emissiveIntensity:.05}));O.position.set(w,x+2.72,B-.14),O.rotation.y=Math.PI,n.add(O);let U=new Pt(new Ie(6,1.2),s({map:t.awning(M.fg),side:ke,roughness:.8}));U.material.map.repeat.set(3,1),U.position.set(w,x+2.35,B-.65),U.rotation.x=-Math.PI/2+.9,n.add(U)}h(108,110,-3,p,-5,26,"wallstone");let G=[],K=[],J=(M,w,B,O,U=1.6)=>{for(let Y of[-1,1])h(M+Y*(U-.45),M+Y*(U-.15),w,w+.4,B+.1,O-.1,"concrete");h(M-U,M+U,w+.4,w+.5,B,O,"concrete"),m(bt(M-U,w+.5,B+.02),bt(M+U,w+.5,B+.02),"ledge"),m(bt(M-U,w+.5,O-.02),bt(M+U,w+.5,O-.02),"ledge")};for(let M=124;M<556;M+=21)!W(M,3)&&!uo.some(w=>Math.abs(w.x-M)<6)&&J(M,x,24.4,25.15);for(let[M,w,B,O,U]of[[184,194,15.2,15.9,.45],[205,211,14.5,17.5,.22],[214,224,15.2,15.9,.5]])h(M,w,x,x+U,B,O,"whitestone"),m(bt(M,x+U,B+.02),bt(w,x+U,B+.02),"ledge"),m(bt(M,x+U,O-.02),bt(w,x+U,O-.02),"ledge");for(let[M,w,B]of[[228,235,18.5],[322,329,16]])V(bt(M,x+.38,B),bt(w,x+.38,B),.38,"metal",.04),m(bt(M,x+.38,B),bt(w,x+.38,B));for(let M=205;M<560;M+=44)dl.some(w=>Math.abs(M-w.x0)<6)||(f(M,10.4,x,x+.5,1.1,"whitestone",{},24),G.push([M,x+.5,10.4,.9]));let st=[],xt=[],St=[];function Ut(M,w,B,O,U,Y,H,q){for(let mt=0;mt<U;mt++)h(M,w,-1,O-(mt+1)*Y,B-(mt+1)*H,B-mt*H,q,{collide:!1});let nt=B-U*H,at=O-U*Y,tt=new Qn([new lt(nt,-1),new lt(B,-1),new lt(B,O),new lt(nt,at)]),ft=new oi(tt,{depth:w-M,bevelEnabled:!1});return ft.rotateY(-Math.PI/2),ft.translate(w,0,0),c.push(ft.index?ft.toNonIndexed():ft),{zb:nt,yb:at}}let Zt=(M,w,B,O,U,Y)=>{let H=new Pt(new Ie(w,B),new li({map:t.sign(M.name,M.signBg,M.signFg),roughness:.5,emissive:16777215,emissiveIntensity:.06}));H.position.set(O,U,Y),H.rotation.y=Math.PI,n.add(H),st.push(H)},ct=[],vt=[],Ct=[];for(let M of ur){let{x0:w,x1:B}=M;if(M.steps){let O=M.steps,{zb:U,yb:Y}=Ut(O.x0,O.x1,on,x,O.n,O.rise,O.tread,"esplanade");M.yDeck=Y,ct.push([w,B]),h(w,B,-1,Y-.1,-3,U,"stucco"),h(w,B,Y-.1,Y,-3,U,"wood"),h(w,O.x0,-1,x,U,on,"esplanade"),h(O.x1,B,-1,x,U,on,"esplanade");for(let H of[O.x0,O.x1]){let nt=Math.hypot(on-U,x-Y),at=on;h(H-.35,H+.35,x,x+.42,at,at+4,"whitestone"),m(bt(H,x+.42,at+4),bt(H,x+.42,at),"ledge");let tt=new Ue(.7,.42+.4,nt);tt.translate(0,-.2,0),tt.rotateX(-Math.atan2(x-Y,at-U)),tt.translate(H,(x+Y)/2+.42/2,(at+U)/2),u(tt,"whitestone"),m(bt(H,x+.42,at),bt(H,Y+.42,U),"ledge")}h(O.x1+1,B-1,Y,Y+3.2,U-6,U-.5,"stucco"),h(O.x1+.6,B-.6,Y+3.2,Y+3.5,U-6.4,U-.1,"white"),h(O.x1+1.5,B-1.5,Y+.2,Y+2.6,U-6.08,U-6,"glass",{collide:!1}),Zt(M,12,1.6,(O.x1+B)/2,Y+4.4,U-6.3),Zt(M,10,1.3,(O.x1+B)/2,Y+2.3,U-.47),st[st.length-1].rotation.y=0;for(let H=w+4;H<O.x1-2;H+=6)for(let q=-1;q<U-3;q+=3.5)f(H,q,Y,Y+.75,.45,"white",{collide:!1},12),vt.push([H,Y,q]);for(let H=w+2;H<B-1;H+=4.5)for(let q=-8;q>-24;q-=4.5)xt.push([H,q,M.color]),St.push([H-1,q,0]),St.push([H+1,q,0]);m(bt(w,Y,-2.95),bt(B,Y,-2.95),"ledge");continue}h(w,B,-1,x-.1,0,on,"stucco"),h(w,B,x-.1,x,0,on,"esplanade"),h(w+.6,B-.6,y+.15,x-.75,-.08,-.01,"glass",{collide:!1});for(let O=w+.6;O<=B-.6;O+=2.6)h(O-.06,O+.06,y,x-.7,-.12,0,"darkmetal",{collide:!1});h(w,B,x-.75,x-.1,-.25,0,"white",{collide:!1}),h(w,B,-1,y,-6,0,"wood"),m(bt(w,y,-5.95),bt(B,y,-5.95),"ledge");for(let O=w+3.2;O<B-2;O+=6.2)Ct.push([O,-3]);if(M.name){Zt(M,Math.min(14,B-w-4),1.15,(w+B)/2,x+.05,-.75);let O=new Pt(new Ie(B-w-2,1.8),s({map:t.awning(M.color),side:ke,roughness:.8}));O.material.map.repeat.set((B-w-2)/2,1),O.position.set((w+B)/2,x-1.2,-.75),O.rotation.x=-Math.PI/2+.75,O.castShadow=!0,n.add(O)}if(M.trampoline){let O=B-5,U=-12,Y=new Ce(3,3,.15,24);Y.translate(O,y+.8,U),u(Y,"darkmetal",{collide:!1});for(let q=0;q<6;q++){let nt=q/6*6.28;f(O+Math.cos(nt)*2.9,U+Math.sin(nt)*2.9,0,y+.8,.05,"metal",{collide:!1},6)}let H=new Ce(3.05,3.05,1.8,24,1,!0);H.translate(O,y+1.75,U),u(H,"spray",{collide:!1,uvDone:!0})}for(let O=w+2;O<B-1;O+=3.3)for(let U=-8.5;U>-24;U-=3.4)M.trampoline&&O>B-9&&U<-7&&U>-17||(xt.push([O,U,M.color]),St.push([O-.8,U,0]),St.push([O+.8,U,0]));M.roof=!0}for(let[M,w,B]of vt)xt.push([M,B,"#c0392b",w]);let yt=.6,At=.5;function Ft(M,w,B,O,U){if(w-M<.3)return;let Y=Math.min(B,B+U*yt),H=Math.max(B,B+U*yt),q=B+U*(yt-.03),nt=B+U*.1,at=(ft,mt,et)=>O==="x"?bt(ft,mt,et):bt(et,mt,ft);O==="x"?(h(M,w,x,x+At-.07,Y,H,"wallstone"),h(M,w,x+At-.07,x+At,Y-.04,H+.04,"whitestone")):(h(Y,H,x,x+At-.07,M,w,"wallstone"),h(Y-.04,H+.04,x+At-.07,x+At,M,w,"whitestone")),m(at(M,x+At,q),at(w,x+At,q),"ledge");let tt=x+At+.6;O==="x"?h(M,w,x+At,tt,nt-.06,nt+.06,"metal"):h(nt-.06,nt+.06,x+At,tt,M,w,"metal"),a.metal.pop(),V(at(M,tt,nt),at(w,tt,nt),.6,"metal",.035),V(at(M,x+At+.3,nt),at(w,x+At+.3,nt),.3,"metal",.02)}for(let M of dl){let w=Math.ceil((x-y)/.17);Ut(M.x0,M.x1,on,x,w,(x-y)/w,.3,"esplanade");let B=on-w*.3;h(M.x0-.4,M.x0,-1,x+.3,B,on,"wallstone"),h(M.x1,M.x1+.4,-1,x+.3,B,on,"wallstone"),ct.push([M.x0-.4,M.x1+.4])}{let M=[];for(let O of ur.filter(U=>U.roof).sort((U,Y)=>U.x0-Y.x0)){let U=M[M.length-1];U&&O.x0<=U[1]+.01?U[1]=Math.max(U[1],O.x1):M.push([O.x0,O.x1])}let w=[...ct,...M].sort((O,U)=>O[0]-U[0]),B=132;for(let[O,U]of w)O>B&&Ft(B,O,on,"x",1),B=Math.max(B,U);Ft(B,566,on,"x",1);for(let[O,U]of M)Ft(O,U,0,"x",1),Ft(0,on,O,"z",1),Ft(0,on,U,"z",-1)}{let M=Su,w=y+.3;h(M.x0+1.5,M.x1-1.5,w-.15,w,M.gap[0],M.gap[1],"redwood");for(let H of[M.x0+1.5,M.x1-1.5])for(let q=M.gap[0];q<=M.gap[1]+.01;q+=1)f(H,q,w,w+1,.07,"redwood",{collide:!1},6);for(let H of[M.x0+1.5,M.x1-1.5])h(H-.06,H+.06,w,w+1,M.gap[0],M.gap[1],"redwood",{collide:!0}),a.redwood.pop(),V(bt(H,w+.95,M.gap[0]),bt(H,w+.95,M.gap[1]),.3,"white",.04);h(M.x1-.6,M.x1,w,w+1.1,M.z1,M.gap[0],"concrete"),h(M.x1-.6,M.x1,w,w+1.1,M.gap[1],-2,"concrete"),m(bt(M.x1-.62,w+1.1,M.z1),bt(M.x1-.62,w+1.1,M.gap[0]),"ledge"),m(bt(M.x1-.62,w+1.1,M.gap[1]),bt(M.x1-.62,w+1.1,-2),"ledge"),m(bt(M.x0+.03,w,M.z1),bt(M.x0+.03,w,M.gap[0]),"ledge"),m(bt(M.x0+.03,w,M.gap[1]),bt(M.x0+.03,w,-2),"ledge");let B=t.flagMC(),O=s({map:B,side:ke,roughness:.8});for(let H=-6;H>M.z1+2;H-=6){if(H<M.gap[1]+1&&H>M.gap[0]-1)continue;f(M.x1-.9,H,w,w+6.5,.06,"white",{collide:!1},8);let q=new Ie(1.8,1.2,6,1),nt=q.attributes.position;for(let tt=0;tt<nt.count;tt++)nt.setZ(tt,Math.sin(nt.getX(tt)*2.4+H)*.12);let at=new Pt(q,O);at.position.set(M.x1-.9,w+5.8,H-.95),at.rotation.y=Math.PI/2,at.castShadow=!0,n.add(at)}for(let[H,q,nt]of Eu)for(let at=0;at<14;at++){let tt=at/14*6.28,ft=new Ys(1.6+_t()*1.2,0);ft.rotateY(_t()*6),ft.translate(H+Math.cos(tt)*nt*.6,w-.6+_t()*.8,q+Math.sin(tt)*nt*.5),u(ft,"rock",{collide:!1})}let U=new Qn([new lt(0,0),new lt(2.2,0),new lt(.2,7)]),Y=new Pt(new oi(U,{depth:.15,bevelEnabled:!1}),r.white);Y.position.set(341,w,M.z1+3),Y.rotation.y=.4,Y.castShadow=!0,n.add(Y),f(342,-3,y,x+2.6,.18,"white",{},10),h(340.9,343.1,x+2.6,x+4.3,-4.1,-1.9,"glass",{collide:!1}),h(340.7,343.3,x+4.3,x+4.5,-4.3,-1.7,"white",{collide:!1}),h(340.7,343.3,x+2.45,x+2.6,-4.3,-1.7,"white",{collide:!1}),h(326,336,y-.95,y-.75,-24,-22,"white",{collide:!1});for(let[H,q]of[[327,-20.6],[330.5,-20.6],[334,-20.6],[329,-25.6]])h(H-.6,H+.6,.15,.55,q-1.3,q+1.3,"white",{collide:!1}),h(H-.45,H+.45,.55,1.1,q-.2,q+.9,"white",{collide:!1})}{let M=Ru,w=x;h(576,578,w,w+3.4,M.z0-1,M.z1+1,"whitestone");for(let H=M.z0;H<M.z1-1;H+=3.3)h(575.9,576,w+1,w+3,H+.25,H+3.05,"bronze",{collide:!1});h(569.5,576,w,w+.45,M.z0,M.z1,"whitestone"),h(573.5,576,w+.45,w+.9,M.z0+1,M.z1-1,"whitestone"),m(bt(569.52,w+.45,M.z0),bt(569.52,w+.45,M.z1),"ledge");let B=s({color:6272969,roughness:.04,metalness:.1});for(let[H,q,nt,at,tt]of[[569.8,573.5,M.z0+.3,M.z1-.3,w+.42],[573.8,575.9,M.z0+1.3,M.z1-1.3,w+.87]]){let ft=new Pt(new Ie(q-H,at-nt),B);ft.rotation.x=-Math.PI/2,ft.position.set((H+q)/2,tt,(nt+at)/2),n.add(ft)}ki(11);for(let H of[M.z0+3,(M.z0+M.z1)/2,M.z1-3])for(let q=0;q<7;q++){let nt=572.3+(_t()-.5)*2.4,at=H+(_t()-.5)*2.6,tt=1.6+_t()*3.6;f(nt,at,w+.4,w+.4+tt+.7,.045,"bronze",{collide:!1},8);for(let mt=0;mt<1+(tt>3.4?1:0);mt++){let et=tt-mt*1.5,z=.34+_t()*.18,it=new Ce(z,.1,.16,18);it.translate(nt,w+.4+et,at),u(it,"bronze",{collide:!1});let X=new Ce(z*.95,z*1.15,et*.45,18,1,!0);X.translate(nt,w+.4+et-et*.225,at),u(X,"spray",{collide:!1,uvDone:!0})}let ft=new yi(.06,.7,8);ft.translate(nt,w+.4+tt+1.05,at),u(ft,"spray",{collide:!1,uvDone:!0})}V(bt(569.2,w+1,M.z0),bt(569.2,w+1,M.z1),.55,"gold",.035),h(566,567,w,w+.4,M.z0,M.z1,"whitestone"),m(bt(566.02,w+.4,M.z0),bt(566.02,w+.4,M.z1),"ledge"),m(bt(566.98,w+.4,M.z0),bt(566.98,w+.4,M.z1),"ledge");for(let H of[9.6,25])G.push([571,w,H,1]);h(566,578,w,w+1.1,8.2,9,"leaf");for(let H=566;H<578;H+=.3){let q=new Ue(.03,1.4,.03);q.translate(H,w+.7,8.1),u(q,"darkmetal",{collide:!1})}let O=s({map:t.arcade(),roughness:.8}),U=$t(578,598,y,p+6,2,26),Y=new Pt(U,O);Y.castShadow=Y.receiveShadow=!0,n.add(Y),l.push(U),h(577.6,598.4,p+6,p+6.4,1.6,26.4,"whitestone")}for(let M=-50;M<595;M+=22)gl.some(w=>Math.abs(w.x-M)<6)||pl.some(w=>Math.abs(w.x-M)<6)||C.some(([w,B])=>M>w-3&&M<B+3)||(M>=110?J(M,p,26.7,27.45):J(M,p,28.4,29.15));for(let M=-60,w=0;M<595;M+=10,w++)Math.abs(M-ml.x)>7&&(w%3?K:G).push([M+w%2*1.5,p,37.2-w%2*1.2,1]);for(let M=-140;M<780;M+=11)K.push([M+8+M%3,p,58.3+M%2*.8,1]);for(let M=-140;M<780;M+=22)G.push([M,p,57.5,.9]);let Ot=[];for(let M=-60;M<780;M+=25)Ot.push([M,39.3]);for(let M of pl){h(M.x-M.w/2,M.x+M.w/2,p,p+2.8,M.z-M.d/2,M.z+M.d/2,"stucco");let w=new Pt(new Ie(M.w,.9),s({map:t.sign(M.name,M.color,"#5a2a35")}));w.position.set(M.x,p+3.25,M.z-M.d/2-.02),w.rotation.y=Math.PI,n.add(w);let B=w.clone();B.position.z=M.z+M.d/2+.02,B.rotation.y=0,n.add(B),h(M.x-M.w/2-.3,M.x+M.w/2+.3,p+2.8,p+3,M.z-M.d/2-.5,M.z+M.d/2+.5,"white")}{let M=ml,w=p;f(M.x,M.z,w,w+.5,5,"whitestone",{},32),f(M.x,M.z,w+.5,w+3.4,4.7,"canvas",{collide:!1},32),f(M.x,M.z,w+.5,w+4.2,.3,"gold",{collide:!1},10);let B=new yi(5.4,2.2,16);B.translate(M.x,w+4.5,M.z);let O=new Pt(B,s({map:t.awning("#c0392b"),roughness:.8}));O.material.map.repeat.set(8,1),O.castShadow=!0,n.add(O),f(M.x,M.z,w+5.6,w+6.2,.12,"gold",{collide:!1},8),m(bt(M.x-5,w+.5,M.z),bt(M.x+5,w+.5,M.z),"ledge")}for(let M of gl)if(M.kind==="fountain"){f(M.x,M.z,p,p+.55,4,"whitestone",{},48);let w=new Pt(new Or(3.6,40),s({color:6272969,roughness:.04}));w.rotation.x=-Math.PI/2,w.position.set(M.x,p+.5,M.z),n.add(w);let B=new kr(4.05,.035,6,64);B.rotateX(Math.PI/2),B.translate(M.x,p+1,M.z),u(B,"gold",{collide:!1});for(let O=0;O<16;O++){let U=O/16*Math.PI*2;f(M.x+Math.cos(U)*4.05,M.z+Math.sin(U)*4.05,p+.55,p+1,.025,"gold",{collide:!1},6)}ki(13);for(let O=0;O<11;O++){let U=_t()*6.28,Y=Math.sqrt(_t())*1.1,H=M.x+Math.cos(U)*Y,q=M.z+Math.sin(U)*Y,nt=2+_t()*4.6;f(H,q,p+.45,p+.45+nt+.8,.045,"bronze",{collide:!1},8);for(let tt=0;tt<1+(nt>4?1:0);tt++){let ft=nt-tt*1.6,mt=.38+_t()*.18,et=new Ce(mt,.1,.16,18);et.translate(H,p+.45+ft,q),u(et,"bronze",{collide:!1});let z=new Ce(mt*.95,mt*1.15,ft*.45,18,1,!0);z.translate(H,p+.45+ft-ft*.225,q),u(z,"spray",{collide:!1,uvDone:!0})}let at=new yi(.06,.7,8);at.translate(H,p+.45+nt+1.15,q),u(at,"spray",{collide:!1,uvDone:!0})}}else if(h(M.x-2.5,M.x+2.5,p,p+.6,M.z-1,M.z+1,"stone"),m(bt(M.x-2.5,p+.6,M.z-.98),bt(M.x+2.5,p+.6,M.z-.98),"ledge"),m(bt(M.x-2.5,p+.6,M.z+.98),bt(M.x+2.5,p+.6,M.z+.98),"ledge"),M.kind==="car"){let w=new un,B=new Pt(new Bi(.35,2.6,4,12),s({color:1780331,metalness:.6,roughness:.3}));B.rotation.z=Math.PI/2,w.add(B);for(let[U,Y]of[[-1.2,-.7],[-1.2,.7],[1.2,-.7],[1.2,.7]]){let H=new Pt(new Ce(.33,.33,.3,16),s({color:1118481,roughness:.7}));H.rotation.x=Math.PI/2,H.position.set(U,-.05,Y),w.add(H)}let O=new Pt(new Ue(.3,.05,1.6),B.material);O.position.set(1.6,.2,0),w.add(O),w.position.set(M.x,p+1,M.z),w.traverse(U=>U.castShadow=!0),n.add(w)}else{let w=new Pt(new ma(.7,.18,90,12,2,3),s({color:13214026,metalness:1,roughness:.25}));w.position.set(M.x,p+1.8,M.z),w.castShadow=!0,n.add(w)}h(-65,45,-3,9,-40,24,"stone");{let M=new Qn([new lt(-20,9),new lt(35,9),new lt(10,24)]),w=new oi(M,{depth:100,bevelEnabled:!1});w.rotateY(Math.PI/2),w.translate(-60,0,0);let B=mp(w,4),O=new Pt(B,r.glass);O.castShadow=!0,n.add(O);let U=new Pt(new Ie(20,2.4),s({map:t.sign("GRIMALDI FORUM","#ffffff","#1d2a36")}));U.position.set(-10,7.15+3,24.05),n.add(U),h(-20,0,7.15,9.2,23,24.2,"glass",{collide:!0})}{let Y=[[80,86]],H=(ft,mt,et)=>{let z=ft;for(let[it,X]of Y)et===20&&it>z&&(h(z,it,7.15,7.15+.5,et-.3,et+.3,"stone"),m(bt(z,7.15+.5,et),bt(it,7.15+.5,et),"ledge"),z=X);h(z,mt,7.15,7.15+.5,et-.3,et+.3,"stone"),m(bt(z,7.15+.5,et),bt(mt,7.15+.5,et),"ledge")};H(62,104,20),H(62,104,0),h(62-.3,62+.3,7.15,7.15+.5,0,20,"stone"),h(104-.3,104+.3,7.15,7.15+.5,0,20,"stone");let q=new Pt(new Ie(42-.6,20-.6),s({color:6130234,roughness:1}));q.rotation.x=-Math.PI/2,q.position.set(166/2,7.15+.02,20/2),q.receiveShadow=!0,n.add(q);let nt=new Pt(new Or(6,40),s({color:2976628,roughness:.05,metalness:.2}));nt.rotation.x=-Math.PI/2,nt.scale.set(1.4,1,1),nt.position.set(78,7.15+.04,9),n.add(nt),f(78,9,7.15,7.15+.25,.1,"stone",{collide:!1});let at=new Pt(new kr(3.4,.25,8,24,Math.PI),r.redwood);at.position.set(78,7.15-1.4,9),at.scale.set(1,.6,1),at.rotation.y=Math.PI/2,n.add(at);for(let[ft,mt]of[[68,4],[68,16],[92,5],[96,15],[88,11]])f(ft,mt,7.15,7.15+1.2,.18,"stone"),h(ft-.45,ft+.45,7.15+1.2,7.15+1.6,mt-.45,mt+.45,"stone");for(let[ft,mt,et]of[[65,10,1.6],[100,4,1.9],[99,17,1.4],[72,18,1.2],[90,2,1.3]]){f(ft,mt,7.15,7.15+1.4,.15,"roof");let z=new Pt(new ai(et,12,8),r.leaf);z.scale.set(1.3,.6,1.3),z.position.set(ft,7.15+1.8,mt),z.castShadow=!0,n.add(z)}h(94,101,7.15,7.15+2.6,8,13,"wood");let tt=new Pt(new yi(5.5,2,4),r.roof);tt.rotation.y=Math.PI/4,tt.position.set(97.5,7.15+3.6,10.5),tt.scale.set(1,1,.8),tt.castShadow=!0,n.add(tt),h(55,110,7.15,7.15+.95,-5.2,-4.9,"darkmetal"),m(bt(55,7.15+.95,-5.05),bt(110,7.15+.95,-5.05)),V(bt(55,7.15+.95,-5.05),bt(110,7.15+.95,-5.05))}{for(let[M,w,B,O]of[[605,625,-6,0],[640,670,-6.5,0]]){h(M,w,1.2,1.2+.4,B,O,"white");let U=new Pt(new Ie(w-M-.8,O-B-.8),r.pool);U.rotation.x=-Math.PI/2,U.position.set((M+w)/2,1.2+.41,(B+O)/2),n.add(U),m(bt(M,1.2+.4,B+.05),bt(w,1.2+.4,B+.05),"ledge"),m(bt(M,1.2+.4,O-.05),bt(w,1.2+.4,O-.05),"ledge")}for(let M=-12;M>-26;M-=4.5)for(let w=600;w<695;w+=5)xt.push([w,M,"#f4f1ea"]),St.push([w+1.2,M,0])}h(-82,-80,-3,40,-40,70,"concrete",{collide:!0}),a.concrete.pop(),h(770,772,-3,40,-40,70,"concrete",{collide:!0}),a.concrete.pop();function $t(M,w,B,O,U,Y){let H=new Ue(w-M,O-B,Y-U).toNonIndexed();H.translate((M+w)/2,(B+O)/2,(U+Y)/2),H.computeVertexNormals();let q=H.attributes.position,nt=H.attributes.normal,at=new Float32Array(q.count*2);for(let tt=0;tt<q.count;tt++){let ft=Math.abs(nt.getX(tt)),mt=Math.abs(nt.getY(tt)),et=mt>.5?.02:(ft>.5?q.getZ(tt):q.getX(tt))/3.5,z=mt>.5?.02:(q.getY(tt)-B)/3;at[tt*2]=et,at[tt*2+1]=z}return H.setAttribute("uv",new fe(at,2)),H}{let nt=function(et,z,it,X,Q,dt,ht){let Tt=0;for(let ae=0;ae<et.length;ae++){let ie=et[ae],se=et[(ae+1)%et.length];Tt+=ie[0]*se[1]-se[0]*ie[1]}Tt<0&&(et=et.slice().reverse());let zt=z-2,qt=dt*14.4,Gt=z+Q,oe=ht?Y(X).p.length:0;for(let ae=0;ae<et.length;ae++){let ie=et[ae],se=et[(ae+1)%et.length],xe=se[0]-ie[0],Rn=se[1]-ie[1],an=Math.hypot(xe,Rn);if(an<.05)continue;let bn=Rn/an,fr=-xe/an;Q>0&&(H("shops",ie,se,zt,Gt,qt/24,(qt+an)/24,(zt-z)/4.8,1,bn,fr),ht&&U.push([ie,se,zt,it])),H(X,ie,se,Q>0?Gt:zt,it,qt/14.4,(qt+an)/14.4,((Q>0?Gt:zt)-z-Q)/12,(it-z-Q)/12,bn,fr),ht&&!(Q>0)&&U.push([ie,se,zt,it]),qt+=an}let ge=ns.triangulateShape(et.map(([ae,ie])=>new lt(ae,ie)),[]),Ee=Y("roofs");for(let[ae,ie,se]of ge){let xe=[et[ae],et[ie],et[se]],an=(xe[1][1]-xe[0][1])*(xe[2][0]-xe[0][0])-(xe[1][0]-xe[0][0])*(xe[2][1]-xe[0][1])>=0?[0,1,2]:[0,2,1];for(let bn of an)Ee.p.push(xe[bn][0],it,xe[bn][1]),Ee.n.push(0,1,0),Ee.u.push(xe[bn][0]/6,xe[bn][1]/6)}let he=et.reduce((ae,ie)=>ae+ie[0],0)/et.length,ne=et.reduce((ae,ie)=>ae+ie[1],0)/et.length;if(Math.abs(Tt)>800&&it-z>18&&q(et,he,ne)&&q(et,he+4,ne+3)&&q(et,he-4,ne-3)){let ae=[[he-4,ne-3],[he+4,ne-3],[he+4,ne+3],[he-4,ne+3]];for(let ie=0;ie<4;ie++){let se=ae[ie],xe=ae[(ie+1)%4],Rn=xe[0]-se[0],an=xe[1]-se[1],bn=Math.hypot(Rn,an);H("roofs",se,xe,it,it+3,0,bn/6,0,.5,an/bn,-Rn/bn)}for(let[ie,se]of[[he-4,ne-3],[he+4,ne-3],[he+4,ne+3],[he-4,ne-3],[he+4,ne+3],[he-4,ne+3]])Ee.p.push(ie,it+3,se),Ee.n.push(0,1,0),Ee.u.push(ie/6,se/6)}},M={balcony:[["#f1ece2","#d9692a"],["#e8dcc4","#3e6e8f"],["#d9c3a0","#6f8a4a"],["#e6c9b0","#c8a24a"]],classic:[["#e3b98a","#5f7f5a"],["#e9c2a6","#8d8f88"],["#efe0c2","#5f7f5a"],["#f0d79a","#6b4a33"],["#d99c7a","#4d6a8a"]],loggia:[["#ece6da","#d9692a"],["#d8c6a8","#3e6e8f"]]},w={},B=300;for(let[et,z]of Object.entries(M))z.forEach(([it,X],Q)=>{let dt=t.tower(et,it,X,B++);w[et+Q]=s({map:dt.map,normalMap:dt.normalMap,roughnessMap:dt.roughnessMap,roughness:1,normalScale:new lt(1.2,1.2),envMapIntensity:.8})});w.shops=s({map:t.shops(77),roughness:.35,envMapIntensity:1.2}),w.roofs=s({color:12170152,map:t.concrete.map,roughness:.95});let O={},U=[],Y=et=>O[et]=O[et]||{p:[],n:[],u:[]},H=(et,z,it,X,Q,dt,ht,Tt,zt,qt,Gt)=>{let oe=Y(et);oe.p.push(z[0],X,z[1],z[0],Q,z[1],it[0],X,it[1],it[0],X,it[1],z[0],Q,z[1],it[0],Q,it[1]),oe.u.push(dt,Tt,dt,zt,ht,Tt,ht,Tt,dt,zt,ht,zt);for(let ge=0;ge<6;ge++)oe.n.push(qt,0,Gt)},q=(et,z,it)=>{let X=!1;for(let Q=0,dt=et.length-1;Q<et.length;dt=Q++){let[ht,Tt]=et[Q],[zt,qt]=et[dt];Tt>it!=qt>it&&z<(zt-ht)*(it-Tt)/(qt-Tt)+ht&&(X=!X)}return X},at=et=>{let z=7;for(let it=0;it<et.length;it++)z=z*31+et.charCodeAt(it)>>>0;return z},tt=(et,z)=>et+z%M[et].length;pp.forEach((et,z)=>{let it=et.p.map(([Ee,he])=>[Ee,he]),X=et.n.includes("M\xE9ridien");X&&(it=it.map(([Ee,he])=>[Ee,Math.min(he,38)]));let Q=it.map(Ee=>Ee[1]),dt=Math.min(...Q),ht=Q.reduce((Ee,he)=>Ee+he,0)/Q.length,Tt=et.n==="Tour Od\xE9on"?170:et.h,zt=(at(et.n||"#"+z)^Math.imul(z+1,2654435761))>>>0,qt=et.n||"",Gt;X?Gt="balcony0":et.c==="white"?Gt=Tt>55?"loggia0":"balcony0":/Villa|Palais|Château|Palace|Église|Church|Sanctuaire|Grand|Saint|Maison/.test(qt)&&Tt<60?Gt=tt("classic",zt):Tt>=55?Gt=zt%5<3?tt("balcony",zt>>>3):tt("loggia",zt>>>3):Gt=zt%9<5?tt("balcony",zt>>>3):tt("classic",zt>>>3);let oe=X?1.2:yl(dt),ge=!X&&dt<80;nt(it,oe,oe+Tt,Gt,ge?4.8:0,zt%97/97*4,ge||X)}),ki(21);let ft=Object.keys(w).filter(et=>et!=="shops"&&et!=="roofs"),mt=[[-1100,-310,62,650],[1100,1800,62,650],[-310,1100,485,720]];for(let[et,z,it,X]of mt){let Q=Math.round((z-et)*(X-it)/(e.mobile?5200:2600));for(let dt=0;dt<Q;dt++){let ht=16+_t()*26,Tt=14+_t()*18,zt=et+_t()*(z-et-ht),qt=it+_t()*(X-it-Tt),Gt=(_t()-.5)*.5,oe=Math.cos(Gt),ge=Math.sin(Gt),Ee=zt+ht/2,he=qt+Tt/2,ne=[[-ht/2,-Tt/2],[ht/2,-Tt/2],[ht/2,Tt/2],[-ht/2,Tt/2]].map(([ie,se])=>[Ee+ie*oe-se*ge,he+ie*ge+se*oe]),ae=12+_t()*30+(_t()<.12?40:0);nt(ne,yl(qt),yl(qt)+ae,ft[Math.floor(_t()*ft.length)],0,_t()*4,!1)}}for(let[et,z]of Object.entries(O)){let it=new be;it.setAttribute("position",new Qt(z.p,3)),it.setAttribute("normal",new Qt(z.n,3)),it.setAttribute("uv",new Qt(z.u,2));let X=new Pt(it,w[et]);X.castShadow=!0,X.receiveShadow=!0,n.add(X)}for(let[et,z,it,X]of U){let Q=new be;Q.setAttribute("position",new Qt([et[0],it,et[1],et[0],X,et[1],z[0],it,z[1],z[0],it,z[1],et[0],X,et[1],z[0],X,z[1]],3)),l.push(Q)}{let et=(it,X)=>{let Q=new Pt(it,X);Q.castShadow=Q.receiveShadow=!0,n.add(Q)},z=s({map:t.arcade(),roughness:.8});et($t(720,860,1.2,28,-30,20),z);for(let it of[722,790,852])et($t(it-6,it+6,28,40,-30,-16),z);{let it=new Ce(26,28,14,40);it.translate(700,1.2+7,-70),et(it,z)}}}{let M=new Ie(4400,3e3,e.mobile?140:300,e.mobile?90:190);M.rotateX(-Math.PI/2),M.translate(300,0,1561);let w=M.attributes.position,B=M.attributes.uv;for(let H=0;H<w.count;H++){let q=w.getX(H),nt=w.getZ(H);w.setY(H,Vv(q,nt)),B.setXY(H,q/70,nt/70)}M.computeVertexNormals();let O=M.attributes.normal,U=new Float32Array(w.count*3);for(let H=0;H<w.count;H++){let q=1-O.getY(H),nt=w.getY(H),at=w.getX(H),tt=w.getZ(H),ft=_l(at/35,tt/35,4)-.5,mt=_l(at/140+3,tt/140,3)-.5,et=Math.min(1,Math.max(0,(q-.16)*2.6+mt*1.2+ft*.7+Math.max(0,nt-200)/380)),z=Math.min(1,Math.max(0,(720-tt)/200)),it=[.07+ft*.05,.1+ft*.06,.05+ft*.03],X=[.27+ft*.14,.26+ft*.14,.24+ft*.12],Q=[.42,.39,.35];for(let dt=0;dt<3;dt++){let ht=it[dt]*(1-et)+X[dt]*et;ht=ht*(1-z*.7)+Q[dt]*z*.7,U[H*3+dt]=ht}}M.setAttribute("color",new fe(U,3));let Y=new Pt(M,s({vertexColors:!0,roughness:1}));Y.receiveShadow=!0,n.add(Y)}function pt(M,w){for(let B of bu){if(M<B.x0||M>B.x1)continue;let O=(B.x0+B.x1)/2,U=(B.x1-B.x0)/2,Y=(M-O)/U,H=B.shoreMid+(B.shoreEnd-B.shoreMid)*Y*Y;if(w>=H){let q=Math.min(1,(w-H)/(B.back-H));return{y:.05+1.35*(q*q*(3-2*q)),sand:!0}}return{y:Math.max(-5,-(H-w)*.14),sand:!0}}return{y:w<-150?-9:-5,sand:!1}}{let B=e.mobile?320:640,O=e.mobile?170:340,U=new Ie(950,520,B,O);U.rotateX(-Math.PI/2),U.translate(325,0,12-520/2);let Y=U.attributes.position,H=new Float32Array(Y.count*3),q=U.attributes.uv;for(let at=0;at<Y.count;at++){let tt=Y.getX(at),ft=Y.getZ(at),{y:mt}=pt(tt,ft);Y.setY(at,mt);let et=Math.min(1,Math.max(0,(.15+.2-mt)/4));H[at*3]=1-et*.55,H[at*3+1]=1-et*.1,H[at*3+2]=1-et*.05,q.setXY(at,tt/1.8,ft/1.8)}U.setAttribute("color",new fe(H,3)),U.computeVertexNormals();let nt=new Pt(U,s({map:Yn("sand_diff",1),normalMap:Yn("sand_nor",0),normalScale:new lt(.45,.45),color:16774890,vertexColors:!0,roughness:.95}));nt.receiveShadow=!0,n.add(nt)}{let M=new Ce(.18,.28,1,8,1);M.translate(0,.5,0);let w=new Ie(1.4,4.2);w.translate(0,2.1,0),w.rotateX(-Math.PI/2);{let ft=new Ie(1.4,4.2,1,6);ft.translate(0,2.1,0),ft.rotateX(-Math.PI/2);let mt=ft.attributes.position;for(let et=0;et<mt.count;et++){let z=-mt.getZ(et);mt.setY(et,.5*z-.16*z*z)}ft.computeVertexNormals(),w.copy(ft)}let B=G.length,O=e.mobile?8:12,U=new _n(M,s({map:t.trunk,roughness:.95}),B),Y=new _n(w,s({map:t.frond,alphaTest:.5,side:ke,roughness:.8}),B*O),H=new Wt,q=new vn,nt=new L,at=new Un;ki(5);let tt=0;G.forEach(([ft,mt,et,z],it)=>{let X=(7+_t()*4)*z;at.set((_t()-.5)*.12,0,(_t()-.5)*.12),q.setFromEuler(at),nt.set(1,X,1),H.compose(bt(ft,mt,et),q,nt),U.setMatrixAt(it,H);let Q=bt(ft,mt+X,et);for(let dt=0;dt<O;dt++)at.set(-.15-_t()*.25,dt/O*Math.PI*2+_t()*.3,0,"YXZ"),q.setFromEuler(at),nt.setScalar(.85+_t()*.35),H.compose(Q,q,nt),Y.setMatrixAt(tt++,H);l.push(new Ce(.28,.28,X,6).translate(ft,mt+X/2,et))}),U.castShadow=Y.castShadow=!0,U.receiveShadow=!0,n.add(U,Y)}if(K.length){let M=K.length,w=e.mobile?14:34,B=3,O=new Ce(.2,.32,1,7,1);O.translate(0,.5,0);let U=new Ce(.07,.13,1,5,1);U.translate(0,.5,0);let Y=new pa(1,1);{let ht=Y.attributes.position,Tt=new Float32Array(ht.count*3);ki(13);let zt=new Map;for(let qt=0;qt<ht.count;qt++){let Gt=ht.getX(qt).toFixed(3)+ht.getY(qt).toFixed(3)+ht.getZ(qt).toFixed(3);zt.has(Gt)||zt.set(Gt,.8+_t()*.4);let oe=zt.get(Gt);ht.setXYZ(qt,ht.getX(qt)*oe,ht.getY(qt)*oe*(ht.getY(qt)<0?.55:1),ht.getZ(qt)*oe)}for(let qt=0;qt<ht.count;qt++){let oe=.45+Math.min(1,Math.max(0,(ht.getY(qt)+.6)/1.4))*.6;Tt.set([oe,oe,oe*.95],qt*3)}Y.setAttribute("color",new fe(Tt,3)),Y.computeVertexNormals()}let H=s({map:Yn("bark_diff",1),normalMap:Yn("bark_nor",0),color:10518640,roughness:.95}),q=new _n(O,H,M),nt=new _n(U,H,M*B),at=new _n(Y,s({color:16777215,vertexColors:!0,map:t.needles,roughness:.9,envMapIntensity:.5}),M*w),tt=new Wt,ft=new vn,mt=new Un,et=new L,z=bt(0,1,0),it=new Bt,X=["#2d4a22","#35552a","#3d5f2c","#2a4320","#46662f"];ki(9);let Q=0,dt=0;K.forEach(([ht,Tt,zt],qt)=>{let Gt=7.5+_t()*3.5,oe=(_t()-.5)*.3,ge=4+_t()*1.8;mt.set(oe,0,(_t()-.5)*.3),ft.setFromEuler(mt),et.set(1,Gt,1),tt.compose(bt(ht,Tt,zt),ft,et),q.setMatrixAt(qt,tt);let Ee=bt(0,Gt,0).applyQuaternion(ft).add(bt(ht,Tt,zt)),he=Ee.clone().add(bt(0,2.2,0));for(let ne=0;ne<B;ne++){let ae=ne/B*6.28+_t(),se=he.clone().add(bt(Math.cos(ae)*ge*.55,.3,Math.sin(ae)*ge*.55)).clone().sub(Ee),xe=se.length();ft.setFromUnitVectors(z,se.normalize()),et.set(1,xe,1),tt.compose(Ee,ft,et),nt.setMatrixAt(dt++,tt)}for(let ne=0;ne<w;ne++){let ae=ne/w,ie=ne*2.4+_t()*.5,se=Math.sqrt(ae)*ge,xe=he.y+.6-se/ge*(se/ge)*1.4+_t()*.35;ft.setFromEuler(mt.set(0,_t()*6,0));let Rn=e.mobile?1.35:1;et.set((1.15+_t()*.6)*Rn,(.6+_t()*.3)*Rn,(1.1+_t()*.6)*Rn),tt.compose(bt(he.x+Math.cos(ie)*se,xe,he.z+Math.sin(ie)*se),ft,et),at.setMatrixAt(Q,tt),at.setColorAt(Q++,it.set(X[Math.floor(_t()*X.length)]))}l.push(new Ce(.3,.3,Gt,6).translate(ht,Tt+Gt/2,zt))}),q.castShadow=at.castShadow=nt.castShadow=!0,at.receiveShadow=!0,n.add(q,nt,at)}{let M=new Ce(.04,.04,2.4,6);M.translate(0,1.2,0);let w=new yi(1.45,.45,4,1,!0);w.rotateY(Math.PI/4),w.translate(0,2.35,0);let B=new _n(M,r.white,xt.length),O=new _n(w,s({color:16777215,side:ke,roughness:.8}),xt.length),U=new Wt,Y=new Bt;xt.forEach(([X,Q,dt,ht],Tt)=>{let zt=ht??pt(X,Q).y;U.makeTranslation(X,zt,Q),B.setMatrixAt(Tt,U),O.setMatrixAt(Tt,U),O.setColorAt(Tt,Y.set(dt))});let H=(()=>{let X=[],Q=[.55,.36,.22],dt=[.96,.95,.91],ht=(Tt,zt,qt,Gt,oe,ge,Ee,he=0)=>{let ne=new Ue(Tt,zt,qt);he&&ne.rotateX(he),ne.translate(Gt,oe,ge);let ae=ne.attributes.position.count,ie=new Float32Array(ae*3);for(let se=0;se<ae;se++)ie.set(Ee,se*3);ne.setAttribute("color",new fe(ie,3)),X.push(ne)};ht(.64,.05,1.95,0,.3,0,Q);for(let[Tt,zt]of[[-.28,-.88],[.28,-.88],[-.28,.88],[.28,.88]])ht(.05,.3,.05,Tt,.15,zt,Q);return ht(.6,.07,1.25,0,.36,-.33,dt),ht(.6,.07,.72,0,.55,.62,dt,-.65),ht(.64,.05,.74,0,.5,.64,Q,-.65),Ga(X)})(),q=new _n(H,s({vertexColors:!0,roughness:.8}),St.length);St.forEach(([X,Q],dt)=>{U.makeTranslation(X,pt(X,Q).y,Q+1.2),q.setMatrixAt(dt,U)});let nt=new Ce(.07,.1,5,8);nt.translate(0,2.5,0);let at=new ai(.28,12,8);at.translate(0,5.1,0);let tt=new _n(nt,r.darkmetal,Ot.length),ft=new _n(at,s({color:16774102,emissive:16767392,emissiveIntensity:.6}),Ot.length);Ot.forEach(([X,Q],dt)=>{U.makeTranslation(X,7.15,Q),tt.setMatrixAt(dt,U),ft.setMatrixAt(dt,U)});for(let X of[B,O,q,tt])X.castShadow=!0,X.receiveShadow=!0;n.add(B,O,q,tt,ft);let mt=new yi(3.4,1.6,4,1,!0);mt.rotateY(Math.PI/4),mt.translate(0,y+3.3,0);let et=new Ce(.06,.06,2.6,6);et.translate(0,y+1.3,0);let z=new _n(mt,s({color:16513782,side:ke,roughness:.85}),Ct.length),it=new _n(et,r.white,Ct.length*4);Ct.forEach(([X,Q],dt)=>{U.makeTranslation(X,0,Q),z.setMatrixAt(dt,U);for(let ht=0;ht<4;ht++)U.makeTranslation(X+(ht%2?2.3:-2.3),0,Q+(ht<2?2.3:-2.3)),it.setMatrixAt(dt*4+ht,U)}),z.castShadow=!0,z.receiveShadow=!0,n.add(z,it)}{ki(3);for(let M=0;M<9;M++){let w=18+_t()*40,B=new un,O=new Pt(new Bi(w*.09,w,4,12),r.white);O.rotation.z=Math.PI/2,O.scale.set(1,1,1.8),B.add(O);let U=new Pt(new Ue(w*.45,w*.08,w*.14),r.white);U.position.y=w*.11,B.add(U);let Y=new Pt(new Ue(w*.4,w*.03,w*.145),s({color:1713200,roughness:.1,metalness:.5}));Y.position.y=w*.12,B.add(Y),B.position.set(-50+_t()*800,.4,-180-_t()*400),B.rotation.y=_t()*Math.PI,n.add(B)}}for(let[M,w]of Object.entries(a)){if(!w.length)continue;let B=new Pt(Ga(w.map(O=>{let U=O.clone();for(let Y of Object.keys(U.attributes))["position","normal","uv"].includes(Y)||U.deleteAttribute(Y);return U})),r[M]);B.castShadow=M!=="glass",B.receiveShadow=!0,n.add(B)}n.traverse(M=>{M.isMesh&&M.receiveShadow===!1&&M.material!==r.glass&&(M.receiveShadow=!0)});let Mt=M=>{let w=M.map(O=>{let U=new be,Y=O.index?O.toNonIndexed():O;return U.setAttribute("position",Y.attributes.position.clone()),U}),B=Ga(w);return B.computeBoundsTree(),new Pt(B,new ri({side:ke}))},k=Mt(l),Nt=Mt(c),gt=new wa;gt.firstHitOnly=!0;let Lt=bt(0,-1,0),wt=new L;function Yt(M,w,B,O=50){gt.set(bt(M,w,B),Lt),gt.far=O;let U=null;for(let[H,q]of[[k,"hard"],[Nt,"stairs"]]){let nt=gt.intersectObject(H)[0];nt&&(!U||nt.point.y>U.y)&&(U={y:nt.point.y,normal:nt.face.normal.clone(),surface:q})}let Y=pt(M,B);if((!U||Y.y>U.y)&&Y.y<=w){let q=pt(M+.5,B).y-pt(M-.5,B).y,nt=pt(M,B+.5).y-pt(M,B-.5).y;U={y:Y.y,normal:wt.set(-q,2*.5,-nt).normalize().clone(),surface:Y.y<.15?"water":Y.sand?"sand":"water"}}return U&&U.normal.y<0&&U.normal.negate(),U}function It(M,w,B){gt.set(M,w),gt.far=B;let O=null;for(let U of[k,Nt]){let Y=gt.intersectObject(U)[0];if(Y){let H=Y.face.normal.clone();H.dot(w)>0&&H.negate(),Math.abs(H.y)<.6&&(!O||Y.distance<O.distance)&&(O={distance:Y.distance,normal:H})}}return O}function N(M,w){let B=w.clone().sub(M),O=B.length();B.normalize(),gt.set(M,B),gt.far=O;let U=gt.intersectObject(k)[0];return U?U.distance:O}let R=new Map,$=(M,w)=>M*1e4+w;v.forEach((M,w)=>{M.dir=M.b.clone().sub(M.a),M.len=M.dir.length(),M.dir.normalize();let B=Math.floor(Math.min(M.a.x,M.b.x)/20),O=Math.floor(Math.max(M.a.x,M.b.x)/20),U=Math.floor(Math.min(M.a.z,M.b.z)/20),Y=Math.floor(Math.max(M.a.z,M.b.z)/20);for(let H=B;H<=O;H++)for(let q=U;q<=Y;q++){let nt=$(H,q);R.has(nt)||R.set(nt,[]),R.get(nt).push(w)}});function ut(M,w){let B=$(Math.floor(M/20),Math.floor(w/20));return(R.get(B)||[]).map(O=>v[O])}return{root:n,groundAt:Yt,wallHit:It,cameraBlock:N,railsNear:ut,rails:v,terrainH:pt,signs:st}}function ki(i){for(let t=0;t<i*3;t++)_t()}var po=18,xp=5.3,Gv=1.5,Wv=2.3,vp=9.5,Xv=19,ye=(i=0,t=0,e=0)=>new L(i,t,e),ps=ye(0,1,0),Iu=i=>Math.atan2(Math.sin(i),Math.cos(i)),yp={ollie:{name:"Ollie",pts:100,flipZ:0,flipY:0},kickflip:{name:"Kickflip",pts:300,flipZ:-1,flipY:0},heelflip:{name:"Heelflip",pts:300,flipZ:1,flipY:0},shuvit:{name:"Pop shove-it",pts:250,flipZ:0,flipY:.5},treflip:{name:"360 Flip",pts:600,flipZ:-1,flipY:1},varial:{name:"Varial heelflip",pts:450,flipZ:1,flipY:-.5}},Ml=class{constructor(t,e,n){this.scene=t,this.world=e,this.hooks=n,this.pos=ye(),this.vel=ye(),this.heading=0,this.speed=0,this.normal=ps.clone(),this.state="ground",this.surface="hard",this.buildModel(),this.combo=null,this.score=0,this.safe={p:ye(),h:0},this.safeT=0}buildModel(){let t=(y,_={})=>new li({color:y,roughness:.7,..._});this.rig=new un,this.scene.add(this.rig),this.board=new un,this.rig.add(this.board),this.flip=new un,this.flip.position.y=.075,this.board.add(this.flip);let e=new Qn,n=.41,s=.105;e.moveTo(-s,-n+s),e.absarc(0,-n+s,s,Math.PI,0,!1),e.lineTo(s,n-s),e.absarc(0,n-s,s,0,Math.PI,!1),e.lineTo(-s,-n+s);let r=new oi(e,{depth:.014,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:1});r.rotateX(Math.PI/2),r.translate(0,.012,0);let o=new Pt(r,[t(1842204,{roughness:.95}),t(14201994)]);this.flip.add(o);let a=new Pt(new Ie(.2,.78),t(16777215,{map:this.hooks.deckTex}));a.rotation.x=Math.PI/2,a.position.y=-.007,this.flip.add(a);let l=t(11120822,{metalness:.9,roughness:.35}),c=t(15986658,{roughness:.5});for(let y of[-.29,.29]){let _=new Pt(new Ue(.2,.035,.05),l);_.position.set(0,-.03,y),this.flip.add(_);for(let A of[-.11,.11]){let T=new Pt(new Ce(.028,.028,.032,14),c);T.rotation.z=Math.PI/2,T.position.set(A,-.048,y),this.flip.add(T)}}this.sk=new un,this.sk.rotation.y=-Math.PI/2,this.sk.position.y=.1,this.rig.add(this.sk);let u=t(3097968,{roughness:.9}),h=t(15328474,{roughness:.9}),f=t(12946018,{roughness:.6}),d=t(2105376),g=t(13121325),v=(y,_)=>{let A=new Bi(y,1,4,10);A.translate(0,.5,0);let T=new Pt(A,_);return this.sk.add(T),T};this.parts={thighL:v(.075,u),shinL:v(.065,u),thighR:v(.075,u),shinR:v(.065,u),uArmL:v(.05,h),fArmL:v(.042,f),uArmR:v(.05,h),fArmR:v(.042,f)},this.torso=new Pt(new Bi(.17,.36,4,12),h),this.torso.scale.set(1,1,.7),this.sk.add(this.torso),this.head=new un,this.sk.add(this.head);let m=new Pt(new ai(.11,16,12),f);m.scale.set(.9,1.05,1),this.head.add(m);let p=new Pt(new ai(.115,16,8,0,Math.PI*2,0,Math.PI/2),g);p.position.y=.02,this.head.add(p);let x=new Pt(new Ue(.16,.012,.12),g);x.position.set(0,.03,.1),this.head.add(x),this.shoes=[new Pt(new Ue(.1,.07,.27),d),new Pt(new Ue(.1,.07,.27),d)],this.shoes.forEach(y=>this.sk.add(y)),this.rig.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)}),this.pose={crouch:0,lean:0,push:0,arms:.3,feetUp:0,back:0}}seg(t,e,n){let s=n.clone().sub(e),r=s.length();t.position.copy(e),t.scale.set(1,Math.max(.01,r),1),t.quaternion.setFromUnitVectors(ps,s.normalize())}ik(t,e,n,s,r){let o=e.clone().sub(t),a=o.length();a=Math.min(a,n+s-.001);let l=(n*n-s*s+a*a)/(2*a),c=Math.sqrt(Math.max(0,n*n-l*l)),u=o.normalize(),h=r.clone().sub(u.clone().multiplyScalar(r.dot(u))).normalize();return t.clone().add(u.multiplyScalar(l)).add(h.multiplyScalar(c))}animate(t,e){let n=this.pose,s=this.sk,r=.92-n.crouch*.33,o=ye(0,r,-.02-n.crouch*.06),a=.05+n.feetUp,l=ye(.24,a,.02),c=ye(-.24,a,.02);if(n.push>0){let d=Math.sin(n.push*Math.PI);c.set(-.15-d*.45,a-d*.12,.12)}let u=ye(0,0,1);for(let[d,g,v,m,p]of[[1,l,"thighL","shinL",0],[-1,c,"thighR","shinR",1]]){let x=o.clone().add(ye(d*.1,0,0)),y=this.ik(x,g,.47,.47,u);this.seg(this.parts[v],x,y),this.seg(this.parts[m],y,g),this.shoes[p].position.copy(g).add(ye(0,-.01,.04)),this.shoes[p].rotation.y=d*.25+Math.PI/2*0}let h=n.crouch*.45+n.back,f=o.clone().add(ye(n.lean*.12,.5*Math.cos(h),.5*Math.sin(h)));this.torso.position.copy(o.clone().lerp(f,.5)),this.torso.quaternion.setFromUnitVectors(ps,f.clone().sub(o).normalize()),this.head.position.copy(f.clone().add(ye(.02,.2,.03))),this.head.rotation.set(-h*.5,1.15,0);for(let[d,g,v]of[[1,"uArmL","fArmL"],[-1,"uArmR","fArmR"]]){let m=f.clone().add(ye(d*.2,-.02,0)),p=Math.sin(e*2.1+d)*.05,x=m.clone().add(ye(d*(.25+n.arms*.3),-.45+n.arms*.25+p,.12+n.lean*d*.1)),y=this.ik(m,x,.29,.27,ye(0,-.3,-1));this.seg(this.parts[g],m,y),this.seg(this.parts[v],y,x)}s.rotation.z=0}addTrick(t,e){this.combo||(this.combo={pts:0,mult:0,list:[]});let n=this.combo,s=n.list[n.list.length-1];s&&s.n===t?(s.k++,e=Math.round(e*.5)):n.list.push({n:t,k:1}),n.pts+=e,n.mult=Math.min(12,n.mult+1),this.hooks.onCombo(n)}bank(){if(!this.combo)return;let t=this.combo.pts*Math.max(1,this.combo.mult);this.score+=t,this.hooks.onBank(t,this.combo),this.combo=null}spawn(t,e){this.pos.set(...t),this.vel.set(0,0,0),this.speed=0,this.heading=e,this.state="ground",this.trick=null,this.manual=!1,this.combo=null,this.normal.copy(ps),this.board.parent!==this.rig&&(this.rig.add(this.board),this.board.position.set(0,0,0),this.board.quaternion.identity()),this.sk.position.set(0,.1,0),this.sk.rotation.set(0,-Math.PI/2,0),this.safe.p.set(...t),this.safe.h=e,this.hooks.onCombo(null)}bail(t){if(this.state==="bail")return;this.state="bail",this.bailT=0,this.manual=!1,this.grind=null,this.combo&&this.hooks.onLost(this.combo),this.combo=null,this.hooks.onCombo(null),this.hooks.onEvent("bail",t),this.board.updateWorldMatrix(!0,!1);let e=ye(),n=new vn;this.board.getWorldPosition(e),this.board.getWorldQuaternion(n),this.scene.add(this.board),this.board.position.copy(e),this.board.quaternion.copy(n),this.boardVel=this.vel.clone().add(ye((Math.random()-.5)*2,2.5,(Math.random()-.5)*2)),this.boardSpin=ye(Math.random()*8,Math.random()*6,Math.random()*8),this.bodyVel=this.vel.clone().multiplyScalar(.6),this.bodyVel.y=Math.max(this.vel.y,1.5)}fwd(){return ye(Math.sin(this.heading),0,Math.cos(this.heading))}update(t,e,n){let s=this.world,r=this.pose;if(this.t=n,e.respawn){this.spawn(this.safe.p.toArray(),this.safe.h);return}if(this.state==="bail"){this.bailT+=t,this.bodyVel.y-=po*t,this.pos.addScaledVector(this.bodyVel,t);let a=s.groundAt(this.pos.x,this.pos.y+1,this.pos.z,30);a&&this.pos.y<a.y&&(this.pos.y=a.y,this.bodyVel.multiplyScalar(.5),this.bodyVel.y=Math.abs(this.bodyVel.y)*.2),this.sk.rotation.x=Math.min(1.45,this.sk.rotation.x+t*5),this.sk.position.y=.1-Math.min(.5,this.bailT)*.5,this.boardVel.y-=po*t,this.board.position.addScaledVector(this.boardVel,t),this.board.rotation.x+=this.boardSpin.x*t,this.board.rotation.y+=this.boardSpin.y*t,this.board.rotation.z+=this.boardSpin.z*t;let l=s.groundAt(this.board.position.x,this.board.position.y+1,this.board.position.z,30);l&&this.board.position.y<l.y+.05&&(this.board.position.y=l.y+.05,this.boardVel.multiplyScalar(.6),this.boardVel.y=Math.abs(this.boardVel.y)*.3,this.boardSpin.multiplyScalar(.7)),this.placeRig(t,!0),this.bailT>1.8&&this.spawn(this.safe.p.toArray(),this.safe.h);return}if(this.state==="ground"?this.ground(t,e):this.state==="air"?this.air(t,e):this.state==="grind"&&this.grinding(t,e),this.state==="bail")return;this.state==="ground"&&!this.manual?(this.rollT=(this.rollT||0)+t,this.rollT>.8&&this.combo&&this.bank()):this.rollT=0;let o=this.state==="air"?.75:this.state==="grind"?.35:e.crouch?.85:.12+Math.min(.2,this.speed*.012);if(r.crouch+=(o-r.crouch)*Math.min(1,t*12),r.lean+=((this.state==="ground"?e.steer:0)-r.lean)*Math.min(1,t*6),r.arms+=((this.state==="grind"||this.manual?1:.3)-r.arms)*Math.min(1,t*5),r.back+=((this.manual?-.25:0)-r.back)*Math.min(1,t*8),this.pushT>0?(this.pushT-=t,r.push=1-this.pushT/.55):r.push=0,this.trick&&this.flipP<1){this.flipP=Math.min(1,this.flipP+t/.42);let a=this.flipP,l=yp[this.trick];this.flip.rotation.set(0,l.flipY*Math.PI*2*a,l.flipZ*Math.PI*2*a,"YZX"),r.feetUp=Math.sin(a*Math.PI)*.16}else this.flip.rotation.set(0,0,0),r.feetUp*=.8;this.board.rotation.x=this.manual?-.2:(this.state==="grind"&&this.grind.slide,0),this.board.rotation.y=this.state==="grind"?this.grind.boardYaw:0,this.placeRig(t),this.animate(t,n)}placeRig(t,e){this.rig.position.copy(this.pos);let n=new vn().setFromAxisAngle(ps,this.heading),s=new vn().setFromUnitVectors(ps,this.state==="ground"?this.normal:ps);this.rig.quaternion.copy(s.multiply(n))}startPop(t,e){let n=this.fwd();this.vel.copy(n).multiplyScalar(this.speed),this.vel.y=Math.max(this.vel.y,0)+xp+e*Gv,this.state="air",this.airT=0,this.spin=0,this.manual=!1,this.setTrick(t.pop),this.hooks.onEvent("pop")}setTrick(t){this.trick=t,this.flipP=t==="ollie"?1:0;let e=yp[t];this.addTrick(e.name,e.pts)}ground(t,e){let n=this.world,s=n.groundAt(this.pos.x,this.pos.y+.6,this.pos.z,3);if(!s||s.y<this.pos.y-.3){this.vel.copy(this.fwd()).multiplyScalar(this.speed),this.vel.y=Math.min(0,this.vel.y),this.state="air",this.airT=0,this.spin=0,this.trick=null,this.manual=!1;return}if(this.pos.y=s.y,this.normal.lerp(s.normal,Math.min(1,t*15)).normalize(),this.surface=s.surface,s.surface==="water"){this.hooks.onEvent("splash"),this.bail("Plouf !");return}let r=this.fwd(),o=this.normal,a=r.clone().sub(o.clone().multiplyScalar(r.dot(o))).normalize(),l=2.6-Math.min(1.3,this.speed*.075);this.heading-=e.steer*l*t,this.pushCd=Math.max(0,(this.pushCd||0)-t),e.push&&this.pushCd===0&&this.speed<vp&&!this.manual&&s.surface!=="sand"&&(this.speed+=Wv*(1-this.speed/vp*.55),this.pushCd=.55,this.pushT=.55,this.hooks.onEvent("push")),e.brake&&(this.speed=Math.max(0,this.speed-7*t));let c=s.surface==="sand"?7:.18+.0035*this.speed*this.speed;if(this.speed=Math.max(0,this.speed-c*t-po*a.y*t),this.speed=Math.min(Xv,this.speed),s.surface==="stairs"){if(this.stairT=(this.stairT||0)+t,this.stairT>.15&&this.speed>.5){this.bail("Les marches !");return}}else this.stairT=0;let u=ye(Math.sin(this.heading),0,Math.cos(this.heading));for(let f of[.3,1]){let d=n.wallHit(this.pos.clone().add(ye(0,f,0)),u,this.speed*t+.4);if(d){let g=-d.normal.dot(u);if(this.speed>7.5&&g>.75){this.bail("Dans le mur !");return}let v=u.clone().sub(d.normal.clone().multiplyScalar(u.dot(d.normal)));v.lengthSq()>1e-4?(this.heading=Math.atan2(v.x,v.z),this.speed*=Math.max(.2,v.length())):this.speed=0,this.pos.addScaledVector(d.normal,Math.max(0,.4-d.distance));break}}if(e.manual&&this.speed>1.5){if(this.manual||(this.manual=!0,this.bal=(Math.random()-.5)*.2,this.addTrick("Manual",50)),this.bal+=(this.bal*1.6+(Math.random()-.5)*1.2)*t-e.balance*2.4*t,Math.abs(this.bal)>1){this.bail("Manual perdu");return}this.combo&&(this.combo.pts+=Math.round(90*t*10)/10,this.hooks.onCombo(this.combo))}else this.manual=!1;r=this.fwd();let h=r.clone().sub(o.clone().multiplyScalar(r.dot(o))).normalize();this.vel.copy(h).multiplyScalar(this.speed),this.pos.addScaledVector(this.vel,t),this.safeT+=t,this.safeT>.8&&s.surface==="hard"&&this.speed>.5&&(this.safeT=0,this.safe.p.copy(this.pos).add(ye(0,.05,0)),this.safe.h=this.heading),e.pop&&this.startPop(e,e.charge||0)}air(t,e){let n=this.world;this.airT+=t,this.vel.y-=po*t;let s=-e.steer*5.2*t;this.heading+=s,this.spin+=s,e.pop&&(!this.trick||this.trick==="ollie"||this.flipP>=1)&&this.airT>.08&&e.pop!=="ollie"&&this.setTrick(e.pop);let r=ye(this.vel.x,0,this.vel.z),o=r.length();if(o>.1){let l=n.wallHit(this.pos.clone().add(ye(0,.4,0)),r.clone().normalize(),o*t+.3);if(l){let c=r.dot(l.normal);this.vel.x-=l.normal.x*c*1.2,this.vel.z-=l.normal.z*c*1.2}}let a=this.pos.y;if(this.pos.addScaledVector(this.vel,t),this.vel.y<1.5)for(let l of n.railsNear(this.pos.x,this.pos.z)){let u=this.pos.clone().sub(l.a).dot(l.dir)/l.len;if(u<.02||u>.98)continue;let h=l.a.clone().addScaledVector(l.dir,u*l.len),f=Math.hypot(h.x-this.pos.x,h.z-this.pos.z),d=this.pos.y-h.y,g=Math.hypot(this.vel.x,this.vel.z);if(!(g>1&&Math.abs(this.vel.x*l.dir.x+this.vel.z*l.dir.z)<.4*g)&&f<.7&&d>-.3&&(d<.35||a>=h.y&&this.pos.y<h.y+.35)){this.startGrind(l,u);return}}if(this.vel.y<=0){let l=n.groundAt(this.pos.x,Math.max(a,this.pos.y)+.5,this.pos.z,60);if(l&&this.pos.y<=l.y+.02){if(this.pos.y=l.y,l.surface==="water"){this.hooks.onEvent("splash"),this.bail("Plouf !");return}if(this.trick&&this.flipP<.8){this.bail("Flip pas fini");return}if(this.vel.y<-17.5){this.bail("Trop haut !");return}let c=ye(this.vel.x,0,this.vel.z),u=c.length(),h=u>.5?Iu(this.heading-Math.atan2(c.x,c.z)):0;if(Math.abs(h)>2.3&&(this.heading=Iu(this.heading+Math.PI),h=Iu(h+Math.PI)),Math.abs(h)>.75){this.bail("Mal r\xE9ceptionn\xE9");return}let f=Math.round(Math.abs(this.spin)/Math.PI)*180;f>=180&&this.addTrick((this.spin>0?"FS ":"BS ")+f,f*2),u>.5&&(this.heading=Math.atan2(c.x,c.z)),this.speed=u*Math.cos(h)*(l.surface==="sand"?.3:.97),this.normal.copy(l.normal),this.state="ground",this.trick=null,this.vel.y=0,this.rollT=0,this.hooks.onEvent("land",Math.min(1,-this.vel.y/12+.4));return}}this.pos.y<-12&&this.bail("Plouf !")}startGrind(t,e){let s=ye(this.vel.x,0,this.vel.z).dot(t.dir),r=s>=0?1:-1,o=ye(Math.sin(this.heading),0,Math.cos(this.heading)),l=Math.acos(Math.min(1,Math.abs(o.dot(ye(t.dir.x,0,t.dir.z).normalize()))))>.8;if(this.trick&&this.flipP<.7){this.bail("Flip pas fini");return}let c=t.kind==="ledge"?l?"Tailslide":"5-0 Grind":l?"Boardslide":"50-50";this.grind={r:t,t:e,sign:r,speed:Math.max(3,Math.abs(s)*.95),slide:l,boardYaw:l?Math.PI/2:0},this.heading=Math.atan2(t.dir.x*r,t.dir.z*r),this.state="grind",this.trick=null,this.bal=(Math.random()-.5)*.3,this.gT=0,this.addTrick(c,200),this.hooks.onEvent("grind",!0)}grinding(t,e){let n=this.grind,s=n.r;this.gT+=t,n.speed+=(-po*s.dir.y*n.sign-.9)*t,n.t+=n.sign*n.speed*t/s.len,this.bal+=(this.bal*1.3+(Math.random()-.5)*1.4)*t-e.balance*2.6*t,this.combo&&(this.combo.pts+=150*t,this.hooks.onCombo(this.combo));let r=o=>{this.vel.copy(s.dir).multiplyScalar(n.speed*n.sign),this.vel.y+=o,this.state="air",this.airT=0,this.spin=0,this.grind=null,this.trick=null,this.hooks.onEvent("grind",!1)};if(Math.abs(this.bal)>1){this.hooks.onEvent("grind",!1),this.bail("Grind rat\xE9");return}if(n.t<=0||n.t>=1||n.speed<.6){this.pos.copy(s.a).addScaledVector(s.dir,Math.min(1,Math.max(0,n.t))*s.len),r(.8);return}this.pos.copy(s.a).addScaledVector(s.dir,n.t*s.len),e.pop&&(this.speed=n.speed,r(xp*.95),this.setTrick(e.pop),this.hooks.onEvent("pop"))}};var mo=class{constructor(t,e,n){this.D=t,this.U=e,this.S=n,this.reset()}reset(){this.active=!1,this.armed=!1,this.done=!1}start(t,e,n){this.active=!0,this.armed=!1,this.done=!1,this.ox=t,this.oy=e,this.maxY=e,this.xAtMax=t,this.armT=0,this.t0=n}move(t,e,n){if(!this.active||this.done)return null;if(e>this.maxY&&(this.maxY=e,this.xAtMax=t),!this.armed&&this.maxY-this.oy>this.D&&(this.armed=!0,this.armT=n),this.armed){let s=this.maxY-e;if(s>this.U){let r=t-this.xAtMax,o=r/s;this.done=!0;let a=Math.min(1,(n-this.armT)/450),l="ollie";return o<-1.3?l="treflip":o<-.45?l="kickflip":o>1.3?l="varial":o>.45&&(l="heelflip"),{trick:l,charge:a}}}else if(Math.abs(t-this.ox)>this.S&&Math.abs(e-this.oy)<this.D)return this.done=!0,{trick:"shuvit",charge:0};return null}end(){this.active=!1,this.armed=!1}get crouch(){return this.active&&this.armed&&!this.done}},Sl=class{constructor(t,e){this.keys=new Set,this.pop=null,this.charge=0,this.respawn=!1,this.mouse=new mo(22,40,70),this.pad=new mo(45,80,80),this.touch=new mo(18,32,55),this.joy={id:null,x:0,y:0,ox:0,oy:0},this.flickId=null,this.manualBtn=!1,this.ui=e;let n=()=>performance.now();addEventListener("keydown",r=>{if(r.repeat)return;this.keys.add(r.code);let o={KeyJ:"kickflip",KeyK:"heelflip",KeyL:"shuvit",KeyU:"treflip",KeyI:"varial"};o[r.code]&&(this.pop=o[r.code]),r.code==="Space"&&(this.spaceT=n(),r.preventDefault()),r.code==="KeyR"&&(this.respawn=!0)}),addEventListener("keyup",r=>{this.keys.delete(r.code),r.code==="Space"&&this.spaceT&&(this.pop="ollie",this.charge=Math.min(1,(n()-this.spaceT)/450),this.spaceT=0)}),addEventListener("blur",()=>this.keys.clear()),t.addEventListener("pointerdown",r=>{if(r.pointerType==="mouse"){r.button===0&&this.mouse.start(r.clientX,r.clientY,n()),r.button===2&&(this.mouseManual=!0);return}let o=r.clientX<innerWidth*.45;o&&this.joy.id===null?(this.joy={id:r.pointerId,ox:r.clientX,oy:r.clientY,x:0,y:0},e.joy(!0,r.clientX,r.clientY,0,0)):!o&&this.flickId===null&&(this.flickId=r.pointerId,this.touch.start(r.clientX,r.clientY,n()))}),t.addEventListener("contextmenu",r=>r.preventDefault()),addEventListener("pointermove",r=>{if(r.pointerType==="mouse"){let o=this.mouse.move(r.clientX,r.clientY,n());o&&(this.pop=o.trick,this.charge=o.charge);return}if(r.pointerId===this.joy.id){let o=(r.clientX-this.joy.ox)/55,a=(r.clientY-this.joy.oy)/55,l=Math.hypot(o,a);l>1&&(o/=l,a/=l),this.joy.x=o,this.joy.y=a,e.joy(!0,this.joy.ox,this.joy.oy,o,a)}else if(r.pointerId===this.flickId){let o=this.touch.move(r.clientX,r.clientY,n());o&&(this.pop=o.trick,this.charge=o.charge)}});let s=r=>{if(r.pointerType==="mouse"){r.button===0&&this.mouse.end(),r.button===2&&(this.mouseManual=!1);return}r.pointerId===this.joy.id&&(this.joy={id:null,x:0,y:0},e.joy(!1)),r.pointerId===this.flickId&&(this.flickId=null,this.touch.end())};addEventListener("pointerup",s),addEventListener("pointercancel",s)}setManualButton(t){this.manualBtn=t}frame(){let t=c=>this.keys.has(c),e=(t("KeyD")||t("ArrowRight")?1:0)-(t("KeyA")||t("KeyQ")||t("ArrowLeft")?1:0),n=t("KeyW")||t("KeyZ")||t("ArrowUp"),s=t("KeyS")||t("ArrowDown"),r=t("ShiftLeft")||t("ShiftRight")||t("KeyM")||this.mouseManual||this.manualBtn,o=!!this.spaceT||this.mouse.crouch||this.touch.crouch;this.joy.id!==null&&(e+=this.joy.x,n=n||this.joy.y<-.55,s=s||this.joy.y>.65);let a=navigator.getGamepads?navigator.getGamepads():[];for(let c of a){if(!c)continue;let u=v=>Math.abs(c.axes[v]||0)>.18?c.axes[v]:0;e+=u(0);let h=v=>c.buttons[v]&&c.buttons[v].pressed;n=n||h(0)||h(7),s=s||h(1)||h(6),r=r||h(4)||h(5),h(3)&&!this.padY&&(this.respawn=!0),this.padY=h(3);let f=u(2)*100,d=u(3)*100,g=performance.now();if(!this.pad.active&&Math.hypot(f,d)>20&&this.pad.start(0,0,g),this.pad.active){let v=this.pad.move(f,d,g);v&&(this.pop=v.trick,this.charge=v.charge),Math.hypot(f,d)<12&&this.pad.end()}o=o||this.pad.crouch}e=Math.max(-1,Math.min(1,e));let l={steer:e,push:n,brake:s,manual:r,crouch:o,pop:this.pop,charge:this.charge,balance:e,respawn:this.respawn};return this.pop=null,this.charge=0,this.respawn=!1,l}};var bl=class{init(){if(this.ctx)return;try{this.ctx=new(window.AudioContext||window.webkitAudioContext)}catch{return}let t=this.ctx;this.master=t.createGain(),this.master.gain.value=.8,this.master.connect(t.destination);let e=t.sampleRate*2,n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);for(let o=0;o<e;o++)s[o]=Math.random()*2-1;this.noise=n;let r=(o,a,l)=>{let c=t.createBufferSource();c.buffer=n,c.loop=!0;let u=t.createBiquadFilter();u.type=o,u.frequency.value=a,u.Q.value=l;let h=t.createGain();return h.gain.value=0,c.connect(u).connect(h).connect(this.master),c.start(),{fl:u,g:h}};this.roll=r("bandpass",700,.7),this.grind=r("highpass",2600,.5),this.waves=r("lowpass",420,.3)}resume(){this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}update(t,e,n,s,r){if(!this.ctx)return;let o=this.ctx.currentTime,l=s==="ground"?Math.min(.22,e*.018)*(n==="sand"?.25:n==="wood"?1.2:1):0;this.roll.g.gain.setTargetAtTime(l,o,.05),this.roll.fl.frequency.setTargetAtTime(n==="sand"?350:500+e*45,o,.1),this.grind.g.gain.setTargetAtTime(s==="grind"?.12:0,o,.03),this.waves.g.gain.setTargetAtTime((.04+.05*(Math.sin(t*.7)*.5+.5))*r,o,.3)}burst(t,e,n,s,r="lowpass"){if(!this.ctx)return;let o=this.ctx,a=o.currentTime,l=o.createBufferSource();l.buffer=this.noise;let c=o.createBiquadFilter();c.type=r,c.frequency.setValueAtTime(t,a),c.frequency.exponentialRampToValueAtTime(e,a+n);let u=o.createGain();u.gain.setValueAtTime(s,a),u.gain.exponentialRampToValueAtTime(.001,a+n),l.connect(c).connect(u).connect(this.master),l.start(a),l.stop(a+n+.05)}tone(t,e,n,s){if(!this.ctx)return;let r=this.ctx,o=r.currentTime,a=r.createOscillator();a.frequency.setValueAtTime(t,o),a.frequency.exponentialRampToValueAtTime(e,o+n);let l=r.createGain();l.gain.setValueAtTime(s,o),l.gain.exponentialRampToValueAtTime(.001,o+n),a.connect(l).connect(this.master),a.start(o),a.stop(o+n+.05)}pop(){this.burst(3e3,400,.07,.5,"bandpass"),this.tone(180,60,.09,.35)}land(t=.6){this.burst(900,120,.16,.5*t),this.tone(120,45,.12,.4*t)}push(){this.burst(600,300,.18,.12,"bandpass")}bail(){this.burst(1500,100,.4,.5),this.tone(90,40,.3,.4)}splash(){this.burst(2500,200,.9,.6)}};var we=i=>document.getElementById(i),Yv=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<900,qv={pc:{mobile:!1,texSize:512,shadowMap:4096,shadowArea:45,pixelRatio:Math.min(devicePixelRatio,2),post:!0,ao:!0,water:"mirror",far:4500,fog:26e-5},phone:{mobile:!0,texSize:256,shadowMap:1024,shadowArea:25,pixelRatio:Math.min(devicePixelRatio,1.3),post:!1,ao:!1,water:"simple",far:2200,fog:8e-4}},_p=null;try{_p=localStorage.getItem("larvotto-quality")}catch{}var wl=_p||(Yv?"phone":"pc"),Mp=i=>{wl=i;for(let t of document.querySelectorAll("[data-q]"))t.setAttribute("aria-pressed",t.dataset.q===i);we("help-pc").hidden=i!=="pc"&&!matchMedia("(pointer: fine)").matches,we("help-phone").hidden=!(i==="phone"||matchMedia("(pointer: coarse)").matches)};for(let i of document.querySelectorAll("[data-q]"))i.addEventListener("click",()=>Mp(i.dataset.q));Mp(wl);var Gi=new bl;we("play").addEventListener("click",()=>{try{localStorage.setItem("larvotto-quality",wl)}catch{}Gi.init(),Gi.resume(),we("start").classList.add("loading"),we("play").textContent="Chargement de la map\u2026",setTimeout(()=>Zv(qv[wl]),30)});function Zv(i){let t=we("c"),e=new ra({canvas:t,antialias:!i.post,powerPreference:"high-performance"});e.setPixelRatio(i.pixelRatio),e.setSize(innerWidth,innerHeight),e.toneMapping=Wr,e.toneMappingExposure=.62,e.shadowMap.enabled=!0,e.shadowMap.type=i.mobile?Ea:Ph;let n=new Ur,s=new tn(70,innerWidth/innerHeight,.1,i.far);n.fog=new oa(12176864,i.fog);let r=new L().setFromSphericalCoords(1,od.degToRad(42),-1.91),o;{let G=new ai(100,32,16),K=G.attributes.position,J=new Float32Array(K.count*3),st=new Bt(.09,.27,.78),xt=new Bt(.62,.8,1),St=new Bt(.45,.62,.82),Ut=new Bt;for(let yt=0;yt<K.count;yt++){let At=K.getY(yt)/100;At>=0?Ut.copy(xt).lerp(st,Math.pow(At,.55)):Ut.copy(St),Ut.multiplyScalar(1.7),J.set([Ut.r,Ut.g,Ut.b],yt*3)}G.setAttribute("color",new fe(J,3)),o=new Pt(G,new ri({vertexColors:!0,side:Ge,fog:!1,depthWrite:!1,depthTest:!1})),o.renderOrder=-1,o.frustumCulled=!1,o.onBeforeRender=(yt,At,Ft)=>o.matrixWorld.setPosition(Ft.position),n.add(o);let Zt=new is(e),ct=new Ur,vt=new Xr;vt.scale.setScalar(1e4);let Ct=vt.material.uniforms;Ct.turbidity.value=.9,Ct.rayleigh.value=3.6,Ct.mieCoefficient.value=.0018,Ct.mieDirectionalG.value=.86,Ct.sunPosition.value.copy(r),ct.add(vt),n.environment=Zt.fromScene(ct,.02).texture,n.environmentIntensity=.7,Zt.dispose()}{let G=.0947*Math.PI*2,K=Math.atan2(r.z,r.x),J=window.__skyRot??G-K;new Zs().load(i.mobile?"assets/sky_1k.jpg":"assets/sky_2k.jpg",st=>{st.mapping=Cr,st.colorSpace=je;let xt=new is(e);n.environment=xt.fromEquirectangular(st).texture,xt.dispose(),n.environmentIntensity=window.__envI??1.3,n.environmentRotation.set(0,J,0),n.backgroundRotation.set(0,J,0),n.background=st,n.backgroundIntensity=window.__bgI??(i.post?2:1.6),o.visible=!1,window.__skyReady=!0})}let a=new Sa(16773340,3.4);a.castShadow=!0,a.shadow.mapSize.set(i.shadowMap,i.shadowMap);let l=i.shadowArea;Object.assign(a.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:1,far:400}),a.shadow.bias=-3e-4,a.shadow.normalBias=.03,n.add(a,a.target),n.add(new Ma(13624575,12755580,.25));let c=Md(i),u=gp(n,c,i),h;i.water==="mirror"?(h=new Ua(new Ie(8e3,8e3),{textureWidth:1024,textureHeight:1024,waterNormals:c.waterNormals,sunDirection:r.clone(),sunColor:16773597,waterColor:686730,distortionScale:2,fog:!0,alpha:.74}),h.material.transparent=!0,h.material.uniforms.size.value=3,h.material.fragmentShader=h.material.fragmentShader.replace("float rf0 = 0.3;","float rf0 = 0.08;").replace("reflectionSample * 0.9 + reflectionSample * specularLight ), reflectance)","reflectionSample * 0.75 * vec3(0.72, 0.9, 1.0) + reflectionSample * specularLight ), reflectance * 0.8)")):(c.waterNormals.repeat.set(400,400),h=new Pt(new Ie(8e3,8e3),new li({color:944768,roughness:.06,metalness:.2,normalMap:c.waterNormals,normalScale:new lt(.5,.5),transparent:!0,opacity:.86}))),h.rotation.x=-Math.PI/2,h.position.y=.15,n.add(h);let f=null;if(i.post){if(f=new Ba(e),f.addPass(new Fa(n,s)),i.ao){let G=new Qr(n,s,innerWidth,innerHeight);G.blendIntensity=.7,G.updateGtaoMaterial({radius:.6,distanceExponent:1.5,thickness:1,scale:1}),f.addPass(G)}f.addPass(new $s(new lt(innerWidth/2,innerHeight/2),.12,.35,2.5)),f.addPass(new Oa),f.addPass(new Qs({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        void main(){ vec4 c=texture2D(tDiffuse,vUv); vec3 col=c.rgb;
          float l=dot(col,vec3(0.299,0.587,0.114)); col=mix(vec3(l),col,1.25);           // saturation
          col=col*vec3(1.03,1.0,0.96);                                                     // chaud
          col=mix(col, col*col*(3.0-2.0*col), 0.25);                                        // contraste
          vec2 d=vUv-0.5; col*=1.0-dot(d,d)*0.55;                                           // vignette
          gl_FragColor=vec4(col,c.a); }`})),f.addPass(new Ha(innerWidth*i.pixelRatio,innerHeight*i.pixelRatio))}let d=Jv(u),g=new Sl(t,d);window.__input=g;let v=new Ml(n,u,{deckTex:c.deck,onCombo:G=>d.combo(G),onBank:(G,K)=>{d.popup("+"+Math.round(G).toLocaleString("fr-FR")),d.score(v.score)},onLost:()=>d.popup("Combo perdu",!0),onEvent:(G,K)=>{G==="pop"?Gi.pop():G==="land"?Gi.land(K):G==="push"?Gi.push():G==="bail"?(Gi.bail(),d.popup(K,!0)):G==="splash"&&Gi.splash()}}),m=fo.find(G=>G.name.startsWith("Les 4 marches"))||fo[0];v.spawn(m.p,m.h),d.spawns(G=>{v.spawn(G.p,G.h),p=G.h,C()});let p=v.heading,x=new L,y=!0,_=70,A=new L;function T(G){let K=v.heading;v.state==="ground"&&v.speed>1&&(K=Math.atan2(v.vel.x,v.vel.z)),v.state==="air"&&(K=p);let J=Math.atan2(Math.sin(K-p),Math.cos(K-p));p+=J*Math.min(1,G*(v.state==="grind"?5:3.2));let st=v.pos.clone().add(new L(0,1,0)),xt=new L(-Math.sin(p),0,-Math.cos(p)),St=st.clone().addScaledVector(xt,4.2).add(new L(0,.9,0)),Ut=u.cameraBlock(st,St);Ut<4.2&&St.copy(st).addScaledVector(St.clone().sub(st).normalize(),Math.max(.6,Ut-.3)),y?(x.copy(St),y=!1):x.lerp(St,Math.min(1,G*9)),s.position.copy(x),s.lookAt(A.copy(st).addScaledVector(xt,-1.6));let Zt=68+Math.min(14,v.speed*.8);_+=(Zt-_)*Math.min(1,G*3),s.fov=_,s.updateProjectionMatrix(),a.position.copy(v.pos).addScaledVector(r,150),a.target.position.copy(v.pos);let ct=window.__game&&window.__game.freeCam;if(ct){s.position.set(ct.x,ct.y,ct.z),s.rotation.set(ct.pitch,ct.yaw,0,"YXZ"),s.fov=ct.fov,s.updateProjectionMatrix();let vt=new L(-Math.sin(ct.yaw),0,-Math.cos(ct.yaw)).multiplyScalar(30).add(s.position);a.position.copy(vt).addScaledVector(r,150),a.target.position.copy(vt)}}let E=!1,P=performance.now(),b=0,S=0,C=()=>{E=!1,we("pause").hidden=!0,P=performance.now()},D=()=>{E=!0,we("pause").hidden=!1};d.onPause(D,C),addEventListener("keydown",G=>{(G.code==="Escape"||G.code==="KeyP")&&(E?C():D())}),addEventListener("resize",()=>{s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),e.setSize(innerWidth,innerHeight),f&&f.setSize(innerWidth,innerHeight)}),we("start").hidden=!0,we("hud").hidden=!1,(i.mobile||matchMedia("(pointer: coarse)").matches)&&(we("touch").hidden=!1);let F=0,V=0;function W(G){requestAnimationFrame(W);let K=performance.now(),J=Math.max(0,Math.min(.05,(K-P)/1e3));if(P=K,E)return;S+=J,b+=J;let st=g.frame(),xt=1/120,St=!0;for(;b>=xt;)v.update(xt,St?st:{...st,pop:null,respawn:!1},S),St=!1,b-=xt;T(J),h.material.uniforms?h.material.uniforms.time.value+=J*.5:h.material.normalMap.offset.set(S*.01,S*.006);let Ut=Math.max(0,Math.min(1,1-(v.pos.z-0)/60));Gi.update(S,v.speed,v.surface,v.state,Ut),d.frame(v),f?f.render(J):e.render(n,s),F+=J,V++,F>1&&(d.fps(V/F),F=0,V=0)}requestAnimationFrame(W),window.__game={player:v,camera:s,scene:n,renderer:e}}function Jv(i){let t=we("combo"),e=we("popup"),n=we("zone"),s=we("speed"),r=we("minimap"),o=r.getContext("2d"),a=-90,l=720,c=-110,u=70,h=r.width,f=r.height,d=h/(l-a),g=f/(u-c),v=E=>(E-a)*d,m=E=>(u-E)*g,p=document.createElement("canvas");p.width=h,p.height=f;let x=p.getContext("2d");x.fillStyle="#1f6f86",x.fillRect(0,0,h,f),x.fillStyle="#e8d3a2";for(let E=a;E<l;E+=2)for(let P=c;P<8;P+=2){let b=i.terrainH(E,P);b.sand&&b.y>.15&&x.fillRect(v(E),m(P),2*d+.5,2*g+.5)}for(let[E,P,b,S,,C]of ho)x.fillStyle=C==="asphalt"?"#4a4d52":C==="wood"?"#a77b52":C==="esplanade"?"#f4f1ea":"#d8cfc3",x.fillRect(v(E),m(S),(P-E)*d,(S-b)*g);x.fillStyle="#7d8f9c",x.fillRect(v(-65),m(24),110*d,64*g),x.fillStyle="#f4f2ec",x.fillRect(v(600),m(40),90*d,38*g),x.fillStyle="#6e9a4f",x.fillRect(v(62),m(20),42*d,20*g);for(let E of ur)x.fillStyle=E.color,x.fillRect(v(E.x0),m(8),(E.x1-E.x0)*d,13*g);let y=!1,_={combo(E){if(!E){t.hidden=!0;return}t.hidden=!1,t.querySelector(".list").textContent=E.list.map(P=>P.n+(P.k>1?" \xD7"+P.k:"")).join(" + "),t.querySelector(".pts").textContent=Math.round(E.pts).toLocaleString("fr-FR")+" \xD7 "+Math.max(1,E.mult)},popup(E,P){e.textContent=E,e.className=P?"show bad":"show",clearTimeout(_._pt),_._pt=setTimeout(()=>e.className="",1400)},score(E){we("score").textContent=Math.round(E).toLocaleString("fr-FR")},frame(E){n.textContent=Cu(E.pos.x,E.pos.y,E.pos.z),s.textContent=Math.round(E.speed*3.6)+" km/h",o.drawImage(p,0,0),o.save(),o.translate(v(E.pos.x),m(E.pos.z)),o.rotate(Math.PI-E.heading),o.fillStyle="#ff4f2e",o.strokeStyle="#fff",o.lineWidth=1.5,o.beginPath(),o.moveTo(0,-7),o.lineTo(5,5),o.lineTo(-5,5),o.closePath(),o.fill(),o.stroke(),o.restore()},fps(E){(location.hash==="#fps"||y)&&(y=!0,we("fps").hidden=!1,we("fps").textContent=Math.round(E)+" ips")},joy(E,P,b,S,C){let D=we("joy");if(!E){D.hidden=!0;return}D.hidden=!1,D.style.left=P+"px",D.style.top=b+"px",D.firstElementChild.style.transform=`translate(${S*40}px, ${C*40}px)`},spawns(E){let P=we("spawns");P.innerHTML="";for(let b of fo){let S=document.createElement("button");S.textContent=b.name,S.addEventListener("click",()=>E(b)),P.appendChild(S)}},onPause(E,P){we("btn-pause").addEventListener("click",E),we("resume").addEventListener("click",P),we("quality").addEventListener("click",()=>{try{localStorage.setItem("larvotto-quality",localStorage.getItem("larvotto-quality")==="pc"?"phone":"pc")}catch{}location.reload()}),we("btn-respawn").addEventListener("click",()=>window.__game&&window.__game.player.spawn(window.__game.player.safe.p.toArray(),window.__game.player.safe.h))}},A=we("btn-manual"),T=E=>P=>{P.preventDefault(),window.__input&&window.__input.setManualButton(E)};return A.addEventListener("pointerdown",T(!0)),A.addEventListener("pointerup",T(!1)),A.addEventListener("pointercancel",T(!1)),_}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
